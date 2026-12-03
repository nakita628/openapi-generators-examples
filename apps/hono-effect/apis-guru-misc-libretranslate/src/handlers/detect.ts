import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const detectHandler = new Hono().post(
  '/detect',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.String.annotate({ jsonSchemaExamples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
