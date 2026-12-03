import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorInfoSchema, FileTypeSchema } from '../components'

export const lawFileHandler = new Hono().get(
  '/law_file/:file_type/:law_id_or_num_or_revision_id',
  describeRoute({
    tags: ['laws-api'],
    summary: '法令本文ファイル取得API',
    operationId: 'get-law_file',
    description:
      '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）、法令履歴ID（`law_revision_id`）のいずれかと、ファイル種別（`file_type`）を指定必須として、<br>\n> &nbsp;&nbsp;法令本文をダウンロードすることができます。\n',
    responses: {
      '200': {
        description: '200 リクエスト処理、レスポンス処理が正しく行えた時',
        content: {
          '*/*': {
            schema: resolver(v.pipe(v.file(), v.description('法令本文ファイル（バイナリ形式）'))),
            examples: { 'Example 1': { value: '（ここにレスポンスボディが返却されます）' } },
          },
        },
      },
      '400': {
        description: '400 Bad Request API クライアント側の問題によるエラー発生時',
        content: {
          'application/json': {
            schema: resolver(ErrorInfoSchema),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_file_400error_json' },
            },
          },
          'application/xml': {
            schema: resolver(ErrorInfoSchema),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_file_400error_xml' },
            },
          },
        },
      },
      '500': {
        description: '500 Internal Server Error サーバ内処理でエラー発生時',
        content: {
          'application/json': {
            schema: resolver(ErrorInfoSchema),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_file_500error_json' },
            },
          },
          'application/xml': {
            schema: resolver(ErrorInfoSchema),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_file_500error_xml' },
            },
          },
        },
      },
    },
  }),
  validator(
    'param',
    v.object({ law_id_or_num_or_revision_id: v.string(), file_type: FileTypeSchema }),
  ),
  validator(
    'query',
    v.partial(
      v.object({
        asof: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
