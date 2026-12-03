import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const bucketsRouter = t.router({
  getBuckets: t.procedure
    .input(
      type({
        '_limit?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_sort?': 'string[]',
        '_token?': 'string',
        '_since?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_to?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_before?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        'id?': 'string',
        'last_modified?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_fields?': 'string[]',
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'collection:schema?': type({ '[string]': 'unknown' }),
            'group:schema?': type({ '[string]': 'unknown' }),
            'record:schema?': type({ '[string]': 'unknown' }),
          }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                type('unknown').allows(value),
            ),
          ),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsMonitorCollectionsChangesRecords: t.procedure
    .input(
      type({
        '_limit?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_sort?': 'string[]',
        '_token?': 'string',
        '_since?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_to?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_before?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        'id?': 'string',
        'last_modified?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_fields?': 'string[]',
      }),
    )
    .output(
      type({
        'data?': type(type({ bucket: 'string', collection: 'string', host: 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBidCollectionsCidChangeset: t.procedure
    .input(
      type({
        bid: 'string',
        cid: 'string',
        '_since?': type('string').and(/^"([0-9]+?)"$/),
        _expected: 'string',
        '_limit?': 'number.integer',
        'bucket?': 'string',
        'collection?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollections: t.procedure
    .input(
      type({
        bucket_id: 'string',
        '_limit?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_sort?': 'string[]',
        '_token?': 'string',
        '_since?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_to?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_before?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        'id?': 'string',
        'last_modified?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_fields?': 'string[]',
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'cache_expires?': 'number.integer',
            'schema?': type({ '[string]': 'unknown' }),
          }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                ['cache_expires', 'schema'].includes(key) || type('unknown').allows(value),
            ),
          ),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsCollectionIdRecords: t.procedure
    .input(
      type({
        bucket_id: 'string',
        collection_id: 'string',
        '_limit?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_sort?': 'string[]',
        '_token?': 'string',
        '_since?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_to?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_before?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        'id?': 'string',
        'last_modified?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_fields?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(type({ '[string]': 'unknown' })).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsCollectionIdRecordsId: t.procedure
    .input(
      type({ bucket_id: 'string', collection_id: 'string', id: 'string', '_fields?': 'string[]' }),
    )
    .output(
      type({
        'data?': type({ '[string]': 'unknown' }),
        'permissions?': type({ 'read?': 'string[]', 'write?': 'string[]' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: t.procedure
    .input(type({ bucket_id: 'string', collection_id: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment: t.procedure
    .input(type({ bucket_id: 'string', collection_id: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdCollectionsId: t.procedure
    .input(type({ bucket_id: 'string', id: 'string', '_fields?': 'string[]' }))
    .output(
      type({
        'data?': type({
          'cache_expires?': 'number.integer',
          'schema?': type({ '[string]': 'unknown' }),
        }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['cache_expires', 'schema'].includes(key) || type('unknown').allows(value),
          ),
        ),
        'permissions?': type({
          'read?': 'string[]',
          'record:create?': 'string[]',
          'write?': 'string[]',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdGroups: t.procedure
    .input(
      type({
        bucket_id: 'string',
        '_limit?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_sort?': 'string[]',
        '_token?': 'string',
        '_since?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_to?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_before?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        'id?': 'string',
        'last_modified?': 'number.integer >= 0 & number.integer <= 9223372036854776000',
        '_fields?': 'string[]',
      }),
    )
    .output(
      type({
        'data?': type(
          type({ 'members?': 'string[]' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['members'].includes(key) || type('unknown').allows(value),
            ),
          ),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIdGroupsId: t.procedure
    .input(type({ bucket_id: 'string', id: 'string', '_fields?': 'string[]' }))
    .output(
      type({
        'data?': type({ 'members?': 'string[]' }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) => ['members'].includes(key) || type('unknown').allows(value),
          ),
        ),
        'permissions?': type({ 'read?': 'string[]', 'write?': 'string[]' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsId: t.procedure
    .input(type({ id: 'string', '_fields?': 'string[]' }))
    .output(
      type({
        'data?': type({
          'collection:schema?': type({ '[string]': 'unknown' }),
          'group:schema?': type({ '[string]': 'unknown' }),
          'record:schema?': type({ '[string]': 'unknown' }),
        }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
              type('unknown').allows(value),
          ),
        ),
        'permissions?': type({
          'collection:create?': 'string[]',
          'group:create?': 'string[]',
          'read?': 'string[]',
          'write?': 'string[]',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
