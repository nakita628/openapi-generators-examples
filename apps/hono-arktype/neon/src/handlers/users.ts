import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TransferProjectsToOrganizationRequestSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/me/organizations', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/me/projects/transfer',
    sValidator('json', TransferProjectsToOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
