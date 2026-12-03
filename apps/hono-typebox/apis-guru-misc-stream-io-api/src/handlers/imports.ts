import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateImportRequestSchema } from '../components'

export const importsHandler = new Hono()
  .get('/imports', (c) => { throw new Error('Not implemented') })
  .post('/imports', tbValidator('json', CreateImportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/imports/:id', (c) => { throw new Error('Not implemented') })
