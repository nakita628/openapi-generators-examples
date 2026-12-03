import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/ip/:address',
    sValidator(
      'param',
      v.object({ address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/origin',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/ip/:address',
    sValidator(
      'param',
      v.object({ address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/public/owned/:resource_type',
    sValidator(
      'param',
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/:allowlist_id',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/public/:allowlist_id',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id/origin',
    sValidator(
      'param',
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/ip/:ip_address',
    sValidator('param', v.object({ ip_address: v.string() })),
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
      v.object({ code: v.picklist(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/status/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asn/status/:code',
    sValidator(
      'param',
      v.object({ code: v.picklist(['assigned', 'reserved', 'available', 'allocated']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number',
    sValidator(
      'param',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number/prefixes',
    sValidator(
      'param',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip',
    sValidator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(500),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip/csv',
    sValidator(
      'query',
      v.object({
        strict_parse: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          ),
        ),
      }),
    ),
    sValidator('form', BodyAssessIpSetCsvV1AssessIpCsvPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assess/ip/:ip_address',
    sValidator('param', v.object({ ip_address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/ip/:ip_address',
    sValidator('param', v.object({ ip_address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datacenter/prefix',
    sValidator('json', BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id',
    sValidator('param', v.object({ datacenter_id: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id/prefixes',
    sValidator('param', v.object({ datacenter_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/dataset/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/dataset/ip/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)) })),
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/ip/:address',
    sValidator(
      'param',
      v.object({ address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id/content',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/content',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id/content',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/origin',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/ip/:address',
    sValidator(
      'param',
      v.object({ address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/public/owned/:resource_type',
    sValidator(
      'param',
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/:denylist_id',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/public/:denylist_id',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id/origin',
    sValidator(
      'param',
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        dataset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
            v.description(
              'The dataset list type to filter for. Must be uppercase, numbers and underscore',
            ),
          ),
        ),
        reported_before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
            ),
          ),
        ),
        reported_after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
            ),
          ),
        ),
        expires_before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
            ),
          ),
        ),
        expires_after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
            ),
          ),
        ),
        greater_than: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
            ),
          ),
        ),
        less_than: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
            ),
          ),
        ),
        ip_protocol_version: v.pipe(
          v.optional(v.picklist(['ALL', 'IPV4', 'IPV6']), 'ALL'),
          v.description(
            'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
          ),
        ),
        output_format: v.pipe(
          v.optional(v.picklist(['JSON', 'CSV', 'AWS-WAF']), 'JSON'),
          v.description('The output format of the datasets.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/denylist/reported/ip/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/reported/ip/:ip_address',
    sValidator('param', v.object({ ip_address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/reported/ip/:ip_address',
    sValidator('param', v.object({ ip_address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo',
    sValidator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(500),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo/csv',
    sValidator(
      'query',
      v.object({
        strict_parse: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          ),
        ),
      }),
    ),
    sValidator('form', BodyAssessIpSetCsvV1GeoCsvPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/geo/:ip_address', sValidator('param', v.object({ ip_address: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/log/ip/id/:logchange_id',
    sValidator(
      'param',
      v.object({
        logchange_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/:ip_address',
    sValidator(
      'param',
      v.object({
        ip_address: v.pipe(v.string(), v.description('The IPv4 or IPv6 address to asses the risk')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          dataset: v.pipe(
            v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
            v.description('The name of the dataset to restrict the query'),
          ),
          logged_after: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin',
    sValidator(
      'query',
      v.object({ query: v.pipe(v.string(), v.description('The origin site to query')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/origin', sValidator('json', BodyUpdateConfigurationOriginV1OriginPutSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/addresses',
    sValidator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.description('The page to be returned'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.description('The number of items per page'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/client/analysis',
    sValidator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        interval: v.pipe(
          v.literal('HOURLY'),
          v.description('The data inteval to aggregate the result dataset'),
        ),
        from_timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          ),
        ),
        to_timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/cookies',
    sValidator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.description('The page to be returned'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.description('The number of items per page'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/scripts',
    sValidator(
      'query',
      v.object({ query: v.pipe(v.string(), v.description('The origin site to query')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin/status',
    sValidator(
      'query',
      v.object({ query: v.pipe(v.string(), v.description('The origin site to query')) }),
    ),
    sValidator('json', BodyQueryOriginStatusV1OriginStatusPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/status/detail/:status_id',
    sValidator(
      'param',
      v.object({
        status_id: v.pipe(
          v.picklist(['pass', 'block', 'challenge', 'bypass', 'ignore']),
          v.description('The status id to query the details'),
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
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        interval: v.pipe(
          v.literal('HOURLY'),
          v.description('The data inteval to aggregate the result dataset'),
        ),
        from_timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          ),
        ),
        to_timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
            ),
          ),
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
    sValidator('param', v.object({ source: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source/ip/:source/range/:time_range',
    sValidator(
      'param',
      v.object({
        source: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
        time_range: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/token', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/token/activity',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.description('The page to be returned'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.description('The number of items per page'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ua',
    sValidator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(100),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/ua/csv', sValidator('form', BodyParseUserAgentsCsvV1UaCsvPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ua/device/:code',
    sValidator('param', v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/family/:code',
    sValidator('param', v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/os/:code',
    sValidator('param', v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/type/:code',
    sValidator('param', v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/vendor/:code',
    sValidator('param', v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/:user_agent_urlencoded',
    sValidator('param', v.object({ user_agent_urlencoded: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
