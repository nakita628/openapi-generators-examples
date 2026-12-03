import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CategoryCdSchema,
  ErrorInfoSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  LawsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

export const lawsHandler = new Hono().get(
  '/laws',
  describeRoute({
    tags: ['laws-api'],
    summary: '法令一覧取得API',
    operationId: 'get-laws',
    description:
      '## 概要\n> &nbsp;&nbsp;指定条件に該当する法令データが返却されます。<br>\n> &nbsp;&nbsp;例えば、法令名（`law_title`）を指定した場合、指定した法令名を含む法令データが返却されます。<br>\n> &nbsp;&nbsp;法令種別（`law_type`）を指定した場合、指定した法令種別の法令データが返却されます。<br>\n> &nbsp;&nbsp;指定必須のパラメータはありません。また、全パラメータを組み合わせる必要もありません。<br>\n> &nbsp;&nbsp;必要なパラメータを組み合わせて法令データを取得することができます。<br>\n\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントは、指定条件に該当するデータを`laws`に格納します。<br>\n> &nbsp;&nbsp;`laws`配下に格納されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n<br>\n\n> * `revision_info`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>> &nbsp;&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。<br>\n\n> * `current_revision_info`\n>>  &nbsp;&nbsp;&nbsp;法令の時点（`asof`）等の指定にかかわらず、現時点で最新の改正履歴を格納します。<br>\n',
    responses: {
      '200': {
        description: '200 リクエスト処理、レスポンス処理が正しく行えた時',
        content: {
          'application/json': {
            schema: resolver(LawsResponseSchema),
            examples: { 'Example 1': { $ref: '#/components/examples/example_laws_json' } },
          },
          'application/xml': {
            schema: resolver(LawsResponseSchema),
            examples: { 'Example 2': { $ref: '#/components/examples/example_laws_xml' } },
          },
        },
      },
      '400': {
        description: '400 Bad Request API クライアント側の問題によるエラー発生時',
        content: {
          'application/json': {
            schema: resolver(ErrorInfoSchema),
            examples: { 'Example 1': { $ref: '#/components/examples/example_laws_400error_json' } },
          },
          'application/xml': {
            schema: resolver(ErrorInfoSchema),
            examples: { 'Example 2': { $ref: '#/components/examples/example_laws_400error_xml' } },
          },
        },
      },
      '500': {
        description: '500 Internal Server Error サーバ内処理でエラー発生時',
        content: {
          'application/json': {
            schema: resolver(ErrorInfoSchema),
            examples: { 'Example 1': { $ref: '#/components/examples/example_laws_500error_json' } },
          },
          'application/xml': {
            schema: resolver(ErrorInfoSchema),
            examples: { 'Example 2': { $ref: '#/components/examples/example_laws_500error_xml' } },
          },
        },
      },
    },
  }),
  validator(
    'query',
    type({
      'law_id?': 'string',
      'law_num?': 'string',
      'law_num_era?': LawNumEraSchema,
      'law_num_num?': 'string',
      'law_num_type?': LawNumTypeSchema,
      'law_num_year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'law_title?': 'string',
      'law_title_kana?': 'string',
      'law_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(LawTypeSchema).array(),
      ),
      'amendment_law_id?': 'string',
      'asof?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'category_cd?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CategoryCdSchema).array(),
      ),
      'mission?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MissionSchema).array(),
      ),
      'omit_current_revision_info?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'promulgation_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'promulgation_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'repeal_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RepealStatusSchema).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'order?': 'string',
      'response_format?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(ResponseFormatSchema).or('null'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
