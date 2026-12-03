import { Hono } from 'hono'
import { postHostFactoryTokensHandler, deleteHostFactoryTokensTokenHandler } from '../routes'

export const hostFactoryTokensHandler = new Hono()
  .post(
    '/host_factory_tokens',
    postHostFactoryTokensHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/host_factory_tokens/:token',
    deleteHostFactoryTokensTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
