import { Elysia, t } from 'elysia'
import { ReportSchema } from '../../components/schemas'
import { CheckModel } from './model'

export const check = new Elysia()
  .model({ Report: ReportSchema })
  .post('/check', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CheckModel.postCheckHeaders,
    body: 'Report',
    response: { 200: t.Void(), 400: t.Void() },
    detail: { tags: [], summary: 'Report an external check result', operationId: 'postCheck' },
  })
