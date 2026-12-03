import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AllRequestTypesExampleSchema } from '../components'

export const requestHandler = new Hono().post(
  '/request',
  sValidator('json', AllRequestTypesExampleSchema),
  (c) => { throw new Error('Not implemented') },
)
