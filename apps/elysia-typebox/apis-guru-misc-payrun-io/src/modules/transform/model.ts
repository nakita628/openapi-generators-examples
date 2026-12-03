import { t, type UnwrapSchema } from 'elysia'

export const TransformModel = {
  GetTransformDefinitionFromApplicationParams: t.Object({ TransformDefinitionId: t.String() }),
  GetTransformDefinitionFromApplicationHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutTransformDefinitionParams: t.Object({ TransformDefinitionId: t.String() }),
  PutTransformDefinitionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteTransformDefinitionParams: t.Object({ TransformDefinitionId: t.String() }),
  DeleteTransformDefinitionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type TransformModel = {
  [k in keyof typeof TransformModel]: UnwrapSchema<(typeof TransformModel)[k]>
}
