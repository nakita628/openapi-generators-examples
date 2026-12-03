import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PetSchema } from '../components'

export const xExplorerEnabledHandler = new Hono()
  .post('/x-explorer-enabled', sValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
  .patch('/x-explorer-enabled', sValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
