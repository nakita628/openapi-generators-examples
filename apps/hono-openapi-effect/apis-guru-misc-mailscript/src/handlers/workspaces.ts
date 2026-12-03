import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAllWorkspacesResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Claim a Mailscript workspace',
      tags: ['workspaces'],
    }),
    validator('json', Schema.toStandardSchemaV1(AddWorkspaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
