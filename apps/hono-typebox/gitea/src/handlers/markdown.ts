import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MarkdownOptionSchema } from '../components'

export const markdownHandler = new Hono()
  .post('/markdown', tbValidator('json', MarkdownOptionSchema), (c) => { throw new Error('Not implemented') })
  .post('/markdown/raw', (c) => { throw new Error('Not implemented') })
