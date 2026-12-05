import { Type, type Static } from 'typebox'

export const AliasSchema = Type.Object(
  {
    alias: Type.String({ description: 'Free text alias for a given sequence', examples: ['chr1'] }),
    naming_authority: Type.String({
      description: 'Name of the authority, which issued the given alias',
    }),
  },
  {
    ref: 'Alias',
    description: 'Allows the assignment of an identifier or alias to a naming authority',
  },
)

export type Alias = Static<typeof AliasSchema>

export const MetadataSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({
        id: Type.String({
          description: 'Query identifier. Normally the default checksum for a given service',
          examples: ['6681ac2f62509cfc220d78751b8dc524'],
        }),
        md5: Type.String({
          description: 'MD5 checksum of the reference sequence',
          examples: ['6681ac2f62509cfc220d78751b8dc524'],
        }),
        trunc512: Type.Optional(
          Type.String({
            description:
              'Truncated, to 48 characters, SHA-512 checksum of the reference sequence encoded as a HEX string. No longer a preferred serialisation of the SHA-512',
            examples: ['959cb1883fc1ca9ae1394ceb475a356ead1ecceff5824ae7'],
          }),
        ),
        ga4gh: Type.Optional(
          Type.String({
            description:
              'A ga4gh identifier used to identify the sequence. This is a   [base64url](defined in RFC4648 §5) representation of the 1st 24 bytes from a SHA-512 digest of normalised sequence. This is the preferred method of  representing the SHA-512 sequence digest.',
            examples: ['ga4gh:SQ.aKF498dAxcJAqme6QYQ7EZ07-fiw8Kw2'],
          }),
        ),
        length: Type.Integer({
          description: 'An decimal integer of the length of the reference sequence',
        }),
        aliases: Type.Array(AliasSchema),
      }),
    ),
  },
  { ref: 'Metadata', description: 'Holds information about a sequence checksum' },
)

export type Metadata = Static<typeof MetadataSchema>

export const RefgetServiceInfoSchema = Type.Intersect(
  [
    Type.Object(
      {
        id: Type.String({
          description:
            'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
          examples: ['org.ga4gh.myservice'],
        }),
        name: Type.String({
          description: 'Name of this service. Should be human readable.',
          examples: ['My project'],
        }),
        type: Type.Object(
          {
            group: Type.String({
              description:
                "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
              examples: ['org.ga4gh'],
            }),
            artifact: Type.String({
              description:
                'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
              examples: ['beacon'],
            }),
            version: Type.String({
              description:
                'Version of the API or specification. GA4GH specifications use semantic versioning.',
              examples: ['1.0.0'],
            }),
          },
          { description: 'Type of a GA4GH service' },
        ),
        description: Type.Optional(
          Type.String({
            description:
              'Description of the service. Should be human readable and provide information about the service.',
            examples: ['This service provides...'],
          }),
        ),
        organization: Type.Object(
          {
            name: Type.String({
              description: 'Name of the organization responsible for the service',
              examples: ['My organization'],
            }),
            url: Type.String({
              format: 'uri',
              description: 'URL of the website of the organization (RFC 3986 format)',
              examples: ['https://example.com'],
            }),
          },
          { description: 'Organization providing the service' },
        ),
        location: Type.Optional(
          Type.Object(
            {
              type: Type.Literal('Feature', {
                description: 'The type of the GeoJSON object which must be `Feature`.',
              }),
              geometry: Type.Object(
                {
                  type: Type.Literal('Point', {
                    description:
                      'The type of the GeoJSON geometry which must be `Point` for the context of this service.',
                  }),
                  coordinates: Type.Array(
                    Type.Number({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    {
                      minItems: 2,
                      maxItems: 3,
                      description:
                        'An array of 2 (North/latitude, East/longitude) or 3 (North, East, elevation) ordered values (DCMI point scheme).',
                      examples: [
                        [47.37, 8.55],
                        [45.97249611, 7.65499738, 4478],
                        [-33.958287, 18.459974],
                      ],
                    },
                  ),
                },
                {
                  description:
                    'The geographic point object uses the default units from the [DCMI point scheme](https://www.dublincore.org/specifications/dublin-core/dcmi-point/) and avoids optional representation in non-standard units.',
                },
              ),
              properties: Type.Object(
                {
                  label: Type.String({
                    examples: [
                      'Gainesville, United States of America',
                      'Zurich, Switzerland',
                      'Str Marasesti 5, 300077 Timisoara, Romania',
                      'Matterhorn',
                    ],
                  }),
                  city: Type.Optional(
                    Type.String({
                      description:
                        'The optional name of the city the point location maps to. It should be considered secondary to the location values in interpreting the geographic location.',
                    }),
                  ),
                  country: Type.Optional(
                    Type.String({
                      description:
                        'The optional name of the country the location maps to, for checks and procedural convenience (see notes for `city`).',
                      examples: ['Korea, Republic of', 'Rwanda', 'Switzerland'],
                    }),
                  ),
                  ISO3166alpha3: Type.Optional(
                    Type.String({
                      description:
                        'The optional [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) code of the country the location maps to.',
                      examples: ['KOR', 'RWA', 'CHE'],
                    }),
                  ),
                },
                {
                  description:
                    'As an instance of the GeoJSON `properties` object. The parameters provide additional information for the interpretation of the location. Note: the GeoJSON standard does not provide specifications for the content of its `properties` object.',
                },
              ),
            },
            {
              description:
                "Geographic location of the service, either representing the organization's head node or the location of the service, as an instance of a GeoJSON `feature`.\n\n **Provenance**: [IETF GeoJSON specification](https://tools.ietf.org/html/rfc7946)",
            },
          ),
        ),
        contactUrl: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
            examples: ['mailto:support@example.com'],
          }),
        ),
        documentationUrl: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
            examples: ['https://docs.myservice.example.com'],
          }),
        ),
        createdAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
            examples: ['2019-06-04T12:58:19Z'],
          }),
        ),
        updatedAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
            examples: ['2019-06-04T12:58:19Z'],
          }),
        ),
        environment: Type.Optional(
          Type.String({
            description:
              'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
            examples: ['test'],
          }),
        ),
        version: Type.String({
          description:
            'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
          examples: ['1.0.0'],
        }),
      },
      { description: 'GA4GH service' },
    ),
    Type.Object(
      {
        refget: Type.Object({
          circular_supported: Type.Boolean({
            description: 'Indicates if the service supports circular location queries',
          }),
          subsequence_limit: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'Maximum length of sequence which may be requested using start and/or end query parameters',
              }),
              Type.Null(),
            ]),
          ),
          algorithms: Type.Array(
            Type.String({
              description: 'An array of strings listing the digest algorithms that are supported',
              examples: [['md5', 'ga4gh']],
            }),
          ),
          identifier_types: Type.Optional(
            Type.Array(
              Type.String({
                description:
                  'An array of strings listing the type of name space that are supported',
                examples: [['insdc', 'refseq', 'ensembl']],
              }),
            ),
          ),
        }),
      },
      { description: 'Extended capabilities of refget service-info response object' },
    ),
  ],
  { ref: 'RefgetServiceInfo' },
)

export type RefgetServiceInfo = Static<typeof RefgetServiceInfoSchema>

export const BadFormatResponse = {
  description: 'The requested data format is not supported by the endpoint',
}
export const NotFoundResponse = { description: 'The requested resource was not found' }
