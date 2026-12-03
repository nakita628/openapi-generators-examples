import { t, type UnwrapSchema } from 'elysia'

export const ManagedJobTemplatesModel = {
  DescribeManagedJobTemplateParams: t.Object({
    templateName: t.String({ minLength: 1, maxLength: 64 }),
  }),
  DescribeManagedJobTemplateQuery: t.Object({
    templateVersion: t.Optional(t.String({ pattern: '^[1-9]+.[0-9]+' })),
  }),
  DescribeManagedJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListManagedJobTemplatesQuery: t.Object({
    templateName: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListManagedJobTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ManagedJobTemplatesModel = {
  [k in keyof typeof ManagedJobTemplatesModel]: UnwrapSchema<(typeof ManagedJobTemplatesModel)[k]>
}
