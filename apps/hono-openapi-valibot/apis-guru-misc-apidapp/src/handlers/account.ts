import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const accountHandler = new Hono()
  .post(
    '/account',
    describeRoute({
      description: 'Create new account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string' } } },
        },
      },
      security: [{ Key2: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/account',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:id',
    describeRoute({
      description: 'Get account balance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string' } } },
        },
      },
      security: [{ Key2: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/account/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
