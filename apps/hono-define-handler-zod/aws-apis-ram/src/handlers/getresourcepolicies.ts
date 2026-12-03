import { Hono } from 'hono'
import { postGetresourcepoliciesHandler } from '../routes'

export const getresourcepoliciesHandler = new Hono().post(
  '/getresourcepolicies',
  postGetresourcepoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
