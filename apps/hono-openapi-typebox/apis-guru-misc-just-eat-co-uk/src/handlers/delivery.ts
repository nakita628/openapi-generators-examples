import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateDeliveryPoolSchema,
  DeliveryPoolHoursSchema,
  DeliveryRestaurantslistSchema,
  EstimatedDeliveryTimeSchema,
  EstimatedTimeSchema,
  PatchDeliveryPoolSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const deliveryHandler = new Hono()
  .get(
    '/delivery/estimate',
    describeRoute({
      deprecated: true,
      description: 'Get delivery estimate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EstimatedDeliveryTimeSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get delivery estimate',
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          restaurantReference: Type.String(),
          toLat: Type.Optional(Type.String()),
          toLon: Type.Optional(Type.String()),
          toPostcode: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools',
    describeRoute({
      description:
        'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    b9c6673b8e5948b98cfbd14a982de2c2: {
                      name: 'Toronto - East',
                      restaurants: [789],
                    },
                    d5f72466a6dd49a08166d5a044c5b9e4: {
                      name: 'Toronto - West',
                      restaurants: [123, 456],
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    'delivery-pool-id': Type.Optional(
                      Type.Object({
                        name: Type.Optional(
                          Type.String({
                            description:
                              'The name of the pool, used by operations teams, in reports, etc.',
                          }),
                        ),
                        restaurants: Type.Optional(
                          Type.Array(Type.Number(), {
                            description:
                              'A list of Just Eat restaurant ids served by the delivery pool.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '500': {
          content: { 'text/plain': { examples: { response: { value: 'Internal Server Error' } } } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get your delivery pools',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/delivery/pools',
    describeRoute({
      description:
        'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
      responses: {
        '201': { description: 'Pool has been created.' },
        '400': {
          content: {
            'application/json': {
              examples: { response: { value: { name: ["'Name' should not be empty"] } } },
            },
          },
          description:
            'There was something invalid in your request - check response body for details',
        },
        '500': {
          content: { 'text/plain': { examples: { response: { value: 'Internal Server Error' } } } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new delivery pool',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('json', toStandardSchemaV1(CreateDeliveryPoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools/:deliveryPoolId',
    describeRoute({
      description:
        'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { name: 'Toronto - West', restaurants: [123, 456] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    name: Type.Optional(
                      Type.String({
                        description:
                          'The name of the pool, used by operations teams, in reports, etc.',
                      }),
                    ),
                    restaurants: Type.Optional(
                      Type.Array(Type.Number(), {
                        description:
                          'A list of Just Eat restaurant ids served by the delivery pool.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '404': { description: 'The pool could not be found' },
        '500': {
          content: { 'text/plain': { examples: { response: { value: 'Internal Server Error' } } } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get an individual delivery pool',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId',
    describeRoute({
      description: 'Replace an existing delivery pool changing all of its properties',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                response: { value: { name: 'Toronto - West', restaurants: [123, 456] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    name: Type.Optional(
                      Type.String({
                        description:
                          'The name of the pool, used by operations teams, in reports, etc.',
                      }),
                    ),
                    restaurants: Type.Optional(
                      Type.Array(Type.Number(), {
                        description:
                          'A list of Just Eat restaurant ids served by the delivery pool.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Pool has been replaced',
        },
        '400': {
          content: {
            'application/json': {
              examples: { response: { value: { name: ["'Name' should not be empty"] } } },
            },
          },
          description:
            'There was something invalid in your request - check response body for details',
        },
        '404': { description: 'The pool could not be found' },
        '409': {
          content: {
            'text/plain': {
              examples: {
                response: {
                  value:
                    'Restaurant(s) are already assigned to pools : `{RestaurantId:55474, PoolId:cccebb96452349b799b71a7adc51df66}`',
                },
              },
            },
          },
          description: 'A restaurant in your request already belongs to another pool',
        },
        '500': {
          content: { 'text/plain': { examples: { response: { value: 'Internal Server Error' } } } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Replace an existing delivery pool',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateDeliveryPoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId',
    describeRoute({
      description: 'The restaurants will no longer be associated with the pool.',
      responses: {
        '200': { description: 'Pool deleted' },
        '404': { description: 'The pool could not be found' },
        '500': {
          content: { 'text/plain': { examples: { response: { value: 'Internal Server Error' } } } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete a delivery pool',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delivery/pools/:deliveryPoolId',
    describeRoute({
      description: 'Modify a delivery pool, changing its name, restaurants or both',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                response: { value: { name: 'Toronto - North', restaurants: [123, 456] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    name: Type.Optional(
                      Type.String({
                        description:
                          'The name of the pool, used by operations teams, in reports, etc.',
                      }),
                    ),
                    restaurants: Type.Optional(
                      Type.Array(Type.Number(), {
                        description:
                          'A list of Just Eat restaurant ids served by the delivery pool.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Pool has been updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: { response: { value: { name: ["'Name' should not be empty"] } } },
            },
          },
          description:
            'There was something invalid in your request - check response body for details',
        },
        '404': { description: 'The pool could not be found' },
        '409': {
          content: {
            'text/plain': {
              examples: {
                response: {
                  value:
                    'Restaurant(s) are already assigned to pools : `{RestaurantId:55474, PoolId:cccebb96452349b799b71a7adc51df66}`',
                },
              },
            },
          },
          description: 'A restaurant in your request already belongs to another pool',
        },
        '500': {
          content: { 'text/plain': { examples: { response: { value: 'Internal Server Error' } } } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Modify a delivery pool',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchDeliveryPoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    describeRoute({
      description:
        'Get the current amount of time it will take a driver to collect a new order from a restaurant in the pool.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { request: { value: { bestGuess: '00:35:00' } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    bestGuess: Type.Optional(
                      Type.String({ description: 'Your best estimation (hh:mm:ss)' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '404': { description: 'The pool could not be found' },
      },
      summary: 'Get availability for pickup',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    describeRoute({
      description:
        'Set the average amount of time it will take a driver to collect a new order from a restaurant in the pool.',
      responses: {
        '202': { description: 'Update will take effect shortly' },
        '404': { description: 'The pool could not be found' },
      },
      summary: 'Set availability for pickup',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    validator('json', toStandardSchemaV1(EstimatedTimeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/hours',
    describeRoute({
      description:
        'Set the daily start and end times for a pool or set closed flag if the pool does not operate on that day. Start and end times for all days must be provided. Though the API accepts array of start and end times for each day, multiple start and end time for a day are not accepted. If the end time for a day is equal to or before start time, end time will be considered as time for the next day.',
      responses: {
        '200': { description: 'Pool hours have been updated' },
        '404': { description: 'The pool could not be found' },
      },
      summary: 'Set the delivery pools daily start and end times',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    validator('json', toStandardSchemaV1(DeliveryPoolHoursSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/restaurants',
    describeRoute({
      description: 'Add additional restaurants to a delivery pool',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { restaurants: [123, 456] } } },
              schema: resolver(toStandardSchemaV1(DeliveryRestaurantslistSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          description:
            'There was something invalid in your request - check response body for details',
        },
        '404': { description: 'The pool could not be found' },
        '409': {
          description:
            'The restaurants could not be added to the pool. Typically this is because they are already assigned to another pool',
        },
      },
      summary: 'Add restaurants to an existing delivery pool',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId/restaurants',
    describeRoute({
      description: 'Remove restaurants from a delivery pool',
      responses: {
        '200': { description: 'Pool has been updated' },
        '400': {
          description:
            'There was something invalid in your request - check response body for details',
        },
        '404': { description: 'The pool could not be found' },
      },
      summary: 'Remove restaurants from a delivery pool',
      tags: ['Delivery Pools API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deliveryPoolId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            restaurants: Type.Optional(
              Type.Array(Type.Number(), {
                description: 'A list of Just Eat restaurant ids served by the delivery pool.',
              }),
            ),
          },
          { examples: [{ restaurants: [123, 456] }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
