import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const blockHandler = new Hono()
  .get(
    '/block',
    describeRoute({
      description: 'Access detailed block information',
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
    '/block',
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
    '/block/:id',
    describeRoute({
      description: 'Get information about particular block',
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
    '/block/:id',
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
  .get(
    '/block/:id/transaction',
    describeRoute({
      description: 'Get transaction count within block',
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
    '/block/:id/transaction',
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
  .get(
    '/block/:id/transaction/:index',
    describeRoute({
      description: 'Get information about particular transaction within block',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: '200 response',
          headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string' } } },
        },
      },
      security: [{ Key2: [] }],
    }),
    validator('param', v.object({ index: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id/transaction/:index',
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
    validator('param', v.object({ id: v.string(), index: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
