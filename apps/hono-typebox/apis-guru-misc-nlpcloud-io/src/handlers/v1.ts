import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserRequestInSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/en_core_web_sm/', (c) => { throw new Error('Not implemented') })
  .post('/v1/en_core_web_sm/dependencies', tbValidator('json', UserRequestInSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/en_core_web_sm/entities', tbValidator('json', UserRequestInSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/en_core_web_sm/sentence-dependencies',
    tbValidator('json', UserRequestInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/en_core_web_sm/version', (c) => { throw new Error('Not implemented') })
