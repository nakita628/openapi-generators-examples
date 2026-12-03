import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserOrganizationCreateRequestBodySchema } from '../components'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .post('/organizations', tbValidator('json', UserOrganizationCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
