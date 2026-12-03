import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountGlossaryUploadRequestSchema } from '../components'

export const glossaryHandler = new Hono()
  .get('/glossary', (c) => { throw new Error('Not implemented') })
  .post(
    '/glossary',
    sValidator('json', AccountGlossaryUploadRequestSchema),
    sValidator('form', AccountGlossaryUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
