import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  SortingSchema,
  EventSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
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

export const eventsListHandler = new Hono().post(
  '/events.list',
  describeRoute({
    tags: ['Events'],
    summary: 'List all events',
    description: 'Events are an audit trail of important events that happen in the knowledge base.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(Type.Array(EventSchema)),
                  pagination: Type.Optional(PaginationSchema),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'eventsList',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        SortingSchema,
        Type.Object({
          name: Type.Optional(
            Type.String({
              description:
                'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
            }),
          ),
          actorId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Filter to events performed by the selected user',
            }),
          ),
          documentId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Filter to events performed in the selected document',
            }),
          ),
          collectionId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Filter to events performed in the selected collection',
            }),
          ),
          auditLog: Type.Optional(
            Type.Boolean({
              description:
                'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
            }),
          ),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
