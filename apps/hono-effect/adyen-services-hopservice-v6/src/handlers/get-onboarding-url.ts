import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetOnboardingUrlRequestSchema } from '../components'

export const getOnboardingUrlHandler = new Hono().post(
  '/getOnboardingUrl',
  sValidator('json', Schema.toStandardSchemaV1(GetOnboardingUrlRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
