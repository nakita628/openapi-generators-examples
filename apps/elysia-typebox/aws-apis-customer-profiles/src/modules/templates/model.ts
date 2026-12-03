import { t, type UnwrapSchema } from 'elysia'

export const TemplatesModel = {
  GetProfileObjectTypeTemplateParams: t.Object({
    TemplateId: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  GetProfileObjectTypeTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListProfileObjectTypeTemplatesQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListProfileObjectTypeTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
