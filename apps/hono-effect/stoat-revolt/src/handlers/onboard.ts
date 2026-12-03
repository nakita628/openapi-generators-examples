import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DataOnboardSchema } from '../components'

export const onboardHandler = new Hono()
  .get('/onboard/hello', (c) => { throw new Error('Not implemented') })
  .post(
    '/onboard/complete',
    sValidator('json', Schema.toStandardSchemaV1(DataOnboardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
