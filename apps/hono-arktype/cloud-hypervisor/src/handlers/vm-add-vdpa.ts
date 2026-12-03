import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VdpaConfigSchema } from '../components'

export const vmAddVdpaHandler = new Hono().put(
  '/vm.add-vdpa',
  sValidator('json', VdpaConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
