import { Hono } from 'hono'
import { getServiceCredentialTypesHandler, getServiceCredentialTypesIdHandler } from '../routes'

export const serviceCredentialTypesHandler = new Hono()
  .get(
    '/service_credential_types',
    getServiceCredentialTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_credential_types/:id',
    getServiceCredentialTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
