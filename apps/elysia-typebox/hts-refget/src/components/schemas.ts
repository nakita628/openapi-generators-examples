import { t } from 'elysia'

export const AliasSchema = t.Object(
  {
    alias: t.String({ example: 'chr1', description: 'Free text alias for a given sequence' }),
    naming_authority: t.String({
      description: 'Name of the authority, which issued the given alias',
    }),
  },
  { description: 'Allows the assignment of an identifier or alias to a naming authority' },
)

export const MetadataSchema = t.Object(
  {
    metadata: t.Optional(
      t.Object({
        id: t.String({
          example: '6681ac2f62509cfc220d78751b8dc524',
          description: 'Query identifier. Normally the default checksum for a given service',
        }),
        md5: t.String({
          example: '6681ac2f62509cfc220d78751b8dc524',
          description: 'MD5 checksum of the reference sequence',
        }),
        trunc512: t.Optional(
          t.String({
            example: '959cb1883fc1ca9ae1394ceb475a356ead1ecceff5824ae7',
            description:
              'Truncated, to 48 characters, SHA-512 checksum of the reference sequence encoded as a HEX string. No longer a preferred serialisation of the SHA-512',
          }),
        ),
        ga4gh: t.Optional(
          t.String({
            example: 'ga4gh:SQ.aKF498dAxcJAqme6QYQ7EZ07-fiw8Kw2',
            description:
              'A ga4gh identifier used to identify the sequence. This is a   [base64url](defined in RFC4648 §5) representation of the 1st 24 bytes from a SHA-512 digest of normalised sequence. This is the preferred method of  representing the SHA-512 sequence digest.',
          }),
        ),
        length: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'An decimal integer of the length of the reference sequence',
        }),
        aliases: t.Array(AliasSchema),
      }),
    ),
  },
  { description: 'Holds information about a sequence checksum' },
)

export const RefgetServiceInfoSchema = t.Intersect([
  t.Object(
    {
      id: t.String({
        example: 'org.ga4gh.myservice',
        description:
          'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
      }),
      name: t.String({
        example: 'My project',
        description: 'Name of this service. Should be human readable.',
      }),
      type: t.Object(
        {
          group: t.String({
            example: 'org.ga4gh',
            description:
              "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
          }),
          artifact: t.String({
            example: 'beacon',
            description:
              'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
          }),
          version: t.String({
            example: '1.0.0',
            description:
              'Version of the API or specification. GA4GH specifications use semantic versioning.',
          }),
        },
        { description: 'Type of a GA4GH service' },
      ),
      description: t.Optional(
        t.String({
          example: 'This service provides...',
          description:
            'Description of the service. Should be human readable and provide information about the service.',
        }),
      ),
      organization: t.Object(
        {
          name: t.String({
            example: 'My organization',
            description: 'Name of the organization responsible for the service',
          }),
          url: t.String({
            format: 'uri',
            example: 'https://example.com',
            description: 'URL of the website of the organization (RFC 3986 format)',
          }),
        },
        { description: 'Organization providing the service' },
      ),
      location: t.Optional(
        t.Object(
          {
            type: t.Literal('Feature', {
              description: 'The type of the GeoJSON object which must be `Feature`.',
            }),
            geometry: t.Object(
              {
                type: t.Literal('Point', {
                  description:
                    'The type of the GeoJSON geometry which must be `Point` for the context of this service.',
                }),
                coordinates: t.Array(t.Number({ format: 'float' }), {
                  minItems: 2,
                  maxItems: 3,
                  examples: [
                    [47.37, 8.55],
                    [45.97249611, 7.65499738, 4478],
                    [-33.958287, 18.459974],
                  ],
                  description:
                    'An array of 2 (North/latitude, East/longitude) or 3 (North, East, elevation) ordered values (DCMI point scheme).',
                }),
              },
              {
                description:
                  'The geographic point object uses the default units from the [DCMI point scheme](https://www.dublincore.org/specifications/dublin-core/dcmi-point/) and avoids optional representation in non-standard units.',
              },
            ),
            properties: t.Object(
              {
                label: t.String({
                  examples: [
                    'Gainesville, United States of America',
                    'Zurich, Switzerland',
                    'Str Marasesti 5, 300077 Timisoara, Romania',
                    'Matterhorn',
                  ],
                }),
                city: t.Optional(
                  t.String({
                    description:
                      'The optional name of the city the point location maps to. It should be considered secondary to the location values in interpreting the geographic location.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    examples: ['Korea, Republic of', 'Rwanda', 'Switzerland'],
                    description:
                      'The optional name of the country the location maps to, for checks and procedural convenience (see notes for `city`).',
                  }),
                ),
                ISO3166alpha3: t.Optional(
                  t.String({
                    examples: ['KOR', 'RWA', 'CHE'],
                    description:
                      'The optional [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) code of the country the location maps to.',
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
      contactUrl: t.Optional(
        t.String({
          format: 'uri',
          example: 'mailto:support@example.com',
          description:
            'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
        }),
      ),
      documentationUrl: t.Optional(
        t.String({
          format: 'uri',
          example: 'https://docs.myservice.example.com',
          description:
            'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
        }),
      ),
      createdAt: t.Optional(
        t.Date({
          example: '2019-06-04T12:58:19Z',
          description:
            'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
        }),
      ),
      updatedAt: t.Optional(
        t.Date({
          example: '2019-06-04T12:58:19Z',
          description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
        }),
      ),
      environment: t.Optional(
        t.String({
          example: 'test',
          description:
            'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
        }),
      ),
      version: t.String({
        example: '1.0.0',
        description:
          'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
      }),
    },
    { description: 'GA4GH service' },
  ),
  t.Object(
    {
      refget: t.Object({
        circular_supported: t.Boolean({
          description: 'Indicates if the service supports circular location queries',
        }),
        subsequence_limit: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'Maximum length of sequence which may be requested using start and/or end query parameters',
            }),
            t.Null(),
          ]),
        ),
        algorithms: t.Array(
          t.String({
            example: ['md5', 'ga4gh'],
            description: 'An array of strings listing the digest algorithms that are supported',
          }),
        ),
        identifier_types: t.Optional(
          t.Array(
            t.String({
              example: ['insdc', 'refseq', 'ensembl'],
              description: 'An array of strings listing the type of name space that are supported',
            }),
          ),
        ),
      }),
    },
    { description: 'Extended capabilities of refget service-info response object' },
  ),
])
