import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TypesFieldSchema,
  TypesIdsSchema,
  GlobalMgetOperationSchema,
  Mget200Response,
} from '../components'

export const mgetHandler = new Hono()
  .get(
    '/_mget',
    describeRoute({
      tags: ['document'],
      summary: 'Get multiple documents',
      description:
        'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mget',
      responses: { '200': Mget200Response },
    }),
    validator(
      'query',
      type({
        'preference?': 'string',
        'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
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
        '_source?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown').pipe((data, ctx) => {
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
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          ),
        '_source_excludes?': type('unknown').pipe((data, ctx) => {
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
        '_source_includes?': type('unknown').pipe((data, ctx) => {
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
        'stored_fields?': type('unknown').pipe((data, ctx) => {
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
      }),
    ),
    validator(
      'json',
      type({
        'docs?': type(GlobalMgetOperationSchema)
          .array()
          .describe(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        'ids?': TypesIdsSchema.describe(
          'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_mget',
    describeRoute({
      tags: ['document'],
      summary: 'Get multiple documents',
      description:
        'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mget-1',
      responses: { '200': Mget200Response },
    }),
    validator(
      'query',
      type({
        'preference?': 'string',
        'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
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
        '_source?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown').pipe((data, ctx) => {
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
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          ),
        '_source_excludes?': type('unknown').pipe((data, ctx) => {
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
        '_source_includes?': type('unknown').pipe((data, ctx) => {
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
        'stored_fields?': type('unknown').pipe((data, ctx) => {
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
      }),
    ),
    validator(
      'json',
      type({
        'docs?': type(GlobalMgetOperationSchema)
          .array()
          .describe(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        'ids?': TypesIdsSchema.describe(
          'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
