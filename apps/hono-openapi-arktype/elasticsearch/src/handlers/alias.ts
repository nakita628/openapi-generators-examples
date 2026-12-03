import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TypesDurationSchema,
  TypesNameSchema,
  TypesExpandWildcardSchema,
  IndicesExistsAlias200Response,
  IndicesGetAlias200Response,
  IndicesGetAlias404Response,
} from '../components'

export const aliasHandler = new Hono()
  .get(
    '/_alias/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Get aliases',
      description:
        'Retrieves information for one or more data stream or index aliases.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
      operationId: 'indices-get-alias-1',
      responses: { '200': IndicesGetAlias200Response, '404': IndicesGetAlias404Response },
    }),
    validator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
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
      'query',
      type({
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'master_timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/_alias/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Check aliases',
      description:
        'Check if one or more data stream or index aliases exist.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
      operationId: 'indices-exists-alias',
      responses: { '200': IndicesExistsAlias200Response },
    }),
    validator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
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
      'query',
      type({
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'master_timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_alias',
    describeRoute({
      tags: ['indices'],
      summary: 'Get aliases',
      description:
        'Retrieves information for one or more data stream or index aliases.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
      operationId: 'indices-get-alias',
      responses: { '200': IndicesGetAlias200Response, '404': IndicesGetAlias404Response },
    }),
    validator(
      'query',
      type({
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'master_timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
