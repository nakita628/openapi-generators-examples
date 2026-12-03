import { Elysia } from 'elysia'
import {
  AdBreakSchema,
  ChannelStateSchema,
  ClipRangeSchema,
  CreateChannelResponseSchema,
  CreateProgramResponseSchema,
  DashPlaylistSettingsSchema,
  DeleteChannelPolicyResponseSchema,
  DeleteChannelResponseSchema,
  DeleteProgramResponseSchema,
  DescribeChannelResponseSchema,
  DescribeProgramResponseSchema,
  GetChannelPolicyResponseSchema,
  GetChannelScheduleResponseSchema,
  HlsPlaylistSettingsSchema,
  Integer2Schema,
  LogConfigurationForChannelSchema,
  LogTypeSchema,
  LogTypesSchema,
  Long2Schema,
  MessageTypeSchema,
  PutChannelPolicyResponseSchema,
  RelativePositionSchema,
  RequestOutputItemSchema,
  ResponseOutputItemSchema,
  ResponseOutputsSchema,
  ScheduleAdBreakSchema,
  ScheduleEntrySchema,
  ScheduleEntryTypeSchema,
  SegmentationDescriptorSchema,
  SegmentationDescriptorListSchema,
  SlateSourceSchema,
  SpliceInsertMessageSchema,
  StartChannelResponseSchema,
  StopChannelResponseSchema,
  String2Schema,
  TimeSignalMessageSchema,
  TransitionSchema,
  UpdateChannelResponseSchema,
  UpdateProgramResponseSchema,
  UpdateProgramTransitionSchema,
  IntegerSchema,
  ListOfAdBreakSchema,
  ListOfScheduleAdBreakSchema,
  ListOfScheduleEntrySchema,
  LongSchema,
  MapOfStringSchema,
  StringSchema,
  TimestampUnixSchema,
} from '../../components/schemas'
import { ChannelModel } from './model'

export const channel = new Elysia()
  .model({
    AdBreak: AdBreakSchema,
    ChannelState: ChannelStateSchema,
    ClipRange: ClipRangeSchema,
    CreateChannelResponse: CreateChannelResponseSchema,
    CreateProgramResponse: CreateProgramResponseSchema,
    DashPlaylistSettings: DashPlaylistSettingsSchema,
    DeleteChannelPolicyResponse: DeleteChannelPolicyResponseSchema,
    DeleteChannelResponse: DeleteChannelResponseSchema,
    DeleteProgramResponse: DeleteProgramResponseSchema,
    DescribeChannelResponse: DescribeChannelResponseSchema,
    DescribeProgramResponse: DescribeProgramResponseSchema,
    GetChannelPolicyResponse: GetChannelPolicyResponseSchema,
    GetChannelScheduleResponse: GetChannelScheduleResponseSchema,
    HlsPlaylistSettings: HlsPlaylistSettingsSchema,
    Integer2: Integer2Schema,
    LogConfigurationForChannel: LogConfigurationForChannelSchema,
    LogType: LogTypeSchema,
    LogTypes: LogTypesSchema,
    Long2: Long2Schema,
    MessageType: MessageTypeSchema,
    PutChannelPolicyResponse: PutChannelPolicyResponseSchema,
    RelativePosition: RelativePositionSchema,
    RequestOutputItem: RequestOutputItemSchema,
    ResponseOutputItem: ResponseOutputItemSchema,
    ResponseOutputs: ResponseOutputsSchema,
    ScheduleAdBreak: ScheduleAdBreakSchema,
    ScheduleEntry: ScheduleEntrySchema,
    ScheduleEntryType: ScheduleEntryTypeSchema,
    SegmentationDescriptor: SegmentationDescriptorSchema,
    SegmentationDescriptorList: SegmentationDescriptorListSchema,
    SlateSource: SlateSourceSchema,
    SpliceInsertMessage: SpliceInsertMessageSchema,
    StartChannelResponse: StartChannelResponseSchema,
    StopChannelResponse: StopChannelResponseSchema,
    String2: String2Schema,
    TimeSignalMessage: TimeSignalMessageSchema,
    Transition: TransitionSchema,
    UpdateChannelResponse: UpdateChannelResponseSchema,
    UpdateProgramResponse: UpdateProgramResponseSchema,
    UpdateProgramTransition: UpdateProgramTransitionSchema,
    Integer: IntegerSchema,
    ListOfAdBreak: ListOfAdBreakSchema,
    ListOfScheduleAdBreak: ListOfScheduleAdBreakSchema,
    ListOfScheduleEntry: ListOfScheduleEntrySchema,
    Long: LongSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
    TimestampUnix: TimestampUnixSchema,
  })
  .get('/channel/:ChannelName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.DescribeChannelParams,
    headers: ChannelModel.DescribeChannelHeaders,
    response: { 200: 'DescribeChannelResponse' },
    detail: {
      tags: [],
      description:
        'Describes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'DescribeChannel',
    },
  })
  .put('/channel/:ChannelName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.UpdateChannelParams,
    headers: ChannelModel.UpdateChannelHeaders,
    body: ChannelModel.UpdateChannelBody,
    response: { 200: 'UpdateChannelResponse' },
    detail: {
      tags: [],
      description:
        'Updates a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'UpdateChannel',
    },
  })
  .post('/channel/:ChannelName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.CreateChannelParams,
    headers: ChannelModel.CreateChannelHeaders,
    body: ChannelModel.CreateChannelBody,
    response: { 200: 'CreateChannelResponse' },
    detail: {
      tags: [],
      description:
        'Creates a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'CreateChannel',
    },
  })
  .delete('/channel/:ChannelName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.DeleteChannelParams,
    headers: ChannelModel.DeleteChannelHeaders,
    response: { 200: 'DeleteChannelResponse' },
    detail: {
      tags: [],
      description:
        'Deletes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'DeleteChannel',
    },
  })
  .get('/channel/:ChannelName/program/:ProgramName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.DescribeProgramParams,
    headers: ChannelModel.DescribeProgramHeaders,
    response: { 200: 'DescribeProgramResponse' },
    detail: {
      tags: [],
      description:
        'Describes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'DescribeProgram',
    },
  })
  .put('/channel/:ChannelName/program/:ProgramName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.UpdateProgramParams,
    headers: ChannelModel.UpdateProgramHeaders,
    body: ChannelModel.UpdateProgramBody,
    response: { 200: 'UpdateProgramResponse' },
    detail: {
      tags: [],
      description: 'Updates a program within a channel.',
      operationId: 'UpdateProgram',
    },
  })
  .post('/channel/:ChannelName/program/:ProgramName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.CreateProgramParams,
    headers: ChannelModel.CreateProgramHeaders,
    body: ChannelModel.CreateProgramBody,
    response: { 200: 'CreateProgramResponse' },
    detail: {
      tags: [],
      description:
        'Creates a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'CreateProgram',
    },
  })
  .delete('/channel/:ChannelName/program/:ProgramName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.DeleteProgramParams,
    headers: ChannelModel.DeleteProgramHeaders,
    response: { 200: 'DeleteProgramResponse' },
    detail: {
      tags: [],
      description:
        'Deletes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'DeleteProgram',
    },
  })
  .get('/channel/:ChannelName/policy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.GetChannelPolicyParams,
    headers: ChannelModel.GetChannelPolicyHeaders,
    response: { 200: 'GetChannelPolicyResponse' },
    detail: {
      tags: [],
      description:
        "Returns the channel's IAM policy. IAM policies are used to control access to your channel.",
      operationId: 'GetChannelPolicy',
    },
  })
  .put('/channel/:ChannelName/policy', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.PutChannelPolicyParams,
    headers: ChannelModel.PutChannelPolicyHeaders,
    body: ChannelModel.PutChannelPolicyBody,
    response: { 200: 'PutChannelPolicyResponse' },
    detail: {
      tags: [],
      description:
        'Creates an IAM policy for the channel. IAM policies are used to control access to your channel.',
      operationId: 'PutChannelPolicy',
    },
  })
  .delete('/channel/:ChannelName/policy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.DeleteChannelPolicyParams,
    headers: ChannelModel.DeleteChannelPolicyHeaders,
    response: { 200: 'DeleteChannelPolicyResponse' },
    detail: {
      tags: [],
      description: 'The channel policy to delete.',
      operationId: 'DeleteChannelPolicy',
    },
  })
  .get('/channel/:ChannelName/schedule', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.GetChannelScheduleParams,
    query: ChannelModel.GetChannelScheduleQuery,
    headers: ChannelModel.GetChannelScheduleHeaders,
    response: { 200: 'GetChannelScheduleResponse' },
    detail: {
      tags: [],
      description: "Retrieves information about your channel's schedule.",
      operationId: 'GetChannelSchedule',
    },
  })
  .put('/channel/:ChannelName/start', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.StartChannelParams,
    headers: ChannelModel.StartChannelHeaders,
    response: { 200: 'StartChannelResponse' },
    detail: {
      tags: [],
      description:
        'Starts a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'StartChannel',
    },
  })
  .put('/channel/:ChannelName/stop', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.StopChannelParams,
    headers: ChannelModel.StopChannelHeaders,
    response: { 200: 'StopChannelResponse' },
    detail: {
      tags: [],
      description:
        'Stops a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'StopChannel',
    },
  })
