import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      law_id: z.string().exactOptional(),
      law_num: z.string().exactOptional(),
      law_num_era: LawNumEraSchema.exactOptional(),
      law_num_num: z.string().exactOptional(),
      law_num_type: LawNumTypeSchema.exactOptional(),
      law_num_year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      law_title: z.string().exactOptional(),
      law_title_kana: z.string().exactOptional(),
      law_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LawTypeSchema),
        )
        .exactOptional(),
      amendment_law_id: z.string().exactOptional(),
      asof: z.iso.date().exactOptional(),
      category_cd: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CategoryCdSchema),
        )
        .exactOptional(),
      mission: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MissionSchema),
        )
        .exactOptional(),
      omit_current_revision_info: z.stringbool().exactOptional(),
      promulgation_date_from: z.iso.date().exactOptional(),
      promulgation_date_to: z.iso.date().exactOptional(),
      repeal_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RepealStatusSchema),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      order: z.string().exactOptional(),
      response_format: z
        .preprocess((val) => (val === 'null' ? null : val), ResponseFormatSchema.nullable())
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
