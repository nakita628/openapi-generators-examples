import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const mocksRouter = t.router({
  getMocks: t.procedure
    .output(
      type({
        'mocks?': type(
          type({
            'collection?': 'string',
            'environment?': 'string',
            'id?': 'string',
            'mockUrl?': 'string',
            'owner?': 'string',
            'uid?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMocks: t.procedure
    .input(type({ 'mock?': type({ 'collection?': 'string', 'environment?': 'string' }) }))
    .output(
      type({
        'mock?': type({
          'collection?': 'string',
          'environment?': 'string',
          'id?': 'string',
          'mockUrl?': 'string',
          'owner?': 'string',
          'uid?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMocksMockUid: t.procedure
    .input(type({ mock_uid: 'string' }))
    .output(
      type({
        'mock?': type({
          'collection?': 'string',
          'environment?': 'string',
          'id?': 'string',
          'mockUrl?': 'string',
          'owner?': 'string',
          'uid?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMocksMockUid: t.procedure
    .input(
      type({
        mock_uid: 'string',
        'mock?': type({
          'description?': 'string',
          'environment?': 'string',
          'name?': 'string',
          'private?': 'boolean',
          'versionTag?': 'string',
        }),
      }),
    )
    .output(
      type({
        'mock?': type({
          'collection?': 'string',
          'config?': type({
            'headers?': 'unknown[]',
            'matchBody?': 'boolean',
            'matchQueryParams?': 'boolean',
            'matchWildcards?': 'boolean',
          }),
          'environment?': 'string',
          'id?': 'string',
          'mockUrl?': 'string',
          'name?': 'string',
          'owner?': 'string',
          'uid?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMocksMockUid: t.procedure
    .input(type({ mock_uid: 'string' }))
    .output(type({ 'mock?': type({ 'id?': 'string', 'uid?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMocksMockUidPublish: t.procedure
    .input(type({ mock_uid: 'string' }))
    .output(type({ 'mock?': type({ 'id?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMocksMockUidUnpublish: t.procedure
    .input(type({ mock_uid: 'string' }))
    .output(type({ 'mock?': type({ 'id?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
