import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .output(
      type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
    .input(
      type({
        'collection?': type({
          'info?': type({ 'description?': 'string', 'name?': 'string', 'schema?': 'string' }),
          'item?': type(
            type({
              'item?': type(
                type({
                  'name?': 'string',
                  'request?': type({
                    'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                    'description?': 'string',
                    'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                    'method?': 'string',
                    'url?': 'string',
                  }),
                }),
              ).array(),
              'name?': 'string',
            }),
          ).array(),
        }),
      }),
    )
    .output(type({ 'collection?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsForkCollectionUid: t.procedure
    .input(type({ collection_uid: 'string', 'workspace?': 'string', 'name?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsMerge: t.procedure
    .input(type({ 'destination?': 'string', 'source?': 'string', 'strategy?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionUid: t.procedure
    .input(type({ collection_uid: 'string' }))
    .output(
      type({
        'collection?': type({
          'info?': type({
            '_postman_id?': 'string',
            'description?': 'string',
            'name?': 'string',
            'schema?': 'string',
          }),
          'item?': type(
            type({
              'event?': type(
                type({
                  'listen?': 'string',
                  'script?': type({ 'exec?': 'string', 'type?': 'string' }),
                }),
              ).array(),
              'id?': 'string',
              'name?': 'string',
              'request?': type({
                'body?': type({ 'formdata?': 'unknown[]', 'mode?': 'string' }),
                'description?': 'string',
                'header?': type(
                  type({ 'description?': 'string', 'key?': 'string', 'value?': 'string' }),
                ).array(),
                'method?': 'string',
                'url?': 'string',
              }),
              'response?': 'unknown[]',
            }),
          ).array(),
          'variables?': 'unknown[]',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionUid: t.procedure
    .input(
      type({
        collection_uid: 'string',
        'collection?': type({
          'info?': type({
            '_postman_id?': 'string',
            'description?': 'string',
            'name?': 'string',
            'schema?': 'string',
          }),
          'item?': type(
            type({
              'item?': type(
                type({
                  'name?': 'string',
                  'request?': type({
                    'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                    'description?': 'string',
                    'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                    'method?': 'string',
                    'url?': 'string',
                  }),
                }),
              ).array(),
              'name?': 'string',
            }),
          ).array(),
        }),
      }),
    )
    .output(type({ 'collection?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionUid: t.procedure
    .input(type({ collection_uid: 'string' }))
    .output(type({ 'collection?': type({ 'id?': 'string', 'uid?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
