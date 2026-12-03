import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  AddWorkspaceRequestSchema,
  ErrorResponseSchema,
  GetAllWorkspacesResponseSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    describeRoute({
      description: '',
      operationId: 'getAllWorkspaces',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAllWorkspacesResponseSchema) } },
          description: 'successful operation',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
      },
      summary: 'Get all workspaces you have access to',
      tags: ['workspaces'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces',
    describeRoute({
      description: 'An attendant address will be created as well',
      operationId: 'addWorkspace',
      responses: {
        '201': { description: 'successful operation' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad request',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
      },
      summary: 'Claim a Mailscript workspace',
      tags: ['workspaces'],
    }),
    validator('json', AddWorkspaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
