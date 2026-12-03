import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OfflineRestaurantsRequestModelSchema,
  UserRoleSchema,
  ValidationErrorSchema,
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      restaurantEventId: Type.Optional(
                        Type.String({ description: 'The ID of the offline event created' }),
                      ),
                      restaurantIds: Type.Optional(
                        Type.String({
                          description: 'A CSV of the restaurant IDs added to the offline event',
                        }),
                      ),
                    },
                    {
                      examples: [
                        {
                          restaurantEventId: '03bff206-d136-405f-b789-95190e9711a4',
                          restaurantIds: '12345',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ValidationErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '500': { description: 'Server Error' },
      },
      summary: 'Create Offline Event',
      tags: ['Restaurant Events', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenant: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-je-requester': Type.String(), 'x-je-user-role': UserRoleSchema }),
      ),
    ),
    validator('json', toStandardSchemaV1(OfflineRestaurantsRequestModelSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ValidationErrorSchema))),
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
      toStandardSchemaV1(Type.Object({ tenant: Type.String(), id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-je-requester': Type.String(), 'x-je-user-role': UserRoleSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
