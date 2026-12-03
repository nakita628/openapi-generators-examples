import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DataOnboardSchema } from '../components'

export const onboardHandler = new Hono()
  .get('/onboard/hello', (c) => { throw new Error('Not implemented') })
  .post('/onboard/complete', tbValidator('json', DataOnboardSchema), (c) => { throw new Error('Not implemented') })
