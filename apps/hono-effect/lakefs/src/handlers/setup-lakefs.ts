import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SetupSchema } from '../components'

export const setupLakefsHandler = new Hono()
  .get('/setup_lakefs', (c) => { throw new Error('Not implemented') })
  .post('/setup_lakefs', sValidator('json', Schema.toStandardSchemaV1(SetupSchema)), (c) => { throw new Error('Not implemented') })
