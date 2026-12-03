import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PackageInfoSchema, ProblemDetailsSchema } from '../components'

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
            'application/json': { schema: resolver(z.array(PackageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(PackageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(PackageInfoSchema)),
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
            'application/json': { schema: resolver(PackageInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(PackageInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(PackageInfoSchema) },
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
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ assemblyGuid: z.uuid().exactOptional() })),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        assemblyGuid: z.uuid().exactOptional(),
        version: z.string().exactOptional(),
        repositoryUrl: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ packageId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
