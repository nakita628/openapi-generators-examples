import { t, type UnwrapSchema } from 'elysia'

export const TemplatesModel = {
  seeEmailTemplateInformationQuery: t.Object({
    email_template_id: t.Optional(t.String({ example: '{{email_template_id}}' })),
  }),
  listAvailableEmailTemplatesQuery: t.Object({
    modified_after: t.Optional(t.String({ example: '2020-01-01T01:01:01.000000' })),
    modified_before: t.Optional(t.String({ example: '2020-02-01T01:01:01.000000' })),
    limit: t.Optional(t.String({ example: '1' })),
    offset: t.Optional(t.String({ example: '0' })),
  }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
