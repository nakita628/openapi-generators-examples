import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
