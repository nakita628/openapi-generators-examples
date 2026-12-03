import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TransferProjectsToOrganizationRequestSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/me/organizations', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/me/projects/transfer',
    tbValidator('json', TransferProjectsToOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
