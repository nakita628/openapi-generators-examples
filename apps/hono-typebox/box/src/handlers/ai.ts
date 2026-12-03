import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  AiAskSchema,
  AiExtractSchema,
  AiExtractStructuredSchema,
  AiTextGenSchema,
} from '../components'

export const aiHandler = new Hono()
  .post('/ai/ask', tbValidator('json', AiAskSchema), (c) => { throw new Error('Not implemented') })
  .post('/ai/text_gen', tbValidator('json', AiTextGenSchema), (c) => { throw new Error('Not implemented') })
  .post('/ai/extract', tbValidator('json', AiExtractSchema), (c) => { throw new Error('Not implemented') })
  .post('/ai/extract_structured', tbValidator('json', AiExtractStructuredSchema), (c) => { throw new Error('Not implemented') })
