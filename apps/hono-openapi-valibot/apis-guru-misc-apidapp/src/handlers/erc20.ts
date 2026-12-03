import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const erc20Handler = new Hono()
  .get(
    '/erc20',
    describeRoute({
      description: 'Get token information such as name, total amount in circulation, etc',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/erc20',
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
    '/erc20',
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
    '/erc20/:address',
    describeRoute({
      description: 'Get information amout token balance in the account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
        },
      },
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/erc20/:address',
    describeRoute({
      description: 'Transfer tokens to another account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
        },
      },
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/erc20/:address',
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
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
