import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AdminSandboxKillResultSchema,
  AdminSandboxSchema,
  AdminTeamRunningSandboxCountsSchema,
  AdminBuildCancelResultSchema,
  TeamAPIKeySchema,
  CreatedTeamAPIKeySchema,
  NewTeamAPIKeySchema,
  _400Response,
  _401Response,
  _403Response,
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

export const adminHandler = new Hono()
  .post(
    '/admin/teams/:teamID/sandboxes/kill',
    describeRoute({
      summary: 'Kill all sandboxes for a team',
      description: 'Kills all sandboxes for the specified team',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully killed sandboxes',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdminSandboxKillResultSchema)),
            },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sandboxes/running-counts',
    describeRoute({
      summary: 'Count running sandboxes by team',
      description:
        'Returns a shared snapshot normally refreshed after five seconds. A\nsandbox transitioning out of running can remain counted until removal.\n',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Running sandbox counts keyed by team ID',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdminTeamRunningSandboxCountsSchema)),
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
  .get(
    '/admin/sandboxes/:sandboxID',
    describeRoute({
      summary: "Get a sandbox's team and state",
      description:
        'Reads the team and state of a sandbox from its latest lifecycle event.\nThe state lags the sandbox while that event is in flight. A sandbox\nwhose events have expired is not found.\n',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The sandbox, its team and its state',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdminSandboxSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/builds/cancel',
    describeRoute({
      summary: 'Cancel all builds for a team',
      description: 'Cancels all in-progress and pending builds for the specified team',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully cancelled builds',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdminBuildCancelResultSchema)),
            },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/teams/:teamID/api-keys',
    describeRoute({
      summary: 'List team API keys as admin',
      description:
        "Lists a team's API keys for internal service workflows. Unlike `GET /api-keys`, it does not resolve the team, so it also answers for a banned team.",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: "Successfully returned the team's API keys",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamAPIKeySchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/api-keys',
    describeRoute({
      summary: 'Create team API key as admin',
      description: 'Creates a team API key for internal service workflows.',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '201': {
          description: 'Team API key created successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreatedTeamAPIKeySchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(NewTeamAPIKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/teams/:teamID/api-keys/:apiKeyID',
    describeRoute({
      summary: 'Delete team API key as admin',
      description: 'Deletes a team API key for internal service workflows.',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'Team API key deleted successfully' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ teamID: Type.String({ format: 'uuid' }), apiKeyID: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
