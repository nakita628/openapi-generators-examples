import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MmeSchema } from '../components'

export const mmeHandler = new Hono()
  .post('/mme/disease', sValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
  .post('/mme/fly', sValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
  .post('/mme/mouse', sValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
  .post('/mme/nematode', sValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
  .post('/mme/zebrafish', sValidator('json', MmeSchema), (c) => { throw new Error('Not implemented') })
