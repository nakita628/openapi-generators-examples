import { t, type UnwrapSchema } from 'elysia'

export const PretargetingconfigsModel = {
  adexchangebuyerPretargetingConfigListParams: t.Object({ accountId: t.String() }),
  adexchangebuyerPretargetingConfigListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerPretargetingConfigInsertParams: t.Object({ accountId: t.String() }),
  adexchangebuyerPretargetingConfigInsertQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerPretargetingConfigGetParams: t.Object({
    accountId: t.String(),
    configId: t.String(),
  }),
  adexchangebuyerPretargetingConfigGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerPretargetingConfigUpdateParams: t.Object({
    accountId: t.String(),
    configId: t.String(),
  }),
  adexchangebuyerPretargetingConfigUpdateQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerPretargetingConfigDeleteParams: t.Object({
    accountId: t.String(),
    configId: t.String(),
  }),
  adexchangebuyerPretargetingConfigDeleteQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerPretargetingConfigPatchParams: t.Object({
    accountId: t.String(),
    configId: t.String(),
  }),
  adexchangebuyerPretargetingConfigPatchQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type PretargetingconfigsModel = {
  [k in keyof typeof PretargetingconfigsModel]: UnwrapSchema<(typeof PretargetingconfigsModel)[k]>
}
