import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/ip/:address',
    sValidator('param', z.object({ address: z.union([z.ipv4(), z.ipv6()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    sValidator('json', BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    sValidator(
      'json',
      BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/origin',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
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
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/ip/:address',
    sValidator('param', z.object({ address: z.union([z.ipv4(), z.ipv6()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/public/owned/:resource_type',
    sValidator(
      'param',
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/:allowlist_id',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    sValidator('json', BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/public/:allowlist_id',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id/origin',
    sValidator('param', z.object({ allowlist_id: z.uuid() })),
    sValidator(
      'json',
      BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/ip/:ip_address',
    sValidator('param', z.object({ ip_address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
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
      z.object({ code: z.enum(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/status/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asn/status/:code',
    sValidator(
      'param',
      z.object({ code: z.enum(['assigned', 'reserved', 'available', 'allocated']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number',
    sValidator(
      'param',
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number/prefixes',
    sValidator(
      'param',
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip',
    sValidator(
      'json',
      z
        .array(z.string())
        .min(1)
        .max(500)
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip/csv',
    sValidator(
      'query',
      z.object({
        strict_parse: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('form', BodyAssessIpSetCsvV1AssessIpCsvPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assess/ip/:ip_address',
    sValidator('param', z.object({ ip_address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/ip/:ip_address',
    sValidator('param', z.object({ ip_address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datacenter/prefix',
    sValidator('json', BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id',
    sValidator('param', z.object({ datacenter_id: z.string().regex(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id/prefixes',
    sValidator('param', z.object({ datacenter_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/dataset/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/dataset/ip/:name',
    sValidator('param', z.object({ name: z.string().regex(/^([A-Z0-9\_]+)$/) })),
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
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/ip/:address',
    sValidator('param', z.object({ address: z.union([z.ipv4(), z.ipv6()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    sValidator('json', BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id/content',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/content',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    sValidator(
      'json',
      BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id/content',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/origin',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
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
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/ip/:address',
    sValidator('param', z.object({ address: z.union([z.ipv4(), z.ipv6()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/public/owned/:resource_type',
    sValidator(
      'param',
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/:denylist_id',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    sValidator('json', BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/public/:denylist_id',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id/origin',
    sValidator('param', z.object({ denylist_id: z.uuid() })),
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
      z.object({
        dataset: z
          .string()
          .regex(/^([A-Z0-9\_]+)$/)
          .meta({
            description:
              'The dataset list type to filter for. Must be uppercase, numbers and underscore',
          })
          .exactOptional(),
        reported_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
          })
          .exactOptional(),
        reported_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
          })
          .exactOptional(),
        expires_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
          })
          .exactOptional(),
        expires_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
          })
          .exactOptional(),
        greater_than: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
          })
          .exactOptional(),
        less_than: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
          })
          .exactOptional(),
        ip_protocol_version: z
          .enum(['ALL', 'IPV4', 'IPV6'])
          .default('ALL')
          .meta({
            description:
              'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
          })
          .exactOptional(),
        output_format: z
          .enum(['JSON', 'CSV', 'AWS-WAF'])
          .default('JSON')
          .meta({ description: 'The output format of the datasets.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/denylist/reported/ip/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/reported/ip/:ip_address',
    sValidator('param', z.object({ ip_address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/reported/ip/:ip_address',
    sValidator('param', z.object({ ip_address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo',
    sValidator(
      'json',
      z
        .array(z.string())
        .min(1)
        .max(500)
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo/csv',
    sValidator(
      'query',
      z.object({
        strict_parse: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('form', BodyAssessIpSetCsvV1GeoCsvPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/geo/:ip_address', sValidator('param', z.object({ ip_address: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/log/ip/id/:logchange_id',
    sValidator(
      'param',
      z.object({
        logchange_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/:ip_address',
    sValidator(
      'param',
      z.object({
        ip_address: z.string().meta({ description: 'The IPv4 or IPv6 address to asses the risk' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        dataset: z
          .string()
          .regex(/^([A-Z0-9\_]+)$/)
          .meta({ description: 'The name of the dataset to restrict the query' })
          .exactOptional(),
        logged_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin',
    sValidator(
      'query',
      z.object({ query: z.string().meta({ description: 'The origin site to query' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/origin', sValidator('json', BodyUpdateConfigurationOriginV1OriginPutSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/addresses',
    sValidator(
      'query',
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ description: 'The page to be returned' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({ description: 'The number of items per page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/client/analysis',
    sValidator(
      'query',
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        interval: z
          .literal('HOURLY')
          .meta({ description: 'The data inteval to aggregate the result dataset' }),
        from_timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          }),
        to_timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/cookies',
    sValidator(
      'query',
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ description: 'The page to be returned' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({ description: 'The number of items per page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/scripts',
    sValidator(
      'query',
      z.object({ query: z.string().meta({ description: 'The origin site to query' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin/status',
    sValidator(
      'query',
      z.object({ query: z.string().meta({ description: 'The origin site to query' }) }),
    ),
    sValidator('json', BodyQueryOriginStatusV1OriginStatusPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/status/detail/:status_id',
    sValidator(
      'param',
      z.object({
        status_id: z
          .enum(['pass', 'block', 'challenge', 'bypass', 'ignore'])
          .meta({ description: 'The status id to query the details' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/status/details', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/traffic/analysis',
    sValidator(
      'query',
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        interval: z
          .literal('HOURLY')
          .meta({ description: 'The data inteval to aggregate the result dataset' }),
        from_timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          }),
        to_timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
          })
          .exactOptional(),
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
    sValidator('param', z.object({ source: z.string().regex(/^([A-Z0-9\_]+)$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source/ip/:source/range/:time_range',
    sValidator(
      'param',
      z.object({
        source: z.string().regex(/^([A-Z0-9\_]+)$/),
        time_range: z.enum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/token', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/token/activity',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ description: 'The page to be returned' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({ description: 'The number of items per page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ua',
    sValidator(
      'json',
      z
        .array(z.string())
        .min(1)
        .max(100)
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/ua/csv', sValidator('form', BodyParseUserAgentsCsvV1UaCsvPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ua/device/:code',
    sValidator('param', z.object({ code: z.string().regex(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/family/:code',
    sValidator('param', z.object({ code: z.string().regex(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/os/:code',
    sValidator('param', z.object({ code: z.string().regex(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/type/:code',
    sValidator('param', z.object({ code: z.string().regex(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/vendor/:code',
    sValidator('param', z.object({ code: z.string().regex(/^[A-Z0-9_]+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/:user_agent_urlencoded',
    sValidator('param', z.object({ user_agent_urlencoded: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
