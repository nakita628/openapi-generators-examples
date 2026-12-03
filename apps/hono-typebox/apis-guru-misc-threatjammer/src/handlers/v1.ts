import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('json', BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/private/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/private/all/:resource_type',
    tbValidator(
      'param',
      Type.Object({
        resource_type: Type.Union([
          Type.Literal('cidr'),
          Type.Literal('country'),
          Type.Literal('continent'),
          Type.Literal('as'),
          Type.Literal('datacenter'),
          Type.Literal('useragent'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/ip/:address',
    tbValidator(
      'param',
      Type.Object({
        address: Type.Union([Type.String({ format: 'ipv4' }), Type.String({ format: 'ipv6' })]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id/content',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/content',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id/content',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/origin',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/public/all/:resource_type',
    tbValidator(
      'param',
      Type.Object({
        resource_type: Type.Union([
          Type.Literal('cidr'),
          Type.Literal('country'),
          Type.Literal('continent'),
          Type.Literal('as'),
          Type.Literal('datacenter'),
          Type.Literal('useragent'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/ip/:address',
    tbValidator(
      'param',
      Type.Object({
        address: Type.Union([Type.String({ format: 'ipv4' }), Type.String({ format: 'ipv6' })]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/public/owned/:resource_type',
    tbValidator(
      'param',
      Type.Object({
        resource_type: Type.Union([
          Type.Literal('cidr'),
          Type.Literal('country'),
          Type.Literal('continent'),
          Type.Literal('as'),
          Type.Literal('datacenter'),
          Type.Literal('useragent'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/:allowlist_id',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/public/:allowlist_id',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id/origin',
    tbValidator('param', Type.Object({ allowlist_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/ip/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/asn/prefix',
    tbValidator('json', BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/registry/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asn/registry/:code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.Union([
          Type.Literal('iana'),
          Type.Literal('arin'),
          Type.Literal('ripencc'),
          Type.Literal('afrinic'),
          Type.Literal('apnic'),
          Type.Literal('lacnic'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/status/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asn/status/:code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.Union([
          Type.Literal('assigned'),
          Type.Literal('reserved'),
          Type.Literal('available'),
          Type.Literal('allocated'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number',
    tbValidator(
      'param',
      Type.Object({
        number: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number/prefixes',
    tbValidator(
      'param',
      Type.Object({
        number: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip',
    tbValidator(
      'json',
      Type.Array(Type.String(), { minItems: 1, maxItems: 500, uniqueItems: true }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip/csv',
    tbValidator(
      'query',
      Type.Object({
        strict_parse: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('form', BodyAssessIpSetCsvV1AssessIpCsvPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assess/ip/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/ip/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datacenter/prefix',
    tbValidator('json', BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id',
    tbValidator('param', Type.Object({ datacenter_id: Type.String({ pattern: '^[A-Z0-9_]+' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id/prefixes',
    tbValidator('param', Type.Object({ datacenter_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/dataset/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/dataset/ip/:name',
    tbValidator('param', Type.Object({ name: Type.String({ pattern: '^([A-Z0-9\\_]+)$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/denylist/private',
    tbValidator('json', BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/private/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/private/all/:resource_type',
    tbValidator(
      'param',
      Type.Object({
        resource_type: Type.Union([
          Type.Literal('cidr'),
          Type.Literal('country'),
          Type.Literal('continent'),
          Type.Literal('as'),
          Type.Literal('datacenter'),
          Type.Literal('useragent'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/ip/:address',
    tbValidator(
      'param',
      Type.Object({
        address: Type.Union([Type.String({ format: 'ipv4' }), Type.String({ format: 'ipv6' })]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id/content',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/content',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id/content',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/origin',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/public/all/:resource_type',
    tbValidator(
      'param',
      Type.Object({
        resource_type: Type.Union([
          Type.Literal('cidr'),
          Type.Literal('country'),
          Type.Literal('continent'),
          Type.Literal('as'),
          Type.Literal('datacenter'),
          Type.Literal('useragent'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/ip/:address',
    tbValidator(
      'param',
      Type.Object({
        address: Type.Union([Type.String({ format: 'ipv4' }), Type.String({ format: 'ipv6' })]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/public/owned/:resource_type',
    tbValidator(
      'param',
      Type.Object({
        resource_type: Type.Union([
          Type.Literal('cidr'),
          Type.Literal('country'),
          Type.Literal('continent'),
          Type.Literal('as'),
          Type.Literal('datacenter'),
          Type.Literal('useragent'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/:denylist_id',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/public/:denylist_id',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id/origin',
    tbValidator('param', Type.Object({ denylist_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/reported/ip',
    tbValidator(
      'query',
      Type.Object({
        dataset: Type.Optional(
          Type.String({
            pattern: '^([A-Z0-9\\_]+)$',
            description:
              'The dataset list type to filter for. Must be uppercase, numbers and underscore',
          }),
        ),
        reported_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reported_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expires_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expires_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        greater_than: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        less_than: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ip_protocol_version: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('IPV4'), Type.Literal('IPV6')], {
            description:
              'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
            default: 'ALL',
          }),
        ),
        output_format: Type.Optional(
          Type.Union([Type.Literal('JSON'), Type.Literal('CSV'), Type.Literal('AWS-WAF')], {
            description: 'The output format of the datasets.',
            default: 'JSON',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/denylist/reported/ip/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/reported/ip/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/reported/ip/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo',
    tbValidator(
      'json',
      Type.Array(Type.String(), { minItems: 1, maxItems: 500, uniqueItems: true }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo/csv',
    tbValidator(
      'query',
      Type.Object({
        strict_parse: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('form', BodyAssessIpSetCsvV1GeoCsvPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/geo/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/id/:logchange_id',
    tbValidator(
      'param',
      Type.Object({
        logchange_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/:ip_address',
    tbValidator(
      'param',
      Type.Object({
        ip_address: Type.String({ description: 'The IPv4 or IPv6 address to asses the risk' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        dataset: Type.Optional(
          Type.String({
            pattern: '^([A-Z0-9\\_]+)$',
            description: 'The name of the dataset to restrict the query',
          }),
        ),
        logged_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin',
    tbValidator(
      'query',
      Type.Object({ query: Type.String({ description: 'The origin site to query' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/origin', tbValidator('json', BodyUpdateConfigurationOriginV1OriginPutSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/addresses',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ description: 'The origin site to query' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/client/analysis',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ description: 'The origin site to query' }),
        interval: Type.Literal('HOURLY', {
          description: 'The data inteval to aggregate the result dataset',
        }),
        from_timestamp: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        to_timestamp: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/cookies',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ description: 'The origin site to query' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/scripts',
    tbValidator(
      'query',
      Type.Object({ query: Type.String({ description: 'The origin site to query' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin/status',
    tbValidator(
      'query',
      Type.Object({ query: Type.String({ description: 'The origin site to query' }) }),
    ),
    tbValidator('json', BodyQueryOriginStatusV1OriginStatusPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/status/detail/:status_id',
    tbValidator(
      'param',
      Type.Object({
        status_id: Type.Union(
          [
            Type.Literal('pass'),
            Type.Literal('block'),
            Type.Literal('challenge'),
            Type.Literal('bypass'),
            Type.Literal('ignore'),
          ],
          { description: 'The status id to query the details' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/status/details', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/traffic/analysis',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ description: 'The origin site to query' }),
        interval: Type.Literal('HOURLY', {
          description: 'The data inteval to aggregate the result dataset',
        }),
        from_timestamp: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        to_timestamp: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin_token',
    tbValidator('json', BodyQueryOriginTokenInfoV1OriginTokenPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/origin_token',
    tbValidator('json', BodyDeleteTokenV1OriginTokenDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin_token/all', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/origin_token/disable',
    tbValidator('json', BodyDisableOriginTokenV1OriginTokenDisablePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/origin_token/enable',
    tbValidator('json', BodyEnableOriginTokenV1OriginTokenEnablePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/origin_token/new', tbValidator('json', OriginTokenInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/source/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/source/ip/:source',
    tbValidator('param', Type.Object({ source: Type.String({ pattern: '^([A-Z0-9\\_]+)$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source/ip/:source/range/:time_range',
    tbValidator(
      'param',
      Type.Object({
        source: Type.String({ pattern: '^([A-Z0-9\\_]+)$' }),
        time_range: Type.Union([
          Type.Literal('1H'),
          Type.Literal('6H'),
          Type.Literal('12H'),
          Type.Literal('1D'),
          Type.Literal('7D'),
          Type.Literal('30D'),
          Type.Literal('90D'),
          Type.Literal('180D'),
          Type.Literal('365D'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/token', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/token/activity',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ua',
    tbValidator(
      'json',
      Type.Array(Type.String(), { minItems: 1, maxItems: 100, uniqueItems: true }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/ua/csv', tbValidator('form', BodyParseUserAgentsCsvV1UaCsvPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ua/device/:code',
    tbValidator('param', Type.Object({ code: Type.String({ pattern: '^[A-Z0-9_]+' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/family/:code',
    tbValidator('param', Type.Object({ code: Type.String({ pattern: '^[A-Z0-9_]+' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/os/:code',
    tbValidator('param', Type.Object({ code: Type.String({ pattern: '^[A-Z0-9_]+' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/type/:code',
    tbValidator('param', Type.Object({ code: Type.String({ pattern: '^[A-Z0-9_]+' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/vendor/:code',
    tbValidator('param', Type.Object({ code: Type.String({ pattern: '^[A-Z0-9_]+' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/:user_agent_urlencoded',
    tbValidator('param', Type.Object({ user_agent_urlencoded: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
