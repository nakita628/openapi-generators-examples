import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TeamAPIKeySchema,
  CreatedTeamAPIKeySchema,
  NewTeamAPIKeySchema,
  UpdateTeamAPIKeySchema,
  _401Response,
  _404Response,
  _429Response,
  _500Response,
} from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    describeRoute({
      summary: 'List team API keys',
      description: 'List all team API keys',
      tags: ['api-keys'],
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned all team API keys',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamAPIKeySchema))),
            },
          },
        },
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys',
    describeRoute({
      summary: 'Create team API key',
      description: 'Create a new team API key',
      tags: ['api-keys'],
      security: [{ AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] }],
      responses: {
        '201': {
          description: 'Team API key created successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatedTeamAPIKeySchema)),
            },
          },
        },
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NewTeamAPIKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:apiKeyID',
    describeRoute({
      summary: 'Delete team API key',
      description: 'Delete a team API key',
      tags: ['api-keys'],
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '204': { description: 'Team API key deleted successfully' },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKeyID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:apiKeyID',
    describeRoute({
      summary: 'Update team API key',
      description: 'Update a team API key',
      tags: ['api-keys'],
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': { description: 'Team API key updated successfully' },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKeyID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateTeamAPIKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
