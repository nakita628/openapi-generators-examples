import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GraphQLRequestSchema } from '../components'

export const graphqlHandler = new Hono().post(
  '/graphql',
  tbValidator('json', GraphQLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
