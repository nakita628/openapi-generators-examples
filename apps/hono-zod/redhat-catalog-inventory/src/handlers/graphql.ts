import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GraphQLRequestSchema } from '../components'

export const graphqlHandler = new Hono().post(
  '/graphql',
  sValidator('json', GraphQLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
