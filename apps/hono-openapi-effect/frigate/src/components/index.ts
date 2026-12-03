import { Effect, Schema } from 'effect'

export const AppConfigSetBodySchema = Schema.Struct({
  requires_restart: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  update_topic: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  config_data: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
  skip_save: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  replace_paths: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'AppConfigSetBody' })

export type AppConfigSetBody = Schema.Schema.Type<typeof AppConfigSetBodySchema>

export const AppPostLoginBodySchema = Schema.Struct({
  user: Schema.String,
  password: Schema.String,
}).annotate({ identifier: 'AppPostLoginBody' })

export type AppPostLoginBody = Schema.Schema.Type<typeof AppPostLoginBodySchema>

export const AppPostUsersBodySchema = Schema.Struct({
  username: Schema.String,
  password: Schema.String,
  role: Schema.Union([Schema.String, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed('viewer')),
  ),
}).annotate({ identifier: 'AppPostUsersBody' })

export type AppPostUsersBody = Schema.Schema.Type<typeof AppPostUsersBodySchema>

export const AppPutPasswordBodySchema = Schema.Struct({
  password: Schema.String,
  old_password: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ identifier: 'AppPutPasswordBody' })

export type AppPutPasswordBody = Schema.Schema.Type<typeof AppPutPasswordBodySchema>

export const AppPutRoleBodySchema = Schema.Struct({ role: Schema.String }).annotate({
  identifier: 'AppPutRoleBody',
})

export type AppPutRoleBody = Schema.Schema.Type<typeof AppPutRoleBodySchema>

export const AudioTranscriptionBodySchema = Schema.Struct({
  event_id: Schema.String.annotate({ description: 'ID of the event to transcribe audio for' }),
}).annotate({ identifier: 'AudioTranscriptionBody' })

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
}).annotate({ identifier: 'BatchExportItem' })

export type BatchExportItem = Schema.Schema.Type<typeof BatchExportItemSchema>

export const ExportStreamEnumSchema = Schema.Literals(['auto', 'main', 'sub'])
  .annotate({
    description:
      'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
  })
  .annotate({ identifier: 'ExportStreamEnum' })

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
}).annotate({ identifier: 'BatchExportBody' })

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
})
  .annotate({ description: 'Per-item result for a batch export request.' })
  .annotate({ identifier: 'BatchExportResultModel' })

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
})
  .annotate({ description: 'Response model for starting an export batch.' })
  .annotate({ identifier: 'BatchExportResponse' })

export type BatchExportResponse = Schema.Schema.Type<typeof BatchExportResponseSchema>

export const BodyRecognizeFaceFacesRecognizePostSchema = Schema.Struct({
  file: Schema.String,
}).annotate({ identifier: 'Body_recognize_face_faces_recognize_post' })

export type BodyRecognizeFaceFacesRecognizePost = Schema.Schema.Type<
  typeof BodyRecognizeFaceFacesRecognizePostSchema
>

export const BodyRegisterFaceFacesNameRegisterPostSchema = Schema.Struct({
  file: Schema.String,
}).annotate({ identifier: 'Body_register_face_faces__name__register_post' })

export type BodyRegisterFaceFacesNameRegisterPost = Schema.Schema.Type<
  typeof BodyRegisterFaceFacesNameRegisterPostSchema
>

export const CameraSetBodySchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'The value to set for the feature' }),
}).annotate({ identifier: 'CameraSetBody' })

export type CameraSetBody = Schema.Schema.Type<typeof CameraSetBodySchema>

export const ChaptersEnumSchema = Schema.Literals([
  'none',
  'recording_segments',
  'review_items',
]).annotate({ identifier: 'ChaptersEnum' })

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
})
  .annotate({ description: 'A single message in a chat conversation.' })
  .annotate({ identifier: 'ChatMessage' })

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
})
  .annotate({ description: 'Request for chat completion with tool calling.' })
  .annotate({ identifier: 'ChatCompletionRequest' })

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
}).annotate({ identifier: 'DayReview' })

export type DayReview = Schema.Schema.Type<typeof DayReviewSchema>

export const DebugReplayStartBodySchema = Schema.Struct({
  camera: Schema.String,
  start_time: Schema.Number,
  end_time: Schema.Number,
})
  .annotate({ description: 'Request body for starting a debug replay session.' })
  .annotate({ identifier: 'DebugReplayStartBody' })

export type DebugReplayStartBody = Schema.Schema.Type<typeof DebugReplayStartBodySchema>

export const DebugReplayStartFromExportBodySchema = Schema.Struct({ export_id: Schema.String })
  .annotate({ description: 'Request body for starting a debug replay session from an export.' })
  .annotate({ identifier: 'DebugReplayStartFromExportBody' })

export type DebugReplayStartFromExportBody = Schema.Schema.Type<
  typeof DebugReplayStartFromExportBodySchema
>

export const DebugReplayStartResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  replay_camera: Schema.String,
  job_id: Schema.String,
})
  .annotate({ description: 'Response for starting a debug replay session.' })
  .annotate({ identifier: 'DebugReplayStartResponse' })

export type DebugReplayStartResponse = Schema.Schema.Type<typeof DebugReplayStartResponseSchema>

export const DebugReplayStatusResponseSchema = Schema.Struct({
  active: Schema.Boolean,
  replay_camera: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  source_camera: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  start_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  end_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  live_ready: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})
  .annotate({
    description:
      'Response for debug replay status.\n\nReturns only session-presence fields. Startup progress and error\ndetails flow through the job_state WebSocket topic via the\ndebug_replay job (see frigate.jobs.debug_replay); the\nReplay page subscribes there with useJobStatus("debug_replay").',
  })
  .annotate({ identifier: 'DebugReplayStatusResponse' })

export type DebugReplayStatusResponse = Schema.Schema.Type<typeof DebugReplayStatusResponseSchema>

export const DebugReplayStopResponseSchema = Schema.Struct({ success: Schema.Boolean })
  .annotate({ description: 'Response for stopping a debug replay session.' })
  .annotate({ identifier: 'DebugReplayStopResponse' })

export type DebugReplayStopResponse = Schema.Schema.Type<typeof DebugReplayStopResponseSchema>

export const DeleteFaceImagesBodySchema = Schema.Struct({
  ids: Schema.Array(Schema.String).annotate({
    description: 'List of image filenames to delete from the face folder',
  }),
}).annotate({ identifier: 'DeleteFaceImagesBody' })

export type DeleteFaceImagesBody = Schema.Schema.Type<typeof DeleteFaceImagesBodySchema>

export const HardwareUnitSchema = Schema.Struct({
  device: Schema.String.annotate({
    description: "The value to put in a model's devices list, for example 'edgetpu:pci:1'.",
  }),
  label: Schema.String.annotate({
    description: "How to identify this unit among others of the same kind, for example 'PCIe 1'.",
  }),
})
  .annotate({ description: 'One physical piece of hardware.' })
  .annotate({ identifier: 'HardwareUnit' })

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
})
  .annotate({ description: 'A kind of detection hardware, and every unit of it that was found.' })
  .annotate({ identifier: 'DetectionHardware' })

export type DetectionHardware = Schema.Schema.Type<typeof DetectionHardwareSchema>

export const EventCreateResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
  event_id: Schema.String,
}).annotate({ identifier: 'EventCreateResponse' })

export type EventCreateResponse = Schema.Schema.Type<typeof EventCreateResponseSchema>

export const EventMultiDeleteResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  deleted_events: Schema.Array(Schema.String),
  not_found_events: Schema.Array(Schema.String),
}).annotate({ identifier: 'EventMultiDeleteResponse' })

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
}).annotate({ identifier: 'EventResponse' })

export type EventResponse = Schema.Schema.Type<typeof EventResponseSchema>

export const EventUploadPlusResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  plus_id: Schema.String,
}).annotate({ identifier: 'EventUploadPlusResponse' })

export type EventUploadPlusResponse = Schema.Schema.Type<typeof EventUploadPlusResponseSchema>

export const EventsAttributesBodySchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'EventsAttributesBody' })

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
}).annotate({ identifier: 'EventsCreateBody' })

export type EventsCreateBody = Schema.Schema.Type<typeof EventsCreateBodySchema>

export const EventsDeleteBodySchema = Schema.Struct({
  event_ids: Schema.Array(Schema.String),
}).annotate({ identifier: 'EventsDeleteBody' })

export type EventsDeleteBody = Schema.Schema.Type<typeof EventsDeleteBodySchema>

export const EventsDescriptionBodySchema = Schema.Struct({
  description: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ identifier: 'EventsDescriptionBody' })

export type EventsDescriptionBody = Schema.Schema.Type<typeof EventsDescriptionBodySchema>

export const EventsEndBodySchema = Schema.Struct({
  end_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
}).annotate({ identifier: 'EventsEndBody' })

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
}).annotate({ identifier: 'EventsLPRBody' })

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
}).annotate({ identifier: 'EventsSubLabelBody' })

export type EventsSubLabelBody = Schema.Schema.Type<typeof EventsSubLabelBodySchema>

export const ExportBulkDeleteBodySchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(1)),
})
  .annotate({ description: 'Request body for bulk deleting exports.' })
  .annotate({ identifier: 'ExportBulkDeleteBody' })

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
})
  .annotate({ description: 'Request body for bulk reassigning exports to a case.' })
  .annotate({ identifier: 'ExportBulkReassignBody' })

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
})
  .annotate({ description: 'Request body for creating a new export case.' })
  .annotate({ identifier: 'ExportCaseCreateBody' })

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
})
  .annotate({ description: 'Model representing a single export case.' })
  .annotate({ identifier: 'ExportCaseModel' })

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
})
  .annotate({ description: 'Request body for updating an existing export case.' })
  .annotate({ identifier: 'ExportCaseUpdateBody' })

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
})
  .annotate({ description: 'Model representing a queued or running export job.' })
  .annotate({ identifier: 'ExportJobModel' })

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
})
  .annotate({ description: 'Model representing a single export.' })
  .annotate({ identifier: 'ExportModel' })

export type ExportModel = Schema.Schema.Type<typeof ExportModelSchema>

export const PlaybackSourceEnumSchema = Schema.Literals(['recordings', 'preview']).annotate({
  identifier: 'PlaybackSourceEnum',
})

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
}).annotate({ identifier: 'ExportRecordingsBody' })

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
}).annotate({ identifier: 'ExportRecordingsCustomBody' })

export type ExportRecordingsCustomBody = Schema.Schema.Type<typeof ExportRecordingsCustomBodySchema>

export const ExportRenameBodySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
}).annotate({ identifier: 'ExportRenameBody' })

export type ExportRenameBody = Schema.Schema.Type<typeof ExportRenameBodySchema>

export const ExtensionSchema = Schema.Literals(['webp', 'png', 'jpg', 'jpeg']).annotate({
  identifier: 'Extension',
})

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
})
  .annotate({
    description:
      'Response model for face recognition endpoint.\n\nReturns the result of attempting to recognize a face from an uploaded image.',
  })
  .annotate({ identifier: 'FaceRecognitionResponse' })

export type FaceRecognitionResponse = Schema.Schema.Type<typeof FaceRecognitionResponseSchema>

export const FacesResponseSchema = Schema.Record(Schema.String, Schema.Array(Schema.String))
  .annotate({
    description:
      'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
  })
  .annotate({ identifier: 'FacesResponse' })

export type FacesResponse = Schema.Schema.Type<typeof FacesResponseSchema>

export const GenAIProviderEnumSchema = Schema.Literals([
  'openai',
  'azure_openai',
  'gemini',
  'ollama',
  'llamacpp',
]).annotate({ identifier: 'GenAIProviderEnum' })

export type GenAIProviderEnum = Schema.Schema.Type<typeof GenAIProviderEnumSchema>

export const GenAIProbeBodySchema = Schema.Struct({
  provider: GenAIProviderEnumSchema,
  name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  api_key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  base_url: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  provider_options: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'GenAIProbeBody' })

export type GenAIProbeBody = Schema.Schema.Type<typeof GenAIProbeBodySchema>

export const GenerateObjectExamplesBodySchema = Schema.Struct({
  model_name: Schema.String.annotate({ description: 'Name of the classification model' }),
  label: Schema.String.annotate({
    description: "Object label to collect examples for (e.g., 'person', 'car')",
  }),
}).annotate({ identifier: 'GenerateObjectExamplesBody' })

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
}).annotate({ identifier: 'GenerateStateExamplesBody' })

export type GenerateStateExamplesBody = Schema.Schema.Type<typeof GenerateStateExamplesBodySchema>

export const GenericResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
}).annotate({ identifier: 'GenericResponse' })

export type GenericResponse = Schema.Schema.Type<typeof GenericResponseSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
  input: Schema.optionalKey(Schema.Unknown),
  ctx: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const HwaccelFamilySchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'Stable identifier for this kind of hardware decoding.',
  }),
  presets: Schema.Record(Schema.String, Schema.String).annotate({
    description:
      "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
  }),
})
  .annotate({ description: 'A kind of hardware decoding, and the presets that drive it.' })
  .annotate({ identifier: 'HwaccelFamily' })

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
})
  .annotate({ description: 'The hardware decoding this system can do.' })
  .annotate({ identifier: 'HwaccelRecommendation' })

export type HwaccelRecommendation = Schema.Schema.Type<typeof HwaccelRecommendationSchema>

export const Last24HoursReviewSchema = Schema.Struct({
  reviewed_alert: Schema.Number.check(Schema.isInt()),
  reviewed_detection: Schema.Number.check(Schema.isInt()),
  total_alert: Schema.Number.check(Schema.isInt()),
  total_detection: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'Last24HoursReview' })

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
}).annotate({ identifier: 'MediaSyncBody' })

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
})
  .annotate({ description: 'Metrics collected during motion search execution.' })
  .annotate({ identifier: 'MotionSearchMetricsResponse' })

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
})
  .annotate({ description: 'Request body for motion search.' })
  .annotate({ identifier: 'MotionSearchRequest' })

export type MotionSearchRequest = Schema.Schema.Type<typeof MotionSearchRequestSchema>

export const MotionSearchResultSchema = Schema.Struct({
  timestamp: Schema.Number.annotate({ description: 'Timestamp where change was detected' }),
  change_percentage: Schema.Number.annotate({ description: 'Percentage of ROI area that changed' }),
})
  .annotate({ description: 'A single search result with timestamp and change info.' })
  .annotate({ identifier: 'MotionSearchResult' })

export type MotionSearchResult = Schema.Schema.Type<typeof MotionSearchResultSchema>

export const MotionSearchStartResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
  job_id: Schema.String,
})
  .annotate({ description: 'Response when motion search job starts.' })
  .annotate({ identifier: 'MotionSearchStartResponse' })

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
})
  .annotate({ description: 'Response containing job status and results.' })
  .annotate({ identifier: 'MotionSearchStatusResponse' })

export type MotionSearchStatusResponse = Schema.Schema.Type<typeof MotionSearchStatusResponseSchema>

export const PreviewModelSchema = Schema.Struct({
  camera: Schema.String.annotate({ description: 'Camera name for this preview' }),
  src: Schema.String.annotate({ description: 'Path to the preview video file' }),
  type: Schema.String.annotate({ description: 'MIME type of the preview video (video/mp4)' }),
  start: Schema.Number.annotate({ description: 'Unix timestamp when the preview starts' }),
  end: Schema.Number.annotate({ description: 'Unix timestamp when the preview ends' }),
})
  .annotate({ description: 'Model representing a single preview clip.' })
  .annotate({ identifier: 'PreviewModel' })

export type PreviewModel = Schema.Schema.Type<typeof PreviewModelSchema>

export const RegenerateDescriptionEnumSchema = Schema.Literals(['thumbnails', 'snapshot']).annotate(
  { identifier: 'RegenerateDescriptionEnum' },
)

export type RegenerateDescriptionEnum = Schema.Schema.Type<typeof RegenerateDescriptionEnumSchema>

export const RenameFaceBodySchema = Schema.Struct({
  new_name: Schema.String.annotate({ description: 'New name for the face' }),
}).annotate({ identifier: 'RenameFaceBody' })

export type RenameFaceBody = Schema.Schema.Type<typeof RenameFaceBodySchema>

export const ReviewActivityMotionResponseSchema = Schema.Struct({
  start_time: Schema.Number.check(Schema.isInt()),
  motion: Schema.Number,
  camera: Schema.String,
}).annotate({ identifier: 'ReviewActivityMotionResponse' })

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
}).annotate({ identifier: 'ReviewModifyMultipleBody' })

export type ReviewModifyMultipleBody = Schema.Schema.Type<typeof ReviewModifyMultipleBodySchema>

export const SeverityEnumSchema = Schema.Literals(['alert', 'detection']).annotate({
  identifier: 'SeverityEnum',
})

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
}).annotate({ identifier: 'ReviewSegmentResponse' })

export type ReviewSegmentResponse = Schema.Schema.Type<typeof ReviewSegmentResponseSchema>

export const ReviewSummaryResponseSchema = Schema.Struct({
  last24Hours: Last24HoursReviewSchema,
  root: Schema.Record(Schema.String, DayReviewSchema),
}).annotate({ identifier: 'ReviewSummaryResponse' })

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
})
  .annotate({ description: 'Response model for starting an export.' })
  .annotate({ identifier: 'StartExportResponse' })

export type StartExportResponse = Schema.Schema.Type<typeof StartExportResponseSchema>

export const SubmitPlusBodySchema = Schema.Struct({
  include_annotation: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
}).annotate({ identifier: 'SubmitPlusBody' })

export type SubmitPlusBody = Schema.Schema.Type<typeof SubmitPlusBodySchema>

export const ToolExecuteRequestSchema = Schema.Struct({
  tool_name: Schema.String,
  arguments: Schema.Unknown,
})
  .annotate({ description: 'Request model for tool execution.' })
  .annotate({ identifier: 'ToolExecuteRequest' })

export type ToolExecuteRequest = Schema.Schema.Type<typeof ToolExecuteRequestSchema>

export const TriggerTypeSchema = Schema.Literals(['thumbnail', 'description']).annotate({
  identifier: 'TriggerType',
})

export type TriggerType = Schema.Schema.Type<typeof TriggerTypeSchema>

export const TriggerEmbeddingBodySchema = Schema.Struct({
  type: TriggerTypeSchema,
  data: Schema.String,
  threshold: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0.5))),
}).annotate({ identifier: 'TriggerEmbeddingBody' })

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
})
  .annotate({ description: 'Request model for starting a VLM watch job.' })
  .annotate({ identifier: 'VLMMonitorRequest' })

export type VLMMonitorRequest = Schema.Schema.Type<typeof VLMMonitorRequestSchema>

export const VodStreamPreferenceSchema = Schema.Literals(['main', 'sub'])
  .annotate({
    description:
      'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
  })
  .annotate({ identifier: 'VodStreamPreference' })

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
