import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CollaboratorBulkUpdateRequestSchema,
  PermissionTypeSchema,
  ForbiddenResponse,
  NotfoundResponse,
  UnauthorizedResponse,
} from '../components'

export const collaboratorsHandler = new Hono().post(
  '/collaborators',
  describeRoute({
    description: 'Allows for bulk updates on collaborator metadata.  Restricted to internal admins',
    operationId: 'collaborators_post',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PermissionTypeSchema))),
          },
        },
        description: 'Array of all possible permission types',
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotfoundResponse,
    },
    summary: 'Collborators: Bulk Update (Admin Only)',
    tags: ['Restricted'],
  }),
  validator('json', Schema.toStandardSchemaV1(CollaboratorBulkUpdateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
