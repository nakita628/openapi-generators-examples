import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SpecialEventFieldsSchema,
  SpecialEventSchema,
  SpecialEventCollectionSchema,
  BadRequestResponse,
  NotFoundResponse,
  UnauthorizedResponse,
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

export const specialEventsHandler = new Hono()
  .get(
    '/special-events',
    describeRoute({
      summary: 'List special events',
      description: 'Return a list of upcoming special events at the museum.',
      operationId: 'listSpecialEvents',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpecialEventCollectionSchema)),
              examples: {
                default_example: { $ref: '#/components/examples/ListSpecialEventsResponseExample' },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String({ format: 'date', examples: ['2023-02-23'] })),
          endDate: Type.Optional(Type.String({ format: 'date', examples: ['2023-04-18'] })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/special-events',
    describeRoute({
      summary: 'Create special events',
      description: 'Creates a new special event for the museum.',
      operationId: 'createSpecialEvent',
      tags: ['Events'],
      responses: {
        '201': {
          description: 'Created.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpecialEventSchema)),
              examples: {
                default_example: {
                  $ref: '#/components/examples/CreateSpecialEventResponseExample',
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SpecialEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Get special event',
      description: 'Get details about a special event.',
      operationId: 'getSpecialEvent',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpecialEventSchema)),
              examples: {
                default_example: { $ref: '#/components/examples/GetSpecialEventResponseExample' },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          eventId: Type.String({
            format: 'uuid',
            examples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Delete special event',
      description:
        'Delete a special event from the collection. Allows museum to cancel planned events.',
      operationId: 'deleteSpecialEvent',
      tags: ['Events'],
      responses: {
        '204': { description: 'Success - no content.' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          eventId: Type.String({
            format: 'uuid',
            examples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Update special event',
      description: 'Update the details of a special event.',
      operationId: 'updateSpecialEvent',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpecialEventSchema)),
              examples: {
                default_example: {
                  $ref: '#/components/examples/UpdateSpecialEventResponseExample',
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          eventId: Type.String({
            format: 'uuid',
            examples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SpecialEventFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
