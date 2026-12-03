import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAddLargeGalleryViewOperationSchema,
  MicrosoftGraphAttendanceRecordCollectionResponseSchema,
  MicrosoftGraphAttendanceRecordSchema,
  MicrosoftGraphAudioRoutingGroupCollectionResponseSchema,
  MicrosoftGraphAudioRoutingGroupSchema,
  MicrosoftGraphCallCollectionResponseSchema,
  MicrosoftGraphCallRecordsCallRecordCollectionResponseSchema,
  MicrosoftGraphCallRecordsCallRecordSchema,
  MicrosoftGraphCallRecordsDirectRoutingLogRowSchema,
  MicrosoftGraphCallRecordsPstnCallLogRowSchema,
  MicrosoftGraphCallRecordsSegmentCollectionResponseSchema,
  MicrosoftGraphCallRecordsSegmentSchema,
  MicrosoftGraphCallRecordsSessionCollectionResponseSchema,
  MicrosoftGraphCallRecordsSessionSchema,
  MicrosoftGraphCallSchema,
  MicrosoftGraphCancelMediaProcessingOperationSchema,
  MicrosoftGraphChatInfoSchema,
  MicrosoftGraphCloudCommunicationsSchema,
  MicrosoftGraphCommsOperationCollectionResponseSchema,
  MicrosoftGraphCommsOperationSchema,
  MicrosoftGraphContentSharingSessionCollectionResponseSchema,
  MicrosoftGraphContentSharingSessionSchema,
  MicrosoftGraphIncomingCallOptionsSchema,
  MicrosoftGraphInvitationParticipantInfoSchema,
  MicrosoftGraphInviteParticipantsOperationSchema,
  MicrosoftGraphMediaConfigSchema,
  MicrosoftGraphMeetingAttendanceReportCollectionResponseSchema,
  MicrosoftGraphMeetingAttendanceReportSchema,
  MicrosoftGraphMeetingParticipantsSchema,
  MicrosoftGraphModalitySchema,
  MicrosoftGraphMuteParticipantOperationSchema,
  MicrosoftGraphOnlineMeetingCollectionResponseSchema,
  MicrosoftGraphOnlineMeetingSchema,
  MicrosoftGraphParticipantCollectionResponseSchema,
  MicrosoftGraphParticipantInfoSchema,
  MicrosoftGraphParticipantSchema,
  MicrosoftGraphPlayPromptOperationSchema,
  MicrosoftGraphPresenceCollectionResponseSchema,
  MicrosoftGraphPresenceSchema,
  MicrosoftGraphPromptSchema,
  MicrosoftGraphRecordOperationSchema,
  MicrosoftGraphRecordingStatusSchema,
  MicrosoftGraphRejectReasonSchema,
  MicrosoftGraphScreenSharingRoleSchema,
  MicrosoftGraphStartHoldMusicOperationSchema,
  MicrosoftGraphStopHoldMusicOperationSchema,
  MicrosoftGraphSubscribeToToneOperationSchema,
  MicrosoftGraphTeleconferenceDeviceQualitySchema,
  MicrosoftGraphUnmuteParticipantOperationSchema,
  MicrosoftGraphUpdateRecordingStatusOperationSchema,
} from '../components'

const t = initTRPC.create()

export const communicationsRouter = t.router({
  getCommunications: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'calls' | 'callRecords' | 'onlineMeetings' | 'presences'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'calls' | 'callRecords' | 'onlineMeetings' | 'presences'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphCloudCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunications: t.procedure
    .input(MicrosoftGraphCloudCommunicationsSchema)
    .output(MicrosoftGraphCloudCommunicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecords: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'endDateTime',
            'endDateTime desc',
            'joinWebUrl',
            'joinWebUrl desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'modalities',
            'modalities desc',
            'organizer',
            'organizer desc',
            'participants',
            'participants desc',
            'startDateTime',
            'startDateTime desc',
            'type',
            'type desc',
            'version',
            'version desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'endDateTime' | 'joinWebUrl' | 'lastModifiedDateTime' | 'modalities' | 'organizer' | 'participants' | 'startDateTime' | 'type' | 'version' | 'sessions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'sessions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphCallRecordsCallRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecords: t.procedure
    .input(MicrosoftGraphCallRecordsCallRecordSchema)
    .output(MicrosoftGraphCallRecordsCallRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetDirectRoutingCallsFromDateTimeFromDateTimeToDateTimeToDateTime:
    t.procedure
      .input(
        type({
          fromDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          toDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphCallRecordsDirectRoutingLogRowSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetPstnCallsFromDateTimeFromDateTimeToDateTimeToDateTime:
    t.procedure
      .input(
        type({
          fromDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          toDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphCallRecordsPstnCallLogRowSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsCallRecordsCallRecordId: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        '$select?': type(
          "'id' | 'endDateTime' | 'joinWebUrl' | 'lastModifiedDateTime' | 'modalities' | 'organizer' | 'participants' | 'startDateTime' | 'type' | 'version' | 'sessions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'sessions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphCallRecordsCallRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordId: t.procedure
    .input(type({ 'callRecord-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordId: t.procedure
    .input(type({ 'callRecord-id': 'string', body: MicrosoftGraphCallRecordsCallRecordSchema }))
    .output(MicrosoftGraphCallRecordsCallRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessions: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'callee' | 'callee desc' | 'caller' | 'caller desc' | 'endDateTime' | 'endDateTime desc' | 'failureInfo' | 'failureInfo desc' | 'modalities' | 'modalities desc' | 'startDateTime' | 'startDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'callee' | 'caller' | 'endDateTime' | 'failureInfo' | 'modalities' | 'startDateTime' | 'segments'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'segments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecordsCallRecordIdSessions: t.procedure
    .input(type({ 'callRecord-id': 'string', body: MicrosoftGraphCallRecordsSessionSchema }))
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsCount: t.procedure
    .input(type({ 'callRecord-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        'session-id': 'string',
        '$select?': type(
          "'id' | 'callee' | 'caller' | 'endDateTime' | 'failureInfo' | 'modalities' | 'startDateTime' | 'segments'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'segments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(type({ 'callRecord-id': 'string', 'session-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        'session-id': 'string',
        body: MicrosoftGraphCallRecordsSessionSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        'session-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'callee' | 'callee desc' | 'caller' | 'caller desc' | 'endDateTime' | 'endDateTime desc' | 'failureInfo' | 'failureInfo desc' | 'media' | 'media desc' | 'startDateTime' | 'startDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'callee' | 'caller' | 'endDateTime' | 'failureInfo' | 'media' | 'startDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        'session-id': 'string',
        body: MicrosoftGraphCallRecordsSegmentSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsCount: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        'session-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        'session-id': 'string',
        'segment-id': 'string',
        '$select?': type(
          "'id' | 'callee' | 'caller' | 'endDateTime' | 'failureInfo' | 'media' | 'startDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(type({ 'callRecord-id': 'string', 'session-id': 'string', 'segment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      type({
        'callRecord-id': 'string',
        'session-id': 'string',
        'segment-id': 'string',
        body: MicrosoftGraphCallRecordsSegmentSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCalls: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'callbackUri',
            'callbackUri desc',
            'callChainId',
            'callChainId desc',
            'callOptions',
            'callOptions desc',
            'callRoutes',
            'callRoutes desc',
            'chatInfo',
            'chatInfo desc',
            'direction',
            'direction desc',
            'incomingContext',
            'incomingContext desc',
            'mediaConfig',
            'mediaConfig desc',
            'mediaState',
            'mediaState desc',
            'meetingInfo',
            'meetingInfo desc',
            'myParticipantId',
            'myParticipantId desc',
            'requestedModalities',
            'requestedModalities desc',
            'resultInfo',
            'resultInfo desc',
            'source',
            'source desc',
            'state',
            'state desc',
            'subject',
            'subject desc',
            'targets',
            'targets desc',
            'tenantId',
            'tenantId desc',
            'toneInfo',
            'toneInfo desc',
            'transcription',
            'transcription desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'callbackUri',
            'callChainId',
            'callOptions',
            'callRoutes',
            'chatInfo',
            'direction',
            'incomingContext',
            'mediaConfig',
            'mediaState',
            'meetingInfo',
            'myParticipantId',
            'requestedModalities',
            'resultInfo',
            'source',
            'state',
            'subject',
            'targets',
            'tenantId',
            'toneInfo',
            'transcription',
            'audioRoutingGroups',
            'contentSharingSessions',
            'operations',
            'participants',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'audioRoutingGroups' | 'contentSharingSessions' | 'operations' | 'participants'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphCallCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCalls: t.procedure
    .input(MicrosoftGraphCallSchema)
    .output(MicrosoftGraphCallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsMicrosoftGraphLogTeleconferenceDeviceQuality: t.procedure
    .input(type({ 'quality?': MicrosoftGraphTeleconferenceDeviceQualitySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallId: t.procedure
    .input(
      type({
        'call-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'callbackUri',
            'callChainId',
            'callOptions',
            'callRoutes',
            'chatInfo',
            'direction',
            'incomingContext',
            'mediaConfig',
            'mediaState',
            'meetingInfo',
            'myParticipantId',
            'requestedModalities',
            'resultInfo',
            'source',
            'state',
            'subject',
            'targets',
            'tenantId',
            'toneInfo',
            'transcription',
            'audioRoutingGroups',
            'contentSharingSessions',
            'operations',
            'participants',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'audioRoutingGroups' | 'contentSharingSessions' | 'operations' | 'participants'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallId: t.procedure.input(type({ 'call-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCommunicationsCallsCallId: t.procedure
    .input(type({ 'call-id': 'string', body: MicrosoftGraphCallSchema }))
    .output(MicrosoftGraphCallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroups: t.procedure
    .input(
      type({
        'call-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'receivers' | 'receivers desc' | 'routingMode' | 'routingMode desc' | 'sources' | 'sources desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'receivers' | 'routingMode' | 'sources'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdAudioRoutingGroups: t.procedure
    .input(type({ 'call-id': 'string', body: MicrosoftGraphAudioRoutingGroupSchema }))
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroupsCount: t.procedure
    .input(type({ 'call-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      type({
        'call-id': 'string',
        'audioRoutingGroup-id': 'string',
        '$select?': type("'id' | 'receivers' | 'routingMode' | 'sources'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(type({ 'call-id': 'string', 'audioRoutingGroup-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      type({
        'call-id': 'string',
        'audioRoutingGroup-id': 'string',
        body: MicrosoftGraphAudioRoutingGroupSchema,
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessions: t.procedure
    .input(
      type({
        'call-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphContentSharingSessionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdContentSharingSessions: t.procedure
    .input(type({ 'call-id': 'string', body: MicrosoftGraphContentSharingSessionSchema }))
    .output(MicrosoftGraphContentSharingSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessionsCount: t.procedure
    .input(type({ 'call-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      type({
        'call-id': 'string',
        'contentSharingSession-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphContentSharingSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(type({ 'call-id': 'string', 'contentSharingSession-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      type({
        'call-id': 'string',
        'contentSharingSession-id': 'string',
        body: MicrosoftGraphContentSharingSessionSchema,
      }),
    )
    .output(MicrosoftGraphContentSharingSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphAddLargeGalleryView: t.procedure
    .input(type({ 'call-id': 'string', 'clientContext?': 'string | null' }))
    .output(type(MicrosoftGraphAddLargeGalleryViewOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphAnswer: t.procedure
    .input(
      type({
        'call-id': 'string',
        'acceptedModalities?': type(
          type(MicrosoftGraphModalitySchema).or(type(type({})).or('null')),
        ).array(),
        'callOptions?': type(MicrosoftGraphIncomingCallOptionsSchema).or(type(type({})).or('null')),
        'callbackUri?': 'string',
        'mediaConfig?': MicrosoftGraphMediaConfigSchema,
        'participantCapacity?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphCancelMediaProcessing: t.procedure
    .input(type({ 'call-id': 'string', 'clientContext?': 'string | null' }))
    .output(type(MicrosoftGraphCancelMediaProcessingOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphChangeScreenSharingRole: t.procedure
    .input(type({ 'call-id': 'string', 'role?': MicrosoftGraphScreenSharingRoleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphKeepAlive: t.procedure
    .input(type({ 'call-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphMute: t.procedure
    .input(type({ 'call-id': 'string', 'clientContext?': 'string | null' }))
    .output(type(MicrosoftGraphMuteParticipantOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphPlayPrompt: t.procedure
    .input(
      type({
        'call-id': 'string',
        'clientContext?': 'string | null',
        'prompts?': type(MicrosoftGraphPromptSchema).array(),
      }),
    )
    .output(type(MicrosoftGraphPlayPromptOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphRecordResponse: t.procedure
    .input(
      type({
        'call-id': 'string',
        'bargeInAllowed?': 'boolean | null',
        'clientContext?': 'string | null',
        'initialSilenceTimeoutInSeconds?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'maxRecordDurationInSeconds?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'maxSilenceTimeoutInSeconds?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'playBeep?': 'boolean | null',
        'prompts?': type(type(MicrosoftGraphPromptSchema).or(type(type({})).or('null'))).array(),
        'stopTones?': type('string | null').array(),
      }),
    )
    .output(type(MicrosoftGraphRecordOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphRedirect: t.procedure
    .input(
      type({
        'call-id': 'string',
        'callbackUri?': 'string | null',
        'targets?': type(MicrosoftGraphInvitationParticipantInfoSchema).array(),
        'timeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphReject: t.procedure
    .input(
      type({
        'call-id': 'string',
        'callbackUri?': 'string | null',
        'reason?': type(MicrosoftGraphRejectReasonSchema).or(type(type({})).or('null')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphSubscribeToTone: t.procedure
    .input(type({ 'call-id': 'string', 'clientContext?': 'string | null' }))
    .output(type(MicrosoftGraphSubscribeToToneOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphTransfer: t.procedure
    .input(
      type({
        'call-id': 'string',
        'transferTarget?': MicrosoftGraphInvitationParticipantInfoSchema,
        'transferee?': type(MicrosoftGraphParticipantInfoSchema).or(type(type({})).or('null')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphUnmute: t.procedure
    .input(type({ 'call-id': 'string', 'clientContext?': 'string | null' }))
    .output(type(MicrosoftGraphUnmuteParticipantOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphUpdateRecordingStatus: t.procedure
    .input(
      type({
        'call-id': 'string',
        'clientContext?': 'string | null',
        'status?': MicrosoftGraphRecordingStatusSchema,
      }),
    )
    .output(type(MicrosoftGraphUpdateRecordingStatusOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperations: t.procedure
    .input(
      type({
        'call-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'clientContext' | 'clientContext desc' | 'resultInfo' | 'resultInfo desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'clientContext' | 'resultInfo' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCommsOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdOperations: t.procedure
    .input(type({ 'call-id': 'string', body: MicrosoftGraphCommsOperationSchema }))
    .output(MicrosoftGraphCommsOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperationsCount: t.procedure
    .input(type({ 'call-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      type({
        'call-id': 'string',
        'commsOperation-id': 'string',
        '$select?': type("'id' | 'clientContext' | 'resultInfo' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCommsOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(type({ 'call-id': 'string', 'commsOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      type({
        'call-id': 'string',
        'commsOperation-id': 'string',
        body: MicrosoftGraphCommsOperationSchema,
      }),
    )
    .output(MicrosoftGraphCommsOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipants: t.procedure
    .input(
      type({
        'call-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'info' | 'info desc' | 'isInLobby' | 'isInLobby desc' | 'isMuted' | 'isMuted desc' | 'mediaStreams' | 'mediaStreams desc' | 'metadata' | 'metadata desc' | 'recordingInfo' | 'recordingInfo desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'info' | 'isInLobby' | 'isMuted' | 'mediaStreams' | 'metadata' | 'recordingInfo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphParticipantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipants: t.procedure
    .input(type({ 'call-id': 'string', body: MicrosoftGraphParticipantSchema }))
    .output(MicrosoftGraphParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipantsCount: t.procedure
    .input(type({ 'call-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsMicrosoftGraphInvite: t.procedure
    .input(
      type({
        'call-id': 'string',
        'clientContext?': 'string | null',
        'participants?': type(MicrosoftGraphInvitationParticipantInfoSchema).array(),
      }),
    )
    .output(type(MicrosoftGraphInviteParticipantsOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      type({
        'call-id': 'string',
        'participant-id': 'string',
        '$select?': type(
          "'id' | 'info' | 'isInLobby' | 'isMuted' | 'mediaStreams' | 'metadata' | 'recordingInfo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphParticipantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(type({ 'call-id': 'string', 'participant-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      type({
        'call-id': 'string',
        'participant-id': 'string',
        body: MicrosoftGraphParticipantSchema,
      }),
    )
    .output(MicrosoftGraphParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphMute: t.procedure
    .input(
      type({ 'call-id': 'string', 'participant-id': 'string', 'clientContext?': 'string | null' }),
    )
    .output(type(MicrosoftGraphMuteParticipantOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStartHoldMusic: t.procedure
    .input(
      type({
        'call-id': 'string',
        'participant-id': 'string',
        'clientContext?': 'string | null',
        'customPrompt?': type(MicrosoftGraphPromptSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphStartHoldMusicOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStopHoldMusic: t.procedure
    .input(
      type({ 'call-id': 'string', 'participant-id': 'string', 'clientContext?': 'string | null' }),
    )
    .output(type(MicrosoftGraphStopHoldMusicOperationSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsMicrosoftGraphGetPresencesByUserId: t.procedure
    .input(type({ 'ids?': 'string[]' }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(type(MicrosoftGraphPresenceSchema).or(type(type({})).or('null'))).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetings: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'allowAttendeeToEnableCamera',
            'allowAttendeeToEnableCamera desc',
            'allowAttendeeToEnableMic',
            'allowAttendeeToEnableMic desc',
            'allowedPresenters',
            'allowedPresenters desc',
            'allowMeetingChat',
            'allowMeetingChat desc',
            'allowTeamworkReactions',
            'allowTeamworkReactions desc',
            'attendeeReport',
            'attendeeReport desc',
            'audioConferencing',
            'audioConferencing desc',
            'broadcastSettings',
            'broadcastSettings desc',
            'chatInfo',
            'chatInfo desc',
            'creationDateTime',
            'creationDateTime desc',
            'endDateTime',
            'endDateTime desc',
            'externalId',
            'externalId desc',
            'isBroadcast',
            'isBroadcast desc',
            'isEntryExitAnnounced',
            'isEntryExitAnnounced desc',
            'joinInformation',
            'joinInformation desc',
            'joinMeetingIdSettings',
            'joinMeetingIdSettings desc',
            'joinWebUrl',
            'joinWebUrl desc',
            'lobbyBypassSettings',
            'lobbyBypassSettings desc',
            'participants',
            'participants desc',
            'recordAutomatically',
            'recordAutomatically desc',
            'startDateTime',
            'startDateTime desc',
            'subject',
            'subject desc',
            'videoTeleconferenceId',
            'videoTeleconferenceId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'allowAttendeeToEnableCamera',
            'allowAttendeeToEnableMic',
            'allowedPresenters',
            'allowMeetingChat',
            'allowTeamworkReactions',
            'attendeeReport',
            'audioConferencing',
            'broadcastSettings',
            'chatInfo',
            'creationDateTime',
            'endDateTime',
            'externalId',
            'isBroadcast',
            'isEntryExitAnnounced',
            'joinInformation',
            'joinMeetingIdSettings',
            'joinWebUrl',
            'lobbyBypassSettings',
            'participants',
            'recordAutomatically',
            'startDateTime',
            'subject',
            'videoTeleconferenceId',
            'attendanceReports',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'attendanceReports'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphOnlineMeetingCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetings: t.procedure
    .input(MicrosoftGraphOnlineMeetingSchema)
    .output(MicrosoftGraphOnlineMeetingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetingsMicrosoftGraphCreateOrGet: t.procedure
    .input(
      type({
        'chatInfo?': type(MicrosoftGraphChatInfoSchema).or(type(type({})).or('null')),
        'endDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          ),
        ).or('null'),
        'externalId?': 'string',
        'participants?': type(MicrosoftGraphMeetingParticipantsSchema).or(
          type(type({})).or('null'),
        ),
        'startDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          ),
        ).or('null'),
        'subject?': 'string | null',
      }),
    )
    .output(type(MicrosoftGraphOnlineMeetingSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(
      type({
        'onlineMeeting-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'allowAttendeeToEnableCamera',
            'allowAttendeeToEnableMic',
            'allowedPresenters',
            'allowMeetingChat',
            'allowTeamworkReactions',
            'attendeeReport',
            'audioConferencing',
            'broadcastSettings',
            'chatInfo',
            'creationDateTime',
            'endDateTime',
            'externalId',
            'isBroadcast',
            'isEntryExitAnnounced',
            'joinInformation',
            'joinMeetingIdSettings',
            'joinWebUrl',
            'lobbyBypassSettings',
            'participants',
            'recordAutomatically',
            'startDateTime',
            'subject',
            'videoTeleconferenceId',
            'attendanceReports',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'attendanceReports'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphOnlineMeetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(type({ 'onlineMeeting-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(type({ 'onlineMeeting-id': 'string', body: MicrosoftGraphOnlineMeetingSchema }))
    .output(MicrosoftGraphOnlineMeetingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports: t.procedure
    .input(
      type({
        'onlineMeeting-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'meetingEndDateTime' | 'meetingEndDateTime desc' | 'meetingStartDateTime' | 'meetingStartDateTime desc' | 'totalParticipantCount' | 'totalParticipantCount desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'meetingEndDateTime' | 'meetingStartDateTime' | 'totalParticipantCount' | 'attendanceRecords'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'attendanceRecords'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphMeetingAttendanceReportCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports: t.procedure
    .input(
      type({ 'onlineMeeting-id': 'string', body: MicrosoftGraphMeetingAttendanceReportSchema }),
    )
    .output(MicrosoftGraphMeetingAttendanceReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsCount: t.procedure
    .input(type({ 'onlineMeeting-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        type({
          'onlineMeeting-id': 'string',
          'meetingAttendanceReport-id': 'string',
          '$select?': type(
            "'id' | 'meetingEndDateTime' | 'meetingStartDateTime' | 'totalParticipantCount' | 'attendanceRecords'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'attendanceRecords'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphMeetingAttendanceReportSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(type({ 'onlineMeeting-id': 'string', 'meetingAttendanceReport-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        type({
          'onlineMeeting-id': 'string',
          'meetingAttendanceReport-id': 'string',
          body: MicrosoftGraphMeetingAttendanceReportSchema,
        }),
      )
      .output(MicrosoftGraphMeetingAttendanceReportSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords:
    t.procedure
      .input(
        type({
          'onlineMeeting-id': 'string',
          'meetingAttendanceReport-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'attendanceIntervals' | 'attendanceIntervals desc' | 'emailAddress' | 'emailAddress desc' | 'identity' | 'identity desc' | 'role' | 'role desc' | 'totalAttendanceInSeconds' | 'totalAttendanceInSeconds desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'attendanceIntervals' | 'emailAddress' | 'identity' | 'role' | 'totalAttendanceInSeconds'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAttendanceRecordCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords:
    t.procedure
      .input(
        type({
          'onlineMeeting-id': 'string',
          'meetingAttendanceReport-id': 'string',
          body: MicrosoftGraphAttendanceRecordSchema,
        }),
      )
      .output(MicrosoftGraphAttendanceRecordSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsCount:
    t.procedure
      .input(
        type({
          'onlineMeeting-id': 'string',
          'meetingAttendanceReport-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        type({
          'onlineMeeting-id': 'string',
          'meetingAttendanceReport-id': 'string',
          'attendanceRecord-id': 'string',
          '$select?': type(
            "'id' | 'attendanceIntervals' | 'emailAddress' | 'identity' | 'role' | 'totalAttendanceInSeconds'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAttendanceRecordSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        type({
          'onlineMeeting-id': 'string',
          'meetingAttendanceReport-id': 'string',
          'attendanceRecord-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        type({
          'onlineMeeting-id': 'string',
          'meetingAttendanceReport-id': 'string',
          'attendanceRecord-id': 'string',
          body: MicrosoftGraphAttendanceRecordSchema,
        }),
      )
      .output(MicrosoftGraphAttendanceRecordSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport: t.procedure
    .input(type({ 'onlineMeeting-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport: t.procedure
    .input(type({ 'onlineMeeting-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresences: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'activity' | 'activity desc' | 'availability' | 'availability desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'activity' | 'availability'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPresenceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresences: t.procedure
    .input(MicrosoftGraphPresenceSchema)
    .output(MicrosoftGraphPresenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresencesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresencesPresenceId: t.procedure
    .input(
      type({
        'presence-id': 'string',
        '$select?': type("'id' | 'activity' | 'availability'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsPresencesPresenceId: t.procedure
    .input(type({ 'presence-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsPresencesPresenceId: t.procedure
    .input(type({ 'presence-id': 'string', body: MicrosoftGraphPresenceSchema }))
    .output(MicrosoftGraphPresenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphClearPresence: t.procedure
    .input(type({ 'presence-id': 'string', 'sessionId?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphClearUserPreferredPresence: t.procedure
    .input(type({ 'presence-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphSetPresence: t.procedure
    .input(
      type({
        'presence-id': 'string',
        'activity?': 'string',
        'availability?': 'string',
        'expirationDuration?': type(
          type(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ).and(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/),
        ).or('null'),
        'sessionId?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphSetUserPreferredPresence: t.procedure
    .input(
      type({
        'presence-id': 'string',
        'activity?': 'string',
        'availability?': 'string',
        'expirationDuration?': type(
          type(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ).and(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
