import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Missing Parameter',
        },
      },
      summary: 'Sends a message to chat',
      tags: ['Pam'],
    }),
    validator('json', PamMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pam/profiles/client/:clientId',
    describeRoute({
      description: 'Get the Pam  profile of a client for this client ID',
      operationId: 'getClientProfileForPam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientProfileSchema) } },
          description: 'Client profile',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'ClientProfileNotFound',
        },
      },
      summary: 'Get the Pam profile of a client for this client ID',
      tags: ['Pam'],
    }),
    validator(
      'param',
      type({
        clientId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
          content: { 'application/json': { schema: resolver(ProjectCompletionReportSchema) } },
          description: 'Project Completion Report',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Get completion report data of a project',
      tags: ['Pam'],
    }),
    validator(
      'param',
      type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
