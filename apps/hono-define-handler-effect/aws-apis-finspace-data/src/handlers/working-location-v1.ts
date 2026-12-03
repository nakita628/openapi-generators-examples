import { Hono } from 'hono'
import { postWorkingLocationV1Handler } from '../routes'

export const workingLocationV1Handler = new Hono().post(
  '/workingLocationV1',
  postWorkingLocationV1Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
