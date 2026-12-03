import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrganizationUpdateInputSchema } from '../components'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .put('/organizations', sValidator('json', OrganizationUpdateInputSchema), (c) => { throw new Error('Not implemented') })
