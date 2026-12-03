import { t, type UnwrapSchema } from 'elysia'

export const SignTemplatesModel = {
  get_sign_templatesQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_sign_templates_idParams: t.Object({ template_id: t.String() }),
} as const

export type SignTemplatesModel = {
  [k in keyof typeof SignTemplatesModel]: UnwrapSchema<(typeof SignTemplatesModel)[k]>
}
