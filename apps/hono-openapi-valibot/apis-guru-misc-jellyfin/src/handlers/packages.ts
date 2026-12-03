import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PackageInfoSchema, ProblemDetailsSchema } from '../components'

export const packagesHandler = new Hono()
  .get(
    '/Packages',
    describeRoute({
      operationId: 'GetPackages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(PackageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(PackageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(PackageInfoSchema)),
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
    validator('param', v.object({ name: v.pipe(v.string(), v.description('Package name.')) })),
    validator(
      'query',
      v.partial(
        v.object({
          assemblyGuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('GUID of the associated assembly.'),
          ),
          version: v.pipe(
            v.nullable(v.string()),
            v.description('Optional version. Defaults to latest version.'),
          ),
          repositoryUrl: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify the repository to install from.'),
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
      v.object({
        packageId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Installation Id.'),
        ),
      }),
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
    validator(
      'param',
      v.object({ name: v.pipe(v.string(), v.description('The name of the package.')) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          assemblyGuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The GUID of the associated assembly.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
