import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SessionCreateDtoSchema,
  SessionCreateResponseDtoSchema,
  SessionResponseDtoSchema,
  SessionUpdateDtoSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    describeRoute({
      description: 'Retrieve a list of sessions for the user.',
      operationId: 'getSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SessionResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve sessions',
      tags: ['Sessions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    describeRoute({
      description:
        'Create a session as a child to the current session. This endpoint is used for casting.',
      operationId: 'createSession',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SessionCreateResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a session',
      tags: ['Sessions'],
    }),
    validator('json', Schema.toStandardSchemaV1(SessionCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions',
    describeRoute({
      description: 'Delete all sessions for the user. This will not delete the current session.',
      operationId: 'deleteAllSessions',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete all sessions',
      tags: ['Sessions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:id',
    describeRoute({
      description: 'Update a specific session identified by id.',
      operationId: 'updateSession',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SessionResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a session',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SessionUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:id',
    describeRoute({
      description: 'Delete a specific session by id.',
      operationId: 'deleteSession',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a session',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:id/lock',
    describeRoute({
      description: 'Lock a specific session by id.',
      operationId: 'lockSession',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Lock a session',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
