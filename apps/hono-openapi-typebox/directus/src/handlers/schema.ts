import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DiffSchema,
  SchemaSchema,
  NoContentResponseResponse,
  UnauthorizedErrorResponse,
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

export const schemaHandler = new Hono()
  .get(
    '/schema/snapshot',
    describeRoute({
      summary: 'Retrieve Schema Snapshot',
      description: 'Retrieve the current schema. This endpoint is only available to admin users.',
      operationId: 'schemaSnapshot',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(SchemaSchema) })),
              ),
            },
            'text/yaml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '403': UnauthorizedErrorResponse,
      },
      tags: ['Schema'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          export: Type.Optional(
            Type.Union([
              Type.Literal('csv'),
              Type.Literal('csv_utf8'),
              Type.Literal('json'),
              Type.Literal('xml'),
              Type.Literal('yaml'),
            ]),
          ),
          includeCollections: Type.Optional(Type.Array(Type.String())),
          excludeCollections: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/apply',
    describeRoute({
      summary: 'Apply Schema Difference',
      description:
        "Update the instance's schema by passing the diff previously retrieved via `/schema/diff` endpoint in the JSON request body or a JSON/YAML file. This endpoint is only available to admin users.",
      operationId: 'schemaApply',
      responses: { '204': NoContentResponseResponse, '403': UnauthorizedErrorResponse },
      tags: ['Schema'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ data: Type.Optional(DiffSchema) }))),
    validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/diff',
    describeRoute({
      summary: 'Retrieve Schema Difference',
      description:
        "Compare the current instance's schema against the schema snapshot in JSON request body or a JSON/YAML file and retrieve the difference. This endpoint is only available to admin users.",
      operationId: 'schemaDiff',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(DiffSchema) })),
              ),
            },
          },
        },
        '204': { description: 'No schema difference.' },
        '403': UnauthorizedErrorResponse,
      },
      tags: ['Schema'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mode: Type.Optional(
            Type.Union([Type.Literal('merge'), Type.Literal('mirror')], { default: 'mirror' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ data: Type.Optional(SchemaSchema) }))),
    validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
