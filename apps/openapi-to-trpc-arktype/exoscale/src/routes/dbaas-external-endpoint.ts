import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DbaasServiceNameSchema,
  EnumExternalEndpointTypesSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointRouter = t.router({
  putDbaasExternalEndpointSourceServiceNameAttach: t.procedure
    .input(
      type({
        'source-service-name': DbaasServiceNameSchema,
        'dest-endpoint-id': type('string.uuid').describe('External endpoint id'),
        type: EnumExternalEndpointTypesSchema.describe('External endpoint type'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointSourceServiceNameDetach: t.procedure
    .input(
      type({
        'source-service-name': DbaasServiceNameSchema,
        'integration-id': type('string.uuid').describe('External Integration ID'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
