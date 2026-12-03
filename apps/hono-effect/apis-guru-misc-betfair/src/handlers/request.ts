import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AllRequestTypesExampleSchema } from '../components'

export const requestHandler = new Hono().post(
  '/request',
  sValidator('json', Schema.toStandardSchemaV1(AllRequestTypesExampleSchema)),
  (c) => { throw new Error('Not implemented') },
)
