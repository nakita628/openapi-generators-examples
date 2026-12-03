import { Elysia, t } from 'elysia'
import { ErrorInfoSchema } from '../../components/schemas'
import { LawFileModel } from './model'

export const lawFile = new Elysia()
  .model({ ErrorInfo: ErrorInfoSchema })
  .get('/law_file/:file_type/:law_id_or_num_or_revision_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LawFileModel.getLawFileParams,
    query: LawFileModel.getLawFileQuery,
    response: { 200: t.Void(), 400: 'ErrorInfo', 500: 'ErrorInfo' },
    detail: {
      tags: ['laws-api'],
      summary: '法令本文ファイル取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）、法令履歴ID（`law_revision_id`）のいずれかと、ファイル種別（`file_type`）を指定必須として、<br>\n> &nbsp;&nbsp;法令本文をダウンロードすることができます。\n',
      operationId: 'get-law_file',
    },
  })
