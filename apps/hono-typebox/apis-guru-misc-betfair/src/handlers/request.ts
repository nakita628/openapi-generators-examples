import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AllRequestTypesExampleSchema } from '../components'

export const requestHandler = new Hono().post(
  '/request',
  tbValidator('json', AllRequestTypesExampleSchema),
  (c) => { throw new Error('Not implemented') },
)
