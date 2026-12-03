import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MmeSchema } from '../components'

export const mmeHandler = new Hono()
  .post('/mme/disease', tbValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
  .post('/mme/fly', tbValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
  .post('/mme/mouse', tbValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
  .post('/mme/nematode', tbValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
  .post('/mme/zebrafish', tbValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
