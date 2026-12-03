import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EmptySchema } from '../components'

export const keyHandler = new Hono()
  .get(
    '/key',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
        },
      },
    }),
    validator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/key',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/key',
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
  .delete(
    '/key/:key',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
        },
      },
    }),
    validator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/key/:key',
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
    validator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
