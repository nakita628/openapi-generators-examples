import { t, type UnwrapSchema } from 'elysia'

export const ActionModifycustomdbengineversionModel = {
  GET_ModifyCustomDBEngineVersionQuery: t.Object({
    Engine: t.String({ pattern: '^[A-Za-z0-9-]{1,35}$', minLength: 1, maxLength: 35 }),
    EngineVersion: t.String({ pattern: '^[a-z0-9_.-]{1,60}$', minLength: 1, maxLength: 60 }),
    Description: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
    Status: t.Optional(
      t.UnionEnum(['available', 'inactive', 'inactive-except-restore'], { default: undefined }),
    ),
    Action: t.Literal('ModifyCustomDBEngineVersion'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyCustomDBEngineVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyCustomDBEngineVersionQuery: t.Object({
    Action: t.Literal('ModifyCustomDBEngineVersion'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyCustomDBEngineVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifycustomdbengineversionModel = {
  [k in keyof typeof ActionModifycustomdbengineversionModel]: UnwrapSchema<
    (typeof ActionModifycustomdbengineversionModel)[k]
  >
}
