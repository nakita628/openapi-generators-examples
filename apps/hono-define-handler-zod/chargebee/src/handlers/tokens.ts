import { Hono } from 'hono'
import {
  postTokensCreateUsingTempTokenHandler,
  postTokensCreateForCardHandler,
  getTokensCbTokenIdHandler,
} from '../routes'

export const tokensHandler = new Hono()
  .post(
    '/tokens/create_using_temp_token',
    postTokensCreateUsingTempTokenHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tokens/create_for_card',
    postTokensCreateForCardHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:cb-token-id',
    getTokensCbTokenIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
