import { Elysia } from 'elysia'
import {
  AmendmentTypeSchema,
  CurrentRevisionStatusSchema,
  ElmSchema,
  ErrorInfoSchema,
  KeywordResponseSchema,
  LawInfoSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  MissionSchema,
  RepealStatusSchema,
  RevisionInfoSchema,
} from '../../components/schemas'
import { KeywordModel } from './model'

export const keyword = new Elysia()
  .model({
    AmendmentType: AmendmentTypeSchema,
    CurrentRevisionStatus: CurrentRevisionStatusSchema,
    Elm: ElmSchema,
    ErrorInfo: ErrorInfoSchema,
    KeywordResponse: KeywordResponseSchema,
    LawInfo: LawInfoSchema,
    LawNumEra: LawNumEraSchema,
    LawNumType: LawNumTypeSchema,
    LawType: LawTypeSchema,
    Mission: MissionSchema,
    RepealStatus: RepealStatusSchema,
    RevisionInfo: RevisionInfoSchema,
  })
  .get('/keyword', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeywordModel.getKeywordQuery,
    response: { 200: 'KeywordResponse', 400: 'ErrorInfo', 500: 'ErrorInfo' },
    detail: {
      tags: ['laws-api'],
      summary: 'キーワード検索API',
      description:
        '## 概要\n> キーワード（`keyword`）を指定必須とし、法令本文内に指定したキーワード（`keyword`）を含む法令を取得します。<br>\n> 本エンドポイントでは、法令本文（`law_full_text`）を対象に全文検索を行います。<br>\n> 指定任意のパラメータと組み合わせることで、返却データを絞り込むことができます。\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n<br>\n\n> * `revision_info`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>> &nbsp;&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。<br>\n\n> * ### `sentences`\n>> &nbsp;&nbsp;キーワード（`keyword`）に該当する法令本文の見出し等の構造（`position`）と条文内容（`text`）が格納されます。\n',
      operationId: 'get-keyword',
    },
  })
