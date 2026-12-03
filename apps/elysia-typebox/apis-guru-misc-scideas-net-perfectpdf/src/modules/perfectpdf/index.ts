import { Elysia, t } from 'elysia'
import { PerfectpdfApiBodySchema } from '../../components/schemas'
import { PerfectpdfModel } from './model'

export const perfectpdf = new Elysia()
  .model({ PerfectpdfApiBody: PerfectpdfApiBodySchema })
  .post('/perfectpdf/api', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PerfectpdfApiBody',
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Returns PDF document.', operationId: 'postPerfectpdfApi' },
  })
