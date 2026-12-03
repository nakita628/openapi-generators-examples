import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BulkMappingJobSchema, BulkMappingJobResultSchema } from '../components'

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

export const mappingHandler = new Hono()
  .post(
    '/mapping',
    describeRoute({
      description: 'Allows mapping from third-party identifiers to FIGIs.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkMappingJobResultSchema)),
            },
          },
          description: 'A list of FIGIs and their metadata.',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid request (body).',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'API Key is invalid.',
        },
        '406': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: "Unsupported 'Accept' type.",
        },
        '413': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Too many mapping jobs in request.',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Internal server error.',
        },
      },
    }),
    validator('json', toStandardSchemaV1(BulkMappingJobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mapping/values/:key',
    describeRoute({
      description: 'Get values for enum-like fields.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ values: Type.Optional(Type.Array(Type.String())) }),
                ),
              ),
            },
          },
          description: 'The list of values.',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid request (key).',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Internal server error.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key: Type.Union([
            Type.Literal('idType'),
            Type.Literal('exchCode'),
            Type.Literal('micCode'),
            Type.Literal('currency'),
            Type.Literal('marketSecDes'),
            Type.Literal('securityType'),
            Type.Literal('securityType2'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
