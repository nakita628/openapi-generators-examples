import { t, type UnwrapSchema } from 'elysia'

export const VocabularySummaryModel = {
  SearchVocabulariesParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  SearchVocabulariesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchVocabulariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchVocabulariesBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return per page.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 131070,
        description:
          'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
      }),
    ),
    State: t.Optional(
      t.UnionEnum(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED', 'DELETE_IN_PROGRESS'], {
        description: 'The current state of the custom vocabulary.',
        default: undefined,
      }),
    ),
    NameStartsWith: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z._-]+',
        minLength: 1,
        maxLength: 140,
        description: 'The starting pattern of the name of the vocabulary.',
      }),
    ),
    LanguageCode: t.Optional(
      t.UnionEnum(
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
        {
          description:
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          default: undefined,
        },
      ),
    ),
  }),
} as const

export type VocabularySummaryModel = {
  [k in keyof typeof VocabularySummaryModel]: UnwrapSchema<(typeof VocabularySummaryModel)[k]>
}
