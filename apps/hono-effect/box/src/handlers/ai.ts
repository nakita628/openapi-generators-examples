import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AiAskSchema,
  AiExtractSchema,
  AiExtractStructuredSchema,
  AiTextGenSchema,
} from '../components'

export const aiHandler = new Hono()
  .post('/ai/ask', sValidator('json', Schema.toStandardSchemaV1(AiAskSchema)), (c) => { throw new Error('Not implemented') })
  .post('/ai/text_gen', sValidator('json', Schema.toStandardSchemaV1(AiTextGenSchema)), (c) => { throw new Error('Not implemented') })
  .post('/ai/extract', sValidator('json', Schema.toStandardSchemaV1(AiExtractSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/ai/extract_structured',
    sValidator('json', Schema.toStandardSchemaV1(AiExtractStructuredSchema)),
    (c) => { throw new Error('Not implemented') },
  )
