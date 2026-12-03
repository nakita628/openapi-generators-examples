import { Hono } from 'hono'
import {
  getSchemasRegistrationsIndexHandler,
  getSchemasRegistrationsRegistrationSchemaIdHandler,
} from '../routes'

export const schemasHandler = new Hono()
  .get(
    '/schemas/registrations/',
    getSchemasRegistrationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schemas/registrations/:registration_schema_id',
    getSchemasRegistrationsRegistrationSchemaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
