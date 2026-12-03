import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateRunnerSchema,
  CreateRunnerResponseSchema,
  RunnerFullSchema,
  RunnerSnapshotDtoSchema,
  RunnerSchema,
  RunnerHealthcheckSchema,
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

export const runnersHandler = new Hono()
  .get(
    '/runners',
    describeRoute({
      operationId: 'listRunners',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RunnerSchema))) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all runners',
      tags: ['runners'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ regionId: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners',
    describeRoute({
      operationId: 'createRunner',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateRunnerResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create runner',
      tags: ['runners'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateRunnerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/me',
    describeRoute({
      operationId: 'getInfoForAuthenticatedRunner',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RunnerFullSchema)) },
          },
          description: 'Runner info',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get info for authenticated runner',
      tags: ['runners'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/by-sandbox/:sandboxId',
    describeRoute({
      operationId: 'getRunnerBySandboxId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RunnerFullSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runner by sandbox ID',
      tags: ['runners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/by-snapshot-ref',
    describeRoute({
      operationId: 'getRunnersBySnapshotRef',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RunnerSnapshotDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runners by snapshot ref',
      tags: ['runners'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ ref: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/:id',
    describeRoute({
      operationId: 'getRunnerById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RunnerSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runner by ID',
      tags: ['runners'],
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
    '/runners/:id',
    describeRoute({
      operationId: 'deleteRunner',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete runner',
      tags: ['runners'],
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
  .get(
    '/runners/:id/full',
    describeRoute({
      operationId: 'getRunnerFullById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RunnerFullSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runner by ID',
      tags: ['runners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/scheduling',
    describeRoute({
      operationId: 'updateRunnerScheduling',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RunnerSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update runner scheduling status',
      tags: ['runners'],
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
    '/runners/:id/draining',
    describeRoute({
      operationId: 'updateRunnerDraining',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RunnerSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update runner draining status',
      tags: ['runners'],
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
    '/runners/healthcheck',
    describeRoute({
      description:
        'Endpoint for version 2 runners to send healthcheck and metrics. Updates lastChecked timestamp and runner metrics.',
      operationId: 'runnerHealthcheck',
      responses: { '200': { description: 'Healthcheck received' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Runner healthcheck',
      tags: ['runners'],
    }),
    validator('json', toStandardSchemaV1(RunnerHealthcheckSchema)),
    (c) => { throw new Error('Not implemented') },
  )
