import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesFieldSchema, TypesIdsSchema, GlobalMgetOperationSchema } from '../components'

export const mgetHandler = new Hono()
  .get(
    '/_mget',
    sValidator(
      'query',
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .default('false')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(GlobalMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: TypesIdsSchema.meta({
          description:
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_mget',
    sValidator(
      'query',
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        _source: z
          .union([
            z.stringbool(),
            z.union([
              TypesFieldSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TypesFieldSchema),
              ),
            ]),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        _source_includes: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .default('false')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(GlobalMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: TypesIdsSchema.meta({
          description:
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
