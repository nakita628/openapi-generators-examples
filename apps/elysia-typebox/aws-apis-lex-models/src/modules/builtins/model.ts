import { t, type UnwrapSchema } from 'elysia'

export const BuiltinsModel = {
  GetBuiltinIntentParams: t.Object({ signature: t.String() }),
  GetBuiltinIntentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBuiltinIntentsQuery: t.Object({
    locale: t.Optional(
      t.UnionEnum(
        [
          'de-DE',
          'en-AU',
          'en-GB',
          'en-IN',
          'en-US',
          'es-419',
          'es-ES',
          'es-US',
          'fr-FR',
          'fr-CA',
          'it-IT',
          'ja-JP',
          'ko-KR',
        ],
        { default: undefined },
      ),
    ),
    signatureContains: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  GetBuiltinIntentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBuiltinSlotTypesQuery: t.Object({
    locale: t.Optional(
      t.UnionEnum(
        [
          'de-DE',
          'en-AU',
          'en-GB',
          'en-IN',
          'en-US',
          'es-419',
          'es-ES',
          'es-US',
          'fr-FR',
          'fr-CA',
          'it-IT',
          'ja-JP',
          'ko-KR',
        ],
        { default: undefined },
      ),
    ),
    signatureContains: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  GetBuiltinSlotTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type BuiltinsModel = {
  [k in keyof typeof BuiltinsModel]: UnwrapSchema<(typeof BuiltinsModel)[k]>
}
