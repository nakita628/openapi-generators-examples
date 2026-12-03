import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientProfileSchema,
  ErrorSchema,
  OperationStatusSchema,
  PamMessageSchema,
  ProjectCompletionReportSchema,
} from '../components'

export const pamHandler = new Hono()
  .post(
    '/pam/chat',
    describeRoute({
      description: 'Sends a message to the channel.',
      operationId: 'postMessage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Missing Parameter',
        },
      },
      summary: 'Sends a message to chat',
      tags: ['Pam'],
    }),
    validator('json', Schema.toStandardSchemaV1(PamMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pam/profiles/client/:clientId',
    describeRoute({
      description: 'Get the Pam  profile of a client for this client ID',
      operationId: 'getClientProfileForPam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientProfileSchema)),
            },
          },
          description: 'Client profile',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ClientProfileNotFound',
        },
      },
      summary: 'Get the Pam profile of a client for this client ID',
      tags: ['Pam'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pam/projects/:projectId/completion-report',
    describeRoute({
      description: 'Get completion report data of a project',
      operationId: 'getProjectCompletionReportForPam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCompletionReportSchema)),
            },
          },
          description: 'Project Completion Report',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Get completion report data of a project',
      tags: ['Pam'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
