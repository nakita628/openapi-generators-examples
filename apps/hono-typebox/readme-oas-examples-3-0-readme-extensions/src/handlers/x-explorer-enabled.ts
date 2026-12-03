import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PetSchema } from '../components'

export const xExplorerEnabledHandler = new Hono()
  .post('/x-explorer-enabled', tbValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
  .patch('/x-explorer-enabled', tbValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
