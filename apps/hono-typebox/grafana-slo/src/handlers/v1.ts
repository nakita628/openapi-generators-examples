import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReportV1ReportSchema, SloV00SloSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/report', (c) => { throw new Error('Not implemented') })
  .post('/v1/report', tbValidator('json', ReportV1ReportSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/report/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/report/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ReportV1ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/report/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/slo', (c) => { throw new Error('Not implemented') })
  .post('/v1/slo', tbValidator('json', SloV00SloSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/slo/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/slo/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SloV00SloSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/slo/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
