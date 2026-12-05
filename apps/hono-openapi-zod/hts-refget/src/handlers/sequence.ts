import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .string()
                  .meta({
                    examples: [
                      'MSSPTPPGGQRTLQKRKQGSSQKVAASAPKKNTNSNNSILKIYSDEATGLRVDPLVVLFLAVGFIFSVVALHVISKVAGKLF',
                    ],
                  }),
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
    validator('param', z.object({ id: z.string().default('6681ac2f62509cfc220d78751b8dc524') })),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ range: z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string().default('6681ac2f62509cfc220d78751b8dc524') })),
    (c) => { throw new Error('Not implemented') },
  )
