import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PackageInfoSchema, ProblemDetailsSchema } from '../components'

export const packagesHandler = new Hono()
  .get(
    '/Packages',
    describeRoute({
      operationId: 'GetPackages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PackageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(PackageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(PackageInfoSchema)),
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
    validator('param', z.object({ name: z.string().meta({ description: 'Package name.' }) })),
    validator(
      'query',
      z.object({
        assemblyGuid: z
          .uuid()
          .nullable()
          .meta({ description: 'GUID of the associated assembly.' })
          .exactOptional(),
        version: z
          .string()
          .nullable()
          .meta({ description: 'Optional version. Defaults to latest version.' })
          .exactOptional(),
        repositoryUrl: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify the repository to install from.' })
          .exactOptional(),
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
    validator('param', z.object({ packageId: z.uuid().meta({ description: 'Installation Id.' }) })),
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
      z.object({ name: z.string().meta({ description: 'The name of the package.' }) }),
    ),
    validator(
      'query',
      z.object({
        assemblyGuid: z
          .uuid()
          .nullable()
          .meta({ description: 'The GUID of the associated assembly.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
