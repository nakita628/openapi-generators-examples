import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EventResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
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

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    summary: 'Get events on a resource',
    description:
      'Returns the full record for all events that have occurred since the sync\ntoken was created.\n\nA `GET` request to the endpoint `/[path_to_resource]/events` can be made in\nlieu of including the resource ID in the data for the request.\n\nAsana limits a single sync token to 100 events. If more than 100 events exist\nfor a given resource, `has_more: true` will be returned in the response, indicating\nthat there are more events to pull.\n\n*Note: The resource returned will be the resource that triggered the\nevent. This may be different from the one that the events were requested\nfor. For example, a subscription to a project will contain events for\ntasks contained within the project.*',
    tags: ['Events'],
    operationId: 'getEvents',
    responses: {
      '200': {
        description: 'Successfully retrieved events.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    data: Type.Optional(Type.Array(EventResponseSchema)),
                    sync: Type.Optional(
                      Type.String({
                        description:
                          'A sync token to be used with the next call to the /events endpoint.',
                        examples: ['de4774f6915eae04714ca93bb2f5ee81'],
                      }),
                    ),
                    has_more: Type.Optional(
                      Type.Boolean({
                        description: 'Indicates whether there are more events to pull.',
                        examples: [true],
                      }),
                    ),
                  },
                  {
                    description:
                      'The full record for all events that have occurred since the sync token was created.',
                  },
                ),
              ),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '412': {
        description: 'The request is missing or has an expired sync token.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  errors: Type.Optional(
                    Type.Array(
                      Type.Object({
                        message: Type.Optional(
                          Type.String({
                            description:
                              'Message providing more detail about the error that occurred, if available.',
                            examples: [
                              'Sync token invalid or too old. If you are attempting to keep resources in sync, you must fetch the full dataset for this query now and use the new sync token for the next sync.',
                            ],
                            readOnly: true,
                          }),
                        ),
                      }),
                    ),
                  ),
                  sync: Type.Optional(
                    Type.String({
                      description:
                        'A sync token to be used with the next call to the /events endpoint.',
                      examples: ['de4774f6915eae04714ca93bb2f5ee81'],
                      readOnly: true,
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        resource: Type.String(),
        sync: Type.Optional(Type.String()),
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('action'),
              Type.Literal('change'),
              Type.Literal('change.action'),
              Type.Literal('change.added_value'),
              Type.Literal('change.field'),
              Type.Literal('change.new_value'),
              Type.Literal('change.removed_value'),
              Type.Literal('created_at'),
              Type.Literal('parent'),
              Type.Literal('parent.name'),
              Type.Literal('resource'),
              Type.Literal('resource.name'),
              Type.Literal('type'),
              Type.Literal('user'),
              Type.Literal('user.name'),
            ]),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
