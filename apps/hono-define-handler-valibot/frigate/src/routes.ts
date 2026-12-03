import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AppConfigSetBodySchema = v.object({
  requires_restart: v.optional(v.pipe(v.number(), v.integer()), 1),
  update_topic: v.optional(v.union([v.string(), v.null()])),
  config_data: v.optional(v.union([v.any(), v.null()])),
  skip_save: v.optional(v.boolean(), false),
  replace_paths: v.optional(v.array(v.string())),
})

export type AppConfigSetBody = v.InferOutput<typeof AppConfigSetBodySchema>

export const AppPostLoginBodySchema = v.object({ user: v.string(), password: v.string() })

export type AppPostLoginBody = v.InferOutput<typeof AppPostLoginBodySchema>

export const AppPostUsersBodySchema = v.object({
  username: v.string(),
  password: v.string(),
  role: v.optional(v.union([v.string(), v.null()]), 'viewer'),
})

export type AppPostUsersBody = v.InferOutput<typeof AppPostUsersBodySchema>

export const AppPutPasswordBodySchema = v.object({
  password: v.string(),
  old_password: v.optional(v.union([v.string(), v.null()])),
})

export type AppPutPasswordBody = v.InferOutput<typeof AppPutPasswordBodySchema>

export const AppPutRoleBodySchema = v.object({ role: v.string() })

export type AppPutRoleBody = v.InferOutput<typeof AppPutRoleBodySchema>

export const AudioTranscriptionBodySchema = v.object({
  event_id: v.pipe(v.string(), v.description('ID of the event to transcribe audio for')),
})

export type AudioTranscriptionBody = v.InferOutput<typeof AudioTranscriptionBodySchema>

export const BatchExportItemSchema = v.object({
  camera: v.string(),
  start_time: v.number(),
  end_time: v.number(),
  image_path: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Optional existing image to use as the export thumbnail'),
    ),
  ),
  friendly_name: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()]),
      v.description('Optional friendly name for this specific export item'),
    ),
  ),
  client_item_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(128)), v.null()]),
      v.description('Optional opaque client identifier echoed back in results'),
    ),
  ),
})

export type BatchExportItem = v.InferOutput<typeof BatchExportItemSchema>

export const ExportStreamEnumSchema = v.pipe(
  v.picklist(['auto', 'main', 'sub']),
  v.description(
    'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
  ),
)

export type ExportStreamEnum = v.InferOutput<typeof ExportStreamEnumSchema>

export const BatchExportBodySchema = v.object({
  items: v.pipe(
    v.pipe(v.array(BatchExportItemSchema), v.minLength(1), v.maxLength(50)),
    v.description('List of export items. Each item has its own camera and time range.'),
  ),
  export_case_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(30)), v.null()]),
      v.description(
        'Existing export case ID to assign all exports to. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
      ),
    ),
  ),
  new_case_name: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
      v.description('Name of a new export case to create when export_case_id is omitted'),
    ),
  ),
  new_case_description: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Optional description for a newly created export case'),
    ),
  ),
  stream: v.pipe(
    v.optional(ExportStreamEnumSchema, 'auto'),
    v.description(
      "Which recorded stream every item in the batch is exported from. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the exports to that stream.",
    ),
  ),
})

export type BatchExportBody = v.InferOutput<typeof BatchExportBodySchema>

export const BatchExportResultModelSchema = v.pipe(
  v.object({
    camera: v.pipe(v.string(), v.description('Camera name for this export attempt')),
    export_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The export ID when the export was successfully queued'),
      ),
    ),
    success: v.pipe(v.boolean(), v.description('Whether the export was successfully queued')),
    status: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Queue status for this camera export')),
    ),
    error: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Validation or queueing error for this item, if any'),
      ),
    ),
    item_index: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Zero-based index of this result within the request items list'),
      ),
    ),
    client_item_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Opaque client-supplied item identifier echoed from the request'),
      ),
    ),
  }),
  v.description('Per-item result for a batch export request.'),
)

export type BatchExportResultModel = v.InferOutput<typeof BatchExportResultModelSchema>

export const BatchExportResponseSchema = v.pipe(
  v.object({
    export_case_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Export case ID associated with the batch'),
      ),
    ),
    export_ids: v.pipe(v.array(v.string()), v.description('Export IDs successfully queued')),
    results: v.pipe(
      v.array(BatchExportResultModelSchema),
      v.description('Per-item batch export results'),
    ),
  }),
  v.description('Response model for starting an export batch.'),
)

export type BatchExportResponse = v.InferOutput<typeof BatchExportResponseSchema>

export const BodyRecognizeFaceFacesRecognizePostSchema = v.object({ file: v.string() })

export type BodyRecognizeFaceFacesRecognizePost = v.InferOutput<
  typeof BodyRecognizeFaceFacesRecognizePostSchema
>

export const BodyRegisterFaceFacesNameRegisterPostSchema = v.object({ file: v.string() })

export type BodyRegisterFaceFacesNameRegisterPost = v.InferOutput<
  typeof BodyRegisterFaceFacesNameRegisterPostSchema
>

export const CameraSetBodySchema = v.object({
  value: v.pipe(v.string(), v.description('The value to set for the feature')),
})

export type CameraSetBody = v.InferOutput<typeof CameraSetBodySchema>

export const ChaptersEnumSchema = v.picklist(['none', 'recording_segments', 'review_items'])

export type ChaptersEnum = v.InferOutput<typeof ChaptersEnumSchema>

export const ChatMessageSchema = v.pipe(
  v.object({
    role: v.pipe(
      v.string(),
      v.description("Message role: 'user', 'assistant', 'system', or 'tool'"),
    ),
    content: v.optional(
      v.pipe(
        v.union([v.any(), v.null()]),
        v.description(
          'Message content. Usually a string, but may be a multimodal content list (e.g. text + image_url) or null for assistant turns that only request tool calls.',
        ),
      ),
    ),
    tool_call_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('For tool messages, the ID of the tool call'),
      ),
    ),
    name: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('For tool messages, the tool name')),
    ),
    tool_calls: v.optional(
      v.pipe(
        v.union([v.array(v.any()), v.null()]),
        v.description(
          "For assistant messages replayed from prior turns, the OpenAI-format tool calls the model previously requested. Replaying these verbatim keeps the conversation prefix byte-for-byte identical so the model server's prompt cache hits on follow-up turns.",
        ),
      ),
    ),
  }),
  v.description('A single message in a chat conversation.'),
)

export type ChatMessage = v.InferOutput<typeof ChatMessageSchema>

export const ChatCompletionRequestSchema = v.pipe(
  v.object({
    messages: v.pipe(
      v.array(ChatMessageSchema),
      v.description('List of messages in the conversation'),
    ),
    max_tool_iterations: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 5),
      v.description('Maximum number of tool call iterations (default: 5)'),
    ),
    stream: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, stream the final assistant response in the body as newline-delimited JSON.',
      ),
    ),
    enable_thinking: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description(
          'Per-request thinking toggle. None means use the provider default. Ignored by providers that do not expose a per-request thinking switch.',
        ),
      ),
    ),
    tool_decisions: v.optional(
      v.pipe(
        v.record(v.string(), v.picklist(['approve', 'reject'])),
        v.description(
          'Decisions for tool calls that paused for approval, keyed by tool call ID. Send these with the conversation chain returned alongside an approval request; rejected calls are reported to the model as declined instead of being executed.',
        ),
      ),
    ),
  }),
  v.description('Request for chat completion with tool calling.'),
)

export type ChatCompletionRequest = v.InferOutput<typeof ChatCompletionRequestSchema>

export const DayReviewSchema = v.object({
  day: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  reviewed_alert: v.pipe(v.number(), v.integer()),
  reviewed_detection: v.pipe(v.number(), v.integer()),
  total_alert: v.pipe(v.number(), v.integer()),
  total_detection: v.pipe(v.number(), v.integer()),
})

export type DayReview = v.InferOutput<typeof DayReviewSchema>

export const DebugReplayStartBodySchema = v.pipe(
  v.object({ camera: v.string(), start_time: v.number(), end_time: v.number() }),
  v.description('Request body for starting a debug replay session.'),
)

export type DebugReplayStartBody = v.InferOutput<typeof DebugReplayStartBodySchema>

export const DebugReplayStartFromExportBodySchema = v.pipe(
  v.object({ export_id: v.string() }),
  v.description('Request body for starting a debug replay session from an export.'),
)

export type DebugReplayStartFromExportBody = v.InferOutput<
  typeof DebugReplayStartFromExportBodySchema
>

export const DebugReplayStartResponseSchema = v.pipe(
  v.object({ success: v.boolean(), replay_camera: v.string(), job_id: v.string() }),
  v.description('Response for starting a debug replay session.'),
)

export type DebugReplayStartResponse = v.InferOutput<typeof DebugReplayStartResponseSchema>

export const DebugReplayStatusResponseSchema = v.pipe(
  v.object({
    active: v.boolean(),
    replay_camera: v.optional(v.union([v.string(), v.null()])),
    source_camera: v.optional(v.union([v.string(), v.null()])),
    start_time: v.optional(v.union([v.number(), v.null()])),
    end_time: v.optional(v.union([v.number(), v.null()])),
    live_ready: v.optional(v.boolean(), false),
  }),
  v.description(
    'Response for debug replay status.\n\nReturns only session-presence fields. Startup progress and error\ndetails flow through the job_state WebSocket topic via the\ndebug_replay job (see frigate.jobs.debug_replay); the\nReplay page subscribes there with useJobStatus("debug_replay").',
  ),
)

export type DebugReplayStatusResponse = v.InferOutput<typeof DebugReplayStatusResponseSchema>

export const DebugReplayStopResponseSchema = v.pipe(
  v.object({ success: v.boolean() }),
  v.description('Response for stopping a debug replay session.'),
)

export type DebugReplayStopResponse = v.InferOutput<typeof DebugReplayStopResponseSchema>

export const DeleteFaceImagesBodySchema = v.object({
  ids: v.pipe(
    v.array(v.string()),
    v.description('List of image filenames to delete from the face folder'),
  ),
})

export type DeleteFaceImagesBody = v.InferOutput<typeof DeleteFaceImagesBodySchema>

export const HardwareUnitSchema = v.pipe(
  v.object({
    device: v.pipe(
      v.string(),
      v.description("The value to put in a model's devices list, for example 'edgetpu:pci:1'."),
    ),
    label: v.pipe(
      v.string(),
      v.description(
        "How to identify this unit among others of the same kind, for example 'PCIe 1'.",
      ),
    ),
  }),
  v.description('One physical piece of hardware.'),
)

export type HardwareUnit = v.InferOutput<typeof HardwareUnitSchema>

export const DetectionHardwareSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Stable identifier for this kind of hardware.')),
    detector: v.pipe(v.string(), v.description('The detector that drives this hardware.')),
    name: v.pipe(v.string(), v.description('Human readable name for this kind of hardware.')),
    units: v.pipe(
      v.array(HardwareUnitSchema),
      v.description('Each physical piece of this hardware that was found.'),
    ),
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('How many units were found.')),
    unlimited: v.pipe(
      v.boolean(),
      v.description('Whether this hardware can run more inference processes than there are units.'),
    ),
  }),
  v.description('A kind of detection hardware, and every unit of it that was found.'),
)

export type DetectionHardware = v.InferOutput<typeof DetectionHardwareSchema>

export const EventCreateResponseSchema = v.object({
  success: v.boolean(),
  message: v.string(),
  event_id: v.string(),
})

export type EventCreateResponse = v.InferOutput<typeof EventCreateResponseSchema>

export const EventMultiDeleteResponseSchema = v.object({
  success: v.boolean(),
  deleted_events: v.array(v.string()),
  not_found_events: v.array(v.string()),
})

export type EventMultiDeleteResponse = v.InferOutput<typeof EventMultiDeleteResponseSchema>

export const EventResponseSchema = v.object({
  id: v.string(),
  label: v.string(),
  sub_label: v.union([v.string(), v.null()]),
  camera: v.string(),
  start_time: v.number(),
  end_time: v.union([v.number(), v.null()]),
  false_positive: v.union([v.boolean(), v.null()]),
  zones: v.array(v.string()),
  thumbnail: v.union([v.string(), v.null()]),
  has_clip: v.boolean(),
  has_snapshot: v.boolean(),
  plus_id: v.union([v.string(), v.null()]),
  model_hash: v.union([v.string(), v.null()]),
  detector_type: v.union([v.string(), v.null()]),
  model_type: v.union([v.string(), v.null()]),
  data: v.any(),
})

export type EventResponse = v.InferOutput<typeof EventResponseSchema>

export const EventUploadPlusResponseSchema = v.object({ success: v.boolean(), plus_id: v.string() })

export type EventUploadPlusResponse = v.InferOutput<typeof EventUploadPlusResponseSchema>

export const EventsAttributesBodySchema = v.partial(v.object({ attributes: v.array(v.string()) }))

export type EventsAttributesBody = v.InferOutput<typeof EventsAttributesBodySchema>

export const EventsCreateBodySchema = v.object({
  sub_label: v.optional(v.union([v.string(), v.null()])),
  score: v.optional(v.union([v.number(), v.null()]), 0),
  duration: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 30),
  include_recording: v.optional(v.union([v.boolean(), v.null()]), true),
  draw: v.optional(v.union([v.any(), v.null()]), {}),
  pre_capture: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
})

export type EventsCreateBody = v.InferOutput<typeof EventsCreateBodySchema>

export const EventsDeleteBodySchema = v.object({ event_ids: v.array(v.string()) })

export type EventsDeleteBody = v.InferOutput<typeof EventsDeleteBodySchema>

export const EventsDescriptionBodySchema = v.object({
  description: v.union([v.string(), v.null()]),
})

export type EventsDescriptionBody = v.InferOutput<typeof EventsDescriptionBodySchema>

export const EventsEndBodySchema = v.partial(
  v.object({ end_time: v.union([v.number(), v.null()]) }),
)

export type EventsEndBody = v.InferOutput<typeof EventsEndBodySchema>

export const EventsLPRBodySchema = v.object({
  recognizedLicensePlate: v.pipe(v.string(), v.maxCodePoints(100)),
  recognizedLicensePlateScore: v.optional(
    v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
  ),
})

export type EventsLPRBody = v.InferOutput<typeof EventsLPRBodySchema>

export const EventsSubLabelBodySchema = v.object({
  subLabel: v.pipe(v.string(), v.maxCodePoints(100)),
  subLabelScore: v.optional(v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()])),
  camera: v.optional(v.union([v.string(), v.null()])),
})

export type EventsSubLabelBody = v.InferOutput<typeof EventsSubLabelBodySchema>

export const ExportBulkDeleteBodySchema = v.pipe(
  v.object({ ids: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)) }),
  v.description('Request body for bulk deleting exports.'),
)

export type ExportBulkDeleteBody = v.InferOutput<typeof ExportBulkDeleteBodySchema>

export const ExportBulkReassignBodySchema = v.pipe(
  v.object({
    ids: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
    export_case_id: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(30)), v.null()]),
        v.description('Case ID to assign to, or null to unassign from current case'),
      ),
    ),
  }),
  v.description('Request body for bulk reassigning exports to a case.'),
)

export type ExportBulkReassignBody = v.InferOutput<typeof ExportBulkReassignBodySchema>

export const ExportCaseCreateBodySchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Friendly name of the export case'),
    ),
    description: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional description of the export case'),
      ),
    ),
  }),
  v.description('Request body for creating a new export case.'),
)

export type ExportCaseCreateBody = v.InferOutput<typeof ExportCaseCreateBodySchema>

export const ExportCaseModelSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the export case')),
    name: v.pipe(v.string(), v.description('Friendly name of the export case')),
    description: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional description of the export case'),
      ),
    ),
    created_at: v.pipe(
      v.number(),
      v.description('Unix timestamp when the export case was created'),
    ),
    updated_at: v.pipe(
      v.number(),
      v.description('Unix timestamp when the export case was last updated'),
    ),
  }),
  v.description('Model representing a single export case.'),
)

export type ExportCaseModel = v.InferOutput<typeof ExportCaseModelSchema>

export const ExportCaseUpdateBodySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
        v.description('Updated friendly name of the export case'),
      ),
      description: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Updated description of the export case'),
      ),
    }),
  ),
  v.description('Request body for updating an existing export case.'),
)

export type ExportCaseUpdateBody = v.InferOutput<typeof ExportCaseUpdateBodySchema>

export const ExportJobModelSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the export job')),
    job_type: v.pipe(v.string(), v.description('Job type')),
    status: v.pipe(v.string(), v.description('Current job status')),
    camera: v.pipe(v.string(), v.description('Camera associated with this export job')),
    name: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Friendly name for the export')),
    ),
    export_case_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('ID of the export case this export belongs to'),
      ),
    ),
    request_start_time: v.pipe(v.number(), v.description('Requested export start time')),
    request_end_time: v.pipe(v.number(), v.description('Requested export end time')),
    start_time: v.optional(
      v.pipe(
        v.union([v.number(), v.null()]),
        v.description('Unix timestamp when execution started'),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.union([v.number(), v.null()]),
        v.description('Unix timestamp when execution completed'),
      ),
    ),
    error_message: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Error message for failed jobs')),
    ),
    results: v.optional(
      v.pipe(v.union([v.any(), v.null()]), v.description('Result metadata for completed jobs')),
    ),
    current_step: v.pipe(
      v.optional(v.string(), 'queued'),
      v.description(
        'Current execution step (queued, preparing, encoding, encoding_retry, finalizing)',
      ),
    ),
    progress_percent: v.pipe(
      v.optional(v.number(), 0),
      v.description('Progress percentage of the current step (0.0 - 100.0)'),
    ),
  }),
  v.description('Model representing a queued or running export job.'),
)

export type ExportJobModel = v.InferOutput<typeof ExportJobModelSchema>

export const ExportModelSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the export')),
    camera: v.pipe(v.string(), v.description('Camera name associated with this export')),
    name: v.pipe(v.string(), v.description('Friendly name of the export')),
    date: v.pipe(v.number(), v.description('Unix timestamp when the export was created')),
    video_path: v.pipe(v.string(), v.description('File path to the exported video')),
    thumb_path: v.pipe(v.string(), v.description('File path to the export thumbnail')),
    in_progress: v.pipe(
      v.boolean(),
      v.description('Whether the export is currently being processed'),
    ),
    export_case_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('ID of the export case this export belongs to'),
      ),
    ),
  }),
  v.description('Model representing a single export.'),
)

export type ExportModel = v.InferOutput<typeof ExportModelSchema>

export const PlaybackSourceEnumSchema = v.picklist(['recordings', 'preview'])

export type PlaybackSourceEnum = v.InferOutput<typeof PlaybackSourceEnumSchema>

export const ExportRecordingsBodySchema = v.object({
  source: v.optional(PlaybackSourceEnumSchema, 'recordings'),
  name: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()])),
  image_path: v.optional(v.string()),
  export_case_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(30)), v.null()]),
      v.description('ID of the export case to assign this export to'),
    ),
  ),
  chapters: v.optional(
    v.pipe(
      v.union([ChaptersEnumSchema, v.null()]),
      v.description(
        "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
      ),
    ),
  ),
  stream: v.pipe(
    v.optional(ExportStreamEnumSchema, 'auto'),
    v.description(
      "Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.",
    ),
  ),
})

export type ExportRecordingsBody = v.InferOutput<typeof ExportRecordingsBodySchema>

export const ExportRecordingsCustomBodySchema = v.object({
  source: v.optional(PlaybackSourceEnumSchema, 'recordings'),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
  image_path: v.optional(v.string()),
  export_case_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(30)), v.null()]),
      v.description('ID of the export case to assign this export to'),
    ),
  ),
  ffmpeg_input_args: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
      ),
    ),
  ),
  ffmpeg_output_args: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
      ),
    ),
  ),
  cpu_fallback: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, retry export without hardware acceleration if the initial export fails.',
    ),
  ),
})

export type ExportRecordingsCustomBody = v.InferOutput<typeof ExportRecordingsCustomBodySchema>

export const ExportRenameBodySchema = v.object({ name: v.pipe(v.string(), v.maxCodePoints(256)) })

export type ExportRenameBody = v.InferOutput<typeof ExportRenameBodySchema>

export const ExtensionSchema = v.picklist(['webp', 'png', 'jpg', 'jpeg'])

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const FaceRecognitionResponseSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('Whether the face recognition was successful')),
    score: v.optional(
      v.pipe(
        v.union([v.number(), v.null()]),
        v.description('Confidence score of the recognition (0-1)'),
      ),
    ),
    face_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The recognized face name if successful'),
      ),
    ),
  }),
  v.description(
    'Response model for face recognition endpoint.\n\nReturns the result of attempting to recognize a face from an uploaded image.',
  ),
)

export type FaceRecognitionResponse = v.InferOutput<typeof FaceRecognitionResponseSchema>

export const FacesResponseSchema = v.pipe(
  v.record(v.string(), v.array(v.string())),
  v.description(
    'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
  ),
)

export type FacesResponse = v.InferOutput<typeof FacesResponseSchema>

export const GenAIProviderEnumSchema = v.picklist([
  'openai',
  'azure_openai',
  'gemini',
  'ollama',
  'llamacpp',
])

export type GenAIProviderEnum = v.InferOutput<typeof GenAIProviderEnumSchema>

export const GenAIProbeBodySchema = v.object({
  provider: GenAIProviderEnumSchema,
  name: v.optional(v.union([v.string(), v.null()])),
  api_key: v.optional(v.union([v.string(), v.null()])),
  base_url: v.optional(v.union([v.string(), v.null()])),
  provider_options: v.optional(v.any()),
})

export type GenAIProbeBody = v.InferOutput<typeof GenAIProbeBodySchema>

export const GenerateObjectExamplesBodySchema = v.object({
  model_name: v.pipe(v.string(), v.description('Name of the classification model')),
  label: v.pipe(
    v.string(),
    v.description("Object label to collect examples for (e.g., 'person', 'car')"),
  ),
})

export type GenerateObjectExamplesBody = v.InferOutput<typeof GenerateObjectExamplesBodySchema>

export const GenerateStateExamplesBodySchema = v.object({
  model_name: v.pipe(v.string(), v.description('Name of the classification model')),
  cameras: v.pipe(
    v.record(v.string(), v.tuple([v.number(), v.number(), v.number(), v.number()])),
    v.description(
      'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
    ),
  ),
})

export type GenerateStateExamplesBody = v.InferOutput<typeof GenerateStateExamplesBodySchema>

export const GenericResponseSchema = v.object({ success: v.boolean(), message: v.string() })

export type GenericResponse = v.InferOutput<typeof GenericResponseSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
  input: v.optional(v.any()),
  ctx: v.optional(v.object({})),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const HwaccelFamilySchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Stable identifier for this kind of hardware decoding.')),
    presets: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
      ),
    ),
  }),
  v.description('A kind of hardware decoding, and the presets that drive it.'),
)

export type HwaccelFamily = v.InferOutput<typeof HwaccelFamilySchema>

export const HwaccelRecommendationSchema = v.pipe(
  v.object({
    recommended: v.pipe(
      v.string(),
      v.description(
        'Key of the family that fits this system best, or an empty string when none does.',
      ),
    ),
    available: v.optional(
      v.pipe(
        v.array(HwaccelFamilySchema),
        v.description("Every family this system's hardware can use, best first."),
      ),
    ),
  }),
  v.description('The hardware decoding this system can do.'),
)

export type HwaccelRecommendation = v.InferOutput<typeof HwaccelRecommendationSchema>

export const Last24HoursReviewSchema = v.object({
  reviewed_alert: v.pipe(v.number(), v.integer()),
  reviewed_detection: v.pipe(v.number(), v.integer()),
  total_alert: v.pipe(v.number(), v.integer()),
  total_detection: v.pipe(v.number(), v.integer()),
})

export type Last24HoursReview = v.InferOutput<typeof Last24HoursReviewSchema>

export const MediaSyncBodySchema = v.object({
  dry_run: v.pipe(
    v.optional(v.boolean(), true),
    v.description('If True, only report orphans without deleting them'),
  ),
  media_types: v.pipe(
    v.optional(v.array(v.string()), ['all']),
    v.description(
      "Types of media to sync: 'all', 'event_snapshots', 'event_thumbnails', 'review_thumbnails', 'previews', 'exports', 'recordings'",
    ),
  ),
  force: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If True, bypass safety threshold checks'),
  ),
  verbose: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If True, write full orphan file list to disk'),
  ),
})

export type MediaSyncBody = v.InferOutput<typeof MediaSyncBodySchema>

export const MotionSearchMetricsResponseSchema = v.pipe(
  v.object({
    segments_scanned: v.optional(v.pipe(v.number(), v.integer()), 0),
    segments_processed: v.optional(v.pipe(v.number(), v.integer()), 0),
    metadata_inactive_segments: v.optional(v.pipe(v.number(), v.integer()), 0),
    heatmap_roi_skip_segments: v.optional(v.pipe(v.number(), v.integer()), 0),
    fallback_full_range_segments: v.optional(v.pipe(v.number(), v.integer()), 0),
    frames_decoded: v.optional(v.pipe(v.number(), v.integer()), 0),
    wall_time_seconds: v.optional(v.number(), 0),
    segments_with_errors: v.optional(v.pipe(v.number(), v.integer()), 0),
  }),
  v.description('Metrics collected during motion search execution.'),
)

export type MotionSearchMetricsResponse = v.InferOutput<typeof MotionSearchMetricsResponseSchema>

export const MotionSearchRequestSchema = v.pipe(
  v.object({
    start_time: v.pipe(v.number(), v.description('Start timestamp for the search range')),
    end_time: v.pipe(v.number(), v.description('End timestamp for the search range')),
    polygon_points: v.pipe(
      v.array(v.array(v.number())),
      v.description('List of [x, y] normalized coordinates (0-1) defining the ROI polygon'),
    ),
    threshold: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 30),
      v.description('Pixel difference threshold (1-255)'),
    ),
    min_area: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(0.1), v.maxValue(100)), 5),
      v.description('Minimum change area as a percentage of the ROI'),
    ),
    parallel: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Enable parallel scanning across segments'),
    ),
    max_results: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
      v.description('Maximum number of search results to return'),
    ),
  }),
  v.description('Request body for motion search.'),
)

export type MotionSearchRequest = v.InferOutput<typeof MotionSearchRequestSchema>

export const MotionSearchResultSchema = v.pipe(
  v.object({
    timestamp: v.pipe(v.number(), v.description('Timestamp where change was detected')),
    change_percentage: v.pipe(v.number(), v.description('Percentage of ROI area that changed')),
  }),
  v.description('A single search result with timestamp and change info.'),
)

export type MotionSearchResult = v.InferOutput<typeof MotionSearchResultSchema>

export const MotionSearchStartResponseSchema = v.pipe(
  v.object({ success: v.boolean(), message: v.string(), job_id: v.string() }),
  v.description('Response when motion search job starts.'),
)

export type MotionSearchStartResponse = v.InferOutput<typeof MotionSearchStartResponseSchema>

export const MotionSearchStatusResponseSchema = v.pipe(
  v.object({
    success: v.boolean(),
    message: v.string(),
    status: v.string(),
    results: v.optional(v.union([v.array(MotionSearchResultSchema), v.null()])),
    total_frames_processed: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    error_message: v.optional(v.union([v.string(), v.null()])),
    metrics: v.optional(v.union([MotionSearchMetricsResponseSchema, v.null()])),
    scanning_timestamp: v.optional(v.union([v.number(), v.null()])),
    progress: v.optional(v.union([v.number(), v.null()])),
  }),
  v.description('Response containing job status and results.'),
)

export type MotionSearchStatusResponse = v.InferOutput<typeof MotionSearchStatusResponseSchema>

export const PreviewModelSchema = v.pipe(
  v.object({
    camera: v.pipe(v.string(), v.description('Camera name for this preview')),
    src: v.pipe(v.string(), v.description('Path to the preview video file')),
    type: v.pipe(v.string(), v.description('MIME type of the preview video (video/mp4)')),
    start: v.pipe(v.number(), v.description('Unix timestamp when the preview starts')),
    end: v.pipe(v.number(), v.description('Unix timestamp when the preview ends')),
  }),
  v.description('Model representing a single preview clip.'),
)

export type PreviewModel = v.InferOutput<typeof PreviewModelSchema>

export const RegenerateDescriptionEnumSchema = v.picklist(['thumbnails', 'snapshot'])

export type RegenerateDescriptionEnum = v.InferOutput<typeof RegenerateDescriptionEnumSchema>

export const RenameFaceBodySchema = v.object({
  new_name: v.pipe(v.string(), v.description('New name for the face')),
})

export type RenameFaceBody = v.InferOutput<typeof RenameFaceBodySchema>

export const ReviewActivityMotionResponseSchema = v.object({
  start_time: v.pipe(v.number(), v.integer()),
  motion: v.number(),
  camera: v.string(),
})

export type ReviewActivityMotionResponse = v.InferOutput<typeof ReviewActivityMotionResponseSchema>

export const ReviewModifyMultipleBodySchema = v.object({
  ids: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
  reviewed: v.optional(v.boolean(), true),
})

export type ReviewModifyMultipleBody = v.InferOutput<typeof ReviewModifyMultipleBodySchema>

export const SeverityEnumSchema = v.picklist(['alert', 'detection'])

export type SeverityEnum = v.InferOutput<typeof SeverityEnumSchema>

export const ReviewSegmentResponseSchema = v.object({
  id: v.string(),
  camera: v.string(),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  has_been_reviewed: v.boolean(),
  severity: SeverityEnumSchema,
  thumb_path: v.string(),
  data: v.any(),
})

export type ReviewSegmentResponse = v.InferOutput<typeof ReviewSegmentResponseSchema>

export const ReviewSummaryResponseSchema = v.object({
  last24Hours: Last24HoursReviewSchema,
  root: v.record(v.string(), DayReviewSchema),
})

export type ReviewSummaryResponse = v.InferOutput<typeof ReviewSummaryResponseSchema>

export const StartExportResponseSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('Whether the export was started successfully')),
    message: v.pipe(v.string(), v.description('Status or error message')),
    export_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The export ID if successfully started'),
      ),
    ),
    status: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Queue status for the export job')),
    ),
  }),
  v.description('Response model for starting an export.'),
)

export type StartExportResponse = v.InferOutput<typeof StartExportResponseSchema>

export const SubmitPlusBodySchema = v.object({
  include_annotation: v.optional(v.pipe(v.number(), v.integer()), 1),
})

export type SubmitPlusBody = v.InferOutput<typeof SubmitPlusBodySchema>

export const ToolExecuteRequestSchema = v.pipe(
  v.object({ tool_name: v.string(), arguments: v.any() }),
  v.description('Request model for tool execution.'),
)

export type ToolExecuteRequest = v.InferOutput<typeof ToolExecuteRequestSchema>

export const TriggerTypeSchema = v.picklist(['thumbnail', 'description'])

export type TriggerType = v.InferOutput<typeof TriggerTypeSchema>

export const TriggerEmbeddingBodySchema = v.object({
  type: TriggerTypeSchema,
  data: v.string(),
  threshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.5),
})

export type TriggerEmbeddingBody = v.InferOutput<typeof TriggerEmbeddingBodySchema>

export const VLMMonitorRequestSchema = v.pipe(
  v.object({
    camera: v.string(),
    condition: v.string(),
    max_duration_minutes: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1440)),
      60,
    ),
    labels: v.optional(v.array(v.string()), []),
    zones: v.optional(v.array(v.string()), []),
  }),
  v.description('Request model for starting a VLM watch job.'),
)

export type VLMMonitorRequest = v.InferOutput<typeof VLMMonitorRequestSchema>

export const VodStreamPreferenceSchema = v.pipe(
  v.picklist(['main', 'sub']),
  v.description(
    'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
  ),
)

export type VodStreamPreference = v.InferOutput<typeof VodStreamPreferenceSchema>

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

export const getAnalyticsPreviewHandler = defineHandler({ response: v.any() })

export const getAuthFirstTimeLoginHandler = defineHandler({ response: v.any() })

export const getAuthHandler = defineHandler({ response: v.any() })

export const getProfileHandler = defineHandler({ response: v.any() })

export const getProfileActiveHandler = defineHandler({ response: v.any() })

export const getLogoutHandler = defineHandler({ response: v.any() })

export const postLoginHandler = defineHandler({ json: AppPostLoginBodySchema, response: v.any() })

export const getUsersHandler = defineHandler({ response: v.any() })

export const postUsersHandler = defineHandler({ json: AppPostUsersBodySchema, response: v.any() })

export const deleteUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: v.any(),
})

export const putUsersUsernamePasswordHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: AppPutPasswordBodySchema,
  response: v.any(),
})

export const putUsersUsernameRoleHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: AppPutRoleBodySchema,
  response: v.any(),
})

export const getGo2rtcStreamsHandler = defineHandler({ response: v.any() })

export const getGo2rtcStreamsStreamNameHandler = defineHandler({
  param: v.object({
    stream_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  response: v.any(),
})

export const putGo2rtcStreamsStreamNameHandler = defineHandler({
  param: v.object({ stream_name: v.string() }),
  query: v.object({ src: v.optional(v.string(), '') }),
  response: v.any(),
})

export const deleteGo2rtcStreamsStreamNameHandler = defineHandler({
  param: v.object({ stream_name: v.string() }),
  response: v.any(),
})

export const getGo2rtcStreamsStreamNameBitrateHandler = defineHandler({
  param: v.object({ stream_name: v.string() }),
  response: v.any(),
})

export const getFfprobeHandler = defineHandler({
  query: v.object({
    paths: v.optional(v.string(), ''),
    detailed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const getFfprobeSnapshotHandler = defineHandler({
  query: v.object({
    url: v.optional(v.string(), ''),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.any(),
})

export const getKeyframeAnalysisHandler = defineHandler({
  query: v.object({ camera: v.optional(v.string(), '') }),
  response: v.any(),
})

export const getReolinkDetectHandler = defineHandler({
  query: v.object({
    host: v.optional(v.string(), ''),
    username: v.optional(v.string(), ''),
    password: v.optional(v.string(), ''),
  }),
  response: v.any(),
})

export const getOnvifProbeHandler = defineHandler({
  query: v.object({
    host: v.optional(v.string()),
    port: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '80',
      ),
      v.metadata({ default: 80 }),
    ),
    username: v.optional(v.string(), ''),
    password: v.optional(v.string(), ''),
    test: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    auth_type: v.optional(v.string(), 'basic'),
  }),
  response: v.any(),
})

export const deleteCamerasCameraNameHandler = defineHandler({
  param: v.object({ camera_name: v.string() }),
  query: v.object({
    delete_exports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const putCameraCameraNameSetFeatureSubCommandHandler = defineHandler({
  param: v.object({
    camera_name: v.string(),
    feature: v.string(),
    sub_command: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  json: CameraSetBodySchema,
  response: v.any(),
})

export const putCameraCameraNameSetFeatureHandler = defineHandler({
  param: v.object({ camera_name: v.string(), feature: v.string() }),
  query: v.partial(
    v.object({
      sub_command: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    }),
  ),
  json: CameraSetBodySchema,
  response: v.any(),
})

export const getChatToolsHandler = defineHandler({ response: v.any() })

export const postChatExecuteHandler = defineHandler({
  json: ToolExecuteRequestSchema,
  response: v.any(),
})

export const postChatCompletionHandler = defineHandler({
  json: ChatCompletionRequestSchema,
  response: v.any(),
})

export const getVlmMonitorHandler = defineHandler({ response: v.any() })

export const postVlmMonitorHandler = defineHandler({
  json: VLMMonitorRequestSchema,
  response: v.any(),
})

export const deleteVlmMonitorHandler = defineHandler({ response: v.any() })

export const getFacesHandler = defineHandler({ response: FacesResponseSchema })

export const postFacesReprocessHandler = defineHandler({ json: v.any(), response: v.any() })

export const postFacesTrainNameClassifyHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.any(),
  response: GenericResponseSchema,
})

export const postFacesNameCreateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: GenericResponseSchema,
})

export const postFacesNameRegisterHandler = defineHandler({
  param: v.object({ name: v.string() }),
  form: BodyRegisterFaceFacesNameRegisterPostSchema,
  response: GenericResponseSchema,
})

export const postFacesRecognizeHandler = defineHandler({
  form: BodyRecognizeFaceFacesRecognizePostSchema,
  response: FaceRecognitionResponseSchema,
})

export const postFacesNameReclassifyHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.any(),
  response: GenericResponseSchema,
})

export const postFacesNameDeleteHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DeleteFaceImagesBodySchema,
  response: GenericResponseSchema,
})

export const putFacesOldNameRenameHandler = defineHandler({
  param: v.object({ old_name: v.string() }),
  json: RenameFaceBodySchema,
  response: GenericResponseSchema,
})

export const putLprReprocessHandler = defineHandler({
  query: v.object({ event_id: v.string() }),
  response: v.any(),
})

export const putReindexHandler = defineHandler({ response: GenericResponseSchema })

export const putAudioTranscribeHandler = defineHandler({
  json: AudioTranscriptionBodySchema,
  response: GenericResponseSchema,
})

export const getClassificationNameDatasetHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.any(),
})

export const getClassificationAttributesHandler = defineHandler({
  query: v.object({
    object_type: v.optional(v.string()),
    group_by_model: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const getClassificationNameTrainHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.any(),
})

export const postClassificationNameTrainHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: GenericResponseSchema,
})

export const postClassificationNameDatasetCategoryDeleteHandler = defineHandler({
  param: v.object({ name: v.string(), category: v.string() }),
  json: v.any(),
  response: GenericResponseSchema,
})

export const postClassificationNameDatasetCategoryReclassifyHandler = defineHandler({
  param: v.object({ name: v.string(), category: v.string() }),
  json: v.any(),
  response: GenericResponseSchema,
})

export const putClassificationNameDatasetOldCategoryRenameHandler = defineHandler({
  param: v.object({ name: v.string(), old_category: v.string() }),
  json: v.any(),
  response: GenericResponseSchema,
})

export const postClassificationNameDatasetCategorizeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.any(),
  response: GenericResponseSchema,
})

export const postClassificationNameDatasetCategoryCreateHandler = defineHandler({
  param: v.object({ name: v.string(), category: v.string() }),
  response: GenericResponseSchema,
})

export const postClassificationNameTrainDeleteHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.any(),
  response: GenericResponseSchema,
})

export const postClassificationGenerateExamplesStateHandler = defineHandler({
  json: GenerateStateExamplesBodySchema,
  response: GenericResponseSchema,
})

export const postClassificationGenerateExamplesObjectHandler = defineHandler({
  json: GenerateObjectExamplesBodySchema,
  response: GenericResponseSchema,
})

export const deleteClassificationNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: GenericResponseSchema,
})

export const getReviewHandler = defineHandler({
  query: v.object({
    cameras: v.optional(v.string(), 'all'),
    labels: v.optional(v.string(), 'all'),
    zones: v.optional(v.string(), 'all'),
    reviewed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    severity: v.optional(SeverityEnumSchema),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    sort: v.optional(v.string()),
  }),
  response: v.array(ReviewSegmentResponseSchema),
})

export const getReviewSummaryHandler = defineHandler({
  query: v.object({
    cameras: v.optional(v.string(), 'all'),
    labels: v.optional(v.string(), 'all'),
    zones: v.optional(v.string(), 'all'),
    timezone: v.optional(v.string(), 'UTC'),
  }),
  response: ReviewSummaryResponseSchema,
})

export const getReviewActivityMotionHandler = defineHandler({
  query: v.object({
    cameras: v.optional(v.string(), 'all'),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    scale: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(ReviewActivityMotionResponseSchema),
})

export const getReviewEventEventIdHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  response: ReviewSegmentResponseSchema,
})

export const getReviewReviewIdHandler = defineHandler({
  param: v.object({ review_id: v.string() }),
  response: ReviewSegmentResponseSchema,
})

export const putReviewReviewIdRegenerateDescriptionHandler = defineHandler({
  param: v.object({ review_id: v.string() }),
  response: GenericResponseSchema,
})

export const deleteReviewReviewIdViewedHandler = defineHandler({
  param: v.object({ review_id: v.string() }),
  response: GenericResponseSchema,
})

export const postReviewSummarizeStartStartTsEndEndTsHandler = defineHandler({
  param: v.object({
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.any(),
})

export const getReviewReviewIdClipMp4Handler = defineHandler({
  param: v.object({ review_id: v.string() }),
  query: v.object({
    padding: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.description('Padding to apply to clip.'),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.any(),
})

export const getReviewEventIdPreviewHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  query: v.object({ format: v.optional(v.picklist(['gif', 'mp4']), 'gif') }),
  response: v.any(),
})

export const getReviewIdsHandler = defineHandler({
  query: v.object({ ids: v.string() }),
  response: v.array(ReviewSegmentResponseSchema),
})

export const postReviewsViewedHandler = defineHandler({
  json: ReviewModifyMultipleBodySchema,
  response: GenericResponseSchema,
})

export const postReviewsDeleteHandler = defineHandler({
  json: ReviewModifyMultipleBodySchema,
  response: GenericResponseSchema,
})

export const getHandler = defineHandler({})

export const getConfigSchemaJsonHandler = defineHandler({ response: v.any() })

export const getConfigHandler = defineHandler({ response: v.any() })

export const getConfigRawPathsHandler = defineHandler({ response: v.any() })

export const getConfigRawHandler = defineHandler({ response: v.any() })

export const postConfigSaveHandler = defineHandler({
  query: v.object({ save_option: v.string() }),
  response: v.any(),
})

export const putConfigSetHandler = defineHandler({
  json: AppConfigSetBodySchema,
  response: v.any(),
})

export const getVersionHandler = defineHandler({})

export const getStatsHandler = defineHandler({ response: v.any() })

export const getStatsHistoryHandler = defineHandler({
  query: v.partial(v.object({ keys: v.string() })),
  response: v.any(),
})

export const getMetricsHandler = defineHandler({ response: v.any() })

export const getGenaiModelsHandler = defineHandler({ response: v.any() })

export const getGenaiRolesHandler = defineHandler({ response: v.any() })

export const postGenaiProbeHandler = defineHandler({
  json: GenAIProbeBodySchema,
  response: v.any(),
})

export const getProfilesHandler = defineHandler({ response: v.any() })

export const getFfmpegPresetsHandler = defineHandler({ response: v.any() })

export const getVainfoHandler = defineHandler({ response: v.any() })

export const getNvinfoHandler = defineHandler({ response: v.any() })

export const getLogsServiceHandler = defineHandler({
  param: v.object({ service: v.picklist(['frigate', 'nginx', 'go2rtc']) }),
  query: v.object({
    download: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
    stream: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
      'false',
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    end: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
  }),
  response: v.any(),
})

export const postRestartHandler = defineHandler({ response: v.any() })

export const postMediaSyncHandler = defineHandler({ json: MediaSyncBodySchema, response: v.any() })

export const getMediaSyncCurrentHandler = defineHandler({ response: v.any() })

export const getMediaSyncStatusJobIdHandler = defineHandler({
  param: v.object({ job_id: v.string() }),
  response: v.any(),
})

export const getLabelsHandler = defineHandler({
  query: v.object({ camera: v.optional(v.string(), '') }),
  response: v.any(),
})

export const getSubLabelsHandler = defineHandler({
  query: v.partial(
    v.object({
      split_joined: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    }),
  ),
  response: v.any(),
})

export const getCategorizedObjectNamesHandler = defineHandler({
  query: v.partial(
    v.object({
      object_type: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    }),
  ),
  response: v.any(),
})

export const getAudioLabelsHandler = defineHandler({ response: v.any() })

export const getPlusModelsHandler = defineHandler({
  query: v.object({
    filterByCurrentModelDetector: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const postPlusValidateHandler = defineHandler({ response: v.any() })

export const getRecognizedLicensePlatesHandler = defineHandler({
  query: v.partial(
    v.object({
      split_joined: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    }),
  ),
  response: v.any(),
})

export const getTimelineHandler = defineHandler({
  query: v.object({
    camera: v.optional(v.string(), 'all'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    source_id: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
  }),
  response: v.any(),
})

export const getTimelineHourlyHandler = defineHandler({
  query: v.object({
    cameras: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    labels: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    after: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    timezone: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'UTC',
    ),
  }),
  response: v.any(),
})

export const getPreviewCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: v.object({
    camera_name: v.string(),
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.array(PreviewModelSchema),
})

export const getPreviewYearMonthDayHourCameraNameTzNameHandler = defineHandler({
  param: v.object({
    year_month: v.string(),
    day: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    hour: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    camera_name: v.string(),
    tz_name: v.string(),
  }),
  response: v.array(PreviewModelSchema),
})

export const getPreviewCameraNameStartStartTsEndEndTsFramesHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.array(v.string()),
})

export const getPreviewFileNameThumbnailWebpHandler = defineHandler({
  param: v.object({ file_name: v.string() }),
  response: v.any(),
})

export const getPreviewFileNameThumbnailJpgHandler = defineHandler({
  param: v.object({ file_name: v.string() }),
  response: v.any(),
})

export const getNotificationsPubkeyHandler = defineHandler({ response: v.any() })

export const postNotificationsRegisterHandler = defineHandler({ json: v.any(), response: v.any() })

export const getExportsHandler = defineHandler({
  query: v.object({
    export_case_id: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
    cameras: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    start_date: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
  }),
  response: v.array(ExportModelSchema),
})

export const postExportsBatchHandler = defineHandler({
  json: BatchExportBodySchema,
  response: BatchExportResponseSchema,
})

export const getExportsExportIdHandler = defineHandler({
  param: v.object({ export_id: v.string() }),
  response: ExportModelSchema,
})

export const postExportsDeleteHandler = defineHandler({
  json: ExportBulkDeleteBodySchema,
  response: GenericResponseSchema,
})

export const postExportsReassignHandler = defineHandler({
  json: ExportBulkReassignBodySchema,
  response: GenericResponseSchema,
})

export const getCasesHandler = defineHandler({ response: v.array(ExportCaseModelSchema) })

export const postCasesHandler = defineHandler({
  json: ExportCaseCreateBodySchema,
  response: ExportCaseModelSchema,
})

export const getCasesCaseIdHandler = defineHandler({
  param: v.object({ case_id: v.string() }),
  response: ExportCaseModelSchema,
})

export const deleteCasesCaseIdHandler = defineHandler({
  param: v.object({ case_id: v.string() }),
  query: v.object({
    delete_exports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: GenericResponseSchema,
})

export const patchCasesCaseIdHandler = defineHandler({
  param: v.object({ case_id: v.string() }),
  json: ExportCaseUpdateBodySchema,
  response: GenericResponseSchema,
})

export const getCasesCaseIdDownloadHandler = defineHandler({
  param: v.object({ case_id: v.string() }),
  response: v.any(),
})

export const getJobsExportHandler = defineHandler({ response: v.array(ExportJobModelSchema) })

export const getJobsExportExportIdHandler = defineHandler({
  param: v.object({ export_id: v.string() }),
  response: ExportJobModelSchema,
})

export const postExportCameraNameStartStartTimeEndEndTimeHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    start_time: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_time: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: ExportRecordingsBodySchema,
  response: StartExportResponseSchema,
})

export const patchExportEventIdRenameHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  json: ExportRenameBodySchema,
  response: GenericResponseSchema,
})

export const postExportCustomCameraNameStartStartTimeEndEndTimeHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    start_time: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_time: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: ExportRecordingsCustomBodySchema,
  response: StartExportResponseSchema,
})

export const getHardwareProbeHandler = defineHandler({
  query: v.object({
    refresh: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(DetectionHardwareSchema),
})

export const getHardwareHwaccelHandler = defineHandler({
  query: v.partial(
    v.object({
      detector: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      codecs: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    }),
  ),
  response: HwaccelRecommendationSchema,
})

export const getNoticesHandler = defineHandler({
  query: v.object({
    include_hidden: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const getNoticesStatsHandler = defineHandler({ response: v.any() })

export const getNoticesMutedChecksHandler = defineHandler({ response: v.any() })

export const deleteNoticesHiddenHandler = defineHandler({ response: v.any() })

export const postNoticesNoticeIdAcknowledgeHandler = defineHandler({
  param: v.object({ notice_id: v.string() }),
  response: v.any(),
})

export const postNoticesNoticeIdMuteHandler = defineHandler({
  param: v.object({ notice_id: v.string() }),
  response: v.any(),
})

export const deleteNoticesNoticeIdHiddenHandler = defineHandler({
  param: v.object({ notice_id: v.string() }),
  response: v.any(),
})

export const getEventsHandler = defineHandler({
  query: v.object({
    camera: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    cameras: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    label: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    labels: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    sub_label: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    sub_labels: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    attributes: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    zone: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    zones: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    after: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    time_range: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      '00:00,24:00',
    ),
    has_clip: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    has_snapshot: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    in_progress: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    include_thumbnails: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_score: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    max_score: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    min_speed: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    max_speed: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    recognized_license_plate: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    is_submitted: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    min_length: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    max_length: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    event_id: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
    sort: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
    timezone: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'UTC',
    ),
  }),
  response: v.array(EventResponseSchema),
})

export const getEventsExploreHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(EventResponseSchema),
})

export const getEventsSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
    event_id: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
    search_type: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'thumbnail',
    ),
    include_thumbnails: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    cameras: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    labels: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    sub_labels: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    attributes: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    zones: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    after: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    time_range: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      '00:00,24:00',
    ),
    has_clip: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    has_snapshot: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    is_submitted: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    timezone: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'UTC',
    ),
    min_score: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    max_score: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    min_speed: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    max_speed: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    recognized_license_plate: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
    sort: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
  }),
  response: v.any(),
})

export const getEventsSummaryHandler = defineHandler({
  query: v.object({
    timezone: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'UTC',
    ),
    has_clip: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    has_snapshot: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
  }),
  response: v.any(),
})

export const getEventsEventIdHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  response: EventResponseSchema,
})

export const deleteEventsEventIdHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  response: GenericResponseSchema,
})

export const postEventsEventIdPlusHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  json: SubmitPlusBodySchema,
  response: EventUploadPlusResponseSchema,
})

export const putEventsEventIdFalsePositiveHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  response: EventUploadPlusResponseSchema,
})

export const postEventsEventIdSubLabelHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  json: EventsSubLabelBodySchema,
  response: GenericResponseSchema,
})

export const postEventsEventIdRecognizedLicensePlateHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  json: EventsLPRBodySchema,
  response: GenericResponseSchema,
})

export const postEventsEventIdAttributesHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  json: EventsAttributesBodySchema,
  response: GenericResponseSchema,
})

export const postEventsEventIdDescriptionHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  json: EventsDescriptionBodySchema,
  response: GenericResponseSchema,
})

export const putEventsEventIdDescriptionRegenerateHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  query: v.object({
    source: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            RegenerateDescriptionEnumSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
      'thumbnails',
    ),
    force: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
      'false',
    ),
  }),
  response: GenericResponseSchema,
})

export const deleteEventsIndexHandler = defineHandler({
  json: EventsDeleteBodySchema,
  response: EventMultiDeleteResponseSchema,
})

export const postEventsCameraNameLabelCreateHandler = defineHandler({
  param: v.object({ camera_name: v.string(), label: v.string() }),
  json: v.optional(EventsCreateBodySchema, {
    score: 0,
    duration: 30,
    include_recording: true,
    draw: {},
  }),
  response: EventCreateResponseSchema,
})

export const putEventsEventIdEndHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  json: EventsEndBodySchema,
  response: GenericResponseSchema,
})

export const getEventsEventIdSnapshotJpgHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  query: v.object({
    download: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
      'false',
    ),
    timestamp: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    bbox: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    crop: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    quality: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
  }),
  response: v.any(),
})

export const getEventsEventIdThumbnailExtensionHandler = defineHandler({
  param: v.object({ event_id: v.string(), extension: ExtensionSchema }),
  query: v.object({
    max_cache_age: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2592000',
      ),
      v.description('Max cache age in seconds. Default 30 days in seconds.'),
      v.metadata({ default: 2592000 }),
    ),
    format: v.optional(v.picklist(['ios', 'android']), 'ios'),
  }),
  response: v.any(),
})

export const getEventsEventIdSnapshotCleanWebpHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  query: v.object({
    download: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const getEventsEventIdClipMp4Handler = defineHandler({
  param: v.object({ event_id: v.string() }),
  query: v.object({
    padding: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.description('Padding to apply to clip.'),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.any(),
})

export const getEventsEventIdPreviewGifHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  response: v.any(),
})

export const getEventIdsHandler = defineHandler({
  query: v.object({ ids: v.string() }),
  response: v.array(EventResponseSchema),
})

export const postDescriptionGenerateHandler = defineHandler({
  json: EventsDescriptionBodySchema,
  response: GenericResponseSchema,
})

export const postTriggerEmbeddingHandler = defineHandler({
  query: v.object({ camera_name: v.string(), name: v.string() }),
  json: TriggerEmbeddingBodySchema,
  response: v.any(),
})

export const putTriggerEmbeddingCameraNameNameHandler = defineHandler({
  param: v.object({ camera_name: v.string(), name: v.string() }),
  json: TriggerEmbeddingBodySchema,
  response: v.any(),
})

export const deleteTriggerEmbeddingCameraNameNameHandler = defineHandler({
  param: v.object({ camera_name: v.string(), name: v.string() }),
  response: v.any(),
})

export const getTriggersStatusCameraNameHandler = defineHandler({
  param: v.object({ camera_name: v.string() }),
  response: v.any(),
})

export const getCameraNameHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  query: v.object({
    fps: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '3',
      ),
      v.metadata({ default: 3 }),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '360',
      ),
      v.metadata({ default: 360 }),
    ),
    bbox: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    timestamp: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    zones: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    mask: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    motion: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    regions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
  }),
  response: v.any(),
})

export const getCameraNamePtzInfoHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  response: v.any(),
})

export const getCameraNameLatestExtensionHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    extension: ExtensionSchema,
  }),
  query: v.object({
    bbox: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    timestamp: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    zones: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    mask: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    motion: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    paths: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    regions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    quality: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
        '70',
      ),
      v.metadata({ default: 70 }),
    ),
    height: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
    store: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    ),
  }),
  response: v.any(),
})

export const getCameraNameRecordingsFrameTimeSnapshotFormatHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    frame_time: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    format: v.picklist(['png', 'jpg']),
  }),
  query: v.partial(
    v.object({
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.any(),
})

export const postCameraNamePlusFrameTimeHandler = defineHandler({
  param: v.object({ camera_name: v.string(), frame_time: v.string() }),
  response: v.any(),
})

export const getCameraNameStartStartTsEndEndTsClipMp4Handler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.any(),
})

export const getCameraNameGridJpgHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  query: v.object({
    color: v.optional(v.string(), 'green'),
    font_scale: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0.5',
      ),
      v.metadata({ default: 0.5 }),
    ),
  }),
  response: v.any(),
})

export const deleteCameraNameRegionGridHandler = defineHandler({
  param: v.object({ camera_name: v.string() }),
  response: v.any(),
})

export const getCameraNameStartStartTsEndEndTsPreviewGifHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.object({
    max_cache_age: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2592000',
      ),
      v.description('Max cache age in seconds. Default 30 days in seconds.'),
      v.metadata({ default: 2592000 }),
    ),
  }),
  response: v.any(),
})

export const getCameraNameStartStartTsEndEndTsPreviewMp4Handler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.object({
    max_cache_age: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '604800',
      ),
      v.description('Max cache age in seconds. Default 7 days in seconds.'),
      v.metadata({ default: 604800 }),
    ),
  }),
  response: v.any(),
})

export const getCameraNameLabelThumbnailJpgHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    label: v.string(),
  }),
  response: v.any(),
})

export const getCameraNameLabelBestJpgHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    label: v.string(),
  }),
  response: v.any(),
})

export const getCameraNameLabelClipMp4Handler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    label: v.string(),
  }),
  response: v.any(),
})

export const getCameraNameLabelSnapshotJpgHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    label: v.string(),
  }),
  response: v.any(),
})

export const postCameraNameSearchMotionHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  json: MotionSearchRequestSchema,
  response: MotionSearchStartResponseSchema,
})

export const getCameraNameSearchMotionJobIdHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    job_id: v.string(),
  }),
  response: MotionSearchStatusResponseSchema,
})

export const postCameraNameSearchMotionJobIdCancelHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    job_id: v.string(),
  }),
  response: v.any(),
})

export const getCameraNameRecordingsSummaryHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  query: v.object({ timezone: v.optional(v.string(), 'UTC') }),
  response: v.any(),
})

export const getCameraNameRecordingsCoverageHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  query: v.object({
    after: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    before: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    timelines: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const getCameraNameRecordingsHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  query: v.partial(
    v.object({
      after: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
      before: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      ),
    }),
  ),
  response: v.any(),
})

export const getVodCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.object({
    force_discontinuity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const getVodYearMonthDayHourCameraNameHandler = defineHandler({
  param: v.object({
    year_month: v.string(),
    day: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    hour: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
  }),
  response: v.any(),
})

export const getVodYearMonthDayHourCameraNameTzNameHandler = defineHandler({
  param: v.object({
    year_month: v.string(),
    day: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    hour: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    tz_name: v.string(),
  }),
  response: v.any(),
})

export const getVodEventEventIdHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  query: v.object({
    padding: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.description('Padding to apply to the vod.'),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.any(),
})

export const getVodClipCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.any(),
})

export const getVodCameraNameStreamStartStartTsEndEndTsHandler = defineHandler({
  param: v.object({
    camera_name: v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.null(),
      ),
    ]),
    stream: VodStreamPreferenceSchema,
    start_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_ts: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.object({
    force_discontinuity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.any(),
})

export const getRecordingsStorageHandler = defineHandler({ response: v.any() })

export const getRecordingsSummaryHandler = defineHandler({
  query: v.object({
    timezone: v.optional(v.string(), 'UTC'),
    cameras: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
  }),
  response: v.any(),
})

export const getRecordingsUnavailableHandler = defineHandler({
  query: v.object({
    cameras: v.optional(v.string(), 'all'),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    scale: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
  }),
  response: v.array(v.any()),
})

export const deleteRecordingsStartStartEndEndHandler = defineHandler({
  param: v.object({
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Start timestamp (unix)'),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('End timestamp (unix)'),
    ),
  }),
  query: v.object({
    keep: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
    cameras: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      'all',
    ),
  }),
  response: GenericResponseSchema,
})

export const postDebugReplayStartHandler = defineHandler({
  json: DebugReplayStartBodySchema,
  response: DebugReplayStartResponseSchema,
})

export const postDebugReplayStartFromExportHandler = defineHandler({
  json: DebugReplayStartFromExportBodySchema,
  response: DebugReplayStartResponseSchema,
})

export const getDebugReplayStatusHandler = defineHandler({
  response: DebugReplayStatusResponseSchema,
})

export const postDebugReplayStopHandler = defineHandler({ response: DebugReplayStopResponseSchema })
