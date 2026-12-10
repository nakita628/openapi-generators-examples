import { Hono } from 'hono'
import { postGraphqlHandler } from '../routes'

export const graphqlHandler = new Hono().post(
  '/graphql',
  postGraphqlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
