import { t, type UnwrapSchema } from 'elysia'

export const ActionListconfigurationsetsModel = {
  GET_ListConfigurationSetsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ListConfigurationSets'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ListConfigurationSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListConfigurationSetsQuery: t.Object({
    Action: t.Literal('ListConfigurationSets'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ListConfigurationSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListconfigurationsetsModel = {
  [k in keyof typeof ActionListconfigurationsetsModel]: UnwrapSchema<
    (typeof ActionListconfigurationsetsModel)[k]
  >
}
