import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const serviceLogsHandler = new Hono()
  .get(
    '/service_logs/list_files',
    describeRoute({
      summary: 'list log files ordered by timestamp',
      operationId: 'listLogFiles',
      tags: ['service_logs'],
      responses: {
        '200': {
          description: 'time',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      hostname: Type.String(),
                      mode: Type.String(),
                      worker_group: Type.Optional(Type.String()),
                      log_ts: Type.String({ format: 'date-time' }),
                      file_path: Type.String(),
                      ok_lines: Type.Optional(Type.Integer()),
                      err_lines: Type.Optional(Type.Integer()),
                      json_fmt: Type.Boolean(),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          before: Type.Optional(Type.String({ format: 'date-time' })),
          after: Type.Optional(Type.String({ format: 'date-time' })),
          with_error: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/service_logs/get_log_file/:path',
    describeRoute({
      summary: 'get log file by path',
      operationId: 'getLogFile',
      tags: ['service_logs'],
      responses: {
        '200': {
          description: 'log stream',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
