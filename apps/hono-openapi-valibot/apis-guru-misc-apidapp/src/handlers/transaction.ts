import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const transactionHandler = new Hono()
  .post(
    '/transaction',
    describeRoute({
      description: 'Create a new transaction. Transfer Ether between accounts',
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
    '/transaction',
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
    '/transaction/:hash',
    describeRoute({
      description: 'Get information about transaction by the transaction hash value',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string' } } },
        },
      },
      security: [{ Key2: [] }],
    }),
    validator('param', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transaction/:hash',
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
    validator('param', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction/:hash/receipt',
    describeRoute({
      description: 'Get receipt detail information',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string' } } },
        },
      },
      security: [{ Key2: [] }],
    }),
    validator('param', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transaction/:hash/receipt',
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
    validator('param', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
