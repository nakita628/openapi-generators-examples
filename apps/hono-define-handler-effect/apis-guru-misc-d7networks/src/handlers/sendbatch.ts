import { Hono } from 'hono'
import { postSendbatchHandler } from '../routes'

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  postSendbatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
