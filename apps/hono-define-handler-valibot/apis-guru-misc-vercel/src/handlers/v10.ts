import { Hono } from 'hono'
import { postV10ProjectsIdOrNameEnvHandler } from '../routes'

export const v10Handler = new Hono().post(
  '/v10/projects/:idOrName/env',
  postV10ProjectsIdOrNameEnvHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
