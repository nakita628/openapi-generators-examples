import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RegionSchema,
  CreateRegionSchema,
  CreateRegionResponseSchema,
  RegenerateApiKeyResponseSchema,
  UpdateRegionSchema,
  SnapshotManagerCredentialsSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const regionsHandler = new Hono()
  .get(
    '/regions',
    describeRoute({
      operationId: 'listAvailableRegions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RegionSchema))) },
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
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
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
              schema: resolver(toStandardSchemaV1(CreateRegionResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/regions/:id',
    describeRoute({
      operationId: 'getRegionById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RegionSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get region by ID',
      tags: ['organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateRegionSchema)),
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
              schema: resolver(toStandardSchemaV1(RegenerateApiKeyResponseSchema)),
            },
          },
          description: 'The proxy API key has been successfully regenerated.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Regenerate proxy API key for a region',
      tags: ['organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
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
              schema: resolver(toStandardSchemaV1(RegenerateApiKeyResponseSchema)),
            },
          },
          description: 'The SSH gateway API key has been successfully regenerated.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Regenerate SSH gateway API key for a region',
      tags: ['organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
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
              schema: resolver(toStandardSchemaV1(SnapshotManagerCredentialsSchema)),
            },
          },
          description: 'The snapshot manager credentials have been successfully regenerated.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Regenerate snapshot manager credentials for a region',
      tags: ['organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
