import { Hono } from 'hono'

export const requestBodyMultiMediaTypesHandler = new Hono().post(
  '/requestBody-multi-media-types',
  (c) => { throw new Error('Not implemented') },
)
