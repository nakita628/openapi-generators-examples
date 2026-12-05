import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AliasSchema = Schema.Struct({
  alias: Schema.String.annotate({
    description: 'Free text alias for a given sequence',
    jsonSchemaExamples: ['chr1'],
  }),
  naming_authority: Schema.String.annotate({
    description: 'Name of the authority, which issued the given alias',
  }),
}).annotate({
  description: 'Allows the assignment of an identifier or alias to a naming authority',
})

export type Alias = Schema.Schema.Type<typeof AliasSchema>

export const MetadataSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'Query identifier. Normally the default checksum for a given service',
        jsonSchemaExamples: ['6681ac2f62509cfc220d78751b8dc524'],
      }),
      md5: Schema.String.annotate({
        description: 'MD5 checksum of the reference sequence',
        jsonSchemaExamples: ['6681ac2f62509cfc220d78751b8dc524'],
      }),
      trunc512: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Truncated, to 48 characters, SHA-512 checksum of the reference sequence encoded as a HEX string. No longer a preferred serialisation of the SHA-512',
          jsonSchemaExamples: ['959cb1883fc1ca9ae1394ceb475a356ead1ecceff5824ae7'],
        }),
      ),
      ga4gh: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A ga4gh identifier used to identify the sequence. This is a   [base64url](defined in RFC4648 §5) representation of the 1st 24 bytes from a SHA-512 digest of normalised sequence. This is the preferred method of  representing the SHA-512 sequence digest.',
          jsonSchemaExamples: ['ga4gh:SQ.aKF498dAxcJAqme6QYQ7EZ07-fiw8Kw2'],
        }),
      ),
      length: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'An decimal integer of the length of the reference sequence' }),
      aliases: Schema.Array(AliasSchema),
    }),
  ),
}).annotate({ description: 'Holds information about a sequence checksum' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const RefgetServiceInfoSchema = Schema.Struct({
  ...Schema.Struct({
    id: Schema.String.annotate({
      description:
        'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
      jsonSchemaExamples: ['org.ga4gh.myservice'],
    }),
    name: Schema.String.annotate({
      description: 'Name of this service. Should be human readable.',
      jsonSchemaExamples: ['My project'],
    }),
    type: Schema.Struct({
      group: Schema.String.annotate({
        description:
          "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
        jsonSchemaExamples: ['org.ga4gh'],
      }),
      artifact: Schema.String.annotate({
        description:
          'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
        jsonSchemaExamples: ['beacon'],
      }),
      version: Schema.String.annotate({
        description:
          'Version of the API or specification. GA4GH specifications use semantic versioning.',
        jsonSchemaExamples: ['1.0.0'],
      }),
    }).annotate({ description: 'Type of a GA4GH service' }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Description of the service. Should be human readable and provide information about the service.',
        jsonSchemaExamples: ['This service provides...'],
      }),
    ),
    organization: Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name of the organization responsible for the service',
        jsonSchemaExamples: ['My organization'],
      }),
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'URL of the website of the organization (RFC 3986 format)',
        jsonSchemaExamples: ['https://example.com'],
      }),
    }).annotate({ description: 'Organization providing the service' }),
    location: Schema.optionalKey(
      Schema.Struct({
        type: Schema.Literal('Feature').annotate({
          description: 'The type of the GeoJSON object which must be `Feature`.',
        }),
        geometry: Schema.Struct({
          type: Schema.Literal('Point').annotate({
            description:
              'The type of the GeoJSON geometry which must be `Point` for the context of this service.',
          }),
          coordinates: Schema.Array(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          )
            .check(Schema.isMinLength(2), Schema.isMaxLength(3))
            .annotate({
              description:
                'An array of 2 (North/latitude, East/longitude) or 3 (North, East, elevation) ordered values (DCMI point scheme).',
              jsonSchemaExamples: [
                [47.37, 8.55],
                [45.97249611, 7.65499738, 4478],
                [-33.958287, 18.459974],
              ],
            }),
        }).annotate({
          description:
            'The geographic point object uses the default units from the [DCMI point scheme](https://www.dublincore.org/specifications/dublin-core/dcmi-point/) and avoids optional representation in non-standard units.',
        }),
        properties: Schema.Struct({
          label: Schema.String.annotate({
            jsonSchemaExamples: [
              'Gainesville, United States of America',
              'Zurich, Switzerland',
              'Str Marasesti 5, 300077 Timisoara, Romania',
              'Matterhorn',
            ],
          }),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional name of the city the point location maps to. It should be considered secondary to the location values in interpreting the geographic location.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional name of the country the location maps to, for checks and procedural convenience (see notes for `city`).',
              jsonSchemaExamples: ['Korea, Republic of', 'Rwanda', 'Switzerland'],
            }),
          ),
          ISO3166alpha3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) code of the country the location maps to.',
              jsonSchemaExamples: ['KOR', 'RWA', 'CHE'],
            }),
          ),
        }).annotate({
          description:
            'As an instance of the GeoJSON `properties` object. The parameters provide additional information for the interpretation of the location. Note: the GeoJSON standard does not provide specifications for the content of its `properties` object.',
        }),
      }).annotate({
        description:
          "Geographic location of the service, either representing the organization's head node or the location of the service, as an instance of a GeoJSON `feature`.\n\n **Provenance**: [IETF GeoJSON specification](https://tools.ietf.org/html/rfc7946)",
      }),
    ),
    contactUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
        jsonSchemaExamples: ['mailto:support@example.com'],
      }),
    ),
    documentationUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
        jsonSchemaExamples: ['https://docs.myservice.example.com'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
        jsonSchemaExamples: ['2019-06-04T12:58:19Z'],
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
        jsonSchemaExamples: ['2019-06-04T12:58:19Z'],
      }),
    ),
    environment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
        jsonSchemaExamples: ['test'],
      }),
    ),
    version: Schema.String.annotate({
      description:
        'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
      jsonSchemaExamples: ['1.0.0'],
    }),
  }).annotate({ description: 'GA4GH service' }).fields,
  ...Schema.Struct({
    refget: Schema.Struct({
      circular_supported: Schema.Boolean.annotate({
        description: 'Indicates if the service supports circular location queries',
      }),
      subsequence_limit: Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ).annotate({
          description:
            'Maximum length of sequence which may be requested using start and/or end query parameters',
        }),
      ),
      algorithms: Schema.Array(
        Schema.String.annotate({
          description: 'An array of strings listing the digest algorithms that are supported',
          jsonSchemaExamples: [['md5', 'ga4gh']],
        }),
      ),
      identifier_types: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'An array of strings listing the type of name space that are supported',
            jsonSchemaExamples: [['insdc', 'refseq', 'ensembl']],
          }),
        ),
      ),
    }),
  }).annotate({ description: 'Extended capabilities of refget service-info response object' })
    .fields,
})

export type RefgetServiceInfo = Schema.Schema.Type<typeof RefgetServiceInfoSchema>

export const BadFormatResponse = {
  description: 'The requested data format is not supported by the endpoint',
}
export const NotFoundResponse = { description: 'The requested resource was not found' }

export const getSequenceServiceInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RefgetServiceInfoSchema),
})

export const getSequenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('6681ac2f62509cfc220d78751b8dc524')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      end: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ range: Schema.optionalKey(Schema.String) })),
})

export const getSequenceIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('6681ac2f62509cfc220d78751b8dc524')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetadataSchema),
})
