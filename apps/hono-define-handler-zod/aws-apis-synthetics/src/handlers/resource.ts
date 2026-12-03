import { Hono } from 'hono'
import { postResourceResourceArnGroupsHandler } from '../routes'

export const resourceHandler = new Hono().post(
  '/resource/:resourceArn/groups',
  postResourceResourceArnGroupsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
)
