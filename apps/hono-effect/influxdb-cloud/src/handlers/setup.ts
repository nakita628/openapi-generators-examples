import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OnboardingRequestSchema } from '../components'

export const setupHandler = new Hono()
  .get(
    '/setup',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OnboardingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/user',
    sValidator('json', Schema.toStandardSchemaV1(OnboardingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
