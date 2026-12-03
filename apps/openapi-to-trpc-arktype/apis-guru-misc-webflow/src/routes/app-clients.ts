import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppClientSchema, AppClientsSchema, EmptySchema, PostAppClientsSchema } from '../components'

const t = initTRPC.create()

export const appClientsRouter = t.router({
  getAppClients: t.procedure
    .input(type({ 'nextToken?': 'string', 'maxResults?': 'string' }))
    .output(AppClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppClients: t.procedure
    .input(PostAppClientsSchema)
    .output(AppClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAppClients: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppClientsAppClientId: t.procedure
    .input(type({ appClientId: 'string' }))
    .output(AppClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAppClientsAppClientId: t.procedure
    .input(type({ appClientId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppClientsAppClientId: t.procedure
    .input(
      type({
        appClientId: 'string',
        'defaultLoginUrl?': type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'loginUrls?': type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array(),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(AppClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
