import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApiKeyParamSchema } from '../components'

export const cleanseHandler = new Hono().post(
  '/cleanse/addresses',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) })),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String.annotate({
          description: 'Freeform address input to cleanse\n',
          jsonSchemaExamples: ['10 Downing Street, London, SW2A 2BN'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
