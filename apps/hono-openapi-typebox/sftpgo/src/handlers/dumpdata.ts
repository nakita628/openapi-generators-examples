import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DumpDataScopesSchema,
  BackupDataSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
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

export const dumpdataHandler = new Hono().get(
  '/dumpdata',
  describeRoute({
    tags: ['maintenance'],
    summary: 'Dump data',
    description:
      'Backups data as data provider independent JSON. The backup can be saved in a local file on the server, to avoid exposing sensitive data over the network, or returned as response body. The output of dumpdata can be used as input for loaddata',
    operationId: 'dumpdata',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Union([ApiResponseSchema, BackupDataSchema]))),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '500': InternalServerErrorResponse,
      default: DefaultResponseResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'output-file': Type.Optional(Type.String()),
        'output-data': Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        indent: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        scopes: Type.Optional(Type.Array(DumpDataScopesSchema)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
