import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccountStyleGuideUploadRequestSchema } from '../components'

export const styleguideHandler = new Hono()
  .get('/styleguide', (c) => { throw new Error('Not implemented') })
  .post(
    '/styleguide',
    tbValidator('json', AccountStyleGuideUploadRequestSchema),
    tbValidator('form', AccountStyleGuideUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
