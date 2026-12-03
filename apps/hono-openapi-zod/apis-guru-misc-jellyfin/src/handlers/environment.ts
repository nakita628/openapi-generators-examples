import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DefaultDirectoryBrowserInfoDtoSchema,
  FileSystemEntryInfoSchema,
  ProblemDetailsSchema,
  ValidatePathDtoSchema,
} from '../components'

export const environmentHandler = new Hono()
  .get(
    '/Environment/DefaultDirectoryBrowser',
    describeRoute({
      operationId: 'GetDefaultDirectoryBrowser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DefaultDirectoryBrowserInfoDtoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(DefaultDirectoryBrowserInfoDtoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(DefaultDirectoryBrowserInfoDtoSchema),
            },
          },
          description: 'Default directory browser returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get Default directory browser.',
      tags: ['Environment'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Environment/DirectoryContents',
    describeRoute({
      operationId: 'GetDirectoryContents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(FileSystemEntryInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(FileSystemEntryInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(FileSystemEntryInfoSchema)),
            },
          },
          description: 'Directory contents returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the contents of a given directory in the file system.',
      tags: ['Environment'],
    }),
    validator(
      'query',
      z.object({
        path: z.string().meta({ description: 'The path.' }),
        includeFiles: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'An optional filter to include or exclude files from the results. true/false.',
          })
          .exactOptional(),
        includeDirectories: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'An optional filter to include or exclude folders from the results. true/false.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Environment/Drives',
    describeRoute({
      operationId: 'GetDrives',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(FileSystemEntryInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(FileSystemEntryInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(FileSystemEntryInfoSchema)),
            },
          },
          description: 'List of entries returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Gets available drives from the server's file system.",
      tags: ['Environment'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Environment/NetworkShares',
    describeRoute({
      deprecated: true,
      operationId: 'GetNetworkShares',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(FileSystemEntryInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(FileSystemEntryInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(FileSystemEntryInfoSchema)),
            },
          },
          description: 'Empty array returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets network paths.',
      tags: ['Environment'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Environment/ParentPath',
    describeRoute({
      operationId: 'GetParentPath',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(z.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(z.string()) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the parent path of a given path.',
      tags: ['Environment'],
    }),
    validator('query', z.object({ path: z.string().meta({ description: 'The path.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Environment/ValidatePath',
    describeRoute({
      operationId: 'ValidatePath',
      responses: {
        '204': { description: 'Path validated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Path not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Validates path.',
      tags: ['Environment'],
    }),
    validator('json', ValidatePathDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
