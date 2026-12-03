import { Hono } from 'hono'
import { getCredentialsProgrammaticEnvironmentIdHandler } from '../routes'

export const credentialsHandler = new Hono().get(
  '/credentials/programmatic#environmentId',
  getCredentialsProgrammaticEnvironmentIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
