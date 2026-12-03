import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PackageInfoSchema, ProblemDetailsSchema } from '../components'

export const packagesHandler = new Hono()
  .get(
    '/Packages',
    describeRoute({
      operationId: 'GetPackages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PackageInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PackageInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PackageInfoSchema))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ description: 'Package name.' }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assemblyGuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'GUID of the associated assembly.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional version. Defaults to latest version.',
            }),
          ),
          repositoryUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify the repository to install from.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          packageId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Installation Id.',
          }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PackageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(PackageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(PackageInfoSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the package.' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assemblyGuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The GUID of the associated assembly.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
