import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { MetadataSchema, RefgetServiceInfoSchema, BadFormatResponse } from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefgetServiceInfoSchema)),
            },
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
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('6681ac2f62509cfc220d78751b8dc524')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          end: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ range: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetadataSchema)) },
          },
        },
        '404': { description: 'Sequence hash was not found' },
        '415': BadFormatResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('6681ac2f62509cfc220d78751b8dc524')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
