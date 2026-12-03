import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalMgetOperationSchema,
  GlobalMgetResponseItemSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  TypesFieldsSchema,
  TypesIdsSchema,
  TypesRoutingSchema,
} from '../components'

const t = initTRPC.create()

export const mgetRouter = t.router({
  getMget: t.procedure
    .input(
      type({
        'preference?': 'string',
        'realtime?': 'boolean',
        'refresh?': 'boolean',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'stored_fields?': TypesFieldsSchema,
        'docs?': type(GlobalMgetOperationSchema)
          .array()
          .describe(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        'ids?': TypesIdsSchema.describe(
          'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        ),
      }),
    )
    .output(
      type({
        docs: type(GlobalMgetResponseItemSchema)
          .array()
          .describe(
            'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMget: t.procedure
    .input(
      type({
        'preference?': 'string',
        'realtime?': 'boolean',
        'refresh?': 'boolean',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'stored_fields?': TypesFieldsSchema,
        'docs?': type(GlobalMgetOperationSchema)
          .array()
          .describe(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        'ids?': TypesIdsSchema.describe(
          'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        ),
      }),
    )
    .output(
      type({
        docs: type(GlobalMgetResponseItemSchema)
          .array()
          .describe(
            'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
