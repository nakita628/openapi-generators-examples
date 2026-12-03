import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorInfoSchema } from '../components'

export const attachmentHandler = new Hono().get(
  '/attachment/:law_revision_id',
  describeRoute({
    tags: ['laws-api'],
    summary: '添付ファイル取得API',
    operationId: 'get-attachment',
    description:
      '## 概要\n> &nbsp;&nbsp;法令履歴ID（`law_revision_id`）を指定必須パラメータとして、法令本文の添付ファイルを取得します。<br>\n> &nbsp;&nbsp;法令データ上に存在する添付ファイルの拡張子には、`jpg`、`pdf`があります。<br>\n\n> &nbsp;&nbsp;法令本文取得APIのレスポンスデータに含まれる`attached_files_info`のsrc属性（`src`）を指定することで特定の添付ファイルが取得できます。<br>\n> &nbsp;&nbsp;src属性（`src`）を指定しない場合は、法令本文に含まれる添付ファイルをZip形式で一括取得できます。\n\n\n## 補足事項\n> &nbsp;&nbsp;src属性（`src`）の指定有無によってレスポンスの動作が異なります。<br>\n\n> &nbsp;&nbsp;src属性（`src`）指定時、\n> * &nbsp;&nbsp;SwaggerUIでAPIを実行した場合、`jpg`が返却される場合は画像が表示されます。`pdf`の場合はダウンロードリンクが表示されます。\n> * &nbsp;&nbsp;URLを直接入力した場合、`jpg`が返却される場合は画像が表示されます。`pdf`の場合はファイルがダウンロードされます。\n\n> &nbsp;&nbsp;src属性（`src`）未指定時、\n> * &nbsp;&nbsp;SwaggerUIでAPIを実行した場合、`jpg`、`pdf`のいずれもダウンロードリンクが表示されます。\n> * &nbsp;&nbsp;URLを直接入力した場合、`jpg`、`pdf`のいずれもZip形式でファイルがダウンロードされます。\n',
    responses: {
      '200': {
        description: '200 リクエスト処理、レスポンス処理が正しく行えた時',
        content: {
          '*/*': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.instanceOf(File).annotate({ description: 'ファイルの内容（バイナリ形式）' }),
              ),
            ),
            examples: { 'Example 1': { value: '（ここにバイナリデータが返却されます）' } },
          },
        },
      },
      '400': {
        description: '400 Bad Request API クライアント側の問題によるエラー発生時',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_attachment_400error_json' },
            },
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_attachment_400error_xml' },
            },
          },
        },
      },
      '500': {
        description: '500 Internal Server Error サーバ内処理でエラー発生時',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_attachment_500error_json' },
            },
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_attachment_500error_xml' },
            },
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ law_revision_id: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ src: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
