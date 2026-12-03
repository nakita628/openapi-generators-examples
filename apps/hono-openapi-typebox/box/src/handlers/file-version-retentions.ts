import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  FileVersionRetentionSchema,
  FileVersionRetentionsSchema,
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

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    describeRoute({
      operationId: 'get_file_version_retentions',
      summary: 'List file version retentions',
      description:
        'Retrieves all file version retentions for the given enterprise.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      responses: {
        '200': {
          description: 'Returns a list of all file version retentions for the enterprise.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FileVersionRetentionsSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['File version retentions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_id: Type.Optional(Type.String()),
          file_version_id: Type.Optional(Type.String()),
          policy_id: Type.Optional(Type.String()),
          disposition_action: Type.Optional(
            Type.Union([Type.Literal('permanently_delete'), Type.Literal('remove_retention')]),
          ),
          disposition_before: Type.Optional(Type.String()),
          disposition_after: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_retentions/:file_version_retention_id',
    describeRoute({
      operationId: 'get_file_version_retentions_id',
      summary: 'Get retention on file',
      description:
        'Returns information about a file version retention.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      responses: {
        '200': {
          description: 'Returns a file version retention object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FileVersionRetentionSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['File version retentions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ file_version_retention_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
