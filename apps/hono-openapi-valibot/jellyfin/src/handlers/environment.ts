import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      tags: ['Environment'],
      summary: 'Get Default directory browser.',
      operationId: 'GetDefaultDirectoryBrowser',
      responses: {
        '200': {
          description: 'Default directory browser returned.',
          content: {
            'application/json': { schema: resolver(DefaultDirectoryBrowserInfoDtoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(DefaultDirectoryBrowserInfoDtoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(DefaultDirectoryBrowserInfoDtoSchema),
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
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Environment/DirectoryContents',
    describeRoute({
      tags: ['Environment'],
      summary: 'Gets the contents of a given directory in the file system.',
      operationId: 'GetDirectoryContents',
      responses: {
        '200': {
          description: 'Directory contents returned.',
          content: {
            'application/json': { schema: resolver(v.array(FileSystemEntryInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(FileSystemEntryInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(FileSystemEntryInfoSchema)),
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
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      v.object({
        path: v.string(),
        includeFiles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeDirectories: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Environment/Drives',
    describeRoute({
      tags: ['Environment'],
      summary: "Gets available drives from the server's file system.",
      operationId: 'GetDrives',
      responses: {
        '200': {
          description: 'List of entries returned.',
          content: {
            'application/json': { schema: resolver(v.array(FileSystemEntryInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(FileSystemEntryInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(FileSystemEntryInfoSchema)),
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
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Environment/ParentPath',
    describeRoute({
      tags: ['Environment'],
      summary: 'Gets the parent path of a given path.',
      operationId: 'GetParentPath',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(v.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(v.string()) },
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
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    validator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Environment/ValidatePath',
    describeRoute({
      tags: ['Environment'],
      summary: 'Validates path.',
      operationId: 'ValidatePath',
      responses: {
        '204': { description: 'Path validated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Path not found.',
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
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    }),
    validator('json', v.pipe(ValidatePathDtoSchema, v.description('Validate path object.'))),
    (c) => { throw new Error('Not implemented') },
  )
