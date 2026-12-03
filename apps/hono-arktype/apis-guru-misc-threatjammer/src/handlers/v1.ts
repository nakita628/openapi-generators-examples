import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BodyAssessIpSetCsvV1AssessIpCsvPostSchema,
  BodyAssessIpSetCsvV1GeoCsvPostSchema,
  BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema,
  BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema,
  BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
  BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
  BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
  BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
  BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema,
  BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema,
  BodyDeleteTokenV1OriginTokenDeleteSchema,
  BodyDisableOriginTokenV1OriginTokenDisablePutSchema,
  BodyEnableOriginTokenV1OriginTokenEnablePutSchema,
  BodyParseUserAgentsCsvV1UaCsvPostSchema,
  BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema,
  BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema,
  BodyQueryOriginStatusV1OriginStatusPostSchema,
  BodyQueryOriginTokenInfoV1OriginTokenPostSchema,
  BodyUpdateConfigurationOriginV1OriginPutSchema,
  BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema,
  BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
  BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
  BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema,
  OriginTokenInputSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/allowlist/private',
    sValidator('json', BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/private/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/private/all/:resource_type',
    sValidator(
      'param',
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/ip/:address',
    sValidator('param', type({ address: 'string.ip.v4 | string.ip.v6' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    sValidator('json', BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    sValidator(
      'json',
      BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/origin',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    sValidator(
      'json',
      BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/public/all/:resource_type',
    sValidator(
      'param',
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/ip/:address',
    sValidator('param', type({ address: 'string.ip.v4 | string.ip.v6' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/public/owned/:resource_type',
    sValidator(
      'param',
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/:allowlist_id',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    sValidator('json', BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/public/:allowlist_id',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id/origin',
    sValidator('param', type({ allowlist_id: 'string.uuid' })),
    sValidator(
      'json',
      BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/ip/:ip_address', sValidator('param', type({ ip_address: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/asn/prefix',
    sValidator('json', BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/registry/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asn/registry/:code',
    sValidator(
      'param',
      type({ code: "'iana' | 'arin' | 'ripencc' | 'afrinic' | 'apnic' | 'lacnic'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/status/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asn/status/:code',
    sValidator('param', type({ code: "'assigned' | 'reserved' | 'available' | 'allocated'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number',
    sValidator(
      'param',
      type({
        number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number/prefixes',
    sValidator(
      'param',
      type({
        number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip',
    sValidator(
      'json',
      type('string[]')
        .and(type('1 <= unknown[] <= 500'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip/csv',
    sValidator(
      'query',
      type({
        'strict_parse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          ),
      }),
    ),
    sValidator('form', BodyAssessIpSetCsvV1AssessIpCsvPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/assess/ip/:ip_address', sValidator('param', type({ ip_address: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/datacenter/ip/:ip_address',
    sValidator('param', type({ ip_address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datacenter/prefix',
    sValidator('json', BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id',
    sValidator('param', type({ datacenter_id: type('string').and(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id/prefixes',
    sValidator('param', type({ datacenter_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/dataset/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/dataset/ip/:name',
    sValidator('param', type({ name: type('string').and(/^([A-Z0-9\_]+)$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/denylist/private',
    sValidator('json', BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/private/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/private/all/:resource_type',
    sValidator(
      'param',
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/ip/:address',
    sValidator('param', type({ address: 'string.ip.v4 | string.ip.v6' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    sValidator('json', BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id/content',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/content',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    sValidator(
      'json',
      BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id/content',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/origin',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    sValidator(
      'json',
      BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/public/all/:resource_type',
    sValidator(
      'param',
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/ip/:address',
    sValidator('param', type({ address: 'string.ip.v4 | string.ip.v6' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/public/owned/:resource_type',
    sValidator(
      'param',
      type({
        resource_type: "'cidr' | 'country' | 'continent' | 'as' | 'datacenter' | 'useragent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/:denylist_id',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    sValidator('json', BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/public/:denylist_id',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id/origin',
    sValidator('param', type({ denylist_id: 'string.uuid' })),
    sValidator(
      'json',
      BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/reported/ip',
    sValidator(
      'query',
      type({
        'dataset?': type('string')
          .and(/^([A-Z0-9\_]+)$/)
          .describe(
            'The dataset list type to filter for. Must be uppercase, numbers and underscore',
          ),
        'reported_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
          ),
        'reported_after?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
          ),
        'expires_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
          ),
        'expires_after?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
          ),
        'greater_than?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
          ),
        'less_than?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
          ),
        'ip_protocol_version?': type("'ALL' | 'IPV4' | 'IPV6'").describe(
          'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
        ),
        'output_format?': type("'JSON' | 'CSV' | 'AWS-WAF'").describe(
          'The output format of the datasets.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/denylist/reported/ip/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/reported/ip/:ip_address',
    sValidator('param', type({ ip_address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/reported/ip/:ip_address',
    sValidator('param', type({ ip_address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo',
    sValidator(
      'json',
      type('string[]')
        .and(type('1 <= unknown[] <= 500'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo/csv',
    sValidator(
      'query',
      type({
        'strict_parse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          ),
      }),
    ),
    sValidator('form', BodyAssessIpSetCsvV1GeoCsvPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/geo/:ip_address', sValidator('param', type({ ip_address: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/log/ip/id/:logchange_id',
    sValidator(
      'param',
      type({
        logchange_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/:ip_address',
    sValidator(
      'param',
      type({ ip_address: type('string').describe('The IPv4 or IPv6 address to asses the risk') }),
    ),
    sValidator(
      'query',
      type({
        'dataset?': type('string')
          .and(/^([A-Z0-9\_]+)$/)
          .describe('The name of the dataset to restrict the query'),
        'logged_after?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin',
    sValidator('query', type({ query: type('string').describe('The origin site to query') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/origin', sValidator('json', BodyUpdateConfigurationOriginV1OriginPutSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/addresses',
    sValidator(
      'query',
      type({
        query: type('string').describe('The origin site to query'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The page to be returned'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The number of items per page'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/client/analysis',
    sValidator(
      'query',
      type({
        query: type('string').describe('The origin site to query'),
        interval: type("'HOURLY'").describe('The data inteval to aggregate the result dataset'),
        from_timestamp: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          ),
        'to_timestamp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/cookies',
    sValidator(
      'query',
      type({
        query: type('string').describe('The origin site to query'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The page to be returned'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The number of items per page'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/scripts',
    sValidator('query', type({ query: type('string').describe('The origin site to query') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin/status',
    sValidator('query', type({ query: type('string').describe('The origin site to query') })),
    sValidator('json', BodyQueryOriginStatusV1OriginStatusPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/status/detail/:status_id',
    sValidator(
      'param',
      type({
        status_id: type("'pass' | 'block' | 'challenge' | 'bypass' | 'ignore'").describe(
          'The status id to query the details',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/status/details', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/traffic/analysis',
    sValidator(
      'query',
      type({
        query: type('string').describe('The origin site to query'),
        interval: type("'HOURLY'").describe('The data inteval to aggregate the result dataset'),
        from_timestamp: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          ),
        'to_timestamp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin_token',
    sValidator('json', BodyQueryOriginTokenInfoV1OriginTokenPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/origin_token',
    sValidator('json', BodyDeleteTokenV1OriginTokenDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin_token/all', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/origin_token/disable',
    sValidator('json', BodyDisableOriginTokenV1OriginTokenDisablePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/origin_token/enable',
    sValidator('json', BodyEnableOriginTokenV1OriginTokenEnablePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/origin_token/new', sValidator('json', OriginTokenInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/source/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/source/ip/:source',
    sValidator('param', type({ source: type('string').and(/^([A-Z0-9\_]+)$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source/ip/:source/range/:time_range',
    sValidator(
      'param',
      type({
        source: type('string').and(/^([A-Z0-9\_]+)$/),
        time_range: "'1H' | '6H' | '12H' | '1D' | '7D' | '30D' | '90D' | '180D' | '365D'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/token', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/token/activity',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The page to be returned'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The number of items per page'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ua',
    sValidator(
      'json',
      type('string[]')
        .and(type('1 <= unknown[] <= 100'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/ua/csv', sValidator('form', BodyParseUserAgentsCsvV1UaCsvPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ua/device/:code',
    sValidator('param', type({ code: type('string').and(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/family/:code',
    sValidator('param', type({ code: type('string').and(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/os/:code',
    sValidator('param', type({ code: type('string').and(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/type/:code',
    sValidator('param', type({ code: type('string').and(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/vendor/:code',
    sValidator('param', type({ code: type('string').and(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/:user_agent_urlencoded',
    sValidator('param', type({ user_agent_urlencoded: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
