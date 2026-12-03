import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReportV1ReportSchema, SloV00SloSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/report', (c) => { throw new Error('Not implemented') })
  .post('/v1/report', sValidator('json', ReportV1ReportSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/report/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/report/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ReportV1ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/report/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/slo', (c) => { throw new Error('Not implemented') })
  .post('/v1/slo', sValidator('json', SloV00SloSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/slo/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/slo/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SloV00SloSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/slo/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
