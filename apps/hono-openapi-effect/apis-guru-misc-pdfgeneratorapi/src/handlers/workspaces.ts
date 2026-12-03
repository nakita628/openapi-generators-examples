import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  Error500Response,
  SuccessResponse,
  WorkspaceResponse,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/workspaceId',
    describeRoute({
      description: 'Returns workspace information',
      operationId: 'getWorkspace',
      responses: {
        '200': WorkspaceResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Get workspace',
      tags: ['Workspaces'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/workspaceId',
    describeRoute({
      description: 'Deletes the workspace',
      operationId: 'deleteWorkspace',
      responses: {
        '200': SuccessResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Delete workspace',
      tags: ['Workspaces'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
