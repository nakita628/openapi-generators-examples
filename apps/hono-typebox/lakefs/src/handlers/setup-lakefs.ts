import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SetupSchema } from '../components'

export const setupLakefsHandler = new Hono()
  .get('/setup_lakefs', (c) => { throw new Error('Not implemented') })
  .post('/setup_lakefs', tbValidator('json', SetupSchema), (c) => { throw new Error('Not implemented') })
