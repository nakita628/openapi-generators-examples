import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorResponseContentSchema,
  EventFilterSchema,
  EventParameterInfoSchema,
  OverviewEventSchema,
  OverviewEventPagedResultsPublicSchema,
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

export const eventsHandler = new Hono()
  .post(
    '/events/paged',
    describeRoute({
      description:
        'Get overview event paged. If there are more results, you also get a continuation token which you can add to the event filter.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OverviewEventPagedResultsPublicSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(OverviewEventPagedResultsPublicSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(OverviewEventPagedResultsPublicSchema)),
            },
          },
          description:
            'Returns paged result with found events and continuation token, if database holds more events.',
        },
        '204': { description: 'No event could be found (with passed filter)' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required parameters could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get overview event paged.',
      tags: ['Events'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EventFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/overview',
    describeRoute({
      description: 'Get overview event by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OverviewEventSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(OverviewEventSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(OverviewEventSchema)) },
          },
          description: 'Returns overview event with specific id.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required parameters could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Event with specified id could not be found.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get overview event',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ eventId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/parameters',
    describeRoute({
      description: 'Get parameters of an event by id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventParameterInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventParameterInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventParameterInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get event parameters',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ eventId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
