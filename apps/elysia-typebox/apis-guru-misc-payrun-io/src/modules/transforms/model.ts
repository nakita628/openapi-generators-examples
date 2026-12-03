import { t, type UnwrapSchema } from 'elysia'

export const TransformsModel = {
  GetTransformDefinitionsFromApplicationHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostTransformDefinitionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type TransformsModel = {
  [k in keyof typeof TransformsModel]: UnwrapSchema<(typeof TransformsModel)[k]>
}
