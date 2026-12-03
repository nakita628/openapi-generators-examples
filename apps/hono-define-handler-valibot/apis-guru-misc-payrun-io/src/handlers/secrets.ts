import { Hono } from 'hono'
import { getSecretsHandler, postSecretsHandler } from '../routes'

export const secretsHandler = new Hono()
  .get(
    '/Secrets',
    getSecretsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Secrets',
    postSecretsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
