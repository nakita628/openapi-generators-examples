import { t, type UnwrapSchema } from 'elysia'

export const ApikeysModeImportFormatModel = {
  ImportApiKeysQuery: t.Object({
    format: t.Literal('csv'),
    failonwarnings: t.Optional(t.Boolean()),
    mode: t.Literal('import'),
  }),
  ImportApiKeysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportApiKeysBody: t.Object({
    body: t.String({
      description:
        'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
    }),
  }),
} as const

export type ApikeysModeImportFormatModel = {
  [k in keyof typeof ApikeysModeImportFormatModel]: UnwrapSchema<
    (typeof ApikeysModeImportFormatModel)[k]
  >
}
