import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AppConfigSetBodySchema = Schema.Struct({
  requires_restart: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  update_topic: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  config_data: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
  skip_save: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  replace_paths: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AppConfigSetBody = Schema.Schema.Type<typeof AppConfigSetBodySchema>

export const AppPostLoginBodySchema = Schema.Struct({
  user: Schema.String,
  password: Schema.String,
})

export type AppPostLoginBody = Schema.Schema.Type<typeof AppPostLoginBodySchema>

export const AppPostUsersBodySchema = Schema.Struct({
  username: Schema.String,
  password: Schema.String,
  role: Schema.Union([Schema.String, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed('viewer')),
  ),
})

export type AppPostUsersBody = Schema.Schema.Type<typeof AppPostUsersBodySchema>

export const AppPutPasswordBodySchema = Schema.Struct({
  password: Schema.String,
  old_password: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})

export type AppPutPasswordBody = Schema.Schema.Type<typeof AppPutPasswordBodySchema>

export const AppPutRoleBodySchema = Schema.Struct({ role: Schema.String })

export type AppPutRoleBody = Schema.Schema.Type<typeof AppPutRoleBodySchema>

export const AudioTranscriptionBodySchema = Schema.Struct({
  event_id: Schema.String.annotate({ description: 'ID of the event to transcribe audio for' }),
})

export type AudioTranscriptionBody = Schema.Schema.Type<typeof AudioTranscriptionBodySchema>

export const BatchExportItemSchema = Schema.Struct({
  camera: Schema.String,
  start_time: Schema.Number,
  end_time: Schema.Number,
  image_path: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Optional existing image to use as the export thumbnail',
    }),
  ),
  friendly_name: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({ description: 'Optional friendly name for this specific export item' }),
  ),
  client_item_id: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({ description: 'Optional opaque client identifier echoed back in results' }),
  ),
})

export type BatchExportItem = Schema.Schema.Type<typeof BatchExportItemSchema>

export const ExportStreamEnumSchema = Schema.Literals(['auto', 'main', 'sub']).annotate({
  description:
    'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
})

export type ExportStreamEnum = Schema.Schema.Type<typeof ExportStreamEnumSchema>

export const BatchExportBodySchema = Schema.Struct({
  items: Schema.Array(BatchExportItemSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(50))
    .annotate({
      description: 'List of export items. Each item has its own camera and time range.',
    }),
  export_case_id: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({
      description:
        'Existing export case ID to assign all exports to. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
    }),
  ),
  new_case_name: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({
      description: 'Name of a new export case to create when export_case_id is omitted',
    }),
  ),
  new_case_description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Optional description for a newly created export case',
    }),
  ),
  stream: ExportStreamEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('auto'))).annotate({
    description:
      "Which recorded stream every item in the batch is exported from. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the exports to that stream.",
  }),
})

export type BatchExportBody = Schema.Schema.Type<typeof BatchExportBodySchema>

export const BatchExportResultModelSchema = Schema.Struct({
  camera: Schema.String.annotate({ description: 'Camera name for this export attempt' }),
  export_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'The export ID when the export was successfully queued',
    }),
  ),
  success: Schema.Boolean.annotate({ description: 'Whether the export was successfully queued' }),
  status: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Queue status for this camera export',
    }),
  ),
  error: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Validation or queueing error for this item, if any',
    }),
  ),
  item_index: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
      description: 'Zero-based index of this result within the request items list',
    }),
  ),
  client_item_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Opaque client-supplied item identifier echoed from the request',
    }),
  ),
}).annotate({ description: 'Per-item result for a batch export request.' })

export type BatchExportResultModel = Schema.Schema.Type<typeof BatchExportResultModelSchema>

export const BatchExportResponseSchema = Schema.Struct({
  export_case_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Export case ID associated with the batch',
    }),
  ),
  export_ids: Schema.Array(Schema.String).annotate({
    description: 'Export IDs successfully queued',
  }),
  results: Schema.Array(BatchExportResultModelSchema).annotate({
    description: 'Per-item batch export results',
  }),
}).annotate({ description: 'Response model for starting an export batch.' })

export type BatchExportResponse = Schema.Schema.Type<typeof BatchExportResponseSchema>

export const BodyRecognizeFaceFacesRecognizePostSchema = Schema.Struct({ file: Schema.String })

export type BodyRecognizeFaceFacesRecognizePost = Schema.Schema.Type<
  typeof BodyRecognizeFaceFacesRecognizePostSchema
>

export const BodyRegisterFaceFacesNameRegisterPostSchema = Schema.Struct({ file: Schema.String })

export type BodyRegisterFaceFacesNameRegisterPost = Schema.Schema.Type<
  typeof BodyRegisterFaceFacesNameRegisterPostSchema
>

export const CameraSetBodySchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'The value to set for the feature' }),
})

export type CameraSetBody = Schema.Schema.Type<typeof CameraSetBodySchema>

export const ChaptersEnumSchema = Schema.Literals(['none', 'recording_segments', 'review_items'])

export type ChaptersEnum = Schema.Schema.Type<typeof ChaptersEnumSchema>

export const ChatMessageSchema = Schema.Struct({
  role: Schema.String.annotate({
    description: "Message role: 'user', 'assistant', 'system', or 'tool'",
  }),
  content: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description:
        'Message content. Usually a string, but may be a multimodal content list (e.g. text + image_url) or null for assistant turns that only request tool calls.',
    }),
  ),
  tool_call_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'For tool messages, the ID of the tool call',
    }),
  ),
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'For tool messages, the tool name',
    }),
  ),
  tool_calls: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.Unknown), Schema.Null]).annotate({
      description:
        "For assistant messages replayed from prior turns, the OpenAI-format tool calls the model previously requested. Replaying these verbatim keeps the conversation prefix byte-for-byte identical so the model server's prompt cache hits on follow-up turns.",
    }),
  ),
}).annotate({ description: 'A single message in a chat conversation.' })

export type ChatMessage = Schema.Schema.Type<typeof ChatMessageSchema>

export const ChatCompletionRequestSchema = Schema.Struct({
  messages: Schema.Array(ChatMessageSchema).annotate({
    description: 'List of messages in the conversation',
  }),
  max_tool_iterations: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({ description: 'Maximum number of tool call iterations (default: 5)' }),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true, stream the final assistant response in the body as newline-delimited JSON.',
  }),
  enable_thinking: Schema.optionalKey(
    Schema.Union([Schema.Boolean, Schema.Null]).annotate({
      description:
        'Per-request thinking toggle. None means use the provider default. Ignored by providers that do not expose a per-request thinking switch.',
    }),
  ),
  tool_decisions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Literals(['approve', 'reject'])).annotate({
      description:
        'Decisions for tool calls that paused for approval, keyed by tool call ID. Send these with the conversation chain returned alongside an approval request; rejected calls are reported to the model as declined instead of being executed.',
    }),
  ),
}).annotate({ description: 'Request for chat completion with tool calling.' })

export type ChatCompletionRequest = Schema.Schema.Type<typeof ChatCompletionRequestSchema>

export const DayReviewSchema = Schema.Struct({
  day: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  reviewed_alert: Schema.Number.check(Schema.isInt()),
  reviewed_detection: Schema.Number.check(Schema.isInt()),
  total_alert: Schema.Number.check(Schema.isInt()),
  total_detection: Schema.Number.check(Schema.isInt()),
})

export type DayReview = Schema.Schema.Type<typeof DayReviewSchema>

export const DebugReplayStartBodySchema = Schema.Struct({
  camera: Schema.String,
  start_time: Schema.Number,
  end_time: Schema.Number,
}).annotate({ description: 'Request body for starting a debug replay session.' })

export type DebugReplayStartBody = Schema.Schema.Type<typeof DebugReplayStartBodySchema>

export const DebugReplayStartFromExportBodySchema = Schema.Struct({
  export_id: Schema.String,
}).annotate({ description: 'Request body for starting a debug replay session from an export.' })

export type DebugReplayStartFromExportBody = Schema.Schema.Type<
  typeof DebugReplayStartFromExportBodySchema
>

export const DebugReplayStartResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  replay_camera: Schema.String,
  job_id: Schema.String,
}).annotate({ description: 'Response for starting a debug replay session.' })

export type DebugReplayStartResponse = Schema.Schema.Type<typeof DebugReplayStartResponseSchema>

export const DebugReplayStatusResponseSchema = Schema.Struct({
  active: Schema.Boolean,
  replay_camera: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  source_camera: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  start_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  end_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  live_ready: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({
  description:
    'Response for debug replay status.\n\nReturns only session-presence fields. Startup progress and error\ndetails flow through the job_state WebSocket topic via the\ndebug_replay job (see frigate.jobs.debug_replay); the\nReplay page subscribes there with useJobStatus("debug_replay").',
})

export type DebugReplayStatusResponse = Schema.Schema.Type<typeof DebugReplayStatusResponseSchema>

export const DebugReplayStopResponseSchema = Schema.Struct({ success: Schema.Boolean }).annotate({
  description: 'Response for stopping a debug replay session.',
})

export type DebugReplayStopResponse = Schema.Schema.Type<typeof DebugReplayStopResponseSchema>

export const DeleteFaceImagesBodySchema = Schema.Struct({
  ids: Schema.Array(Schema.String).annotate({
    description: 'List of image filenames to delete from the face folder',
  }),
})

export type DeleteFaceImagesBody = Schema.Schema.Type<typeof DeleteFaceImagesBodySchema>

export const HardwareUnitSchema = Schema.Struct({
  device: Schema.String.annotate({
    description: "The value to put in a model's devices list, for example 'edgetpu:pci:1'.",
  }),
  label: Schema.String.annotate({
    description: "How to identify this unit among others of the same kind, for example 'PCIe 1'.",
  }),
}).annotate({ description: 'One physical piece of hardware.' })

export type HardwareUnit = Schema.Schema.Type<typeof HardwareUnitSchema>

export const DetectionHardwareSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Stable identifier for this kind of hardware.' }),
  detector: Schema.String.annotate({ description: 'The detector that drives this hardware.' }),
  name: Schema.String.annotate({ description: 'Human readable name for this kind of hardware.' }),
  units: Schema.Array(HardwareUnitSchema).annotate({
    description: 'Each physical piece of this hardware that was found.',
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'How many units were found.',
  }),
  unlimited: Schema.Boolean.annotate({
    description: 'Whether this hardware can run more inference processes than there are units.',
  }),
}).annotate({ description: 'A kind of detection hardware, and every unit of it that was found.' })

export type DetectionHardware = Schema.Schema.Type<typeof DetectionHardwareSchema>

export const EventCreateResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
  event_id: Schema.String,
})

export type EventCreateResponse = Schema.Schema.Type<typeof EventCreateResponseSchema>

export const EventMultiDeleteResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  deleted_events: Schema.Array(Schema.String),
  not_found_events: Schema.Array(Schema.String),
})

export type EventMultiDeleteResponse = Schema.Schema.Type<typeof EventMultiDeleteResponseSchema>

export const EventResponseSchema = Schema.Struct({
  id: Schema.String,
  label: Schema.String,
  sub_label: Schema.Union([Schema.String, Schema.Null]),
  camera: Schema.String,
  start_time: Schema.Number,
  end_time: Schema.Union([Schema.Number, Schema.Null]),
  false_positive: Schema.Union([Schema.Boolean, Schema.Null]),
  zones: Schema.Array(Schema.String),
  thumbnail: Schema.Union([Schema.String, Schema.Null]),
  has_clip: Schema.Boolean,
  has_snapshot: Schema.Boolean,
  plus_id: Schema.Union([Schema.String, Schema.Null]),
  model_hash: Schema.Union([Schema.String, Schema.Null]),
  detector_type: Schema.Union([Schema.String, Schema.Null]),
  model_type: Schema.Union([Schema.String, Schema.Null]),
  data: Schema.Unknown,
})

export type EventResponse = Schema.Schema.Type<typeof EventResponseSchema>

export const EventUploadPlusResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  plus_id: Schema.String,
})

export type EventUploadPlusResponse = Schema.Schema.Type<typeof EventUploadPlusResponseSchema>

export const EventsAttributesBodySchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EventsAttributesBody = Schema.Schema.Type<typeof EventsAttributesBodySchema>

export const EventsCreateBodySchema = Schema.Struct({
  sub_label: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  score: Schema.Union([Schema.Number, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  duration: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed(30)),
  ),
  include_recording: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
  draw: Schema.Union([Schema.Unknown, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  pre_capture: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
})

export type EventsCreateBody = Schema.Schema.Type<typeof EventsCreateBodySchema>

export const EventsDeleteBodySchema = Schema.Struct({ event_ids: Schema.Array(Schema.String) })

export type EventsDeleteBody = Schema.Schema.Type<typeof EventsDeleteBodySchema>

export const EventsDescriptionBodySchema = Schema.Struct({
  description: Schema.Union([Schema.String, Schema.Null]),
})

export type EventsDescriptionBody = Schema.Schema.Type<typeof EventsDescriptionBodySchema>

export const EventsEndBodySchema = Schema.Struct({
  end_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
})

export type EventsEndBody = Schema.Schema.Type<typeof EventsEndBodySchema>

export const EventsLPRBodySchema = Schema.Struct({
  recognizedLicensePlate: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  recognizedLicensePlateScore: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1)),
      Schema.Null,
    ]),
  ),
})

export type EventsLPRBody = Schema.Schema.Type<typeof EventsLPRBodySchema>

export const EventsSubLabelBodySchema = Schema.Struct({
  subLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  subLabelScore: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1)),
      Schema.Null,
    ]),
  ),
  camera: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})

export type EventsSubLabelBody = Schema.Schema.Type<typeof EventsSubLabelBodySchema>

export const ExportBulkDeleteBodySchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(1)),
}).annotate({ description: 'Request body for bulk deleting exports.' })

export type ExportBulkDeleteBody = Schema.Schema.Type<typeof ExportBulkDeleteBodySchema>

export const ExportBulkReassignBodySchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(1)),
  export_case_id: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({ description: 'Case ID to assign to, or null to unassign from current case' }),
  ),
}).annotate({ description: 'Request body for bulk reassigning exports to a case.' })

export type ExportBulkReassignBody = Schema.Schema.Type<typeof ExportBulkReassignBodySchema>

export const ExportCaseCreateBodySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Friendly name of the export case' }),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Optional description of the export case',
    }),
  ),
}).annotate({ description: 'Request body for creating a new export case.' })

export type ExportCaseCreateBody = Schema.Schema.Type<typeof ExportCaseCreateBodySchema>

export const ExportCaseModelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the export case' }),
  name: Schema.String.annotate({ description: 'Friendly name of the export case' }),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Optional description of the export case',
    }),
  ),
  created_at: Schema.Number.annotate({
    description: 'Unix timestamp when the export case was created',
  }),
  updated_at: Schema.Number.annotate({
    description: 'Unix timestamp when the export case was last updated',
  }),
}).annotate({ description: 'Model representing a single export case.' })

export type ExportCaseModel = Schema.Schema.Type<typeof ExportCaseModelSchema>

export const ExportCaseUpdateBodySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({ description: 'Updated friendly name of the export case' }),
  ),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Updated description of the export case',
    }),
  ),
}).annotate({ description: 'Request body for updating an existing export case.' })

export type ExportCaseUpdateBody = Schema.Schema.Type<typeof ExportCaseUpdateBodySchema>

export const ExportJobModelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the export job' }),
  job_type: Schema.String.annotate({ description: 'Job type' }),
  status: Schema.String.annotate({ description: 'Current job status' }),
  camera: Schema.String.annotate({ description: 'Camera associated with this export job' }),
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Friendly name for the export',
    }),
  ),
  export_case_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'ID of the export case this export belongs to',
    }),
  ),
  request_start_time: Schema.Number.annotate({ description: 'Requested export start time' }),
  request_end_time: Schema.Number.annotate({ description: 'Requested export end time' }),
  start_time: Schema.optionalKey(
    Schema.Union([Schema.Number, Schema.Null]).annotate({
      description: 'Unix timestamp when execution started',
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.Union([Schema.Number, Schema.Null]).annotate({
      description: 'Unix timestamp when execution completed',
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Error message for failed jobs',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Result metadata for completed jobs',
    }),
  ),
  current_step: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('queued'))).annotate({
    description: 'Current execution step (queued, preparing, encoding, encoding_retry, finalizing)',
  }),
  progress_percent: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'Progress percentage of the current step (0.0 - 100.0)',
  }),
}).annotate({ description: 'Model representing a queued or running export job.' })

export type ExportJobModel = Schema.Schema.Type<typeof ExportJobModelSchema>

export const ExportModelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the export' }),
  camera: Schema.String.annotate({ description: 'Camera name associated with this export' }),
  name: Schema.String.annotate({ description: 'Friendly name of the export' }),
  date: Schema.Number.annotate({ description: 'Unix timestamp when the export was created' }),
  video_path: Schema.String.annotate({ description: 'File path to the exported video' }),
  thumb_path: Schema.String.annotate({ description: 'File path to the export thumbnail' }),
  in_progress: Schema.Boolean.annotate({
    description: 'Whether the export is currently being processed',
  }),
  export_case_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'ID of the export case this export belongs to',
    }),
  ),
}).annotate({ description: 'Model representing a single export.' })

export type ExportModel = Schema.Schema.Type<typeof ExportModelSchema>

export const PlaybackSourceEnumSchema = Schema.Literals(['recordings', 'preview'])

export type PlaybackSourceEnum = Schema.Schema.Type<typeof PlaybackSourceEnumSchema>

export const ExportRecordingsBodySchema = Schema.Struct({
  source: PlaybackSourceEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('recordings'))),
  name: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      Schema.Null,
    ]),
  ),
  image_path: Schema.optionalKey(Schema.String),
  export_case_id: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({ description: 'ID of the export case to assign this export to' }),
  ),
  chapters: Schema.optionalKey(
    Schema.Union([ChaptersEnumSchema, Schema.Null]).annotate({
      description:
        "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
    }),
  ),
  stream: ExportStreamEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('auto'))).annotate({
    description:
      "Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.",
  }),
})

export type ExportRecordingsBody = Schema.Schema.Type<typeof ExportRecordingsBodySchema>

export const ExportRecordingsCustomBodySchema = Schema.Struct({
  source: PlaybackSourceEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('recordings'))),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  image_path: Schema.optionalKey(Schema.String),
  export_case_id: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({ description: 'ID of the export case to assign this export to' }),
  ),
  ffmpeg_input_args: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
    }),
  ),
  ffmpeg_output_args: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
    }),
  ),
  cpu_fallback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If true, retry export without hardware acceleration if the initial export fails.',
  }),
})

export type ExportRecordingsCustomBody = Schema.Schema.Type<typeof ExportRecordingsCustomBodySchema>

export const ExportRenameBodySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
})

export type ExportRenameBody = Schema.Schema.Type<typeof ExportRenameBodySchema>

export const ExtensionSchema = Schema.Literals(['webp', 'png', 'jpg', 'jpeg'])

export type Extension = Schema.Schema.Type<typeof ExtensionSchema>

export const FaceRecognitionResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Whether the face recognition was successful' }),
  score: Schema.optionalKey(
    Schema.Union([Schema.Number, Schema.Null]).annotate({
      description: 'Confidence score of the recognition (0-1)',
    }),
  ),
  face_name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'The recognized face name if successful',
    }),
  ),
}).annotate({
  description:
    'Response model for face recognition endpoint.\n\nReturns the result of attempting to recognize a face from an uploaded image.',
})

export type FaceRecognitionResponse = Schema.Schema.Type<typeof FaceRecognitionResponseSchema>

export const FacesResponseSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
).annotate({
  description:
    'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
})

export type FacesResponse = Schema.Schema.Type<typeof FacesResponseSchema>

export const GenAIProviderEnumSchema = Schema.Literals([
  'openai',
  'azure_openai',
  'gemini',
  'ollama',
  'llamacpp',
])

export type GenAIProviderEnum = Schema.Schema.Type<typeof GenAIProviderEnumSchema>

export const GenAIProbeBodySchema = Schema.Struct({
  provider: GenAIProviderEnumSchema,
  name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  api_key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  base_url: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  provider_options: Schema.optionalKey(Schema.Unknown),
})

export type GenAIProbeBody = Schema.Schema.Type<typeof GenAIProbeBodySchema>

export const GenerateObjectExamplesBodySchema = Schema.Struct({
  model_name: Schema.String.annotate({ description: 'Name of the classification model' }),
  label: Schema.String.annotate({
    description: "Object label to collect examples for (e.g., 'person', 'car')",
  }),
})

export type GenerateObjectExamplesBody = Schema.Schema.Type<typeof GenerateObjectExamplesBodySchema>

export const GenerateStateExamplesBodySchema = Schema.Struct({
  model_name: Schema.String.annotate({ description: 'Name of the classification model' }),
  cameras: Schema.Record(
    Schema.String,
    Schema.Tuple([Schema.Number, Schema.Number, Schema.Number, Schema.Number]),
  ).annotate({
    description:
      'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
  }),
})

export type GenerateStateExamplesBody = Schema.Schema.Type<typeof GenerateStateExamplesBodySchema>

export const GenericResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
})

export type GenericResponse = Schema.Schema.Type<typeof GenericResponseSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
  input: Schema.optionalKey(Schema.Unknown),
  ctx: Schema.optionalKey(Schema.Struct({})),
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const HwaccelFamilySchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'Stable identifier for this kind of hardware decoding.',
  }),
  presets: Schema.Record(Schema.String, Schema.String).annotate({
    description:
      "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
  }),
}).annotate({ description: 'A kind of hardware decoding, and the presets that drive it.' })

export type HwaccelFamily = Schema.Schema.Type<typeof HwaccelFamilySchema>

export const HwaccelRecommendationSchema = Schema.Struct({
  recommended: Schema.String.annotate({
    description: 'Key of the family that fits this system best, or an empty string when none does.',
  }),
  available: Schema.optionalKey(
    Schema.Array(HwaccelFamilySchema).annotate({
      description: "Every family this system's hardware can use, best first.",
    }),
  ),
}).annotate({ description: 'The hardware decoding this system can do.' })

export type HwaccelRecommendation = Schema.Schema.Type<typeof HwaccelRecommendationSchema>

export const Last24HoursReviewSchema = Schema.Struct({
  reviewed_alert: Schema.Number.check(Schema.isInt()),
  reviewed_detection: Schema.Number.check(Schema.isInt()),
  total_alert: Schema.Number.check(Schema.isInt()),
  total_detection: Schema.Number.check(Schema.isInt()),
})

export type Last24HoursReview = Schema.Schema.Type<typeof Last24HoursReviewSchema>

export const MediaSyncBodySchema = Schema.Struct({
  dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If True, only report orphans without deleting them',
  }),
  media_types: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(['all'])))
    .annotate({
      description:
        "Types of media to sync: 'all', 'event_snapshots', 'event_thumbnails', 'review_thumbnails', 'previews', 'exports', 'recordings'",
    }),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If True, bypass safety threshold checks',
  }),
  verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If True, write full orphan file list to disk',
  }),
})

export type MediaSyncBody = Schema.Schema.Type<typeof MediaSyncBodySchema>

export const MotionSearchMetricsResponseSchema = Schema.Struct({
  segments_scanned: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  segments_processed: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  metadata_inactive_segments: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  heatmap_roi_skip_segments: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  fallback_full_range_segments: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  frames_decoded: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  wall_time_seconds: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  segments_with_errors: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
}).annotate({ description: 'Metrics collected during motion search execution.' })

export type MotionSearchMetricsResponse = Schema.Schema.Type<
  typeof MotionSearchMetricsResponseSchema
>

export const MotionSearchRequestSchema = Schema.Struct({
  start_time: Schema.Number.annotate({ description: 'Start timestamp for the search range' }),
  end_time: Schema.Number.annotate({ description: 'End timestamp for the search range' }),
  polygon_points: Schema.Array(Schema.Array(Schema.Number)).annotate({
    description: 'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
  }),
  threshold: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({ description: 'Pixel difference threshold (1-255)' }),
  min_area: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.1), Schema.isLessThanOrEqualTo(100))
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({ description: 'Minimum change area as a percentage of the ROI' }),
  parallel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable parallel scanning across segments',
  }),
  max_results: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(200),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
    .annotate({ description: 'Maximum number of search results to return' }),
}).annotate({ description: 'Request body for motion search.' })

export type MotionSearchRequest = Schema.Schema.Type<typeof MotionSearchRequestSchema>

export const MotionSearchResultSchema = Schema.Struct({
  timestamp: Schema.Number.annotate({ description: 'Timestamp where change was detected' }),
  change_percentage: Schema.Number.annotate({ description: 'Percentage of ROI area that changed' }),
}).annotate({ description: 'A single search result with timestamp and change info.' })

export type MotionSearchResult = Schema.Schema.Type<typeof MotionSearchResultSchema>

export const MotionSearchStartResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
  job_id: Schema.String,
}).annotate({ description: 'Response when motion search job starts.' })

export type MotionSearchStartResponse = Schema.Schema.Type<typeof MotionSearchStartResponseSchema>

export const MotionSearchStatusResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
  status: Schema.String,
  results: Schema.optionalKey(Schema.Union([Schema.Array(MotionSearchResultSchema), Schema.Null])),
  total_frames_processed: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  ),
  error_message: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  metrics: Schema.optionalKey(Schema.Union([MotionSearchMetricsResponseSchema, Schema.Null])),
  scanning_timestamp: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  progress: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
}).annotate({ description: 'Response containing job status and results.' })

export type MotionSearchStatusResponse = Schema.Schema.Type<typeof MotionSearchStatusResponseSchema>

export const PreviewModelSchema = Schema.Struct({
  camera: Schema.String.annotate({ description: 'Camera name for this preview' }),
  src: Schema.String.annotate({ description: 'Path to the preview video file' }),
  type: Schema.String.annotate({ description: 'MIME type of the preview video (video/mp4)' }),
  start: Schema.Number.annotate({ description: 'Unix timestamp when the preview starts' }),
  end: Schema.Number.annotate({ description: 'Unix timestamp when the preview ends' }),
}).annotate({ description: 'Model representing a single preview clip.' })

export type PreviewModel = Schema.Schema.Type<typeof PreviewModelSchema>

export const RegenerateDescriptionEnumSchema = Schema.Literals(['thumbnails', 'snapshot'])

export type RegenerateDescriptionEnum = Schema.Schema.Type<typeof RegenerateDescriptionEnumSchema>

export const RenameFaceBodySchema = Schema.Struct({
  new_name: Schema.String.annotate({ description: 'New name for the face' }),
})

export type RenameFaceBody = Schema.Schema.Type<typeof RenameFaceBodySchema>

export const ReviewActivityMotionResponseSchema = Schema.Struct({
  start_time: Schema.Number.check(Schema.isInt()),
  motion: Schema.Number,
  camera: Schema.String,
})

export type ReviewActivityMotionResponse = Schema.Schema.Type<
  typeof ReviewActivityMotionResponseSchema
>

export const ReviewModifyMultipleBodySchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(1)),
  reviewed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

export type ReviewModifyMultipleBody = Schema.Schema.Type<typeof ReviewModifyMultipleBodySchema>

export const SeverityEnumSchema = Schema.Literals(['alert', 'detection'])

export type SeverityEnum = Schema.Schema.Type<typeof SeverityEnumSchema>

export const ReviewSegmentResponseSchema = Schema.Struct({
  id: Schema.String,
  camera: Schema.String,
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  has_been_reviewed: Schema.Boolean,
  severity: SeverityEnumSchema,
  thumb_path: Schema.String,
  data: Schema.Unknown,
})

export type ReviewSegmentResponse = Schema.Schema.Type<typeof ReviewSegmentResponseSchema>

export const ReviewSummaryResponseSchema = Schema.Struct({
  last24Hours: Last24HoursReviewSchema,
  root: Schema.Record(Schema.String, DayReviewSchema),
})

export type ReviewSummaryResponse = Schema.Schema.Type<typeof ReviewSummaryResponseSchema>

export const StartExportResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Whether the export was started successfully' }),
  message: Schema.String.annotate({ description: 'Status or error message' }),
  export_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'The export ID if successfully started',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Queue status for the export job',
    }),
  ),
}).annotate({ description: 'Response model for starting an export.' })

export type StartExportResponse = Schema.Schema.Type<typeof StartExportResponseSchema>

export const SubmitPlusBodySchema = Schema.Struct({
  include_annotation: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
})

export type SubmitPlusBody = Schema.Schema.Type<typeof SubmitPlusBodySchema>

export const ToolExecuteRequestSchema = Schema.Struct({
  tool_name: Schema.String,
  arguments: Schema.Unknown,
}).annotate({ description: 'Request model for tool execution.' })

export type ToolExecuteRequest = Schema.Schema.Type<typeof ToolExecuteRequestSchema>

export const TriggerTypeSchema = Schema.Literals(['thumbnail', 'description'])

export type TriggerType = Schema.Schema.Type<typeof TriggerTypeSchema>

export const TriggerEmbeddingBodySchema = Schema.Struct({
  type: TriggerTypeSchema,
  data: Schema.String,
  threshold: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0.5))),
})

export type TriggerEmbeddingBody = Schema.Schema.Type<typeof TriggerEmbeddingBodySchema>

export const VLMMonitorRequestSchema = Schema.Struct({
  camera: Schema.String,
  condition: Schema.String,
  max_duration_minutes: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1440),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(60))),
  labels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  zones: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
}).annotate({ description: 'Request model for starting a VLM watch job.' })

export type VLMMonitorRequest = Schema.Schema.Type<typeof VLMMonitorRequestSchema>

export const VodStreamPreferenceSchema = Schema.Literals(['main', 'sub']).annotate({
  description:
    'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
})

export type VodStreamPreference = Schema.Schema.Type<typeof VodStreamPreferenceSchema>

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

export const getAnalyticsPreviewHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getAuthFirstTimeLoginHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getAuthHandler = defineHandler({ response: Schema.toStandardSchemaV1(Schema.Unknown) })

export const getProfileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getProfileActiveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getLogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppPostLoginBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppPostUsersBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putUsersUsernamePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(AppPutPasswordBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putUsersUsernameRoleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(AppPutRoleBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getGo2rtcStreamsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getGo2rtcStreamsStreamNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stream_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putGo2rtcStreamsStreamNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stream_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ src: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteGo2rtcStreamsStreamNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stream_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getGo2rtcStreamsStreamNameBitrateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ stream_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getFfprobeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paths: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      detailed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getFfprobeSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getKeyframeAnalysisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getReolinkDetectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      host: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      username: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      password: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getOnvifProbeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      host: Schema.optionalKey(Schema.String),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(80))),
      username: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      password: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      test: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      auth_type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('basic'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteCamerasCameraNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      delete_exports: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putCameraCameraNameSetFeatureSubCommandHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.String,
      feature: Schema.String,
      sub_command: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(CameraSetBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putCameraCameraNameSetFeatureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ camera_name: Schema.String, feature: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sub_command: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CameraSetBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getChatToolsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postChatExecuteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ToolExecuteRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postChatCompletionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChatCompletionRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVlmMonitorHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postVlmMonitorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VLMMonitorRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteVlmMonitorHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getFacesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FacesResponseSchema),
})

export const postFacesReprocessHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postFacesTrainNameClassifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postFacesNameCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postFacesNameRegisterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  form: Schema.toStandardSchemaV1(BodyRegisterFaceFacesNameRegisterPostSchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postFacesRecognizeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(BodyRecognizeFaceFacesRecognizePostSchema),
  response: Schema.toStandardSchemaV1(FaceRecognitionResponseSchema),
})

export const postFacesNameReclassifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postFacesNameDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(DeleteFaceImagesBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const putFacesOldNameRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ old_name: Schema.String })),
  json: Schema.toStandardSchemaV1(RenameFaceBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const putLprReprocessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putReindexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const putAudioTranscribeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AudioTranscriptionBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getClassificationNameDatasetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getClassificationAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      object_type: Schema.optionalKey(Schema.String),
      group_by_model: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getClassificationNameTrainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postClassificationNameTrainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postClassificationNameDatasetCategoryDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postClassificationNameDatasetCategoryReclassifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const putClassificationNameDatasetOldCategoryRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, old_category: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postClassificationNameDatasetCategorizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postClassificationNameDatasetCategoryCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postClassificationNameTrainDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postClassificationGenerateExamplesStateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenerateStateExamplesBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postClassificationGenerateExamplesObjectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenerateObjectExamplesBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const deleteClassificationNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getReviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      zones: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      reviewed: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      severity: Schema.optionalKey(SeverityEnumSchema),
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReviewSegmentResponseSchema)),
})

export const getReviewSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      zones: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReviewSummaryResponseSchema),
})

export const getReviewActivityMotionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      scale: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReviewActivityMotionResponseSchema)),
})

export const getReviewEventEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ReviewSegmentResponseSchema),
})

export const getReviewReviewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ReviewSegmentResponseSchema),
})

export const putReviewReviewIdRegenerateDescriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const deleteReviewReviewIdViewedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postReviewSummarizeStartStartTsEndEndTsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getReviewReviewIdClipMp4Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padding: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'Padding to apply to clip.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getReviewEventIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['gif', 'mp4']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('gif')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getReviewIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ReviewSegmentResponseSchema)),
})

export const postReviewsViewedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReviewModifyMultipleBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postReviewsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReviewModifyMultipleBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getHandler = defineHandler({})

export const getConfigSchemaJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getConfigRawPathsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getConfigRawHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postConfigSaveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ save_option: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putConfigSetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppConfigSetBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVersionHandler = defineHandler({})

export const getStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getStatsHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ keys: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getGenaiModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getGenaiRolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postGenaiProbeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenAIProbeBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getProfilesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getFfmpegPresetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVainfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getNvinfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getLogsServiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service: Schema.Literals(['frigate', 'nginx', 'go2rtc']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      download: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      stream: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      start: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      end: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postRestartHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postMediaSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MediaSyncBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getMediaSyncCurrentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getMediaSyncStatusJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getSubLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      split_joined: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCategorizedObjectNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      object_type: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getAudioLabelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getPlusModelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filterByCurrentModelDetector: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postPlusValidateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRecognizedLicensePlatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      split_joined: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getTimelineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      source_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getTimelineHourlyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cameras: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      labels: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      after: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      timezone: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getPreviewCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.String,
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PreviewModelSchema)),
})

export const getPreviewYearMonthDayHourCameraNameTzNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year_month: Schema.String,
      day: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      hour: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      camera_name: Schema.String,
      tz_name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PreviewModelSchema)),
})

export const getPreviewCameraNameStartStartTsEndEndTsFramesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getPreviewFileNameThumbnailWebpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getPreviewFileNameThumbnailJpgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getNotificationsPubkeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postNotificationsRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getExportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      export_case_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      cameras: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      start_date: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExportModelSchema)),
})

export const postExportsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchExportBodySchema),
  response: Schema.toStandardSchemaV1(BatchExportResponseSchema),
})

export const getExportsExportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ export_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ExportModelSchema),
})

export const postExportsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExportBulkDeleteBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postExportsReassignHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExportBulkReassignBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getCasesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ExportCaseModelSchema)),
})

export const postCasesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExportCaseCreateBodySchema),
  response: Schema.toStandardSchemaV1(ExportCaseModelSchema),
})

export const getCasesCaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ExportCaseModelSchema),
})

export const deleteCasesCaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      delete_exports: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const patchCasesCaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ExportCaseUpdateBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getCasesCaseIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getJobsExportHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ExportJobModelSchema)),
})

export const getJobsExportExportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ export_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ExportJobModelSchema),
})

export const postExportCameraNameStartStartTimeEndEndTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      start_time: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_time: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExportRecordingsBodySchema),
  response: Schema.toStandardSchemaV1(StartExportResponseSchema),
})

export const patchExportEventIdRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ExportRenameBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postExportCustomCameraNameStartStartTimeEndEndTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      start_time: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_time: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExportRecordingsCustomBodySchema),
  response: Schema.toStandardSchemaV1(StartExportResponseSchema),
})

export const getHardwareProbeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      refresh: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DetectionHardwareSchema)),
})

export const getHardwareHwaccelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      detector: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      codecs: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HwaccelRecommendationSchema),
})

export const getNoticesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_hidden: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getNoticesStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getNoticesMutedChecksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteNoticesHiddenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postNoticesNoticeIdAcknowledgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postNoticesNoticeIdMuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteNoticesNoticeIdHiddenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      cameras: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      label: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      labels: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      sub_label: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      sub_labels: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      attributes: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      zone: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      zones: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      after: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      time_range: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('00:00,24:00'))),
      has_clip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      has_snapshot: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      in_progress: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      include_thumbnails: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      min_score: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      max_score: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      min_speed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      max_speed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      recognized_license_plate: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      is_submitted: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      min_length: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      max_length: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      event_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      sort: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      timezone: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventResponseSchema)),
})

export const getEventsExploreHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventResponseSchema)),
})

export const getEventsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      event_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      search_type: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('thumbnail'))),
      include_thumbnails: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      cameras: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      labels: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      sub_labels: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      attributes: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      zones: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      after: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      time_range: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('00:00,24:00'))),
      has_clip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      has_snapshot: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      is_submitted: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      timezone: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
      min_score: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      max_score: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      min_speed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      max_speed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      recognized_license_plate: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      sort: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getEventsSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timezone: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
      has_clip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      has_snapshot: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  response: Schema.toStandardSchemaV1(EventResponseSchema),
})

export const deleteEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postEventsEventIdPlusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubmitPlusBodySchema),
  response: Schema.toStandardSchemaV1(EventUploadPlusResponseSchema),
})

export const putEventsEventIdFalsePositiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  response: Schema.toStandardSchemaV1(EventUploadPlusResponseSchema),
})

export const postEventsEventIdSubLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EventsSubLabelBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postEventsEventIdRecognizedLicensePlateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EventsLPRBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postEventsEventIdAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EventsAttributesBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postEventsEventIdDescriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EventsDescriptionBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const putEventsEventIdDescriptionRegenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              RegenerateDescriptionEnumSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('thumbnails'))),
      force: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const deleteEventsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EventsDeleteBodySchema),
  response: Schema.toStandardSchemaV1(EventMultiDeleteResponseSchema),
})

export const postEventsCameraNameLabelCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ camera_name: Schema.String, label: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    EventsCreateBodySchema.pipe(
      Schema.withDecodingDefault(
        Effect.succeed({ score: 0, duration: 30, include_recording: true, draw: {} }),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(EventCreateResponseSchema),
})

export const putEventsEventIdEndHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EventsEndBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const getEventsEventIdSnapshotJpgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      download: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      timestamp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      bbox: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      crop: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      height: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      quality: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getEventsEventIdThumbnailExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ event_id: Schema.String, extension: ExtensionSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_cache_age: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2592000)))
        .annotate({ description: 'Max cache age in seconds. Default 30 days in seconds.' }),
      format: Schema.Literals(['ios', 'android']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ios')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getEventsEventIdSnapshotCleanWebpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      download: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getEventsEventIdClipMp4Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padding: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'Padding to apply to clip.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getEventsEventIdPreviewGifHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getEventIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(EventResponseSchema)),
})

export const postDescriptionGenerateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EventsDescriptionBodySchema),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postTriggerEmbeddingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ camera_name: Schema.String, name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TriggerEmbeddingBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putTriggerEmbeddingCameraNameNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ camera_name: Schema.String, name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TriggerEmbeddingBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteTriggerEmbeddingCameraNameNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ camera_name: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getTriggersStatusCameraNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fps: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(3))),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(360))),
      bbox: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      timestamp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      zones: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      motion: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      regions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNamePtzInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameLatestExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      extension: ExtensionSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bbox: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      timestamp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      zones: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      motion: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      paths: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      regions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      quality: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(70))),
      height: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      store: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameRecordingsFrameTimeSnapshotFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      frame_time: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      format: Schema.Literals(['png', 'jpg']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postCameraNamePlusFrameTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ camera_name: Schema.String, frame_time: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameStartStartTsEndEndTsClipMp4Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameGridJpgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      color: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('green'))),
      font_scale: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0.5))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteCameraNameRegionGridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameStartStartTsEndEndTsPreviewGifHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_cache_age: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2592000)))
        .annotate({ description: 'Max cache age in seconds. Default 30 days in seconds.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameStartStartTsEndEndTsPreviewMp4Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_cache_age: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(604800)))
        .annotate({ description: 'Max cache age in seconds. Default 7 days in seconds.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameLabelThumbnailJpgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      label: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameLabelBestJpgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      label: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameLabelClipMp4Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      label: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameLabelSnapshotJpgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      label: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postCameraNameSearchMotionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(MotionSearchRequestSchema),
  response: Schema.toStandardSchemaV1(MotionSearchStartResponseSchema),
})

export const getCameraNameSearchMotionJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      job_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(MotionSearchStatusResponseSchema),
})

export const postCameraNameSearchMotionJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      job_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameRecordingsSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameRecordingsCoverageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      before: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      timelines: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getCameraNameRecordingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVodCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force_discontinuity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVodYearMonthDayHourCameraNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year_month: Schema.String,
      day: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      hour: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVodYearMonthDayHourCameraNameTzNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year_month: Schema.String,
      day: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      hour: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      tz_name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVodEventEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padding: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'Padding to apply to the vod.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVodClipCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getVodCameraNameStreamStartStartTsEndEndTsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      camera_name: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
      stream: VodStreamPreferenceSchema,
      start_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_ts: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force_discontinuity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRecordingsStorageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRecordingsSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
      cameras: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRecordingsUnavailableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      scale: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const deleteRecordingsStartStartEndEndHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'Start timestamp (unix)' }),
      end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'End timestamp (unix)' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      keep: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      cameras: Schema.Union([
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericResponseSchema),
})

export const postDebugReplayStartHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DebugReplayStartBodySchema),
  response: Schema.toStandardSchemaV1(DebugReplayStartResponseSchema),
})

export const postDebugReplayStartFromExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DebugReplayStartFromExportBodySchema),
  response: Schema.toStandardSchemaV1(DebugReplayStartResponseSchema),
})

export const getDebugReplayStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DebugReplayStatusResponseSchema),
})

export const postDebugReplayStopHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DebugReplayStopResponseSchema),
})
