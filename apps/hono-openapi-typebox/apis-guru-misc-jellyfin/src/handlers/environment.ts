import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefaultDirectoryBrowserInfoDtoSchema,
  FileSystemEntryInfoSchema,
  ProblemDetailsSchema,
  ValidatePathDtoSchema,
} from '../components'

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

export const environmentHandler = new Hono()
  .get(
    '/Environment/DefaultDirectoryBrowser',
    describeRoute({
      operationId: 'GetDefaultDirectoryBrowser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultDirectoryBrowserInfoDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(DefaultDirectoryBrowserInfoDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(DefaultDirectoryBrowserInfoDtoSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          path: Type.String({ description: 'The path.' }),
          includeFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeDirectories: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileSystemEntryInfoSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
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
      toStandardSchemaV1(Type.Object({ path: Type.String({ description: 'The path.' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Path not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Validates path.',
      tags: ['Environment'],
    }),
    validator('json', toStandardSchemaV1(ValidatePathDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
