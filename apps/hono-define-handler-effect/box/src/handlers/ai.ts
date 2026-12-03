import { Hono } from 'hono'
import {
  postAiAskHandler,
  postAiTextGenHandler,
  postAiExtractHandler,
  postAiExtractStructuredHandler,
} from '../routes'

export const aiHandler = new Hono()
  .post(
    '/ai/ask',
    postAiAskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/text_gen',
    postAiTextGenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/extract',
    postAiExtractHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/extract_structured',
    postAiExtractStructuredHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
