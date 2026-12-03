import { Elysia } from 'elysia'
import {
  AccentPhraseSchema,
  HTTPValidationErrorSchema,
  MoraSchema,
  ParseKanaBadRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AccentPhrasesModel } from './model'

export const accentPhrases = new Elysia()
  .model({
    AccentPhrase: AccentPhraseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Mora: MoraSchema,
    ParseKanaBadRequest: ParseKanaBadRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/accent_phrases', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccentPhrasesModel.accent_phrasesQuery,
    response: {
      200: AccentPhrasesModel.accent_phrasesResponse200,
      400: 'ParseKanaBadRequest',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['クエリ編集'],
      summary: 'テキストからアクセント句を得る',
      description:
        "テキストからアクセント句を得ます。<br>\nis_kanaが`true`のとき、テキストは次の AquesTalk 風記法で解釈されます。デフォルトは`false`です。\n* 全てのカナはカタカナで記述される\n* アクセント句は`/`または`、`で区切る。`、`で区切った場合に限り無音区間が挿入される。\n* カナの手前に`_`を入れるとそのカナは無声化される\n* アクセント位置を`'`で指定する。全てのアクセント句にはアクセント位置を1つ指定する必要がある。\n* アクセント句末に`？`(全角)を入れることにより疑問文の発音ができる。\n\nAivisSpeech Engine では英単語は常に自動的に自然なカタカナ読みに変換されて読み上げられる仕様のため、enable_katakana_english は指定不要です（常に無視されます）。",
      operationId: 'accent_phrases',
    },
  })
