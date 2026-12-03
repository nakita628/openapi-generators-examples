import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputJoinStringsSchema, OutputStringSchema } from '../components'

export const joinStringsHandler = new Hono().post(
  '/JoinStrings',
  describeRoute({
    description: 'Join a collection of strings',
    operationId: 'JoinStrings',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Text - Join strings',
    tags: ['Text'],
  }),
  validator('json', InputJoinStringsSchema),
  (c) => { throw new Error('Not implemented') },
)
