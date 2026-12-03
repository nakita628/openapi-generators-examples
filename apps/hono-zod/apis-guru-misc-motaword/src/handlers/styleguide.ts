import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountStyleGuideUploadRequestSchema } from '../components'

export const styleguideHandler = new Hono()
  .get('/styleguide', (c) => { throw new Error('Not implemented') })
  .post(
    '/styleguide',
    sValidator('json', AccountStyleGuideUploadRequestSchema),
    sValidator('form', AccountStyleGuideUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
