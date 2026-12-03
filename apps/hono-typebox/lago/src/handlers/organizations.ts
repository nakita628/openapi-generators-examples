import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrganizationUpdateInputSchema } from '../components'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .put('/organizations', tbValidator('json', OrganizationUpdateInputSchema), (c) => { throw new Error('Not implemented') })
