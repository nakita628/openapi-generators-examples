import { t, type UnwrapSchema } from 'elysia'

export const ExportsModel = {
  GetExportQuery: t.Object({
    name: t.String({ pattern: '[a-zA-Z_]+', minLength: 1, maxLength: 100 }),
    version: t.String({ pattern: '[0-9]+', minLength: 1, maxLength: 64 }),
    resourceType: t.UnionEnum(['BOT', 'INTENT', 'SLOT_TYPE'], { default: undefined }),
    exportType: t.UnionEnum(['ALEXA_SKILLS_KIT', 'LEX'], { default: undefined }),
  }),
  GetExportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ExportsModel = {
  [k in keyof typeof ExportsModel]: UnwrapSchema<(typeof ExportsModel)[k]>
}
