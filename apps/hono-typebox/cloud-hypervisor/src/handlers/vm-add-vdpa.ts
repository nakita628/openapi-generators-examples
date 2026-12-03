import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VdpaConfigSchema } from '../components'

export const vmAddVdpaHandler = new Hono().put(
  '/vm.add-vdpa',
  tbValidator('json', VdpaConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
