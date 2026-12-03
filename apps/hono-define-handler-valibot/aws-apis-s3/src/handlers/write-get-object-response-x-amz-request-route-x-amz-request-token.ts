import { Hono } from 'hono'
import { postWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler } from '../routes'

export const writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = new Hono().post(
  '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
  postWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
