import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AliasSchema = type({
  alias: type('string').describe('Free text alias for a given sequence'),
  naming_authority: type('string').describe('Name of the authority, which issued the given alias'),
}).describe('Allows the assignment of an identifier or alias to a naming authority')

export type Alias = typeof AliasSchema.infer

export const MetadataSchema = type({
  'metadata?': type({
    id: type('string').describe(
      'Query identifier. Normally the default checksum for a given service',
    ),
    md5: type('string').describe('MD5 checksum of the reference sequence'),
    'trunc512?': type('string').describe(
      'Truncated, to 48 characters, SHA-512 checksum of the reference sequence encoded as a HEX string. No longer a preferred serialisation of the SHA-512',
    ),
    'ga4gh?': type('string').describe(
      'A ga4gh identifier used to identify the sequence. This is a   [base64url](defined in RFC4648 §5) representation of the 1st 24 bytes from a SHA-512 digest of normalised sequence. This is the preferred method of  representing the SHA-512 sequence digest.',
    ),
    length: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('An decimal integer of the length of the reference sequence'),
    aliases: type(AliasSchema).array(),
  }),
}).describe('Holds information about a sequence checksum')

export type Metadata = typeof MetadataSchema.infer

export const RefgetServiceInfoSchema = type(
  type({
    id: type('string').describe(
      'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
    ),
    name: type('string').describe('Name of this service. Should be human readable.'),
    type: type({
      group: type('string').describe(
        "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
      ),
      artifact: type('string').describe(
        'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
      ),
      version: type('string').describe(
        'Version of the API or specification. GA4GH specifications use semantic versioning.',
      ),
    }).describe('Type of a GA4GH service'),
    'description?': type('string').describe(
      'Description of the service. Should be human readable and provide information about the service.',
    ),
    organization: type({
      name: type('string').describe('Name of the organization responsible for the service'),
      url: type('string.url').describe('URL of the website of the organization (RFC 3986 format)'),
    }).describe('Organization providing the service'),
    'location?': type({
      type: type("'Feature'").describe('The type of the GeoJSON object which must be `Feature`.'),
      geometry: type({
        type: type("'Point'").describe(
          'The type of the GeoJSON geometry which must be `Point` for the context of this service.',
        ),
        coordinates: type(
          type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).array(),
        )
          .and(type('2 <= unknown[] <= 3'))
          .describe(
            'An array of 2 (North/latitude, East/longitude) or 3 (North, East, elevation) ordered values (DCMI point scheme).',
          ),
      }).describe(
        'The geographic point object uses the default units from the [DCMI point scheme](https://www.dublincore.org/specifications/dublin-core/dcmi-point/) and avoids optional representation in non-standard units.',
      ),
      properties: type({
        label: 'string',
        'city?': type('string').describe(
          'The optional name of the city the point location maps to. It should be considered secondary to the location values in interpreting the geographic location.',
        ),
        'country?': type('string').describe(
          'The optional name of the country the location maps to, for checks and procedural convenience (see notes for `city`).',
        ),
        'ISO3166alpha3?': type('string').describe(
          'The optional [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) code of the country the location maps to.',
        ),
        '+': 'delete',
      }).describe(
        'As an instance of the GeoJSON `properties` object. The parameters provide additional information for the interpretation of the location. Note: the GeoJSON standard does not provide specifications for the content of its `properties` object.',
      ),
    }).describe(
      "Geographic location of the service, either representing the organization's head node or the location of the service, as an instance of a GeoJSON `feature`.\n\n **Provenance**: [IETF GeoJSON specification](https://tools.ietf.org/html/rfc7946)",
    ),
    'contactUrl?': type('string.url').describe(
      'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
    ),
    'documentationUrl?': type('string.url').describe(
      'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
    ),
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
    ),
    'updatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp describing when the service was last updated (RFC 3339 format)'),
    'environment?': type('string').describe(
      'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
    ),
    version: type('string').describe(
      'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
    ),
  }).describe('GA4GH service'),
).and(
  type({
    refget: type({
      circular_supported: type('boolean').describe(
        'Indicates if the service supports circular location queries',
      ),
      'subsequence_limit?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe(
          'Maximum length of sequence which may be requested using start and/or end query parameters',
        ),
      algorithms: type(
        type('string').describe(
          'An array of strings listing the digest algorithms that are supported',
        ),
      ).array(),
      'identifier_types?': type(
        type('string').describe(
          'An array of strings listing the type of name space that are supported',
        ),
      ).array(),
    }),
  }).describe('Extended capabilities of refget service-info response object'),
)

export type RefgetServiceInfo = typeof RefgetServiceInfoSchema.infer

export const BadFormatResponse = {
  description: 'The requested data format is not supported by the endpoint',
}
export const NotFoundResponse = { description: 'The requested resource was not found' }

export const getSequenceServiceInfoHandler = defineHandler({
  response: { '~standard': RefgetServiceInfoSchema['~standard'] },
})

export const getSequenceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'range?': 'string' })['~standard'] },
})

export const getSequenceIdMetadataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MetadataSchema['~standard'] },
})
