import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnumExternalEndpointTypesSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointTypesRouter = t.router({
  getDbaasExternalEndpointTypes: t.procedure
    .output(
      type({
        'endpoint-types?': type(
          type({
            'type?': EnumExternalEndpointTypesSchema,
            'service-types?': 'string[]',
            'title?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
