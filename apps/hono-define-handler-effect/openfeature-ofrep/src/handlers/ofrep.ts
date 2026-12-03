import { Hono } from 'hono'
import { postOfrepV1EvaluateFlagsKeyHandler, postOfrepV1EvaluateFlagsHandler } from '../routes'

export const ofrepHandler = new Hono()
  .post(
    '/ofrep/v1/evaluate/flags/:key',
    postOfrepV1EvaluateFlagsKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ofrep/v1/evaluate/flags',
    postOfrepV1EvaluateFlagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
