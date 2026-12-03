import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DealerSchema, ErrorSchema } from '../components'

export const dealerHandler = new Hono()
  .get(
    '/dealer/car/uk/:id',
    describeRoute({
      description: "Get a particular dealer's information by its id",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealerSchema) } },
          description: 'Dealer for the given id',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Dealer by id',
      tags: ['Dealer API'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealer/car/:id',
    describeRoute({
      description: "Get a particular dealer's information by its id",
      operationId: 'getDealer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealerSchema) } },
          description: 'Dealer for the given id',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Dealer by id',
      tags: ['Dealer API'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealer/heavy-equipment/:id',
    describeRoute({
      description: "Get a particular dealer's information by its id",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealerSchema) } },
          description: 'Dealer for the given id',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Dealer by id',
      tags: ['Dealer API'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealer/motorcycle/:id',
    describeRoute({
      description: "Get a particular dealer's information by its id",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealerSchema) } },
          description: 'Dealer for the given id',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Dealer by id',
      tags: ['Dealer API'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealer/rv/:id',
    describeRoute({
      description: "Get a particular dealer's information by its id",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealerSchema) } },
          description: 'Dealer for the given id',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Dealer by id',
      tags: ['Dealer API'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
