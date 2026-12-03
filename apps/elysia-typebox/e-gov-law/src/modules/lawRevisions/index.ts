import { Elysia } from 'elysia'
import {
  AmendmentTypeSchema,
  CurrentRevisionStatusSchema,
  ErrorInfoSchema,
  LawInfoSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawRevisionsResponseSchema,
  LawTypeSchema,
  MissionSchema,
  RepealStatusSchema,
  RevisionInfoSchema,
} from '../../components/schemas'
import { LawRevisionsModel } from './model'

export const lawRevisions = new Elysia()
  .model({
    AmendmentType: AmendmentTypeSchema,
    CurrentRevisionStatus: CurrentRevisionStatusSchema,
    ErrorInfo: ErrorInfoSchema,
    LawInfo: LawInfoSchema,
    LawNumEra: LawNumEraSchema,
    LawNumType: LawNumTypeSchema,
    LawRevisionsResponse: LawRevisionsResponseSchema,
    LawType: LawTypeSchema,
    Mission: MissionSchema,
    RepealStatus: RepealStatusSchema,
    RevisionInfo: RevisionInfoSchema,
  })
  .get('/law_revisions/:law_id_or_num', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LawRevisionsModel.getRevisionsParams,
    query: LawRevisionsModel.getRevisionsQuery,
    response: { 200: 'LawRevisionsResponse', 400: 'ErrorInfo', 500: 'ErrorInfo' },
    detail: {
      tags: ['laws-api'],
      summary: '法令履歴一覧取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）又は法令番号（`law_num`）を指定必須として、指定した法令の改正履歴が返却されます。<br>\n> &nbsp;&nbsp;改正履歴は`revisions`配下に格納されており、上から法令履歴ID（`law_revision_id`）が新しい順で改正履歴が返却されます。<br>\n> &nbsp;&nbsp;指定任意のパラメータと組み合わせることで、返却データを絞り込むことができます。<br>\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しない法令データが格納されます。\n\n> * `revisions`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存する法令データが格納されます。<br>\n',
      operationId: 'get-revisions',
    },
  })
