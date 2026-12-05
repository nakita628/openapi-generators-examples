import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AliasSchema = v.pipe(
  v.object({
    alias: v.pipe(
      v.string(),
      v.description('Free text alias for a given sequence'),
      v.metadata({ examples: ['chr1'] }),
    ),
    naming_authority: v.pipe(
      v.string(),
      v.description('Name of the authority, which issued the given alias'),
    ),
  }),
  v.description('Allows the assignment of an identifier or alias to a naming authority'),
)

export type Alias = v.InferOutput<typeof AliasSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.object({
        id: v.pipe(
          v.string(),
          v.description('Query identifier. Normally the default checksum for a given service'),
          v.metadata({ examples: ['6681ac2f62509cfc220d78751b8dc524'] }),
        ),
        md5: v.pipe(
          v.string(),
          v.description('MD5 checksum of the reference sequence'),
          v.metadata({ examples: ['6681ac2f62509cfc220d78751b8dc524'] }),
        ),
        trunc512: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Truncated, to 48 characters, SHA-512 checksum of the reference sequence encoded as a HEX string. No longer a preferred serialisation of the SHA-512',
            ),
            v.metadata({ examples: ['959cb1883fc1ca9ae1394ceb475a356ead1ecceff5824ae7'] }),
          ),
        ),
        ga4gh: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A ga4gh identifier used to identify the sequence. This is a   [base64url](defined in RFC4648 §5) representation of the 1st 24 bytes from a SHA-512 digest of normalised sequence. This is the preferred method of  representing the SHA-512 sequence digest.',
            ),
            v.metadata({ examples: ['ga4gh:SQ.aKF498dAxcJAqme6QYQ7EZ07-fiw8Kw2'] }),
          ),
        ),
        length: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('An decimal integer of the length of the reference sequence'),
        ),
        aliases: v.array(AliasSchema),
      }),
    }),
  ),
  v.description('Holds information about a sequence checksum'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const RefgetServiceInfoSchema = v.intersect([
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
        ),
        v.metadata({ examples: ['org.ga4gh.myservice'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of this service. Should be human readable.'),
        v.metadata({ examples: ['My project'] }),
      ),
      type: v.pipe(
        v.object({
          group: v.pipe(
            v.string(),
            v.description(
              "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
            ),
            v.metadata({ examples: ['org.ga4gh'] }),
          ),
          artifact: v.pipe(
            v.string(),
            v.description(
              'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
            ),
            v.metadata({ examples: ['beacon'] }),
          ),
          version: v.pipe(
            v.string(),
            v.description(
              'Version of the API or specification. GA4GH specifications use semantic versioning.',
            ),
            v.metadata({ examples: ['1.0.0'] }),
          ),
        }),
        v.description('Type of a GA4GH service'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Description of the service. Should be human readable and provide information about the service.',
          ),
          v.metadata({ examples: ['This service provides...'] }),
        ),
      ),
      organization: v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the organization responsible for the service'),
            v.metadata({ examples: ['My organization'] }),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the website of the organization (RFC 3986 format)'),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        }),
        v.description('Organization providing the service'),
      ),
      location: v.optional(
        v.pipe(
          v.object({
            type: v.pipe(
              v.literal('Feature'),
              v.description('The type of the GeoJSON object which must be `Feature`.'),
            ),
            geometry: v.pipe(
              v.object({
                type: v.pipe(
                  v.literal('Point'),
                  v.description(
                    'The type of the GeoJSON geometry which must be `Point` for the context of this service.',
                  ),
                ),
                coordinates: v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    ),
                    v.minLength(2),
                    v.maxLength(3),
                  ),
                  v.description(
                    'An array of 2 (North/latitude, East/longitude) or 3 (North, East, elevation) ordered values (DCMI point scheme).',
                  ),
                  v.metadata({
                    examples: [
                      [47.37, 8.55],
                      [45.97249611, 7.65499738, 4478],
                      [-33.958287, 18.459974],
                    ],
                  }),
                ),
              }),
              v.description(
                'The geographic point object uses the default units from the [DCMI point scheme](https://www.dublincore.org/specifications/dublin-core/dcmi-point/) and avoids optional representation in non-standard units.',
              ),
            ),
            properties: v.pipe(
              v.looseObject({
                label: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Gainesville, United States of America',
                      'Zurich, Switzerland',
                      'Str Marasesti 5, 300077 Timisoara, Romania',
                      'Matterhorn',
                    ],
                  }),
                ),
                city: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The optional name of the city the point location maps to. It should be considered secondary to the location values in interpreting the geographic location.',
                    ),
                  ),
                ),
                country: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The optional name of the country the location maps to, for checks and procedural convenience (see notes for `city`).',
                    ),
                    v.metadata({ examples: ['Korea, Republic of', 'Rwanda', 'Switzerland'] }),
                  ),
                ),
                ISO3166alpha3: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The optional [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) code of the country the location maps to.',
                    ),
                    v.metadata({ examples: ['KOR', 'RWA', 'CHE'] }),
                  ),
                ),
              }),
              v.description(
                'As an instance of the GeoJSON `properties` object. The parameters provide additional information for the interpretation of the location. Note: the GeoJSON standard does not provide specifications for the content of its `properties` object.',
              ),
            ),
          }),
          v.description(
            "Geographic location of the service, either representing the organization's head node or the location of the service, as an instance of a GeoJSON `feature`.\n\n **Provenance**: [IETF GeoJSON specification](https://tools.ietf.org/html/rfc7946)",
          ),
        ),
      ),
      contactUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
          ),
          v.metadata({ examples: ['mailto:support@example.com'] }),
        ),
      ),
      documentationUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
          ),
          v.metadata({ examples: ['https://docs.myservice.example.com'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
          ),
          v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp describing when the service was last updated (RFC 3339 format)'),
          v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
          ),
          v.metadata({ examples: ['test'] }),
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
        ),
        v.metadata({ examples: ['1.0.0'] }),
      ),
    }),
    v.description('GA4GH service'),
  ),
  v.pipe(
    v.object({
      refget: v.object({
        circular_supported: v.pipe(
          v.boolean(),
          v.description('Indicates if the service supports circular location queries'),
        ),
        subsequence_limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'Maximum length of sequence which may be requested using start and/or end query parameters',
            ),
          ),
        ),
        algorithms: v.array(
          v.pipe(
            v.string(),
            v.description('An array of strings listing the digest algorithms that are supported'),
            v.metadata({ examples: [['md5', 'ga4gh']] }),
          ),
        ),
        identifier_types: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'An array of strings listing the type of name space that are supported',
              ),
              v.metadata({ examples: [['insdc', 'refseq', 'ensembl']] }),
            ),
          ),
        ),
      }),
    }),
    v.description('Extended capabilities of refget service-info response object'),
  ),
])

export type RefgetServiceInfo = v.InferOutput<typeof RefgetServiceInfoSchema>

export const BadFormatResponse = {
  description: 'The requested data format is not supported by the endpoint',
}
export const NotFoundResponse = { description: 'The requested resource was not found' }

export const getSequenceServiceInfoHandler = defineHandler({ response: RefgetServiceInfoSchema })

export const getSequenceIdHandler = defineHandler({
  param: v.object({ id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524') }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      end: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  ),
  header: v.partial(v.object({ range: v.string() })),
})

export const getSequenceIdMetadataHandler = defineHandler({
  param: v.object({ id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524') }),
  response: MetadataSchema,
})
