import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  VolumeSchema,
  VolumeAndTokenSchema,
  NewVolumeSchema,
  _400Response,
  _401Response,
  _404Response,
  _429Response,
  _500Response,
} from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    describeRoute({
      summary: 'List team volumes',
      description: 'List all team volumes',
      tags: ['volumes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully listed all team volumes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VolumeSchema))),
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
    '/volumes',
    describeRoute({
      summary: 'Create team volume',
      description: 'Create a new team volume',
      tags: ['volumes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '201': {
          description: 'Successfully created a new team volume',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VolumeAndTokenSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NewVolumeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/:volumeID',
    describeRoute({
      summary: 'Team volume',
      description: 'Get team volume info',
      tags: ['volumes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully retrieved a team volume',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VolumeAndTokenSchema)),
            },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/:volumeID',
    describeRoute({
      summary: 'Delete team volume',
      description: 'Delete a team volume',
      tags: ['volumes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '204': { description: 'Successfully deleted a team volume' },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
