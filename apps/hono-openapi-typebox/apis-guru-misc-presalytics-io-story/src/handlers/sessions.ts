import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SessionSchema,
  ViewSchema,
  BadrequestResponse,
  ForbiddenResponse,
  NotfoundResponse,
  SuccessResponseNoContentResponse,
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

export const sessionsHandler = new Hono()
  .get(
    '/sessions/:session_id',
    describeRoute({
      description: 'Get session metadata',
      operationId: 'session_id_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SessionSchema)) } },
          description: 'A session object',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Sessions: Get',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_relationships: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:session_id',
    describeRoute({
      description: 'Remove a session and dependant data.',
      operationId: 'session_id_delete',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Sessions: Delete by Id',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/views',
    describeRoute({
      description: 'Get data for all views in a session',
      operationId: 'sessions_id_views_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ViewSchema))) },
          },
          description: 'A List of session views',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Views: List Session Views',
      tags: ['Views'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/views',
    describeRoute({
      description: 'Create a page view object for a viewing session',
      operationId: 'sessions_id_views_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ViewSchema)) } },
          description: 'A new view object',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Views: Create A Session View',
      tags: ['Views'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            activeMSecs: Type.Optional(Type.Integer()),
            additional: Type.Optional(Type.String()),
            endTime: Type.String({ format: 'date-time' }),
            pageNumber: Type.Integer(),
            startTime: Type.String({ format: 'date-time' }),
          },
          {
            description: 'A page view required a page number from the story outline to be created',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
