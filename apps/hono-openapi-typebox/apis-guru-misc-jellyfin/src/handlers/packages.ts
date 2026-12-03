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
      operationId: 'GetPackages',
      responses: {
        '200': {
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
          description: 'Available packages returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available packages.',
      tags: ['Package'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Packages/Installed/:name',
    describeRoute({
      operationId: 'InstallPackage',
      responses: {
        '204': { description: 'Package found.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Package not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Installs a package.',
      tags: ['Package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ description: 'Package name.' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assemblyGuid: Type.Optional(
            Type.Union([
              Type.String({ format: 'uuid', description: 'GUID of the associated assembly.' }),
              Type.Null(),
            ]),
          ),
          version: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional version. Defaults to latest version.' }),
              Type.Null(),
            ]),
          ),
          repositoryUrl: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional. Specify the repository to install from.' }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    describeRoute({
      operationId: 'CancelPackageInstallation',
      responses: {
        '204': { description: 'Installation cancelled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Cancels a package installation.',
      tags: ['Package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          packageId: Type.String({ format: 'uuid', description: 'Installation Id.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Packages/:name',
    describeRoute({
      operationId: 'GetPackageInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PackageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(PackageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(PackageInfoSchema)),
            },
          },
          description: 'Package retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a package by name or assembly GUID.',
      tags: ['Package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'The name of the package.' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assemblyGuid: Type.Optional(
            Type.Union([
              Type.String({ format: 'uuid', description: 'The GUID of the associated assembly.' }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
