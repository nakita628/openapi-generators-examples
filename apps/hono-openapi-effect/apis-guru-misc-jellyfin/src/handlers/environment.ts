import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultDirectoryBrowserInfoDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultDirectoryBrowserInfoDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultDirectoryBrowserInfoDtoSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String.annotate({ description: 'The path.' }),
          includeFiles: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'An optional filter to include or exclude files from the results. true/false.',
            }),
          includeDirectories: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'An optional filter to include or exclude folders from the results. true/false.',
            }),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSystemEntryInfoSchema))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.annotate({ description: 'The path.' }) }),
      ),
    ),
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
          description: 'Path not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Validates path.',
      tags: ['Environment'],
    }),
    validator('json', Schema.toStandardSchemaV1(ValidatePathDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
