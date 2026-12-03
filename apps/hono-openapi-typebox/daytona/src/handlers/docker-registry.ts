import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateDockerRegistrySchema,
  DockerRegistrySchema,
  RegistryPushAccessDtoSchema,
  UpdateDockerRegistrySchema,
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

export const dockerRegistryHandler = new Hono()
  .get(
    '/docker-registry',
    describeRoute({
      operationId: 'listRegistries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DockerRegistrySchema))),
            },
          },
          description: 'List of all docker registries',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List registries',
      tags: ['docker-registry'],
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
    '/docker-registry',
    describeRoute({
      operationId: 'createRegistry',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DockerRegistrySchema)) },
          },
          description: 'The docker registry has been successfully created.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create registry',
      tags: ['docker-registry'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateDockerRegistrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/registry-push-access',
    describeRoute({
      operationId: 'getTransientPushAccess',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegistryPushAccessDtoSchema)),
            },
          },
          description: 'Temporary registry access has been generated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get temporary registry access for pushing snapshots',
      tags: ['docker-registry'],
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
  .get(
    '/docker-registry/:id',
    describeRoute({
      operationId: 'getRegistry',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DockerRegistrySchema)) },
          },
          description: 'The docker registry',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get registry',
      tags: ['docker-registry'],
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
    '/docker-registry/:id',
    describeRoute({
      operationId: 'deleteRegistry',
      responses: { '204': { description: 'The docker registry has been successfully deleted.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete registry',
      tags: ['docker-registry'],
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
    '/docker-registry/:id',
    describeRoute({
      operationId: 'updateRegistry',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DockerRegistrySchema)) },
          },
          description: 'The docker registry has been successfully updated.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update registry',
      tags: ['docker-registry'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateDockerRegistrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
