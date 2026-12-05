import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MetadataSchema, RefgetServiceInfoSchema, BadFormatResponse } from '../components'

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

export const sequenceHandler = new Hono()
  .get(
    '/sequence/service-info',
    describeRoute({
      summary: 'Retrieve a summary of features this API deployment supports',
      operationId: 'serviceInfo',
      tags: ['Other'],
      responses: {
        '200': {
          description: 'Display of all known configurations for a service deployment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RefgetServiceInfoSchema)) },
          },
        },
        '415': BadFormatResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sequence/:id',
    describeRoute({
      summary: 'Get a sequence from a hash',
      operationId: 'sequence',
      description: 'Retrieve a reference sequence using a hash function\n',
      tags: ['Sequence'],
      responses: {
        '200': {
          description:
            'Successful retrieval of sequence. Returned as a single string with no line breaks',
          content: {
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      'MSSPTPPGGQRTLQKRKQGSSQKVAASAPKKNTNSNNSILKIYSDEATGLRVDPLVVLFLAVGFIFSVVALHVISKVAGKLF',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '206': {
          description: 'Successful retrieval of subsequence as a single string with no line breaks',
        },
        '302': { description: 'Redirecting the client where the sequence can be retrieved' },
        '303': { description: 'Redirecting the client where the sequence can be retrieved' },
        '307': { description: 'Redirecting the client where the sequence can be retrieved' },
        '400': { description: 'Invalid input; normally due to range parameter usage' },
        '404': { description: 'Sequence was not found' },
        '415': BadFormatResponse,
        '416': { description: 'Invalid range request specified' },
        '501': { description: 'The specified request is not supported by the server' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: '6681ac2f62509cfc220d78751b8dc524' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          end: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ range: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sequence/:id/metadata',
    describeRoute({
      summary: 'Get reference metadata from a hash',
      description: 'Retrieve a metadata about a reference sequence using a hash identifier',
      operationId: 'metadata',
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'Successful retrieval of sequence metadata',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MetadataSchema)) } },
        },
        '404': { description: 'Sequence hash was not found' },
        '415': BadFormatResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: '6681ac2f62509cfc220d78751b8dc524' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
