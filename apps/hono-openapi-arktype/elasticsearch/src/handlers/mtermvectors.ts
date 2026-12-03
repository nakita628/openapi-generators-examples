import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TypesIdSchema,
  TypesFieldSchema,
  TypesVersionTypeSchema,
  GlobalMtermvectorsOperationSchema,
  Mtermvectors200Response,
} from '../components'

export const mtermvectorsHandler = new Hono()
  .get(
    '/_mtermvectors',
    describeRoute({
      tags: ['document'],
      summary: 'Get multiple term vectors',
      description:
        'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mtermvectors',
      responses: { '200': Mtermvectors200Response },
    }),
    validator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TypesIdSchema).array(),
        ),
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'field_statistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offsets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'payloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'positions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'preference?': 'string',
        'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'routing?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Only to be used in query and path parameters, as the array form is actually a csv',
          ),
        'term_statistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'version_type?': TypesVersionTypeSchema,
      }),
    ),
    validator(
      'json',
      type({
        'docs?': type(GlobalMtermvectorsOperationSchema)
          .array()
          .describe('An array of existing or artificial documents.'),
        'ids?': type(TypesIdSchema)
          .array()
          .describe(
            "A simplified syntax to specify documents by their ID if they're in the same index.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_mtermvectors',
    describeRoute({
      tags: ['document'],
      summary: 'Get multiple term vectors',
      description:
        'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mtermvectors-1',
      responses: { '200': Mtermvectors200Response },
    }),
    validator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TypesIdSchema).array(),
        ),
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'field_statistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offsets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'payloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'positions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'preference?': 'string',
        'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'routing?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Only to be used in query and path parameters, as the array form is actually a csv',
          ),
        'term_statistics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'version_type?': TypesVersionTypeSchema,
      }),
    ),
    validator(
      'json',
      type({
        'docs?': type(GlobalMtermvectorsOperationSchema)
          .array()
          .describe('An array of existing or artificial documents.'),
        'ids?': type(TypesIdSchema)
          .array()
          .describe(
            "A simplified syntax to specify documents by their ID if they're in the same index.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
