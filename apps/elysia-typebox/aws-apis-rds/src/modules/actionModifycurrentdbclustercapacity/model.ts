import { t, type UnwrapSchema } from 'elysia'

export const ActionModifycurrentdbclustercapacityModel = {
  GET_ModifyCurrentDBClusterCapacityQuery: t.Object({
    DBClusterIdentifier: t.String(),
    Capacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SecondsBeforeTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    TimeoutAction: t.Optional(t.String()),
    Action: t.Literal('ModifyCurrentDBClusterCapacity'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyCurrentDBClusterCapacityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyCurrentDBClusterCapacityQuery: t.Object({
    Action: t.Literal('ModifyCurrentDBClusterCapacity'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyCurrentDBClusterCapacityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifycurrentdbclustercapacityModel = {
  [k in keyof typeof ActionModifycurrentdbclustercapacityModel]: UnwrapSchema<
    (typeof ActionModifycurrentdbclustercapacityModel)[k]
  >
}
