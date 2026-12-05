import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(RefgetServiceInfoSchema) } },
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
                v.pipe(
                  v.string(),
                  v.metadata({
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
      v.object({ id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524') }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          end: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ range: v.string() }))),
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
          content: { 'application/json': { schema: resolver(MetadataSchema) } },
        },
        '404': { description: 'Sequence hash was not found' },
        '415': BadFormatResponse,
      },
    }),
    validator(
      'param',
      v.object({ id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
