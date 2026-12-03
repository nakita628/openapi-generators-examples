import { Hono } from 'hono'
import {
  postV1NameGenerateAccessTokenHandler,
  postV1NameGenerateIdTokenHandler,
  postV1NameSignBlobHandler,
  postV1NameSignJwtHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:name:generateAccessToken',
    postV1NameGenerateAccessTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:generateIdToken',
    postV1NameGenerateIdTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:signBlob',
    postV1NameSignBlobHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:signJwt',
    postV1NameSignJwtHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
