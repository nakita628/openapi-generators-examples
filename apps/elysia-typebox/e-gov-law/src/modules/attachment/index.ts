import { Elysia, t } from 'elysia'
import { ErrorInfoSchema } from '../../components/schemas'
import { AttachmentModel } from './model'

export const attachment = new Elysia()
  .model({ ErrorInfo: ErrorInfoSchema })
  .get('/attachment/:law_revision_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AttachmentModel.getAttachmentParams,
    query: AttachmentModel.getAttachmentQuery,
    response: { 200: t.Void(), 400: 'ErrorInfo', 500: 'ErrorInfo' },
    detail: {
      tags: ['laws-api'],
      summary: '添付ファイル取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;法令履歴ID（`law_revision_id`）を指定必須パラメータとして、法令本文の添付ファイルを取得します。<br>\n> &nbsp;&nbsp;法令データ上に存在する添付ファイルの拡張子には、`jpg`、`pdf`があります。<br>\n\n> &nbsp;&nbsp;法令本文取得APIのレスポンスデータに含まれる`attached_files_info`のsrc属性（`src`）を指定することで特定の添付ファイルが取得できます。<br>\n> &nbsp;&nbsp;src属性（`src`）を指定しない場合は、法令本文に含まれる添付ファイルをZip形式で一括取得できます。\n\n\n## 補足事項\n> &nbsp;&nbsp;src属性（`src`）の指定有無によってレスポンスの動作が異なります。<br>\n\n> &nbsp;&nbsp;src属性（`src`）指定時、\n> * &nbsp;&nbsp;SwaggerUIでAPIを実行した場合、`jpg`が返却される場合は画像が表示されます。`pdf`の場合はダウンロードリンクが表示されます。\n> * &nbsp;&nbsp;URLを直接入力した場合、`jpg`が返却される場合は画像が表示されます。`pdf`の場合はファイルがダウンロードされます。\n\n> &nbsp;&nbsp;src属性（`src`）未指定時、\n> * &nbsp;&nbsp;SwaggerUIでAPIを実行した場合、`jpg`、`pdf`のいずれもダウンロードリンクが表示されます。\n> * &nbsp;&nbsp;URLを直接入力した場合、`jpg`、`pdf`のいずれもZip形式でファイルがダウンロードされます。\n',
      operationId: 'get-attachment',
    },
  })
