import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PackageInfoSchema, ProblemDetailsSchema } from '../components'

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

export const packagesHandler = new Hono()
  .get(
    '/Packages',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Gets available packages.',
      operationId: 'GetPackages',
      responses: {
        '200': {
          description: 'Available packages returned.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PackageInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(PackageInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(PackageInfoSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Packages/:name',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Gets a package by name or assembly GUID.',
      operationId: 'GetPackageInfo',
      responses: {
        '200': {
          description: 'Package retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PackageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(PackageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(PackageInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ assemblyGuid: Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Packages/Installed/:name',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Installs a package.',
      operationId: 'InstallPackage',
      responses: {
        '204': { description: 'Package found.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Package not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assemblyGuid: Type.Optional(Type.String({ format: 'uuid' })),
          version: Type.Optional(Type.String()),
          repositoryUrl: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Cancels a package installation.',
      operationId: 'CancelPackageInstallation',
      responses: {
        '204': { description: 'Installation cancelled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ packageId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
