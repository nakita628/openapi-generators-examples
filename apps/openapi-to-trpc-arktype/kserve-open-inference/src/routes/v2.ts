import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InferenceResponseSchema,
  MetadataModelResponseSchema,
  MetadataServerResponseSchema,
  ParametersSchema,
  RequestInputSchema,
  RequestOutputSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2HealthLive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2HealthReady: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ModelsMODELNAMEVersionsMODELVERSIONReady: t.procedure
    .input(type({ MODEL_NAME: 'string', MODEL_VERSION: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2: t.procedure.output(MetadataServerResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ModelsMODELNAMEVersionsMODELVERSION: t.procedure
    .input(type({ MODEL_NAME: 'string', MODEL_VERSION: 'string' }))
    .output(MetadataModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ModelsMODELNAMEVersionsMODELVERSIONInfer: t.procedure
    .input(
      type({
        MODEL_NAME: 'string',
        MODEL_VERSION: 'string',
        'id?': 'string',
        'parameters?': ParametersSchema,
        inputs: type(RequestInputSchema).array(),
        'outputs?': type(RequestOutputSchema).array(),
      }),
    )
    .output(InferenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
