import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MarkdownOptionSchema } from '../components'

export const markdownHandler = new Hono()
  .post('/markdown', sValidator('json', Schema.toStandardSchemaV1(MarkdownOptionSchema)), (c) => { throw new Error('Not implemented') })
  .post('/markdown/raw', (c) => { throw new Error('Not implemented') })
