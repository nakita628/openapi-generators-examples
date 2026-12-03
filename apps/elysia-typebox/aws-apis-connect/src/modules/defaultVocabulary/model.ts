import { t, type UnwrapSchema } from 'elysia'

export const DefaultVocabularyModel = {
  AssociateDefaultVocabularyParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    LanguageCode: t.UnionEnum(
      [
        'ar-AE',
        'de-CH',
        'de-DE',
        'en-AB',
        'en-AU',
        'en-GB',
        'en-IE',
        'en-IN',
        'en-US',
        'en-WL',
        'es-ES',
        'es-US',
        'fr-CA',
        'fr-FR',
        'hi-IN',
        'it-IT',
        'ja-JP',
        'ko-KR',
        'pt-BR',
        'pt-PT',
        'zh-CN',
        'en-NZ',
        'en-ZA',
      ],
      { default: undefined },
    ),
  }),
  AssociateDefaultVocabularyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateDefaultVocabularyBody: t.Object({
    VocabularyId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description:
          'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
      }),
    ),
  }),
} as const

export type DefaultVocabularyModel = {
  [k in keyof typeof DefaultVocabularyModel]: UnwrapSchema<(typeof DefaultVocabularyModel)[k]>
}
