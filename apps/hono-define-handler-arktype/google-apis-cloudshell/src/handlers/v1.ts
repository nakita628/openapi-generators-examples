import { Hono } from 'hono'
import {
  postV1EnvironmentAddPublicKeyHandler,
  postV1EnvironmentRemovePublicKeyHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  postV1NameAuthorizeHandler,
  postV1NameCancelHandler,
  postV1NameStartHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:environment:addPublicKey',
    postV1EnvironmentAddPublicKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:environment:removePublicKey',
    postV1EnvironmentRemovePublicKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:authorize',
    postV1NameAuthorizeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:start',
    postV1NameStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
