import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/private/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/private/all/:resource_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/ip/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/origin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/public/all/:resource_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/ip/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/allowlist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/allowlist/public/owned/:resource_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/:allowlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/public/:allowlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id/origin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/ip/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/asn/prefix',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/registry/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asn/registry/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/asn/status/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asn/status/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals(['assigned', 'reserved', 'available', 'allocated']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number/prefixes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(500),
          Schema.isUnique(),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip/csv',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strict_parse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
            }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(BodyAssessIpSetCsvV1AssessIpCsvPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assess/ip/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/ip/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datacenter/prefix',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ datacenter_id: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id/prefixes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datacenter_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/dataset/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/dataset/ip/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/denylist/private',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/private/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/private/all/:resource_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/ip/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/origin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/public/all/:resource_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/ip/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/denylist/public/owned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/public/owned/:resource_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/:denylist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/public/:denylist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id/origin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/reported/ip',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)).annotate({
              description:
                'The dataset list type to filter for. Must be uppercase, numbers and underscore',
            }),
          ),
          reported_before: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
              }),
          ),
          reported_after: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
              }),
          ),
          expires_before: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
              }),
          ),
          expires_after: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
              }),
          ),
          greater_than: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
              }),
          ),
          less_than: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
              }),
          ),
          ip_protocol_version: Schema.Literals(['ALL', 'IPV4', 'IPV6'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL')))
            .annotate({
              description:
                'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
            }),
          output_format: Schema.Literals(['JSON', 'CSV', 'AWS-WAF'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('JSON')))
            .annotate({ description: 'The output format of the datasets.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/denylist/reported/ip/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/denylist/reported/ip/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/reported/ip/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(500),
          Schema.isUnique(),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo/csv',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strict_parse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
            }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(BodyAssessIpSetCsvV1GeoCsvPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/geo/:ip_address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/id/:logchange_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logchange_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/:ip_address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip_address: Schema.String.annotate({
            description: 'The IPv4 or IPv6 address to asses the risk',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)).annotate({
              description: 'The name of the dataset to restrict the query',
            }),
          ),
          logged_after: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/origin',
    sValidator('json', Schema.toStandardSchemaV1(BodyUpdateConfigurationOriginV1OriginPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/addresses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/client/analysis',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          interval: Schema.Literal('HOURLY').annotate({
            description: 'The data inteval to aggregate the result dataset',
          }),
          from_timestamp: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
            }),
          to_timestamp: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/cookies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/scripts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BodyQueryOriginStatusV1OriginStatusPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/status/detail/:status_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_id: Schema.Literals(['pass', 'block', 'challenge', 'bypass', 'ignore']).annotate({
            description: 'The status id to query the details',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin/status/details', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/origin/traffic/analysis',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          interval: Schema.Literal('HOURLY').annotate({
            description: 'The data inteval to aggregate the result dataset',
          }),
          from_timestamp: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
            }),
          to_timestamp: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin_token',
    sValidator('json', Schema.toStandardSchemaV1(BodyQueryOriginTokenInfoV1OriginTokenPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/origin_token',
    sValidator('json', Schema.toStandardSchemaV1(BodyDeleteTokenV1OriginTokenDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/origin_token/all', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/origin_token/disable',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyDisableOriginTokenV1OriginTokenDisablePutSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/origin_token/enable',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyEnableOriginTokenV1OriginTokenEnablePutSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin_token/new',
    sValidator('json', Schema.toStandardSchemaV1(OriginTokenInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/source/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/source/ip/:source',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source/ip/:source/range/:time_range',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)),
          time_range: Schema.Literals([
            '1H',
            '6H',
            '12H',
            '1D',
            '7D',
            '30D',
            '90D',
            '180D',
            '365D',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/token', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/token/activity',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ua',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(100),
          Schema.isUnique(),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ua/csv',
    sValidator('form', Schema.toStandardSchemaV1(BodyParseUserAgentsCsvV1UaCsvPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/device/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/family/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/os/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/type/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/vendor/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/:user_agent_urlencoded',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_agent_urlencoded: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
