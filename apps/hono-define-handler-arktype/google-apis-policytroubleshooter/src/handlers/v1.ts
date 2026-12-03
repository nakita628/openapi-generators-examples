import { Hono } from 'hono'
import { postV1IamTroubleshootHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/iam:troubleshoot',
  postV1IamTroubleshootHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
