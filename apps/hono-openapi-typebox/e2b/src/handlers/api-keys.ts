import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(TeamAPIKeySchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CreatedTeamAPIKeySchema)) },
          },
        },
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('json', toStandardSchemaV1(NewTeamAPIKeySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ apiKeyID: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ apiKeyID: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateTeamAPIKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
