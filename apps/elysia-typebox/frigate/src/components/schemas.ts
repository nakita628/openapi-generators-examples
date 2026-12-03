import { t } from 'elysia'

export const AppConfigSetBodySchema = t.Object(
  {
    requires_restart: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Requires Restart', default: 1 }),
    ),
    update_topic: t.Optional(t.Union([t.String(), t.Null()], { title: 'Update Topic' })),
    config_data: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Config Data' })),
    skip_save: t.Optional(t.Boolean({ title: 'Skip Save', default: false })),
    replace_paths: t.Optional(t.Array(t.String(), { title: 'Replace Paths' })),
  },
  { title: 'AppConfigSetBody' },
)

export const AppPostLoginBodySchema = t.Object(
  { user: t.String({ title: 'User' }), password: t.String({ title: 'Password' }) },
  { title: 'AppPostLoginBody' },
)

export const AppPostUsersBodySchema = t.Object(
  {
    username: t.String({ title: 'Username' }),
    password: t.String({ title: 'Password' }),
    role: t.Optional(t.Union([t.String(), t.Null()], { title: 'Role', default: 'viewer' })),
  },
  { title: 'AppPostUsersBody' },
)

export const AppPutPasswordBodySchema = t.Object(
  {
    password: t.String({ title: 'Password' }),
    old_password: t.Optional(t.Union([t.String(), t.Null()], { title: 'Old Password' })),
  },
  { title: 'AppPutPasswordBody' },
)

export const AppPutRoleBodySchema = t.Object(
  { role: t.String({ title: 'Role' }) },
  { title: 'AppPutRoleBody' },
)

export const AudioTranscriptionBodySchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'ID of the event to transcribe audio for',
    }),
  },
  { title: 'AudioTranscriptionBody' },
)

export const BatchExportItemSchema = t.Object(
  {
    camera: t.String({ title: 'Camera name' }),
    start_time: t.Number({ title: 'Start time' }),
    end_time: t.Number({ title: 'End time' }),
    image_path: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Existing thumbnail path',
        description: 'Optional existing image to use as the export thumbnail',
      }),
    ),
    friendly_name: t.Optional(
      t.Union([t.String({ maxLength: 256 }), t.Null()], {
        title: 'Friendly name',
        description: 'Optional friendly name for this specific export item',
      }),
    ),
    client_item_id: t.Optional(
      t.Union([t.String({ maxLength: 128 }), t.Null()], {
        title: 'Client item ID',
        description: 'Optional opaque client identifier echoed back in results',
      }),
    ),
  },
  { title: 'BatchExportItem' },
)

export const ExportStreamEnumSchema = t.UnionEnum(['auto', 'main', 'sub'], {
  title: 'ExportStreamEnum',
  description:
    'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
  default: undefined,
})

export const BatchExportBodySchema = t.Object(
  {
    items: t.Array(BatchExportItemSchema, {
      minItems: 1,
      maxItems: 50,
      title: 'Items',
      description: 'List of export items. Each item has its own camera and time range.',
    }),
    export_case_id: t.Optional(
      t.Union([t.String({ maxLength: 30 }), t.Null()], {
        title: 'Export case ID',
        description:
          'Existing export case ID to assign all exports to. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
      }),
    ),
    new_case_name: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'New case name',
        description: 'Name of a new export case to create when export_case_id is omitted',
      }),
    ),
    new_case_description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'New case description',
        description: 'Optional description for a newly created export case',
      }),
    ),
    stream: t.Optional(ExportStreamEnumSchema),
  },
  { title: 'BatchExportBody' },
)

export const BatchExportResultModelSchema = t.Object(
  {
    camera: t.String({ title: 'Camera', description: 'Camera name for this export attempt' }),
    export_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Export Id',
        description: 'The export ID when the export was successfully queued',
      }),
    ),
    success: t.Boolean({
      title: 'Success',
      description: 'Whether the export was successfully queued',
    }),
    status: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Status',
        description: 'Queue status for this camera export',
      }),
    ),
    error: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Error',
        description: 'Validation or queueing error for this item, if any',
      }),
    ),
    item_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Item Index',
        description: 'Zero-based index of this result within the request items list',
      }),
    ),
    client_item_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Client Item Id',
        description: 'Opaque client-supplied item identifier echoed from the request',
      }),
    ),
  },
  { title: 'BatchExportResultModel', description: 'Per-item result for a batch export request.' },
)

export const BatchExportResponseSchema = t.Object(
  {
    export_case_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Export Case Id',
        description: 'Export case ID associated with the batch',
      }),
    ),
    export_ids: t.Array(t.String(), {
      title: 'Export Ids',
      description: 'Export IDs successfully queued',
    }),
    results: t.Array(BatchExportResultModelSchema, {
      title: 'Results',
      description: 'Per-item batch export results',
    }),
  },
  { title: 'BatchExportResponse', description: 'Response model for starting an export batch.' },
)

export const BodyRecognizeFaceFacesRecognizePostSchema = t.Object(
  { file: t.String({ title: 'File' }) },
  { title: 'Body_recognize_face_faces_recognize_post' },
)

export const BodyRegisterFaceFacesNameRegisterPostSchema = t.Object(
  { file: t.String({ title: 'File' }) },
  { title: 'Body_register_face_faces__name__register_post' },
)

export const CameraSetBodySchema = t.Object(
  { value: t.String({ title: 'Value', description: 'The value to set for the feature' }) },
  { title: 'CameraSetBody' },
)

export const ChaptersEnumSchema = t.UnionEnum(['none', 'recording_segments', 'review_items'], {
  title: 'ChaptersEnum',
  default: undefined,
})

export const ChatMessageSchema = t.Object(
  {
    role: t.String({
      title: 'Role',
      description: "Message role: 'user', 'assistant', 'system', or 'tool'",
    }),
    content: t.Optional(
      t.Union([t.Unknown(), t.Null()], {
        title: 'Content',
        description:
          'Message content. Usually a string, but may be a multimodal content list (e.g. text + image_url) or null for assistant turns that only request tool calls.',
      }),
    ),
    tool_call_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Tool Call Id',
        description: 'For tool messages, the ID of the tool call',
      }),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'For tool messages, the tool name',
      }),
    ),
    tool_calls: t.Optional(
      t.Union([t.Array(t.Object({})), t.Null()], {
        title: 'Tool Calls',
        description:
          "For assistant messages replayed from prior turns, the OpenAI-format tool calls the model previously requested. Replaying these verbatim keeps the conversation prefix byte-for-byte identical so the model server's prompt cache hits on follow-up turns.",
      }),
    ),
  },
  { title: 'ChatMessage', description: 'A single message in a chat conversation.' },
)

export const ChatCompletionRequestSchema = t.Object(
  {
    messages: t.Array(ChatMessageSchema, {
      title: 'Messages',
      description: 'List of messages in the conversation',
    }),
    max_tool_iterations: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        title: 'Max Tool Iterations',
        description: 'Maximum number of tool call iterations (default: 5)',
        default: 5,
      }),
    ),
    stream: t.Optional(
      t.Boolean({
        title: 'Stream',
        description:
          'If true, stream the final assistant response in the body as newline-delimited JSON.',
        default: false,
      }),
    ),
    enable_thinking: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Enable Thinking',
        description:
          'Per-request thinking toggle. None means use the provider default. Ignored by providers that do not expose a per-request thinking switch.',
      }),
    ),
    tool_decisions: t.Optional(
      t.Record(t.String(), t.UnionEnum(['approve', 'reject'], { default: undefined }), {
        title: 'Tool Decisions',
        description:
          'Decisions for tool calls that paused for approval, keyed by tool call ID. Send these with the conversation chain returned alongside an approval request; rejected calls are reported to the model as declined instead of being executed.',
      }),
    ),
  },
  { title: 'ChatCompletionRequest', description: 'Request for chat completion with tool calling.' },
)

export const DayReviewSchema = t.Object(
  {
    day: t.Date({ title: 'Day' }),
    reviewed_alert: t.Integer({ maximum: 9007199254740991, title: 'Reviewed Alert' }),
    reviewed_detection: t.Integer({ maximum: 9007199254740991, title: 'Reviewed Detection' }),
    total_alert: t.Integer({ maximum: 9007199254740991, title: 'Total Alert' }),
    total_detection: t.Integer({ maximum: 9007199254740991, title: 'Total Detection' }),
  },
  { title: 'DayReview' },
)

export const DebugReplayStartBodySchema = t.Object(
  {
    camera: t.String({ title: 'Source camera name' }),
    start_time: t.Number({ title: 'Start timestamp' }),
    end_time: t.Number({ title: 'End timestamp' }),
  },
  {
    title: 'DebugReplayStartBody',
    description: 'Request body for starting a debug replay session.',
  },
)

export const DebugReplayStartFromExportBodySchema = t.Object(
  { export_id: t.String({ title: 'Export id' }) },
  {
    title: 'DebugReplayStartFromExportBody',
    description: 'Request body for starting a debug replay session from an export.',
  },
)

export const DebugReplayStartResponseSchema = t.Object(
  {
    success: t.Boolean({ title: 'Success' }),
    replay_camera: t.String({ title: 'Replay Camera' }),
    job_id: t.String({ title: 'Job Id' }),
  },
  {
    title: 'DebugReplayStartResponse',
    description: 'Response for starting a debug replay session.',
  },
)

export const DebugReplayStatusResponseSchema = t.Object(
  {
    active: t.Boolean({ title: 'Active' }),
    replay_camera: t.Optional(t.Union([t.String(), t.Null()], { title: 'Replay Camera' })),
    source_camera: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Camera' })),
    start_time: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Start Time' })),
    end_time: t.Optional(t.Union([t.Number(), t.Null()], { title: 'End Time' })),
    live_ready: t.Optional(t.Boolean({ title: 'Live Ready', default: false })),
  },
  {
    title: 'DebugReplayStatusResponse',
    description:
      'Response for debug replay status.\n\nReturns only session-presence fields. Startup progress and error\ndetails flow through the job_state WebSocket topic via the\ndebug_replay job (see frigate.jobs.debug_replay); the\nReplay page subscribes there with useJobStatus("debug_replay").',
  },
)

export const DebugReplayStopResponseSchema = t.Object(
  { success: t.Boolean({ title: 'Success' }) },
  {
    title: 'DebugReplayStopResponse',
    description: 'Response for stopping a debug replay session.',
  },
)

export const DeleteFaceImagesBodySchema = t.Object(
  {
    ids: t.Array(t.String(), {
      title: 'Ids',
      description: 'List of image filenames to delete from the face folder',
    }),
  },
  { title: 'DeleteFaceImagesBody' },
)

export const HardwareUnitSchema = t.Object(
  {
    device: t.String({
      title: 'Device string',
      description: "The value to put in a model's devices list, for example 'edgetpu:pci:1'.",
    }),
    label: t.String({
      title: 'Unit label',
      description: "How to identify this unit among others of the same kind, for example 'PCIe 1'.",
    }),
  },
  { title: 'HardwareUnit', description: 'One physical piece of hardware.' },
)

export const DetectionHardwareSchema = t.Object(
  {
    key: t.String({
      title: 'Hardware key',
      description: 'Stable identifier for this kind of hardware.',
    }),
    detector: t.String({
      title: 'Detector type',
      description: 'The detector that drives this hardware.',
    }),
    name: t.String({
      title: 'Hardware name',
      description: 'Human readable name for this kind of hardware.',
    }),
    units: t.Array(HardwareUnitSchema, {
      title: 'Units',
      description: 'Each physical piece of this hardware that was found.',
    }),
    count: t.Integer({
      maximum: 9007199254740991,
      title: 'Unit count',
      description: 'How many units were found.',
    }),
    unlimited: t.Boolean({
      title: 'Unlimited detectors',
      description: 'Whether this hardware can run more inference processes than there are units.',
    }),
  },
  {
    title: 'DetectionHardware',
    description: 'A kind of detection hardware, and every unit of it that was found.',
  },
)

export const EventCreateResponseSchema = t.Object(
  {
    success: t.Boolean({ title: 'Success' }),
    message: t.String({ title: 'Message' }),
    event_id: t.String({ title: 'Event Id' }),
  },
  { title: 'EventCreateResponse' },
)

export const EventMultiDeleteResponseSchema = t.Object(
  {
    success: t.Boolean({ title: 'Success' }),
    deleted_events: t.Array(t.String(), { title: 'Deleted Events' }),
    not_found_events: t.Array(t.String(), { title: 'Not Found Events' }),
  },
  { title: 'EventMultiDeleteResponse' },
)

export const EventResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    label: t.String({ title: 'Label' }),
    sub_label: t.Union([t.String(), t.Null()], { title: 'Sub Label' }),
    camera: t.String({ title: 'Camera' }),
    start_time: t.Number({ title: 'Start Time' }),
    end_time: t.Union([t.Number(), t.Null()], { title: 'End Time' }),
    false_positive: t.Union([t.Boolean(), t.Null()], { title: 'False Positive' }),
    zones: t.Array(t.String(), { title: 'Zones' }),
    thumbnail: t.Union([t.String(), t.Null()], { title: 'Thumbnail' }),
    has_clip: t.Boolean({ title: 'Has Clip' }),
    has_snapshot: t.Boolean({ title: 'Has Snapshot' }),
    plus_id: t.Union([t.String(), t.Null()], { title: 'Plus Id' }),
    model_hash: t.Union([t.String(), t.Null()], { title: 'Model Hash' }),
    detector_type: t.Union([t.String(), t.Null()], { title: 'Detector Type' }),
    model_type: t.Union([t.String(), t.Null()], { title: 'Model Type' }),
    data: t.Object({}, { title: 'Data' }),
  },
  { title: 'EventResponse' },
)

export const EventUploadPlusResponseSchema = t.Object(
  { success: t.Boolean({ title: 'Success' }), plus_id: t.String({ title: 'Plus Id' }) },
  { title: 'EventUploadPlusResponse' },
)

export const EventsAttributesBodySchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(t.String(), { title: 'Selected classification attributes for the event' }),
    ),
  },
  { title: 'EventsAttributesBody' },
)

export const EventsCreateBodySchema = t.Object(
  {
    sub_label: t.Optional(t.Union([t.String(), t.Null()], { title: 'Sub Label' })),
    score: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Score', default: 0 })),
    duration: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Duration',
        default: 30,
      }),
    ),
    include_recording: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Include Recording', default: true }),
    ),
    draw: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Draw', default: {} })),
    pre_capture: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Pre Capture' }),
    ),
  },
  { title: 'EventsCreateBody' },
)

export const EventsDeleteBodySchema = t.Object(
  { event_ids: t.Array(t.String(), { title: 'The event IDs to delete' }) },
  { title: 'EventsDeleteBody' },
)

export const EventsDescriptionBodySchema = t.Object(
  { description: t.Union([t.String(), t.Null()], { title: 'The description of the event' }) },
  { title: 'EventsDescriptionBody' },
)

export const EventsEndBodySchema = t.Object(
  { end_time: t.Optional(t.Union([t.Number(), t.Null()], { title: 'End Time' })) },
  { title: 'EventsEndBody' },
)

export const EventsLPRBodySchema = t.Object(
  {
    recognizedLicensePlate: t.String({ maxLength: 100, title: 'Recognized License Plate' }),
    recognizedLicensePlateScore: t.Optional(
      t.Union([t.Number({ maximum: 1, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Score for recognized license plate',
      }),
    ),
  },
  { title: 'EventsLPRBody' },
)

export const EventsSubLabelBodySchema = t.Object(
  {
    subLabel: t.String({ maxLength: 100, title: 'Sub label' }),
    subLabelScore: t.Optional(
      t.Union([t.Number({ maximum: 1, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Score for sub label',
      }),
    ),
    camera: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Camera this object is detected on.' }),
    ),
  },
  { title: 'EventsSubLabelBody' },
)

export const ExportBulkDeleteBodySchema = t.Object(
  { ids: t.Array(t.String({ minLength: 1 }), { minItems: 1, title: 'Ids' }) },
  { title: 'ExportBulkDeleteBody', description: 'Request body for bulk deleting exports.' },
)

export const ExportBulkReassignBodySchema = t.Object(
  {
    ids: t.Array(t.String({ minLength: 1 }), { minItems: 1, title: 'Ids' }),
    export_case_id: t.Optional(
      t.Union([t.String({ maxLength: 30 }), t.Null()], {
        title: 'Export Case Id',
        description: 'Case ID to assign to, or null to unassign from current case',
      }),
    ),
  },
  {
    title: 'ExportBulkReassignBody',
    description: 'Request body for bulk reassigning exports to a case.',
  },
)

export const ExportCaseCreateBodySchema = t.Object(
  {
    name: t.String({
      maxLength: 100,
      title: 'Name',
      description: 'Friendly name of the export case',
    }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Optional description of the export case',
      }),
    ),
  },
  { title: 'ExportCaseCreateBody', description: 'Request body for creating a new export case.' },
)

export const ExportCaseModelSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'Unique identifier for the export case' }),
    name: t.String({ title: 'Name', description: 'Friendly name of the export case' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Optional description of the export case',
      }),
    ),
    created_at: t.Number({
      title: 'Created At',
      description: 'Unix timestamp when the export case was created',
    }),
    updated_at: t.Number({
      title: 'Updated At',
      description: 'Unix timestamp when the export case was last updated',
    }),
  },
  { title: 'ExportCaseModel', description: 'Model representing a single export case.' },
)

export const ExportCaseUpdateBodySchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Name',
        description: 'Updated friendly name of the export case',
      }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Updated description of the export case',
      }),
    ),
  },
  {
    title: 'ExportCaseUpdateBody',
    description: 'Request body for updating an existing export case.',
  },
)

export const ExportJobModelSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'Unique identifier for the export job' }),
    job_type: t.String({ title: 'Job Type', description: 'Job type' }),
    status: t.String({ title: 'Status', description: 'Current job status' }),
    camera: t.String({ title: 'Camera', description: 'Camera associated with this export job' }),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'Friendly name for the export',
      }),
    ),
    export_case_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Export Case Id',
        description: 'ID of the export case this export belongs to',
      }),
    ),
    request_start_time: t.Number({
      title: 'Request Start Time',
      description: 'Requested export start time',
    }),
    request_end_time: t.Number({
      title: 'Request End Time',
      description: 'Requested export end time',
    }),
    start_time: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Start Time',
        description: 'Unix timestamp when execution started',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'End Time',
        description: 'Unix timestamp when execution completed',
      }),
    ),
    error_message: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Error Message',
        description: 'Error message for failed jobs',
      }),
    ),
    results: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Results',
        description: 'Result metadata for completed jobs',
      }),
    ),
    current_step: t.Optional(
      t.String({
        title: 'Current Step',
        description:
          'Current execution step (queued, preparing, encoding, encoding_retry, finalizing)',
        default: 'queued',
      }),
    ),
    progress_percent: t.Optional(
      t.Number({
        title: 'Progress Percent',
        description: 'Progress percentage of the current step (0.0 - 100.0)',
        default: 0,
      }),
    ),
  },
  { title: 'ExportJobModel', description: 'Model representing a queued or running export job.' },
)

export const ExportModelSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'Unique identifier for the export' }),
    camera: t.String({ title: 'Camera', description: 'Camera name associated with this export' }),
    name: t.String({ title: 'Name', description: 'Friendly name of the export' }),
    date: t.Number({ title: 'Date', description: 'Unix timestamp when the export was created' }),
    video_path: t.String({ title: 'Video Path', description: 'File path to the exported video' }),
    thumb_path: t.String({ title: 'Thumb Path', description: 'File path to the export thumbnail' }),
    in_progress: t.Boolean({
      title: 'In Progress',
      description: 'Whether the export is currently being processed',
    }),
    export_case_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Export Case Id',
        description: 'ID of the export case this export belongs to',
      }),
    ),
  },
  { title: 'ExportModel', description: 'Model representing a single export.' },
)

export const PlaybackSourceEnumSchema = t.UnionEnum(['recordings', 'preview'], {
  title: 'PlaybackSourceEnum',
  default: undefined,
})

export const ExportRecordingsBodySchema = t.Object(
  {
    source: t.Optional(PlaybackSourceEnumSchema),
    name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()], { title: 'Friendly name' })),
    image_path: t.Optional(t.String({ title: 'Image Path' })),
    export_case_id: t.Optional(
      t.Union([t.String({ maxLength: 30 }), t.Null()], {
        title: 'Export case ID',
        description: 'ID of the export case to assign this export to',
      }),
    ),
    chapters: t.Optional(
      t.Union([ChaptersEnumSchema, t.Null()], {
        title: 'Chapter mode',
        description:
          "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
      }),
    ),
    stream: t.Optional(ExportStreamEnumSchema),
  },
  { title: 'ExportRecordingsBody' },
)

export const ExportRecordingsCustomBodySchema = t.Object(
  {
    source: t.Optional(PlaybackSourceEnumSchema),
    name: t.Optional(t.String({ maxLength: 256, title: 'Friendly name' })),
    image_path: t.Optional(t.String({ title: 'Image Path' })),
    export_case_id: t.Optional(
      t.Union([t.String({ maxLength: 30 }), t.Null()], {
        title: 'Export case ID',
        description: 'ID of the export case to assign this export to',
      }),
    ),
    ffmpeg_input_args: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'FFmpeg input arguments',
        description:
          'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
      }),
    ),
    ffmpeg_output_args: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'FFmpeg output arguments',
        description:
          'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
      }),
    ),
    cpu_fallback: t.Optional(
      t.Boolean({
        title: 'CPU Fallback',
        description:
          'If true, retry export without hardware acceleration if the initial export fails.',
        default: false,
      }),
    ),
  },
  { title: 'ExportRecordingsCustomBody' },
)

export const ExportRenameBodySchema = t.Object(
  { name: t.String({ maxLength: 256, title: 'Friendly name' }) },
  { title: 'ExportRenameBody' },
)

export const ExtensionSchema = t.UnionEnum(['webp', 'png', 'jpg', 'jpeg'], {
  title: 'Extension',
  default: undefined,
})

export const FaceRecognitionResponseSchema = t.Object(
  {
    success: t.Boolean({
      title: 'Success',
      description: 'Whether the face recognition was successful',
    }),
    score: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Score',
        description: 'Confidence score of the recognition (0-1)',
      }),
    ),
    face_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Face Name',
        description: 'The recognized face name if successful',
      }),
    ),
  },
  {
    title: 'FaceRecognitionResponse',
    description:
      'Response model for face recognition endpoint.\n\nReturns the result of attempting to recognize a face from an uploaded image.',
  },
)

export const FacesResponseSchema = t.Record(t.String(), t.Array(t.String()), {
  title: 'FacesResponse',
  description:
    'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
})

export const GenAIProviderEnumSchema = t.UnionEnum(
  ['openai', 'azure_openai', 'gemini', 'ollama', 'llamacpp'],
  { title: 'GenAIProviderEnum', default: undefined },
)

export const GenAIProbeBodySchema = t.Object(
  {
    provider: GenAIProviderEnumSchema,
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    api_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Api Key' })),
    base_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Base Url' })),
    provider_options: t.Optional(t.Object({}, { title: 'Provider Options' })),
  },
  { title: 'GenAIProbeBody' },
)

export const GenerateObjectExamplesBodySchema = t.Object(
  {
    model_name: t.String({ title: 'Model Name', description: 'Name of the classification model' }),
    label: t.String({
      title: 'Label',
      description: "Object label to collect examples for (e.g., 'person', 'car')",
    }),
  },
  { title: 'GenerateObjectExamplesBody' },
)

export const GenerateStateExamplesBodySchema = t.Object(
  {
    model_name: t.String({ title: 'Model Name', description: 'Name of the classification model' }),
    cameras: t.Record(t.String(), t.Tuple([t.Number(), t.Number(), t.Number(), t.Number()]), {
      title: 'Cameras',
      description:
        'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
    }),
  },
  { title: 'GenerateStateExamplesBody' },
)

export const GenericResponseSchema = t.Object(
  { success: t.Boolean({ title: 'Success' }), message: t.String({ title: 'Message' }) },
  { title: 'GenericResponse' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
    input: t.Optional(t.Unknown()),
    ctx: t.Optional(t.Object({}, { title: 'Context' })),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const HwaccelFamilySchema = t.Object(
  {
    key: t.String({
      title: 'Family key',
      description: 'Stable identifier for this kind of hardware decoding.',
    }),
    presets: t.Record(t.String(), t.String(), {
      title: 'Presets',
      description:
        "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
    }),
  },
  {
    title: 'HwaccelFamily',
    description: 'A kind of hardware decoding, and the presets that drive it.',
  },
)

export const HwaccelRecommendationSchema = t.Object(
  {
    recommended: t.String({
      title: 'Recommended family',
      description:
        'Key of the family that fits this system best, or an empty string when none does.',
    }),
    available: t.Optional(
      t.Array(HwaccelFamilySchema, {
        title: 'Available families',
        description: "Every family this system's hardware can use, best first.",
      }),
    ),
  },
  { title: 'HwaccelRecommendation', description: 'The hardware decoding this system can do.' },
)

export const Last24HoursReviewSchema = t.Object(
  {
    reviewed_alert: t.Integer({ maximum: 9007199254740991, title: 'Reviewed Alert' }),
    reviewed_detection: t.Integer({ maximum: 9007199254740991, title: 'Reviewed Detection' }),
    total_alert: t.Integer({ maximum: 9007199254740991, title: 'Total Alert' }),
    total_detection: t.Integer({ maximum: 9007199254740991, title: 'Total Detection' }),
  },
  { title: 'Last24HoursReview' },
)

export const MediaSyncBodySchema = t.Object(
  {
    dry_run: t.Optional(
      t.Boolean({
        title: 'Dry Run',
        description: 'If True, only report orphans without deleting them',
        default: true,
      }),
    ),
    media_types: t.Optional(
      t.Array(t.String(), {
        title: 'Media Types',
        description:
          "Types of media to sync: 'all', 'event_snapshots', 'event_thumbnails', 'review_thumbnails', 'previews', 'exports', 'recordings'",
        default: ['all'],
      }),
    ),
    force: t.Optional(
      t.Boolean({
        title: 'Force',
        description: 'If True, bypass safety threshold checks',
        default: false,
      }),
    ),
    verbose: t.Optional(
      t.Boolean({
        title: 'Verbose',
        description: 'If True, write full orphan file list to disk',
        default: false,
      }),
    ),
  },
  { title: 'MediaSyncBody' },
)

export const MotionSearchMetricsResponseSchema = t.Object(
  {
    segments_scanned: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Segments Scanned', default: 0 }),
    ),
    segments_processed: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Segments Processed', default: 0 }),
    ),
    metadata_inactive_segments: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Metadata Inactive Segments', default: 0 }),
    ),
    heatmap_roi_skip_segments: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Heatmap Roi Skip Segments', default: 0 }),
    ),
    fallback_full_range_segments: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Fallback Full Range Segments', default: 0 }),
    ),
    frames_decoded: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Frames Decoded', default: 0 }),
    ),
    wall_time_seconds: t.Optional(t.Number({ title: 'Wall Time Seconds', default: 0 })),
    segments_with_errors: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Segments With Errors', default: 0 }),
    ),
  },
  {
    title: 'MotionSearchMetricsResponse',
    description: 'Metrics collected during motion search execution.',
  },
)

export const MotionSearchRequestSchema = t.Object(
  {
    start_time: t.Number({
      title: 'Start Time',
      description: 'Start timestamp for the search range',
    }),
    end_time: t.Number({ title: 'End Time', description: 'End timestamp for the search range' }),
    polygon_points: t.Array(t.Array(t.Number()), {
      title: 'Polygon Points',
      description: 'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
    }),
    threshold: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 255,
        title: 'Threshold',
        description: 'Pixel difference threshold (1-255)',
        default: 30,
      }),
    ),
    min_area: t.Optional(
      t.Number({
        minimum: 0.1,
        maximum: 100,
        title: 'Min Area',
        description: 'Minimum change area as a percentage of the ROI',
        default: 5,
      }),
    ),
    parallel: t.Optional(
      t.Boolean({
        title: 'Parallel',
        description: 'Enable parallel scanning across segments',
        default: false,
      }),
    ),
    max_results: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        title: 'Max Results',
        description: 'Maximum number of search results to return',
        default: 25,
      }),
    ),
  },
  { title: 'MotionSearchRequest', description: 'Request body for motion search.' },
)

export const MotionSearchResultSchema = t.Object(
  {
    timestamp: t.Number({ title: 'Timestamp', description: 'Timestamp where change was detected' }),
    change_percentage: t.Number({
      title: 'Change Percentage',
      description: 'Percentage of ROI area that changed',
    }),
  },
  {
    title: 'MotionSearchResult',
    description: 'A single search result with timestamp and change info.',
  },
)

export const MotionSearchStartResponseSchema = t.Object(
  {
    success: t.Boolean({ title: 'Success' }),
    message: t.String({ title: 'Message' }),
    job_id: t.String({ title: 'Job Id' }),
  },
  { title: 'MotionSearchStartResponse', description: 'Response when motion search job starts.' },
)

export const MotionSearchStatusResponseSchema = t.Object(
  {
    success: t.Boolean({ title: 'Success' }),
    message: t.String({ title: 'Message' }),
    status: t.String({ title: 'Status' }),
    results: t.Optional(
      t.Union([t.Array(MotionSearchResultSchema), t.Null()], { title: 'Results' }),
    ),
    total_frames_processed: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Frames Processed',
      }),
    ),
    error_message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Error Message' })),
    metrics: t.Optional(t.Union([MotionSearchMetricsResponseSchema, t.Null()])),
    scanning_timestamp: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Scanning Timestamp' }),
    ),
    progress: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Progress' })),
  },
  {
    title: 'MotionSearchStatusResponse',
    description: 'Response containing job status and results.',
  },
)

export const PreviewModelSchema = t.Object(
  {
    camera: t.String({ title: 'Camera', description: 'Camera name for this preview' }),
    src: t.String({ title: 'Src', description: 'Path to the preview video file' }),
    type: t.String({ title: 'Type', description: 'MIME type of the preview video (video/mp4)' }),
    start: t.Number({ title: 'Start', description: 'Unix timestamp when the preview starts' }),
    end: t.Number({ title: 'End', description: 'Unix timestamp when the preview ends' }),
  },
  { title: 'PreviewModel', description: 'Model representing a single preview clip.' },
)

export const RegenerateDescriptionEnumSchema = t.UnionEnum(['thumbnails', 'snapshot'], {
  title: 'RegenerateDescriptionEnum',
  default: undefined,
})

export const RenameFaceBodySchema = t.Object(
  { new_name: t.String({ title: 'New Name', description: 'New name for the face' }) },
  { title: 'RenameFaceBody' },
)

export const ReviewActivityMotionResponseSchema = t.Object(
  {
    start_time: t.Integer({ maximum: 9007199254740991, title: 'Start Time' }),
    motion: t.Number({ title: 'Motion' }),
    camera: t.String({ title: 'Camera' }),
  },
  { title: 'ReviewActivityMotionResponse' },
)

export const ReviewModifyMultipleBodySchema = t.Object(
  {
    ids: t.Array(t.String({ minLength: 1 }), { minItems: 1, title: 'Ids' }),
    reviewed: t.Optional(t.Boolean({ title: 'Reviewed', default: true })),
  },
  { title: 'ReviewModifyMultipleBody' },
)

export const SeverityEnumSchema = t.UnionEnum(['alert', 'detection'], {
  title: 'SeverityEnum',
  default: undefined,
})

export const ReviewSegmentResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    camera: t.String({ title: 'Camera' }),
    start_time: t.Date({ title: 'Start Time' }),
    end_time: t.Date({ title: 'End Time' }),
    has_been_reviewed: t.Boolean({ title: 'Has Been Reviewed' }),
    severity: SeverityEnumSchema,
    thumb_path: t.String({ title: 'Thumb Path' }),
    data: t.Unknown(),
  },
  { title: 'ReviewSegmentResponse' },
)

export const ReviewSummaryResponseSchema = t.Object(
  {
    last24Hours: Last24HoursReviewSchema,
    root: t.Record(t.String(), DayReviewSchema, { title: 'Root' }),
  },
  { title: 'ReviewSummaryResponse' },
)

export const StartExportResponseSchema = t.Object(
  {
    success: t.Boolean({
      title: 'Success',
      description: 'Whether the export was started successfully',
    }),
    message: t.String({ title: 'Message', description: 'Status or error message' }),
    export_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Export Id',
        description: 'The export ID if successfully started',
      }),
    ),
    status: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Status',
        description: 'Queue status for the export job',
      }),
    ),
  },
  { title: 'StartExportResponse', description: 'Response model for starting an export.' },
)

export const SubmitPlusBodySchema = t.Object(
  {
    include_annotation: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Include Annotation', default: 1 }),
    ),
  },
  { title: 'SubmitPlusBody' },
)

export const ToolExecuteRequestSchema = t.Object(
  { tool_name: t.String({ title: 'Tool Name' }), arguments: t.Object({}, { title: 'Arguments' }) },
  { title: 'ToolExecuteRequest', description: 'Request model for tool execution.' },
)

export const TriggerTypeSchema = t.UnionEnum(['thumbnail', 'description'], {
  title: 'TriggerType',
  default: undefined,
})

export const TriggerEmbeddingBodySchema = t.Object(
  {
    type: TriggerTypeSchema,
    data: t.String({ title: 'Data' }),
    threshold: t.Optional(t.Number({ minimum: 0, maximum: 1, title: 'Threshold', default: 0.5 })),
  },
  { title: 'TriggerEmbeddingBody' },
)

export const VLMMonitorRequestSchema = t.Object(
  {
    camera: t.String({ title: 'Camera' }),
    condition: t.String({ title: 'Condition' }),
    max_duration_minutes: t.Optional(
      t.Integer({ minimum: 1, maximum: 1440, title: 'Max Duration Minutes', default: 60 }),
    ),
    labels: t.Optional(t.Array(t.String(), { title: 'Labels', default: [] })),
    zones: t.Optional(t.Array(t.String(), { title: 'Zones', default: [] })),
  },
  { title: 'VLMMonitorRequest', description: 'Request model for starting a VLM watch job.' },
)

export const VodStreamPreferenceSchema = t.UnionEnum(['main', 'sub'], {
  title: 'VodStreamPreference',
  description:
    'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
  default: undefined,
})
