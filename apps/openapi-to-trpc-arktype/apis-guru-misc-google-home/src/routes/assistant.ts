import { initTRPC, TRPCError } from '@trpc/server'
import {
  AccessibilityRequestSchema,
  AlarmVolumeRequestSchema,
  CheckReadyStatusRequestSchema,
  DeleteAlarmsandTimersRequestSchema,
  Example13Schema,
  Example17Schema,
  Example18Schema,
  Example19Schema,
  GetcurrentstateSchema,
  GetcurrentvaluesSchema,
  GetvolumeSchema,
  NightModesettingsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const assistantRouter = t.router({
  postAssistantA11yMode: t.procedure
    .input(AccessibilityRequestSchema)
    .output(GetcurrentvaluesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssistantAlarms: t.procedure.output(Example18Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAssistantAlarmsDelete: t.procedure
    .input(DeleteAlarmsandTimersRequestSchema)
    .output(Example19Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistantAlarmsVolume: t.procedure
    .input(AlarmVolumeRequestSchema)
    .output(GetvolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistantCheckReadyStatus: t.procedure
    .input(CheckReadyStatusRequestSchema)
    .output(Example13Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistantNotifications: t.procedure.output(GetcurrentstateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAssistantSetNightModeParams: t.procedure
    .input(NightModesettingsRequestSchema)
    .output(Example17Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
