import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProxyCheckSchema } from '../components'

const t = initTRPC.create()

export const proxyChecksRouter = t.router({
  postProxyChecks: t.procedure
    .input(
      type({
        'domain_id?': type('string').describe('The ID of the domain that will be updated.'),
        'proxy_url?': type('string').describe(
          'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
        ),
      }),
    )
    .output(ProxyCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
