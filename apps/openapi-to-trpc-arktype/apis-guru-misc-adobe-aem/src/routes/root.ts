import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  postIntermediatePathAuthorizableIdKsHtml: t.procedure
    .input(
      type({
        intermediatePath: 'string',
        authorizableId: 'string',
        ':operation?': 'string',
        'currentPassword?': 'string',
        'newPassword?': 'string',
        'rePassword?': 'string',
        'keyPassword?': 'string',
        'keyStorePass?': 'string',
        'alias?': 'string',
        'newAlias?': 'string',
        'removeAlias?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntermediatePathAuthorizableIdKsJson: t.procedure
    .input(type({ intermediatePath: 'string', authorizableId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntermediatePathAuthorizableIdKeystoreStoreP12: t.procedure
    .input(type({ intermediatePath: 'string', authorizableId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPath: t.procedure
    .input(type({ path: 'string', 'jcr:primaryType': 'string', ':name': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPathName: t.procedure.input(type({ path: 'string', name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPathName: t.procedure
    .input(
      type({
        path: 'string',
        name: 'string',
        ':operation?': 'string',
        'deleteAuthorizable?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePathName: t.procedure.input(type({ path: 'string', name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPathNameRwHtml: t.procedure
    .input(type({ path: 'string', name: 'string', 'addMembers?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
