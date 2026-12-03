import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    describeRoute({
      description: 'Creates a new price association for a shopping scenario',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'email?': type('unknown').describe("User's email"),
                  id: type('number.integer').describe('Price association ID'),
                  'orderType?': type('string').describe('Order type'),
                  pricetable: type('string').describe(
                    'Name of the Price Table associated with the scenario',
                  ),
                  'state?': type('string').describe('Delivery location'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create price association',
      tags: ['Price Association'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        'email?': type('unknown').describe("User's email"),
        'orderType?': type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        'state?': type('string').describe('Delivery location'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/rules/:priceAssociationId',
    describeRoute({
      description: 'Retrieves price association for a shopping scenario by its ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'email?': type('unknown').describe("User's email"),
                  id: type('number.integer').describe('Price association ID'),
                  'orderType?': type('string').describe('Order type'),
                  pricetable: type('string').describe(
                    'Name of the Price Table associated with the scenario',
                  ),
                  'state?': type('string').describe('Delivery location'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get price association by ID',
      tags: ['Price Association'],
    }),
    validator(
      'param',
      type({
        priceAssociationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_v/custom-prices/rules/:priceAssociationId',
    describeRoute({
      description: 'Updates a price association for a shopping scenario by its ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'email?': type('unknown').describe("User's email"),
                  id: type('number.integer').describe('Price association ID'),
                  'orderType?': type('string').describe('Order type'),
                  pricetable: type('string').describe(
                    'Name of the Price Table associated with the scenario',
                  ),
                  'state?': type('string').describe('Delivery location'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update price association by ID',
      tags: ['Price Association'],
    }),
    validator(
      'param',
      type({
        priceAssociationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        orderType: type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        state: type('string').describe('Delivery location'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_v/custom-prices/rules/:priceAssociationId',
    describeRoute({
      description: 'Disassociates a price association from a shopping scenario by its ID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'OK',
        },
      },
      summary: 'Disassociate price association by ID',
      tags: ['Price Association'],
    }),
    validator(
      'param',
      type({
        priceAssociationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/session/schema',
    describeRoute({
      description: 'Retrieves all custom price for all shopping scenarios',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  fields: type(
                    type({
                      name: type('string').describe('Criteria name'),
                      type: type('string').describe('Criteria type'),
                    }),
                  )
                    .array()
                    .describe('Order Configuration criteria'),
                  'useEmail?': type('boolean').describe(
                    "If the custom price should use the user's e-mail to validate it",
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get custom prices schema',
      tags: ['Custom Prices'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_v/custom-prices/session/schema',
    describeRoute({
      description: 'Creates a new custom price for a shopping scenario or updates an existing one',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  fields: type(
                    type({
                      name: type('string').describe('Criteria name'),
                      type: type('string').describe('Criteria type'),
                    }),
                  )
                    .array()
                    .describe('Order Configuration criteria'),
                  'useEmail?': type('boolean').describe(
                    "If the custom price should use the user's e-mail to validate it",
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create or Update custom prices schema',
      tags: ['Custom Prices'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        fields: type(
          type({
            name: type('string').describe('Criteria name'),
            type: type('string').describe('Criteria type'),
          }),
        )
          .array()
          .describe('Order Configuration criteria'),
        'useEmail?': type('boolean').describe(
          "If the custom price should use the user's e-mail to validate it",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
