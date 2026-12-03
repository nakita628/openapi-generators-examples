import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AmendmentTypeSchema,
  CategoryCdSchema,
  CurrentRevisionStatusSchema,
  ErrorInfoSchema,
  LawRevisionsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

export const lawRevisionsHandler = new Hono().get(
  '/law_revisions/:law_id_or_num',
  describeRoute({
    tags: ['laws-api'],
    summary: '法令履歴一覧取得API',
    operationId: 'get-revisions',
    description:
      '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）又は法令番号（`law_num`）を指定必須として、指定した法令の改正履歴が返却されます。<br>\n> &nbsp;&nbsp;改正履歴は`revisions`配下に格納されており、上から法令履歴ID（`law_revision_id`）が新しい順で改正履歴が返却されます。<br>\n> &nbsp;&nbsp;指定任意のパラメータと組み合わせることで、返却データを絞り込むことができます。<br>\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しない法令データが格納されます。\n\n> * `revisions`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存する法令データが格納されます。<br>\n',
    responses: {
      '200': {
        description: '200 リクエスト処理、レスポンス処理が正しく行えた時',
        content: {
          'application/json': {
            schema: resolver(LawRevisionsResponseSchema),
            examples: { 'Example 1': { $ref: '#/components/examples/example_law_revisions_json' } },
          },
          'application/xml': {
            schema: resolver(LawRevisionsResponseSchema),
            examples: { 'Example 2': { $ref: '#/components/examples/example_law_revisions_xml' } },
          },
        },
      },
      '400': {
        description: '400 Bad Request API クライアント側の問題によるエラー発生時',
        content: {
          'application/json': {
            schema: resolver(ErrorInfoSchema),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_revisions_400error_json' },
            },
          },
          'application/xml': {
            schema: resolver(ErrorInfoSchema),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_revisions_400error_xml' },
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
              'Example 1': { $ref: '#/components/examples/example_law_revisions_500error_json' },
            },
          },
          'application/xml': {
            schema: resolver(ErrorInfoSchema),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_revisions_500error_xml' },
            },
          },
        },
      },
    },
  }),
  validator('param', type({ law_id_or_num: 'string' })),
  validator(
    'query',
    type({
      'law_title?': 'string',
      'law_title_kana?': 'string',
      'amendment_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'amendment_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'amendment_law_id?': 'string',
      'amendment_law_num?': 'string',
      'amendment_law_title?': 'string',
      'amendment_law_title_kana?': 'string',
      'amendment_promulgate_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'amendment_promulgate_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'amendment_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AmendmentTypeSchema).array(),
      ),
      'category_cd?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CategoryCdSchema).array(),
      ),
      'current_revision_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CurrentRevisionStatusSchema).array(),
      ),
      'mission?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MissionSchema).array(),
      ),
      'remain_in_force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'repeal_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'repeal_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'repeal_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RepealStatusSchema).array(),
      ),
      'updated_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'response_format?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(ResponseFormatSchema).or('null'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
