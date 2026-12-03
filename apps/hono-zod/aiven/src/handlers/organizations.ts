import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UserOrganizationCreateRequestBodySchema } from '../components'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .post('/organizations', sValidator('json', UserOrganizationCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
