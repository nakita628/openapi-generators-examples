import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    restaurantEventId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the offline event created',
                      }),
                    ),
                    restaurantIds: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A CSV of the restaurant IDs added to the offline event',
                      }),
                    ),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        restaurantEventId: '03bff206-d136-405f-b789-95190e9711a4',
                        restaurantIds: '12345',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ValidationErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '500': { description: 'Server Error' },
      },
      summary: 'Create Offline Event',
      tags: ['Restaurant Events', 'publicly-accessible'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-je-requester': Schema.String, 'x-je-user-role': UserRoleSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OfflineRestaurantsRequestModelSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ValidationErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '500': { description: 'Server Error' },
      },
      summary: 'Delete Offline Event',
      tags: ['Restaurant Events', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-je-requester': Schema.String, 'x-je-user-role': UserRoleSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
