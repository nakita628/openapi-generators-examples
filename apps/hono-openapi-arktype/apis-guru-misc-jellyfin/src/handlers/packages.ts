import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PackageInfoSchema, ProblemDetailsSchema } from '../components'

export const packagesHandler = new Hono()
  .get(
    '/Packages',
    describeRoute({
      operationId: 'GetPackages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PackageInfoSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(PackageInfoSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(PackageInfoSchema).array()),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Package not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Installs a package.',
      tags: ['Package'],
    }),
    validator('param', type({ name: type('string').describe('Package name.') })),
    validator(
      'query',
      type({
        'assemblyGuid?': type('string.uuid | null').describe('GUID of the associated assembly.'),
        'version?': type('string | null').describe('Optional version. Defaults to latest version.'),
        'repositoryUrl?': type('string | null').describe(
          'Optional. Specify the repository to install from.',
        ),
      }),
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
    validator('param', type({ packageId: type('string.uuid').describe('Installation Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Packages/:name',
    describeRoute({
      operationId: 'GetPackageInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PackageInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(PackageInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(PackageInfoSchema) },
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
    validator('param', type({ name: type('string').describe('The name of the package.') })),
    validator(
      'query',
      type({
        'assemblyGuid?': type('string.uuid | null').describe(
          'The GUID of the associated assembly.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
