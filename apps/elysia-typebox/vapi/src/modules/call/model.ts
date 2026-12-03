import { t, type UnwrapSchema } from 'elysia'
import { CallSchema, CallBatchResponseSchema } from '../../components/schemas'

export const CallModel = {
  CallController_findAllQuery: t.Object({
    id: t.Optional(t.String()),
    assistantId: t.Optional(t.String()),
    phoneNumberId: t.Optional(t.String()),
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
  CallController_findAllResponse200: t.Array(CallSchema),
  CallController_createResponse201: t.Union([CallSchema, CallBatchResponseSchema]),
  CallController_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  CallController_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  CallArtifactController_monoRecordingDownloadParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  CallArtifactController_stereoRecordingDownloadParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  CallArtifactController_videoRecordingDownloadParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  CallArtifactController_customerRecordingDownloadParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  CallArtifactController_assistantRecordingDownloadParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  CallArtifactController_pcapDownloadParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  CallArtifactController_callLogsDownloadParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type CallModel = { [k in keyof typeof CallModel]: UnwrapSchema<(typeof CallModel)[k]> }
