import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCampaignRequestSchema,
  CreateCampaignResponseSchema,
  DeleteCampaignResponseSchema,
  QueryCampaignsResponseSchema,
  ResumeCampaignResponseSchema,
  ScheduleCampaignRequestSchema,
  ScheduleCampaignResponseSchema,
  StopCampaignResponseSchema,
  TestCampaignRequestSchema,
  TestCampaignResponseSchema,
  UpdateCampaignRequestSchema,
  UpdateCampaignResponseSchema,
} from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure.output(QueryCampaignsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCampaigns: t.procedure
    .input(CreateCampaignRequestSchema)
    .output(CreateCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsId: t.procedure
    .input(UpdateCampaignRequestSchema)
    .output(UpdateCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsId: t.procedure.output(DeleteCampaignResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCampaignsIdResume: t.procedure.output(ResumeCampaignResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCampaignsIdSchedule: t.procedure
    .input(ScheduleCampaignRequestSchema)
    .output(ScheduleCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsIdStop: t.procedure.output(StopCampaignResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCampaignsIdTest: t.procedure
    .input(TestCampaignRequestSchema)
    .output(TestCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
