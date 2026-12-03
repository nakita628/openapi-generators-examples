import { Hono } from 'hono'
import { postRequestBodyMultiMediaTypesHandler } from '../routes'

export const requestBodyMultiMediaTypesHandler = new Hono().post(
  '/requestBody-multi-media-types',
  postRequestBodyMultiMediaTypesHandler(async (c) => { throw new Error('Not implemented') }),
)
