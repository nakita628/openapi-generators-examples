import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RegionSchema,
  CreateRegionSchema,
  CreateRegionResponseSchema,
  RegenerateApiKeyResponseSchema,
  UpdateRegionSchema,
  SnapshotManagerCredentialsSchema,
} from '../components'

export const regionsHandler = new Hono()
  .get(
    '/regions',
    describeRoute({
      operationId: 'listAvailableRegions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RegionSchema))),
            },
          },
          description: 'List of all available regions',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all available regions for the organization',
      tags: ['organizations'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions',
    describeRoute({
      operationId: 'createRegion',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateRegionResponseSchema)),
            },
          },
          description: 'The region has been successfully created.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a new region',
      tags: ['organizations'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/regions/:id',
    describeRoute({
      operationId: 'getRegionById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get region by ID',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/regions/:id',
    describeRoute({
      operationId: 'deleteRegion',
      responses: { '204': { description: 'The region has been successfully deleted.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete a region',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/regions/:id',
    describeRoute({
      operationId: 'updateRegion',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update region configuration',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-proxy-api-key',
    describeRoute({
      operationId: 'regenerateProxyApiKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegenerateApiKeyResponseSchema)),
            },
          },
          description: 'The proxy API key has been successfully regenerated.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Regenerate proxy API key for a region',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-ssh-gateway-api-key',
    describeRoute({
      operationId: 'regenerateSshGatewayApiKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegenerateApiKeyResponseSchema)),
            },
          },
          description: 'The SSH gateway API key has been successfully regenerated.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Regenerate SSH gateway API key for a region',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-snapshot-manager-credentials',
    describeRoute({
      operationId: 'regenerateSnapshotManagerCredentials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotManagerCredentialsSchema)),
            },
          },
          description: 'The snapshot manager credentials have been successfully regenerated.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Regenerate snapshot manager credentials for a region',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
