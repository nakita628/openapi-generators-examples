import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  AiAskSchema,
  AiExtractSchema,
  AiExtractStructuredSchema,
  AiTextGenSchema,
} from '../components'

export const aiHandler = new Hono()
  .post('/ai/ask', sValidator('json', AiAskSchema), (c) => { throw new Error('Not implemented') })
  .post('/ai/text_gen', sValidator('json', AiTextGenSchema), (c) => { throw new Error('Not implemented') })
  .post('/ai/extract', sValidator('json', AiExtractSchema), (c) => { throw new Error('Not implemented') })
  .post('/ai/extract_structured', sValidator('json', AiExtractStructuredSchema), (c) => { throw new Error('Not implemented') })
