import { t, type UnwrapSchema } from 'elysia'

export const TemplatesModel = {
  templatesListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  templatesGetParams: t.Object({ id: t.String() }),
  templatesRemoveParams: t.Object({ id: t.String() }),
  templatesUpdateParams: t.Object({ id: t.String() }),
  templatesPublishParams: t.Object({ id: t.String() }),
  templatesDuplicateParams: t.Object({ id: t.String() }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
