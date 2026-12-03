import { Hono } from 'hono'
import {
  getAnythingApiKeyHandler,
  putAnythingApiKeyHandler,
  postAnythingApiKeyHandler,
  postAnythingBasicHandler,
  putAnythingBearerHandler,
  postAnythingBearerHandler,
  getAnythingOauth2Handler,
  putAnythingOauth2Handler,
  postAnythingOauth2Handler,
  deleteAnythingOauth2Handler,
  patchAnythingOauth2Handler,
  postAnythingOpenIdConnectHandler,
  postAnythingNoAuthHandler,
  getAnythingOptionalAuthHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .get(
    '/anything/apiKey',
    getAnythingApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/apiKey',
    putAnythingApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/apiKey',
    postAnythingApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/basic',
    postAnythingBasicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/bearer',
    putAnythingBearerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/bearer',
    postAnythingBearerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/oauth2',
    getAnythingOauth2Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/anything/oauth2',
    putAnythingOauth2Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/oauth2',
    postAnythingOauth2Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/anything/oauth2',
    deleteAnythingOauth2Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/anything/oauth2',
    patchAnythingOauth2Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/openIdConnect',
    postAnythingOpenIdConnectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/no-auth',
    postAnythingNoAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/optional-auth',
    getAnythingOptionalAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
