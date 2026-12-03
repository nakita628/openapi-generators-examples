import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OfflineRestaurantsRequestModelSchema,
  UserRoleSchema,
  ValidationErrorSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/:tenant/restaurants/event/offline',
    describeRoute({
      description:
        'Creates an event for the specified restaurants that indicates a reason for those restaurants to be offline.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'restaurantEventId?': type('string').describe(
                    'The ID of the offline event created',
                  ),
                  'restaurantIds?': type('string').describe(
                    'A CSV of the restaurant IDs added to the offline event',
                  ),
                }),
              ),
            },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(type(ValidationErrorSchema).array()) },
          },
          description: 'Bad Request',
        },
        '500': { description: 'Server Error' },
      },
      summary: 'Create Offline Event',
      tags: ['Restaurant Events', 'publicly-accessible'],
    }),
    validator('param', type({ tenant: 'string' })),
    validator('header', type({ 'x-je-requester': 'string', 'x-je-user-role': UserRoleSchema })),
    validator('json', OfflineRestaurantsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:tenant/restaurants/:id/event/offline',
    describeRoute({
      description:
        'Removes specified restaurant from offline events. If role header is `System` or `Operations` only events created by the specified role will be affected. If role header is `Restaurant` then all events that have `allowRestaurantOverride=true` will be affected.',
      responses: {
        '200': { description: 'No Events to Delete' },
        '202': { description: 'Request Succeeded' },
        '400': {
          content: {
            'application/json': { schema: resolver(type(ValidationErrorSchema).array()) },
          },
          description: 'Bad Request',
        },
        '500': { description: 'Server Error' },
      },
      summary: 'Delete Offline Event',
      tags: ['Restaurant Events', 'publicly-accessible'],
    }),
    validator('param', type({ tenant: 'string', id: 'string' })),
    validator('header', type({ 'x-je-requester': 'string', 'x-je-user-role': UserRoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
