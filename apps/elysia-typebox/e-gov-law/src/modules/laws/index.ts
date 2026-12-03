import { Elysia } from 'elysia'
import {
  AmendmentTypeSchema,
  CurrentRevisionStatusSchema,
  ErrorInfoSchema,
  LawInfoSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  LawsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  RevisionInfoSchema,
} from '../../components/schemas'
import { LawsModel } from './model'

export const laws = new Elysia()
  .model({
    AmendmentType: AmendmentTypeSchema,
    CurrentRevisionStatus: CurrentRevisionStatusSchema,
    ErrorInfo: ErrorInfoSchema,
    LawInfo: LawInfoSchema,
    LawNumEra: LawNumEraSchema,
    LawNumType: LawNumTypeSchema,
    LawType: LawTypeSchema,
    LawsResponse: LawsResponseSchema,
    Mission: MissionSchema,
    RepealStatus: RepealStatusSchema,
    RevisionInfo: RevisionInfoSchema,
  })
  .get('/laws', ({ query }) => { throw new Error('Not implemented') }, {
    query: LawsModel.getLawsQuery,
    response: { 200: 'LawsResponse', 400: 'ErrorInfo', 500: 'ErrorInfo' },
    detail: {
      tags: ['laws-api'],
      summary: '法令一覧取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;指定条件に該当する法令データが返却されます。<br>\n> &nbsp;&nbsp;例えば、法令名（`law_title`）を指定した場合、指定した法令名を含む法令データが返却されます。<br>\n> &nbsp;&nbsp;法令種別（`law_type`）を指定した場合、指定した法令種別の法令データが返却されます。<br>\n> &nbsp;&nbsp;指定必須のパラメータはありません。また、全パラメータを組み合わせる必要もありません。<br>\n> &nbsp;&nbsp;必要なパラメータを組み合わせて法令データを取得することができます。<br>\n\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントは、指定条件に該当するデータを`laws`に格納します。<br>\n> &nbsp;&nbsp;`laws`配下に格納されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n<br>\n\n> * `revision_info`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>> &nbsp;&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。<br>\n\n> * `current_revision_info`\n>>  &nbsp;&nbsp;&nbsp;法令の時点（`asof`）等の指定にかかわらず、現時点で最新の改正履歴を格納します。<br>\n',
      operationId: 'get-laws',
    },
  })
