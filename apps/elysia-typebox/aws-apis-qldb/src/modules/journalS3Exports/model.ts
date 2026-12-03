import { t, type UnwrapSchema } from 'elysia'

export const JournalS3ExportsModel = {
  ListJournalS3ExportsQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    next_token: t.Optional(
      t.String({ pattern: '^[A-Za-z-0-9+/=]+$', minLength: 4, maxLength: 1024 }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListJournalS3ExportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type JournalS3ExportsModel = {
  [k in keyof typeof JournalS3ExportsModel]: UnwrapSchema<(typeof JournalS3ExportsModel)[k]>
}
