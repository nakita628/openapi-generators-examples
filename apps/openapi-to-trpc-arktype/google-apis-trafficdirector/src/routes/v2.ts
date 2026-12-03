import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClientStatusResponseSchema, NodeMatcherSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2DiscoveryClientStatus: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'nodeMatchers?': type(NodeMatcherSchema)
          .array()
          .describe(
            'Management server can use these match criteria to identify clients. The match follows OR semantics.',
          ),
      }),
    )
    .output(ClientStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
