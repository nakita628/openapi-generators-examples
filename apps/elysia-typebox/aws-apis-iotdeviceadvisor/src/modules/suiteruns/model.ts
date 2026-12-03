import { t, type UnwrapSchema } from 'elysia'

export const SuiterunsModel = {
  ListSuiteRunsQuery: t.Object({
    suiteDefinitionId: t.Optional(t.String({ minLength: 12, maxLength: 36 })),
    suiteDefinitionVersion: t.Optional(t.String({ minLength: 2, maxLength: 255 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String({ maxLength: 2000 })),
  }),
  ListSuiteRunsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SuiterunsModel = {
  [k in keyof typeof SuiterunsModel]: UnwrapSchema<(typeof SuiterunsModel)[k]>
}
