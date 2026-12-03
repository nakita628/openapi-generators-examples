import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GraphQLRequestSchema } from '../components'

export const graphqlHandler = new Hono().post(
  '/graphql',
  sValidator('json', Schema.toStandardSchemaV1(GraphQLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
