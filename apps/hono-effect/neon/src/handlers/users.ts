import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TransferProjectsToOrganizationRequestSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/me/organizations', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/me/projects/transfer',
    sValidator('json', Schema.toStandardSchemaV1(TransferProjectsToOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
