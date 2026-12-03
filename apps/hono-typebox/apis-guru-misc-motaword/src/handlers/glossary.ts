import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccountGlossaryUploadRequestSchema } from '../components'

export const glossaryHandler = new Hono()
  .get('/glossary', (c) => { throw new Error('Not implemented') })
  .post(
    '/glossary',
    tbValidator('json', AccountGlossaryUploadRequestSchema),
    tbValidator('form', AccountGlossaryUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
