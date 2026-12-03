import { t, type UnwrapSchema } from 'elysia'
import { CallSchema, CallControlCommandResultSchema } from '../../components/schemas'

export const CallsModel = {
  callDialResponse200: t.Object(
    { data: t.Optional(CallSchema) },
    { title: 'Retrieve Call Status Response' },
  ),
  retrieveCallStatusParams: t.Object({ call_control_id: t.String() }),
  retrieveCallStatusResponse200: t.Object(
    { data: t.Optional(CallSchema) },
    { title: 'Retrieve Call Status Response' },
  ),
  callAnswerParams: t.Object({ call_control_id: t.String() }),
  callAnswerResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callBridgeParams: t.Object({ call_control_id: t.String() }),
  callBridgeResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callEnqueueParams: t.Object({ call_control_id: t.String() }),
  callEnqueueResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callForkStartParams: t.Object({ call_control_id: t.String() }),
  callForkStartResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callForkStopParams: t.Object({ call_control_id: t.String() }),
  callForkStopResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callGatherStopParams: t.Object({ call_control_id: t.String() }),
  callGatherStopResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callGatherUsingAudioParams: t.Object({ call_control_id: t.String() }),
  callGatherUsingAudioResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callGatherUsingSpeakParams: t.Object({ call_control_id: t.String() }),
  callGatherUsingSpeakResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callHangupParams: t.Object({ call_control_id: t.String() }),
  callHangupResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  leaveQueueParams: t.Object({ call_control_id: t.String() }),
  leaveQueueResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callPlaybackStartParams: t.Object({ call_control_id: t.String() }),
  callPlaybackStartResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callPlaybackStopParams: t.Object({ call_control_id: t.String() }),
  callPlaybackStopResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callRecordPauseParams: t.Object({ call_control_id: t.String() }),
  callRecordPauseResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callRecordResumeParams: t.Object({ call_control_id: t.String() }),
  callRecordResumeResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callRecordStartParams: t.Object({ call_control_id: t.String() }),
  callRecordStartResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callRecordStopParams: t.Object({ call_control_id: t.String() }),
  callRecordStopResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callReferParams: t.Object({ call_control_id: t.String() }),
  callReferResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callRejectParams: t.Object({ call_control_id: t.String() }),
  callRejectResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callSendDTMFParams: t.Object({ call_control_id: t.String() }),
  callSendDTMFResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callSpeakParams: t.Object({ call_control_id: t.String() }),
  callSpeakResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callTranscriptionStartParams: t.Object({ call_control_id: t.String() }),
  callTranscriptionStartResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callTranscriptionStopParams: t.Object({ call_control_id: t.String() }),
  callTranscriptionStopResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
  callTransferParams: t.Object({ call_control_id: t.String() }),
  callTransferResponse200: t.Object(
    { data: t.Optional(CallControlCommandResultSchema) },
    { title: 'Call Control Command Response' },
  ),
} as const

export type CallsModel = { [k in keyof typeof CallsModel]: UnwrapSchema<(typeof CallsModel)[k]> }
