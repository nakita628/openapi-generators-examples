import { Hono } from 'hono'
import { postProfilingGroupsClientTokenHandler } from '../routes'

export const profilingGroupsClientTokenHandler = new Hono().post(
  '/profilingGroups#clientToken',
  postProfilingGroupsClientTokenHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
