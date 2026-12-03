import { Hono } from 'hono'
import { postV1beta1ParentExternalAccountKeysHandler } from '../routes'

export const v1beta1Handler = new Hono().post(
  '/v1beta1/:parent/externalAccountKeys',
  postV1beta1ParentExternalAccountKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
