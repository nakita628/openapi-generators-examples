import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MarkdownOptionSchema } from '../components'

export const markdownHandler = new Hono()
  .post('/markdown', sValidator('json', MarkdownOptionSchema), (c) => { throw new Error('Not implemented') })
  .post('/markdown/raw', (c) => { throw new Error('Not implemented') })
