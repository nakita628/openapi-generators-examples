import { Hono } from 'hono'
import { postGraphqlHandler, postGraphqlMutationHandler } from '../routes'

export const graphqlHandler = new Hono()
  .post(
    '/graphql',
    postGraphqlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graphql/mutation',
    postGraphqlMutationHandler(async (c) => { throw new Error('Not implemented') }),
  )
