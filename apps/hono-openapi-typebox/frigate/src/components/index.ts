import { Type, type Static } from 'typebox'

export const AppConfigSetBodySchema = Type.Object(
  {
    requires_restart: Type.Optional(Type.Integer({ default: 1 })),
    update_topic: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    config_data: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    skip_save: Type.Optional(Type.Boolean({ default: false })),
    replace_paths: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AppConfigSetBody' },
)

export type AppConfigSetBody = Static<typeof AppConfigSetBodySchema>

export const AppPostLoginBodySchema = Type.Object(
  { user: Type.String(), password: Type.String() },
  { ref: 'AppPostLoginBody' },
)

export type AppPostLoginBody = Static<typeof AppPostLoginBodySchema>

export const AppPostUsersBodySchema = Type.Object(
  {
    username: Type.String(),
    password: Type.String(),
    role: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: 'viewer' })),
  },
  { ref: 'AppPostUsersBody' },
)

export type AppPostUsersBody = Static<typeof AppPostUsersBodySchema>

export const AppPutPasswordBodySchema = Type.Object(
  {
    password: Type.String(),
    old_password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppPutPasswordBody' },
)

export type AppPutPasswordBody = Static<typeof AppPutPasswordBodySchema>

export const AppPutRoleBodySchema = Type.Object({ role: Type.String() }, { ref: 'AppPutRoleBody' })

export type AppPutRoleBody = Static<typeof AppPutRoleBodySchema>

export const AudioTranscriptionBodySchema = Type.Object(
  { event_id: Type.String({ description: 'ID of the event to transcribe audio for' }) },
  { ref: 'AudioTranscriptionBody' },
)

export type AudioTranscriptionBody = Static<typeof AudioTranscriptionBodySchema>

export const BatchExportItemSchema = Type.Object(
  {
    camera: Type.String(),
    start_time: Type.Number(),
    end_time: Type.Number(),
    image_path: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional existing image to use as the export thumbnail',
      }),
    ),
    friendly_name: Type.Optional(
      Type.Union([Type.String({ maxLength: 256 }), Type.Null()], {
        description: 'Optional friendly name for this specific export item',
      }),
    ),
    client_item_id: Type.Optional(
      Type.Union([Type.String({ maxLength: 128 }), Type.Null()], {
        description: 'Optional opaque client identifier echoed back in results',
      }),
    ),
  },
  { ref: 'BatchExportItem' },
)

export type BatchExportItem = Static<typeof BatchExportItemSchema>

export const ExportStreamEnumSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('main'), Type.Literal('sub')],
  {
    ref: 'ExportStreamEnum',
    description:
      'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
  },
)

export type ExportStreamEnum = Static<typeof ExportStreamEnumSchema>

export const BatchExportBodySchema = Type.Object(
  {
    items: Type.Array(BatchExportItemSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'List of export items. Each item has its own camera and time range.',
    }),
    export_case_id: Type.Optional(
      Type.Union([Type.String({ maxLength: 30 }), Type.Null()], {
        description:
          'Existing export case ID to assign all exports to. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
      }),
    ),
    new_case_name: Type.Optional(
      Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
        description: 'Name of a new export case to create when export_case_id is omitted',
      }),
    ),
    new_case_description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional description for a newly created export case',
      }),
    ),
    stream: Type.Optional(Type.Intersect([ExportStreamEnumSchema], { default: 'auto' })),
  },
  { ref: 'BatchExportBody' },
)

export type BatchExportBody = Static<typeof BatchExportBodySchema>

export const BatchExportResultModelSchema = Type.Object(
  {
    camera: Type.String({ description: 'Camera name for this export attempt' }),
    export_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The export ID when the export was successfully queued',
      }),
    ),
    success: Type.Boolean({ description: 'Whether the export was successfully queued' }),
    status: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Queue status for this camera export',
      }),
    ),
    error: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Validation or queueing error for this item, if any',
      }),
    ),
    item_index: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Zero-based index of this result within the request items list',
      }),
    ),
    client_item_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Opaque client-supplied item identifier echoed from the request',
      }),
    ),
  },
  { ref: 'BatchExportResultModel', description: 'Per-item result for a batch export request.' },
)

export type BatchExportResultModel = Static<typeof BatchExportResultModelSchema>

export const BatchExportResponseSchema = Type.Object(
  {
    export_case_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Export case ID associated with the batch',
      }),
    ),
    export_ids: Type.Array(Type.String(), { description: 'Export IDs successfully queued' }),
    results: Type.Array(BatchExportResultModelSchema, {
      description: 'Per-item batch export results',
    }),
  },
  { ref: 'BatchExportResponse', description: 'Response model for starting an export batch.' },
)

export type BatchExportResponse = Static<typeof BatchExportResponseSchema>

export const BodyRecognizeFaceFacesRecognizePostSchema = Type.Object(
  { file: Type.String() },
  { ref: 'Body_recognize_face_faces_recognize_post' },
)

export type BodyRecognizeFaceFacesRecognizePost = Static<
  typeof BodyRecognizeFaceFacesRecognizePostSchema
>

export const BodyRegisterFaceFacesNameRegisterPostSchema = Type.Object(
  { file: Type.String() },
  { ref: 'Body_register_face_faces__name__register_post' },
)

export type BodyRegisterFaceFacesNameRegisterPost = Static<
  typeof BodyRegisterFaceFacesNameRegisterPostSchema
>

export const CameraSetBodySchema = Type.Object(
  { value: Type.String({ description: 'The value to set for the feature' }) },
  { ref: 'CameraSetBody' },
)

export type CameraSetBody = Static<typeof CameraSetBodySchema>

export const ChaptersEnumSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('recording_segments'), Type.Literal('review_items')],
  { ref: 'ChaptersEnum' },
)

export type ChaptersEnum = Static<typeof ChaptersEnumSchema>

export const ChatMessageSchema = Type.Object(
  {
    role: Type.String({ description: "Message role: 'user', 'assistant', 'system', or 'tool'" }),
    content: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description:
          'Message content. Usually a string, but may be a multimodal content list (e.g. text + image_url) or null for assistant turns that only request tool calls.',
      }),
    ),
    tool_call_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'For tool messages, the ID of the tool call',
      }),
    ),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'For tool messages, the tool name' }),
    ),
    tool_calls: Type.Optional(
      Type.Union([Type.Array(Type.Any()), Type.Null()], {
        description:
          "For assistant messages replayed from prior turns, the OpenAI-format tool calls the model previously requested. Replaying these verbatim keeps the conversation prefix byte-for-byte identical so the model server's prompt cache hits on follow-up turns.",
      }),
    ),
  },
  { ref: 'ChatMessage', description: 'A single message in a chat conversation.' },
)

export type ChatMessage = Static<typeof ChatMessageSchema>

export const ChatCompletionRequestSchema = Type.Object(
  {
    messages: Type.Array(ChatMessageSchema, {
      description: 'List of messages in the conversation',
    }),
    max_tool_iterations: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: 'Maximum number of tool call iterations (default: 5)',
        default: 5,
      }),
    ),
    stream: Type.Optional(
      Type.Boolean({
        description:
          'If true, stream the final assistant response in the body as newline-delimited JSON.',
        default: false,
      }),
    ),
    enable_thinking: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          'Per-request thinking toggle. None means use the provider default. Ignored by providers that do not expose a per-request thinking switch.',
      }),
    ),
    tool_decisions: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.Literal('approve'), Type.Literal('reject')]), {
        description:
          'Decisions for tool calls that paused for approval, keyed by tool call ID. Send these with the conversation chain returned alongside an approval request; rejected calls are reported to the model as declined instead of being executed.',
      }),
    ),
  },
  { ref: 'ChatCompletionRequest', description: 'Request for chat completion with tool calling.' },
)

export type ChatCompletionRequest = Static<typeof ChatCompletionRequestSchema>

export const DayReviewSchema = Type.Object(
  {
    day: Type.String({ format: 'date-time' }),
    reviewed_alert: Type.Integer(),
    reviewed_detection: Type.Integer(),
    total_alert: Type.Integer(),
    total_detection: Type.Integer(),
  },
  { ref: 'DayReview' },
)

export type DayReview = Static<typeof DayReviewSchema>

export const DebugReplayStartBodySchema = Type.Object(
  { camera: Type.String(), start_time: Type.Number(), end_time: Type.Number() },
  { ref: 'DebugReplayStartBody', description: 'Request body for starting a debug replay session.' },
)

export type DebugReplayStartBody = Static<typeof DebugReplayStartBodySchema>

export const DebugReplayStartFromExportBodySchema = Type.Object(
  { export_id: Type.String() },
  {
    ref: 'DebugReplayStartFromExportBody',
    description: 'Request body for starting a debug replay session from an export.',
  },
)

export type DebugReplayStartFromExportBody = Static<typeof DebugReplayStartFromExportBodySchema>

export const DebugReplayStartResponseSchema = Type.Object(
  { success: Type.Boolean(), replay_camera: Type.String(), job_id: Type.String() },
  { ref: 'DebugReplayStartResponse', description: 'Response for starting a debug replay session.' },
)

export type DebugReplayStartResponse = Static<typeof DebugReplayStartResponseSchema>

export const DebugReplayStatusResponseSchema = Type.Object(
  {
    active: Type.Boolean(),
    replay_camera: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_camera: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    start_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    end_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    live_ready: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'DebugReplayStatusResponse',
    description:
      'Response for debug replay status.\n\nReturns only session-presence fields. Startup progress and error\ndetails flow through the job_state WebSocket topic via the\ndebug_replay job (see frigate.jobs.debug_replay); the\nReplay page subscribes there with useJobStatus("debug_replay").',
  },
)

export type DebugReplayStatusResponse = Static<typeof DebugReplayStatusResponseSchema>

export const DebugReplayStopResponseSchema = Type.Object(
  { success: Type.Boolean() },
  { ref: 'DebugReplayStopResponse', description: 'Response for stopping a debug replay session.' },
)

export type DebugReplayStopResponse = Static<typeof DebugReplayStopResponseSchema>

export const DeleteFaceImagesBodySchema = Type.Object(
  {
    ids: Type.Array(Type.String(), {
      description: 'List of image filenames to delete from the face folder',
    }),
  },
  { ref: 'DeleteFaceImagesBody' },
)

export type DeleteFaceImagesBody = Static<typeof DeleteFaceImagesBodySchema>

export const HardwareUnitSchema = Type.Object(
  {
    device: Type.String({
      description: "The value to put in a model's devices list, for example 'edgetpu:pci:1'.",
    }),
    label: Type.String({
      description: "How to identify this unit among others of the same kind, for example 'PCIe 1'.",
    }),
  },
  { ref: 'HardwareUnit', description: 'One physical piece of hardware.' },
)

export type HardwareUnit = Static<typeof HardwareUnitSchema>

export const DetectionHardwareSchema = Type.Object(
  {
    key: Type.String({ description: 'Stable identifier for this kind of hardware.' }),
    detector: Type.String({ description: 'The detector that drives this hardware.' }),
    name: Type.String({ description: 'Human readable name for this kind of hardware.' }),
    units: Type.Array(HardwareUnitSchema, {
      description: 'Each physical piece of this hardware that was found.',
    }),
    count: Type.Integer({ description: 'How many units were found.' }),
    unlimited: Type.Boolean({
      description: 'Whether this hardware can run more inference processes than there are units.',
    }),
  },
  {
    ref: 'DetectionHardware',
    description: 'A kind of detection hardware, and every unit of it that was found.',
  },
)

export type DetectionHardware = Static<typeof DetectionHardwareSchema>

export const EventCreateResponseSchema = Type.Object(
  { success: Type.Boolean(), message: Type.String(), event_id: Type.String() },
  { ref: 'EventCreateResponse' },
)

export type EventCreateResponse = Static<typeof EventCreateResponseSchema>

export const EventMultiDeleteResponseSchema = Type.Object(
  {
    success: Type.Boolean(),
    deleted_events: Type.Array(Type.String()),
    not_found_events: Type.Array(Type.String()),
  },
  { ref: 'EventMultiDeleteResponse' },
)

export type EventMultiDeleteResponse = Static<typeof EventMultiDeleteResponseSchema>

export const EventResponseSchema = Type.Object(
  {
    id: Type.String(),
    label: Type.String(),
    sub_label: Type.Union([Type.String(), Type.Null()]),
    camera: Type.String(),
    start_time: Type.Number(),
    end_time: Type.Union([Type.Number(), Type.Null()]),
    false_positive: Type.Union([Type.Boolean(), Type.Null()]),
    zones: Type.Array(Type.String()),
    thumbnail: Type.Union([Type.String(), Type.Null()]),
    has_clip: Type.Boolean(),
    has_snapshot: Type.Boolean(),
    plus_id: Type.Union([Type.String(), Type.Null()]),
    model_hash: Type.Union([Type.String(), Type.Null()]),
    detector_type: Type.Union([Type.String(), Type.Null()]),
    model_type: Type.Union([Type.String(), Type.Null()]),
    data: Type.Any(),
  },
  { ref: 'EventResponse' },
)

export type EventResponse = Static<typeof EventResponseSchema>

export const EventUploadPlusResponseSchema = Type.Object(
  { success: Type.Boolean(), plus_id: Type.String() },
  { ref: 'EventUploadPlusResponse' },
)

export type EventUploadPlusResponse = Static<typeof EventUploadPlusResponseSchema>

export const EventsAttributesBodySchema = Type.Object(
  { attributes: Type.Optional(Type.Array(Type.String())) },
  { ref: 'EventsAttributesBody' },
)

export type EventsAttributesBody = Static<typeof EventsAttributesBodySchema>

export const EventsCreateBodySchema = Type.Object(
  {
    sub_label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    score: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: 0 })),
    duration: Type.Optional(Type.Union([Type.Integer(), Type.Null()], { default: 30 })),
    include_recording: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: true })),
    draw: Type.Optional(Type.Union([Type.Any(), Type.Null()], { default: {} })),
    pre_capture: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'EventsCreateBody' },
)

export type EventsCreateBody = Static<typeof EventsCreateBodySchema>

export const EventsDeleteBodySchema = Type.Object(
  { event_ids: Type.Array(Type.String()) },
  { ref: 'EventsDeleteBody' },
)

export type EventsDeleteBody = Static<typeof EventsDeleteBodySchema>

export const EventsDescriptionBodySchema = Type.Object(
  { description: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'EventsDescriptionBody' },
)

export type EventsDescriptionBody = Static<typeof EventsDescriptionBodySchema>

export const EventsEndBodySchema = Type.Object(
  { end_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])) },
  { ref: 'EventsEndBody' },
)

export type EventsEndBody = Static<typeof EventsEndBodySchema>

export const EventsLPRBodySchema = Type.Object(
  {
    recognizedLicensePlate: Type.String({ maxLength: 100 }),
    recognizedLicensePlateScore: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 1 }), Type.Null()]),
    ),
  },
  { ref: 'EventsLPRBody' },
)

export type EventsLPRBody = Static<typeof EventsLPRBodySchema>

export const EventsSubLabelBodySchema = Type.Object(
  {
    subLabel: Type.String({ maxLength: 100 }),
    subLabelScore: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 1 }), Type.Null()]),
    ),
    camera: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EventsSubLabelBody' },
)

export type EventsSubLabelBody = Static<typeof EventsSubLabelBodySchema>

export const ExportBulkDeleteBodySchema = Type.Object(
  { ids: Type.Array(Type.String({ minLength: 1 }), { minItems: 1 }) },
  { ref: 'ExportBulkDeleteBody', description: 'Request body for bulk deleting exports.' },
)

export type ExportBulkDeleteBody = Static<typeof ExportBulkDeleteBodySchema>

export const ExportBulkReassignBodySchema = Type.Object(
  {
    ids: Type.Array(Type.String({ minLength: 1 }), { minItems: 1 }),
    export_case_id: Type.Optional(
      Type.Union([Type.String({ maxLength: 30 }), Type.Null()], {
        description: 'Case ID to assign to, or null to unassign from current case',
      }),
    ),
  },
  {
    ref: 'ExportBulkReassignBody',
    description: 'Request body for bulk reassigning exports to a case.',
  },
)

export type ExportBulkReassignBody = Static<typeof ExportBulkReassignBodySchema>

export const ExportCaseCreateBodySchema = Type.Object(
  {
    name: Type.String({ maxLength: 100, description: 'Friendly name of the export case' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional description of the export case',
      }),
    ),
  },
  { ref: 'ExportCaseCreateBody', description: 'Request body for creating a new export case.' },
)

export type ExportCaseCreateBody = Static<typeof ExportCaseCreateBodySchema>

export const ExportCaseModelSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the export case' }),
    name: Type.String({ description: 'Friendly name of the export case' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional description of the export case',
      }),
    ),
    created_at: Type.Number({ description: 'Unix timestamp when the export case was created' }),
    updated_at: Type.Number({
      description: 'Unix timestamp when the export case was last updated',
    }),
  },
  { ref: 'ExportCaseModel', description: 'Model representing a single export case.' },
)

export type ExportCaseModel = Static<typeof ExportCaseModelSchema>

export const ExportCaseUpdateBodySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
        description: 'Updated friendly name of the export case',
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Updated description of the export case',
      }),
    ),
  },
  {
    ref: 'ExportCaseUpdateBody',
    description: 'Request body for updating an existing export case.',
  },
)

export type ExportCaseUpdateBody = Static<typeof ExportCaseUpdateBodySchema>

export const ExportJobModelSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the export job' }),
    job_type: Type.String({ description: 'Job type' }),
    status: Type.String({ description: 'Current job status' }),
    camera: Type.String({ description: 'Camera associated with this export job' }),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Friendly name for the export' }),
    ),
    export_case_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'ID of the export case this export belongs to',
      }),
    ),
    request_start_time: Type.Number({ description: 'Requested export start time' }),
    request_end_time: Type.Number({ description: 'Requested export end time' }),
    start_time: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'Unix timestamp when execution started',
      }),
    ),
    end_time: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'Unix timestamp when execution completed',
      }),
    ),
    error_message: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Error message for failed jobs' }),
    ),
    results: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Result metadata for completed jobs' }),
    ),
    current_step: Type.Optional(
      Type.String({
        description:
          'Current execution step (queued, preparing, encoding, encoding_retry, finalizing)',
        default: 'queued',
      }),
    ),
    progress_percent: Type.Optional(
      Type.Number({
        description: 'Progress percentage of the current step (0.0 - 100.0)',
        default: 0,
      }),
    ),
  },
  { ref: 'ExportJobModel', description: 'Model representing a queued or running export job.' },
)

export type ExportJobModel = Static<typeof ExportJobModelSchema>

export const ExportModelSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the export' }),
    camera: Type.String({ description: 'Camera name associated with this export' }),
    name: Type.String({ description: 'Friendly name of the export' }),
    date: Type.Number({ description: 'Unix timestamp when the export was created' }),
    video_path: Type.String({ description: 'File path to the exported video' }),
    thumb_path: Type.String({ description: 'File path to the export thumbnail' }),
    in_progress: Type.Boolean({ description: 'Whether the export is currently being processed' }),
    export_case_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'ID of the export case this export belongs to',
      }),
    ),
  },
  { ref: 'ExportModel', description: 'Model representing a single export.' },
)

export type ExportModel = Static<typeof ExportModelSchema>

export const PlaybackSourceEnumSchema = Type.Union(
  [Type.Literal('recordings'), Type.Literal('preview')],
  { ref: 'PlaybackSourceEnum' },
)

export type PlaybackSourceEnum = Static<typeof PlaybackSourceEnumSchema>

export const ExportRecordingsBodySchema = Type.Object(
  {
    source: Type.Optional(Type.Intersect([PlaybackSourceEnumSchema], { default: 'recordings' })),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    image_path: Type.Optional(Type.String()),
    export_case_id: Type.Optional(
      Type.Union([Type.String({ maxLength: 30 }), Type.Null()], {
        description: 'ID of the export case to assign this export to',
      }),
    ),
    chapters: Type.Optional(
      Type.Union([ChaptersEnumSchema, Type.Null()], {
        description:
          "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
      }),
    ),
    stream: Type.Optional(Type.Intersect([ExportStreamEnumSchema], { default: 'auto' })),
  },
  { ref: 'ExportRecordingsBody' },
)

export type ExportRecordingsBody = Static<typeof ExportRecordingsBodySchema>

export const ExportRecordingsCustomBodySchema = Type.Object(
  {
    source: Type.Optional(Type.Intersect([PlaybackSourceEnumSchema], { default: 'recordings' })),
    name: Type.Optional(Type.String({ maxLength: 256 })),
    image_path: Type.Optional(Type.String()),
    export_case_id: Type.Optional(
      Type.Union([Type.String({ maxLength: 30 }), Type.Null()], {
        description: 'ID of the export case to assign this export to',
      }),
    ),
    ffmpeg_input_args: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
      }),
    ),
    ffmpeg_output_args: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
      }),
    ),
    cpu_fallback: Type.Optional(
      Type.Boolean({
        description:
          'If true, retry export without hardware acceleration if the initial export fails.',
        default: false,
      }),
    ),
  },
  { ref: 'ExportRecordingsCustomBody' },
)

export type ExportRecordingsCustomBody = Static<typeof ExportRecordingsCustomBodySchema>

export const ExportRenameBodySchema = Type.Object(
  { name: Type.String({ maxLength: 256 }) },
  { ref: 'ExportRenameBody' },
)

export type ExportRenameBody = Static<typeof ExportRenameBodySchema>

export const ExtensionSchema = Type.Union(
  [Type.Literal('webp'), Type.Literal('png'), Type.Literal('jpg'), Type.Literal('jpeg')],
  { ref: 'Extension' },
)

export type Extension = Static<typeof ExtensionSchema>

export const FaceRecognitionResponseSchema = Type.Object(
  {
    success: Type.Boolean({ description: 'Whether the face recognition was successful' }),
    score: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'Confidence score of the recognition (0-1)',
      }),
    ),
    face_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The recognized face name if successful',
      }),
    ),
  },
  {
    ref: 'FaceRecognitionResponse',
    description:
      'Response model for face recognition endpoint.\n\nReturns the result of attempting to recognize a face from an uploaded image.',
  },
)

export type FaceRecognitionResponse = Static<typeof FaceRecognitionResponseSchema>

export const FacesResponseSchema = Type.Record(Type.String(), Type.Array(Type.String()), {
  ref: 'FacesResponse',
  description:
    'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
})

export type FacesResponse = Static<typeof FacesResponseSchema>

export const GenAIProviderEnumSchema = Type.Union(
  [
    Type.Literal('openai'),
    Type.Literal('azure_openai'),
    Type.Literal('gemini'),
    Type.Literal('ollama'),
    Type.Literal('llamacpp'),
  ],
  { ref: 'GenAIProviderEnum' },
)

export type GenAIProviderEnum = Static<typeof GenAIProviderEnumSchema>

export const GenAIProbeBodySchema = Type.Object(
  {
    provider: GenAIProviderEnumSchema,
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    api_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    base_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provider_options: Type.Optional(Type.Any()),
  },
  { ref: 'GenAIProbeBody' },
)

export type GenAIProbeBody = Static<typeof GenAIProbeBodySchema>

export const GenerateObjectExamplesBodySchema = Type.Object(
  {
    model_name: Type.String({ description: 'Name of the classification model' }),
    label: Type.String({
      description: "Object label to collect examples for (e.g., 'person', 'car')",
    }),
  },
  { ref: 'GenerateObjectExamplesBody' },
)

export type GenerateObjectExamplesBody = Static<typeof GenerateObjectExamplesBodySchema>

export const GenerateStateExamplesBodySchema = Type.Object(
  {
    model_name: Type.String({ description: 'Name of the classification model' }),
    cameras: Type.Record(
      Type.String(),
      Type.Tuple([Type.Number(), Type.Number(), Type.Number(), Type.Number()]),
      {
        description:
          'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
      },
    ),
  },
  { ref: 'GenerateStateExamplesBody' },
)

export type GenerateStateExamplesBody = Static<typeof GenerateStateExamplesBodySchema>

export const GenericResponseSchema = Type.Object(
  { success: Type.Boolean(), message: Type.String() },
  { ref: 'GenericResponse' },
)

export type GenericResponse = Static<typeof GenericResponseSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
    input: Type.Optional(Type.Any()),
    ctx: Type.Optional(Type.Object({})),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const HwaccelFamilySchema = Type.Object(
  {
    key: Type.String({ description: 'Stable identifier for this kind of hardware decoding.' }),
    presets: Type.Record(Type.String(), Type.String(), {
      description:
        "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
    }),
  },
  {
    ref: 'HwaccelFamily',
    description: 'A kind of hardware decoding, and the presets that drive it.',
  },
)

export type HwaccelFamily = Static<typeof HwaccelFamilySchema>

export const HwaccelRecommendationSchema = Type.Object(
  {
    recommended: Type.String({
      description:
        'Key of the family that fits this system best, or an empty string when none does.',
    }),
    available: Type.Optional(
      Type.Array(HwaccelFamilySchema, {
        description: "Every family this system's hardware can use, best first.",
      }),
    ),
  },
  { ref: 'HwaccelRecommendation', description: 'The hardware decoding this system can do.' },
)

export type HwaccelRecommendation = Static<typeof HwaccelRecommendationSchema>

export const Last24HoursReviewSchema = Type.Object(
  {
    reviewed_alert: Type.Integer(),
    reviewed_detection: Type.Integer(),
    total_alert: Type.Integer(),
    total_detection: Type.Integer(),
  },
  { ref: 'Last24HoursReview' },
)

export type Last24HoursReview = Static<typeof Last24HoursReviewSchema>

export const MediaSyncBodySchema = Type.Object(
  {
    dry_run: Type.Optional(
      Type.Boolean({
        description: 'If True, only report orphans without deleting them',
        default: true,
      }),
    ),
    media_types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Types of media to sync: 'all', 'event_snapshots', 'event_thumbnails', 'review_thumbnails', 'previews', 'exports', 'recordings'",
        default: ['all'],
      }),
    ),
    force: Type.Optional(
      Type.Boolean({ description: 'If True, bypass safety threshold checks', default: false }),
    ),
    verbose: Type.Optional(
      Type.Boolean({ description: 'If True, write full orphan file list to disk', default: false }),
    ),
  },
  { ref: 'MediaSyncBody' },
)

export type MediaSyncBody = Static<typeof MediaSyncBodySchema>

export const MotionSearchMetricsResponseSchema = Type.Object(
  {
    segments_scanned: Type.Optional(Type.Integer({ default: 0 })),
    segments_processed: Type.Optional(Type.Integer({ default: 0 })),
    metadata_inactive_segments: Type.Optional(Type.Integer({ default: 0 })),
    heatmap_roi_skip_segments: Type.Optional(Type.Integer({ default: 0 })),
    fallback_full_range_segments: Type.Optional(Type.Integer({ default: 0 })),
    frames_decoded: Type.Optional(Type.Integer({ default: 0 })),
    wall_time_seconds: Type.Optional(Type.Number({ default: 0 })),
    segments_with_errors: Type.Optional(Type.Integer({ default: 0 })),
  },
  {
    ref: 'MotionSearchMetricsResponse',
    description: 'Metrics collected during motion search execution.',
  },
)

export type MotionSearchMetricsResponse = Static<typeof MotionSearchMetricsResponseSchema>

export const MotionSearchRequestSchema = Type.Object(
  {
    start_time: Type.Number({ description: 'Start timestamp for the search range' }),
    end_time: Type.Number({ description: 'End timestamp for the search range' }),
    polygon_points: Type.Array(Type.Array(Type.Number()), {
      description: 'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
    }),
    threshold: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description: 'Pixel difference threshold (1-255)',
        default: 30,
      }),
    ),
    min_area: Type.Optional(
      Type.Number({
        minimum: 0.1,
        maximum: 100,
        description: 'Minimum change area as a percentage of the ROI',
        default: 5,
      }),
    ),
    parallel: Type.Optional(
      Type.Boolean({ description: 'Enable parallel scanning across segments', default: false }),
    ),
    max_results: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 200,
        description: 'Maximum number of search results to return',
        default: 25,
      }),
    ),
  },
  { ref: 'MotionSearchRequest', description: 'Request body for motion search.' },
)

export type MotionSearchRequest = Static<typeof MotionSearchRequestSchema>

export const MotionSearchResultSchema = Type.Object(
  {
    timestamp: Type.Number({ description: 'Timestamp where change was detected' }),
    change_percentage: Type.Number({ description: 'Percentage of ROI area that changed' }),
  },
  {
    ref: 'MotionSearchResult',
    description: 'A single search result with timestamp and change info.',
  },
)

export type MotionSearchResult = Static<typeof MotionSearchResultSchema>

export const MotionSearchStartResponseSchema = Type.Object(
  { success: Type.Boolean(), message: Type.String(), job_id: Type.String() },
  { ref: 'MotionSearchStartResponse', description: 'Response when motion search job starts.' },
)

export type MotionSearchStartResponse = Static<typeof MotionSearchStartResponseSchema>

export const MotionSearchStatusResponseSchema = Type.Object(
  {
    success: Type.Boolean(),
    message: Type.String(),
    status: Type.String(),
    results: Type.Optional(Type.Union([Type.Array(MotionSearchResultSchema), Type.Null()])),
    total_frames_processed: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metrics: Type.Optional(Type.Union([MotionSearchMetricsResponseSchema, Type.Null()])),
    scanning_timestamp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    progress: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'MotionSearchStatusResponse', description: 'Response containing job status and results.' },
)

export type MotionSearchStatusResponse = Static<typeof MotionSearchStatusResponseSchema>

export const PreviewModelSchema = Type.Object(
  {
    camera: Type.String({ description: 'Camera name for this preview' }),
    src: Type.String({ description: 'Path to the preview video file' }),
    type: Type.String({ description: 'MIME type of the preview video (video/mp4)' }),
    start: Type.Number({ description: 'Unix timestamp when the preview starts' }),
    end: Type.Number({ description: 'Unix timestamp when the preview ends' }),
  },
  { ref: 'PreviewModel', description: 'Model representing a single preview clip.' },
)

export type PreviewModel = Static<typeof PreviewModelSchema>

export const RegenerateDescriptionEnumSchema = Type.Union(
  [Type.Literal('thumbnails'), Type.Literal('snapshot')],
  { ref: 'RegenerateDescriptionEnum' },
)

export type RegenerateDescriptionEnum = Static<typeof RegenerateDescriptionEnumSchema>

export const RenameFaceBodySchema = Type.Object(
  { new_name: Type.String({ description: 'New name for the face' }) },
  { ref: 'RenameFaceBody' },
)

export type RenameFaceBody = Static<typeof RenameFaceBodySchema>

export const ReviewActivityMotionResponseSchema = Type.Object(
  { start_time: Type.Integer(), motion: Type.Number(), camera: Type.String() },
  { ref: 'ReviewActivityMotionResponse' },
)

export type ReviewActivityMotionResponse = Static<typeof ReviewActivityMotionResponseSchema>

export const ReviewModifyMultipleBodySchema = Type.Object(
  {
    ids: Type.Array(Type.String({ minLength: 1 }), { minItems: 1 }),
    reviewed: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'ReviewModifyMultipleBody' },
)

export type ReviewModifyMultipleBody = Static<typeof ReviewModifyMultipleBodySchema>

export const SeverityEnumSchema = Type.Union([Type.Literal('alert'), Type.Literal('detection')], {
  ref: 'SeverityEnum',
})

export type SeverityEnum = Static<typeof SeverityEnumSchema>

export const ReviewSegmentResponseSchema = Type.Object(
  {
    id: Type.String(),
    camera: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
    has_been_reviewed: Type.Boolean(),
    severity: SeverityEnumSchema,
    thumb_path: Type.String(),
    data: Type.Any(),
  },
  { ref: 'ReviewSegmentResponse' },
)

export type ReviewSegmentResponse = Static<typeof ReviewSegmentResponseSchema>

export const ReviewSummaryResponseSchema = Type.Object(
  { last24Hours: Last24HoursReviewSchema, root: Type.Record(Type.String(), DayReviewSchema) },
  { ref: 'ReviewSummaryResponse' },
)

export type ReviewSummaryResponse = Static<typeof ReviewSummaryResponseSchema>

export const StartExportResponseSchema = Type.Object(
  {
    success: Type.Boolean({ description: 'Whether the export was started successfully' }),
    message: Type.String({ description: 'Status or error message' }),
    export_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The export ID if successfully started',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Queue status for the export job' }),
    ),
  },
  { ref: 'StartExportResponse', description: 'Response model for starting an export.' },
)

export type StartExportResponse = Static<typeof StartExportResponseSchema>

export const SubmitPlusBodySchema = Type.Object(
  { include_annotation: Type.Optional(Type.Integer({ default: 1 })) },
  { ref: 'SubmitPlusBody' },
)

export type SubmitPlusBody = Static<typeof SubmitPlusBodySchema>

export const ToolExecuteRequestSchema = Type.Object(
  { tool_name: Type.String(), arguments: Type.Any() },
  { ref: 'ToolExecuteRequest', description: 'Request model for tool execution.' },
)

export type ToolExecuteRequest = Static<typeof ToolExecuteRequestSchema>

export const TriggerTypeSchema = Type.Union(
  [Type.Literal('thumbnail'), Type.Literal('description')],
  { ref: 'TriggerType' },
)

export type TriggerType = Static<typeof TriggerTypeSchema>

export const TriggerEmbeddingBodySchema = Type.Object(
  {
    type: TriggerTypeSchema,
    data: Type.String(),
    threshold: Type.Optional(Type.Number({ minimum: 0, maximum: 1, default: 0.5 })),
  },
  { ref: 'TriggerEmbeddingBody' },
)

export type TriggerEmbeddingBody = Static<typeof TriggerEmbeddingBodySchema>

export const VLMMonitorRequestSchema = Type.Object(
  {
    camera: Type.String(),
    condition: Type.String(),
    max_duration_minutes: Type.Optional(Type.Integer({ minimum: 1, maximum: 1440, default: 60 })),
    labels: Type.Optional(Type.Array(Type.String(), { default: [] })),
    zones: Type.Optional(Type.Array(Type.String(), { default: [] })),
  },
  { ref: 'VLMMonitorRequest', description: 'Request model for starting a VLM watch job.' },
)

export type VLMMonitorRequest = Static<typeof VLMMonitorRequestSchema>

export const VodStreamPreferenceSchema = Type.Union([Type.Literal('main'), Type.Literal('sub')], {
  ref: 'VodStreamPreference',
  description:
    'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
})

export type VodStreamPreference = Static<typeof VodStreamPreferenceSchema>

export const FrigateAdminAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'frigate_token',
  description:
    "Authenticated session whose resolved role is 'admin'. The session is established via the JWT cookie issued by POST /login, or via proxy auth headers (remote-user / remote-role) when Frigate runs behind an authenticating reverse proxy.",
}
export const FrigateUserAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'frigate_token',
  description:
    "Any authenticated session (role 'viewer' or higher), established via the JWT cookie issued by POST /login, or via proxy auth headers when Frigate runs behind an authenticating reverse proxy.",
}
