import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AppConfigSetBodySchema = type({
  'requires_restart?': 'number.integer',
  'update_topic?': 'string | null',
  'config_data?': 'unknown | null',
  'skip_save?': 'boolean',
  'replace_paths?': 'string[]',
})

export type AppConfigSetBody = typeof AppConfigSetBodySchema.infer

export const AppPostLoginBodySchema = type({ user: 'string', password: 'string' })

export type AppPostLoginBody = typeof AppPostLoginBodySchema.infer

export const AppPostUsersBodySchema = type({
  username: 'string',
  password: 'string',
  'role?': 'string | null',
})

export type AppPostUsersBody = typeof AppPostUsersBodySchema.infer

export const AppPutPasswordBodySchema = type({
  password: 'string',
  'old_password?': 'string | null',
})

export type AppPutPasswordBody = typeof AppPutPasswordBodySchema.infer

export const AppPutRoleBodySchema = type({ role: 'string' })

export type AppPutRoleBody = typeof AppPutRoleBodySchema.infer

export const AudioTranscriptionBodySchema = type({
  event_id: type('string').describe('ID of the event to transcribe audio for'),
})

export type AudioTranscriptionBody = typeof AudioTranscriptionBodySchema.infer

export const BatchExportItemSchema = type({
  camera: 'string',
  start_time: 'number',
  end_time: 'number',
  'image_path?': type('string | null').describe(
    'Optional existing image to use as the export thumbnail',
  ),
  'friendly_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe('Optional friendly name for this specific export item'),
  'client_item_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Optional opaque client identifier echoed back in results'),
})

export type BatchExportItem = typeof BatchExportItemSchema.infer

export const ExportStreamEnumSchema = type("'auto' | 'main' | 'sub'").describe(
  'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
)

export type ExportStreamEnum = typeof ExportStreamEnumSchema.infer

export const BatchExportBodySchema = type({
  items: type(type(BatchExportItemSchema).array())
    .and(type('1 <= unknown[] <= 50'))
    .describe('List of export items. Each item has its own camera and time range.'),
  'export_case_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
    ),
  )
    .or('null')
    .describe(
      'Existing export case ID to assign all exports to. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
    ),
  'new_case_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Name of a new export case to create when export_case_id is omitted'),
  'new_case_description?': type('string | null').describe(
    'Optional description for a newly created export case',
  ),
  'stream?': ExportStreamEnumSchema.describe(
    "Which recorded stream every item in the batch is exported from. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the exports to that stream.",
  ),
})

export type BatchExportBody = typeof BatchExportBodySchema.infer

export const BatchExportResultModelSchema = type({
  camera: type('string').describe('Camera name for this export attempt'),
  'export_id?': type('string | null').describe(
    'The export ID when the export was successfully queued',
  ),
  success: type('boolean').describe('Whether the export was successfully queued'),
  'status?': type('string | null').describe('Queue status for this camera export'),
  'error?': type('string | null').describe('Validation or queueing error for this item, if any'),
  'item_index?': type('number.integer | null').describe(
    'Zero-based index of this result within the request items list',
  ),
  'client_item_id?': type('string | null').describe(
    'Opaque client-supplied item identifier echoed from the request',
  ),
}).describe('Per-item result for a batch export request.')

export type BatchExportResultModel = typeof BatchExportResultModelSchema.infer

export const BatchExportResponseSchema = type({
  'export_case_id?': type('string | null').describe('Export case ID associated with the batch'),
  export_ids: type('string[]').describe('Export IDs successfully queued'),
  results: type(BatchExportResultModelSchema).array().describe('Per-item batch export results'),
}).describe('Response model for starting an export batch.')

export type BatchExportResponse = typeof BatchExportResponseSchema.infer

export const BodyRecognizeFaceFacesRecognizePostSchema = type({ file: 'string' })

export type BodyRecognizeFaceFacesRecognizePost =
  typeof BodyRecognizeFaceFacesRecognizePostSchema.infer

export const BodyRegisterFaceFacesNameRegisterPostSchema = type({ file: 'string' })

export type BodyRegisterFaceFacesNameRegisterPost =
  typeof BodyRegisterFaceFacesNameRegisterPostSchema.infer

export const CameraSetBodySchema = type({
  value: type('string').describe('The value to set for the feature'),
})

export type CameraSetBody = typeof CameraSetBodySchema.infer

export const ChaptersEnumSchema = type("'none' | 'recording_segments' | 'review_items'")

export type ChaptersEnum = typeof ChaptersEnumSchema.infer

export const ChatMessageSchema = type({
  role: type('string').describe("Message role: 'user', 'assistant', 'system', or 'tool'"),
  'content?': type('unknown | null').describe(
    'Message content. Usually a string, but may be a multimodal content list (e.g. text + image_url) or null for assistant turns that only request tool calls.',
  ),
  'tool_call_id?': type('string | null').describe('For tool messages, the ID of the tool call'),
  'name?': type('string | null').describe('For tool messages, the tool name'),
  'tool_calls?': type('unknown[] | null').describe(
    "For assistant messages replayed from prior turns, the OpenAI-format tool calls the model previously requested. Replaying these verbatim keeps the conversation prefix byte-for-byte identical so the model server's prompt cache hits on follow-up turns.",
  ),
}).describe('A single message in a chat conversation.')

export type ChatMessage = typeof ChatMessageSchema.infer

export const ChatCompletionRequestSchema = type({
  messages: type(ChatMessageSchema).array().describe('List of messages in the conversation'),
  'max_tool_iterations?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Maximum number of tool call iterations (default: 5)',
  ),
  'stream?': type('boolean').describe(
    'If true, stream the final assistant response in the body as newline-delimited JSON.',
  ),
  'enable_thinking?': type('boolean | null').describe(
    'Per-request thinking toggle. None means use the provider default. Ignored by providers that do not expose a per-request thinking switch.',
  ),
  'tool_decisions?': type({ '[string]': "'approve' | 'reject'" }).describe(
    'Decisions for tool calls that paused for approval, keyed by tool call ID. Send these with the conversation chain returned alongside an approval request; rejected calls are reported to the model as declined instead of being executed.',
  ),
}).describe('Request for chat completion with tool calling.')

export type ChatCompletionRequest = typeof ChatCompletionRequestSchema.infer

export const DayReviewSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  reviewed_alert: 'number.integer',
  reviewed_detection: 'number.integer',
  total_alert: 'number.integer',
  total_detection: 'number.integer',
})

export type DayReview = typeof DayReviewSchema.infer

export const DebugReplayStartBodySchema = type({
  camera: 'string',
  start_time: 'number',
  end_time: 'number',
}).describe('Request body for starting a debug replay session.')

export type DebugReplayStartBody = typeof DebugReplayStartBodySchema.infer

export const DebugReplayStartFromExportBodySchema = type({ export_id: 'string' }).describe(
  'Request body for starting a debug replay session from an export.',
)

export type DebugReplayStartFromExportBody = typeof DebugReplayStartFromExportBodySchema.infer

export const DebugReplayStartResponseSchema = type({
  success: 'boolean',
  replay_camera: 'string',
  job_id: 'string',
}).describe('Response for starting a debug replay session.')

export type DebugReplayStartResponse = typeof DebugReplayStartResponseSchema.infer

export const DebugReplayStatusResponseSchema = type({
  active: 'boolean',
  'replay_camera?': 'string | null',
  'source_camera?': 'string | null',
  'start_time?': 'number | null',
  'end_time?': 'number | null',
  'live_ready?': 'boolean',
}).describe(
  'Response for debug replay status.\n\nReturns only session-presence fields. Startup progress and error\ndetails flow through the job_state WebSocket topic via the\ndebug_replay job (see frigate.jobs.debug_replay); the\nReplay page subscribes there with useJobStatus("debug_replay").',
)

export type DebugReplayStatusResponse = typeof DebugReplayStatusResponseSchema.infer

export const DebugReplayStopResponseSchema = type({ success: 'boolean' }).describe(
  'Response for stopping a debug replay session.',
)

export type DebugReplayStopResponse = typeof DebugReplayStopResponseSchema.infer

export const DeleteFaceImagesBodySchema = type({
  ids: type('string[]').describe('List of image filenames to delete from the face folder'),
})

export type DeleteFaceImagesBody = typeof DeleteFaceImagesBodySchema.infer

export const HardwareUnitSchema = type({
  device: type('string').describe(
    "The value to put in a model's devices list, for example 'edgetpu:pci:1'.",
  ),
  label: type('string').describe(
    "How to identify this unit among others of the same kind, for example 'PCIe 1'.",
  ),
}).describe('One physical piece of hardware.')

export type HardwareUnit = typeof HardwareUnitSchema.infer

export const DetectionHardwareSchema = type({
  key: type('string').describe('Stable identifier for this kind of hardware.'),
  detector: type('string').describe('The detector that drives this hardware.'),
  name: type('string').describe('Human readable name for this kind of hardware.'),
  units: type(HardwareUnitSchema)
    .array()
    .describe('Each physical piece of this hardware that was found.'),
  count: type('number.integer').describe('How many units were found.'),
  unlimited: type('boolean').describe(
    'Whether this hardware can run more inference processes than there are units.',
  ),
}).describe('A kind of detection hardware, and every unit of it that was found.')

export type DetectionHardware = typeof DetectionHardwareSchema.infer

export const EventCreateResponseSchema = type({
  success: 'boolean',
  message: 'string',
  event_id: 'string',
})

export type EventCreateResponse = typeof EventCreateResponseSchema.infer

export const EventMultiDeleteResponseSchema = type({
  success: 'boolean',
  deleted_events: 'string[]',
  not_found_events: 'string[]',
})

export type EventMultiDeleteResponse = typeof EventMultiDeleteResponseSchema.infer

export const EventResponseSchema = type({
  id: 'string',
  label: 'string',
  sub_label: 'string | null',
  camera: 'string',
  start_time: 'number',
  end_time: 'number | null',
  false_positive: 'boolean | null',
  zones: 'string[]',
  thumbnail: 'string | null',
  has_clip: 'boolean',
  has_snapshot: 'boolean',
  plus_id: 'string | null',
  model_hash: 'string | null',
  detector_type: 'string | null',
  model_type: 'string | null',
  data: 'unknown',
})

export type EventResponse = typeof EventResponseSchema.infer

export const EventUploadPlusResponseSchema = type({ success: 'boolean', plus_id: 'string' })

export type EventUploadPlusResponse = typeof EventUploadPlusResponseSchema.infer

export const EventsAttributesBodySchema = type({ 'attributes?': 'string[]' })

export type EventsAttributesBody = typeof EventsAttributesBodySchema.infer

export const EventsCreateBodySchema = type({
  'sub_label?': 'string | null',
  'score?': 'number | null',
  'duration?': 'number.integer | null',
  'include_recording?': 'boolean | null',
  'draw?': 'unknown | null',
  'pre_capture?': 'number.integer | null',
})

export type EventsCreateBody = typeof EventsCreateBodySchema.infer

export const EventsDeleteBodySchema = type({ event_ids: 'string[]' })

export type EventsDeleteBody = typeof EventsDeleteBodySchema.infer

export const EventsDescriptionBodySchema = type({ description: 'string | null' })

export type EventsDescriptionBody = typeof EventsDescriptionBodySchema.infer

export const EventsEndBodySchema = type({ 'end_time?': 'number | null' })

export type EventsEndBody = typeof EventsEndBodySchema.infer

export const EventsLPRBodySchema = type({
  recognizedLicensePlate: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'recognizedLicensePlateScore?': 'number > 0 & number <= 1 | null',
})

export type EventsLPRBody = typeof EventsLPRBodySchema.infer

export const EventsSubLabelBodySchema = type({
  subLabel: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'subLabelScore?': 'number > 0 & number <= 1 | null',
  'camera?': 'string | null',
})

export type EventsSubLabelBody = typeof EventsSubLabelBodySchema.infer

export const ExportBulkDeleteBodySchema = type({
  ids: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
}).describe('Request body for bulk deleting exports.')

export type ExportBulkDeleteBody = typeof ExportBulkDeleteBodySchema.infer

export const ExportBulkReassignBodySchema = type({
  ids: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'export_case_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
    ),
  )
    .or('null')
    .describe('Case ID to assign to, or null to unassign from current case'),
}).describe('Request body for bulk reassigning exports to a case.')

export type ExportBulkReassignBody = typeof ExportBulkReassignBodySchema.infer

export const ExportCaseCreateBodySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Friendly name of the export case'),
  'description?': type('string | null').describe('Optional description of the export case'),
}).describe('Request body for creating a new export case.')

export type ExportCaseCreateBody = typeof ExportCaseCreateBodySchema.infer

export const ExportCaseModelSchema = type({
  id: type('string').describe('Unique identifier for the export case'),
  name: type('string').describe('Friendly name of the export case'),
  'description?': type('string | null').describe('Optional description of the export case'),
  created_at: type('number').describe('Unix timestamp when the export case was created'),
  updated_at: type('number').describe('Unix timestamp when the export case was last updated'),
}).describe('Model representing a single export case.')

export type ExportCaseModel = typeof ExportCaseModelSchema.infer

export const ExportCaseUpdateBodySchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Updated friendly name of the export case'),
  'description?': type('string | null').describe('Updated description of the export case'),
}).describe('Request body for updating an existing export case.')

export type ExportCaseUpdateBody = typeof ExportCaseUpdateBodySchema.infer

export const ExportJobModelSchema = type({
  id: type('string').describe('Unique identifier for the export job'),
  job_type: type('string').describe('Job type'),
  status: type('string').describe('Current job status'),
  camera: type('string').describe('Camera associated with this export job'),
  'name?': type('string | null').describe('Friendly name for the export'),
  'export_case_id?': type('string | null').describe('ID of the export case this export belongs to'),
  request_start_time: type('number').describe('Requested export start time'),
  request_end_time: type('number').describe('Requested export end time'),
  'start_time?': type('number | null').describe('Unix timestamp when execution started'),
  'end_time?': type('number | null').describe('Unix timestamp when execution completed'),
  'error_message?': type('string | null').describe('Error message for failed jobs'),
  'results?': type('unknown | null').describe('Result metadata for completed jobs'),
  'current_step?': type('string').describe(
    'Current execution step (queued, preparing, encoding, encoding_retry, finalizing)',
  ),
  'progress_percent?': type('number').describe(
    'Progress percentage of the current step (0.0 - 100.0)',
  ),
}).describe('Model representing a queued or running export job.')

export type ExportJobModel = typeof ExportJobModelSchema.infer

export const ExportModelSchema = type({
  id: type('string').describe('Unique identifier for the export'),
  camera: type('string').describe('Camera name associated with this export'),
  name: type('string').describe('Friendly name of the export'),
  date: type('number').describe('Unix timestamp when the export was created'),
  video_path: type('string').describe('File path to the exported video'),
  thumb_path: type('string').describe('File path to the export thumbnail'),
  in_progress: type('boolean').describe('Whether the export is currently being processed'),
  'export_case_id?': type('string | null').describe('ID of the export case this export belongs to'),
}).describe('Model representing a single export.')

export type ExportModel = typeof ExportModelSchema.infer

export const PlaybackSourceEnumSchema = type("'recordings' | 'preview'")

export type PlaybackSourceEnum = typeof PlaybackSourceEnumSchema.infer

export const ExportRecordingsBodySchema = type({
  'source?': PlaybackSourceEnumSchema,
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'image_path?': 'string',
  'export_case_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
    ),
  )
    .or('null')
    .describe('ID of the export case to assign this export to'),
  'chapters?': type(ChaptersEnumSchema)
    .or('null')
    .describe(
      "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
    ),
  'stream?': ExportStreamEnumSchema.describe(
    "Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.",
  ),
})

export type ExportRecordingsBody = typeof ExportRecordingsBodySchema.infer

export const ExportRecordingsCustomBodySchema = type({
  'source?': PlaybackSourceEnumSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'image_path?': 'string',
  'export_case_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
    ),
  )
    .or('null')
    .describe('ID of the export case to assign this export to'),
  'ffmpeg_input_args?': type('string | null').describe(
    'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
  ),
  'ffmpeg_output_args?': type('string | null').describe(
    'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
  ),
  'cpu_fallback?': type('boolean').describe(
    'If true, retry export without hardware acceleration if the initial export fails.',
  ),
})

export type ExportRecordingsCustomBody = typeof ExportRecordingsCustomBodySchema.infer

export const ExportRenameBodySchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
})

export type ExportRenameBody = typeof ExportRenameBodySchema.infer

export const ExtensionSchema = type("'webp' | 'png' | 'jpg' | 'jpeg'")

export type Extension = typeof ExtensionSchema.infer

export const FaceRecognitionResponseSchema = type({
  success: type('boolean').describe('Whether the face recognition was successful'),
  'score?': type('number | null').describe('Confidence score of the recognition (0-1)'),
  'face_name?': type('string | null').describe('The recognized face name if successful'),
}).describe(
  'Response model for face recognition endpoint.\n\nReturns the result of attempting to recognize a face from an uploaded image.',
)

export type FaceRecognitionResponse = typeof FaceRecognitionResponseSchema.infer

export const FacesResponseSchema = type({ '[string]': 'string[]' }).describe(
  'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
)

export type FacesResponse = typeof FacesResponseSchema.infer

export const GenAIProviderEnumSchema = type(
  "'openai' | 'azure_openai' | 'gemini' | 'ollama' | 'llamacpp'",
)

export type GenAIProviderEnum = typeof GenAIProviderEnumSchema.infer

export const GenAIProbeBodySchema = type({
  provider: GenAIProviderEnumSchema,
  'name?': 'string | null',
  'api_key?': 'string | null',
  'base_url?': 'string | null',
  'provider_options?': 'unknown',
})

export type GenAIProbeBody = typeof GenAIProbeBodySchema.infer

export const GenerateObjectExamplesBodySchema = type({
  model_name: type('string').describe('Name of the classification model'),
  label: type('string').describe("Object label to collect examples for (e.g., 'person', 'car')"),
})

export type GenerateObjectExamplesBody = typeof GenerateObjectExamplesBodySchema.infer

export const GenerateStateExamplesBodySchema = type({
  model_name: type('string').describe('Name of the classification model'),
  cameras: type({ '[string]': type(['number', 'number', 'number', 'number']) }).describe(
    'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
  ),
})

export type GenerateStateExamplesBody = typeof GenerateStateExamplesBodySchema.infer

export const GenericResponseSchema = type({ success: 'boolean', message: 'string' })

export type GenericResponse = typeof GenericResponseSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
  'input?': 'unknown',
  'ctx?': type({}),
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const HwaccelFamilySchema = type({
  key: type('string').describe('Stable identifier for this kind of hardware decoding.'),
  presets: type({ '[string]': 'string' }).describe(
    "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
  ),
}).describe('A kind of hardware decoding, and the presets that drive it.')

export type HwaccelFamily = typeof HwaccelFamilySchema.infer

export const HwaccelRecommendationSchema = type({
  recommended: type('string').describe(
    'Key of the family that fits this system best, or an empty string when none does.',
  ),
  'available?': type(HwaccelFamilySchema)
    .array()
    .describe("Every family this system's hardware can use, best first."),
}).describe('The hardware decoding this system can do.')

export type HwaccelRecommendation = typeof HwaccelRecommendationSchema.infer

export const Last24HoursReviewSchema = type({
  reviewed_alert: 'number.integer',
  reviewed_detection: 'number.integer',
  total_alert: 'number.integer',
  total_detection: 'number.integer',
})

export type Last24HoursReview = typeof Last24HoursReviewSchema.infer

export const MediaSyncBodySchema = type({
  'dry_run?': type('boolean').describe('If True, only report orphans without deleting them'),
  'media_types?': type('string[]').describe(
    "Types of media to sync: 'all', 'event_snapshots', 'event_thumbnails', 'review_thumbnails', 'previews', 'exports', 'recordings'",
  ),
  'force?': type('boolean').describe('If True, bypass safety threshold checks'),
  'verbose?': type('boolean').describe('If True, write full orphan file list to disk'),
})

export type MediaSyncBody = typeof MediaSyncBodySchema.infer

export const MotionSearchMetricsResponseSchema = type({
  'segments_scanned?': 'number.integer',
  'segments_processed?': 'number.integer',
  'metadata_inactive_segments?': 'number.integer',
  'heatmap_roi_skip_segments?': 'number.integer',
  'fallback_full_range_segments?': 'number.integer',
  'frames_decoded?': 'number.integer',
  'wall_time_seconds?': 'number',
  'segments_with_errors?': 'number.integer',
}).describe('Metrics collected during motion search execution.')

export type MotionSearchMetricsResponse = typeof MotionSearchMetricsResponseSchema.infer

export const MotionSearchRequestSchema = type({
  start_time: type('number').describe('Start timestamp for the search range'),
  end_time: type('number').describe('End timestamp for the search range'),
  polygon_points: type('number[][]').describe(
    'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
  ),
  'threshold?': type('number.integer >= 1 & number.integer <= 255').describe(
    'Pixel difference threshold (1-255)',
  ),
  'min_area?': type('number >= 0.1 & number <= 100').describe(
    'Minimum change area as a percentage of the ROI',
  ),
  'parallel?': type('boolean').describe('Enable parallel scanning across segments'),
  'max_results?': type('number.integer >= 1 & number.integer <= 200').describe(
    'Maximum number of search results to return',
  ),
}).describe('Request body for motion search.')

export type MotionSearchRequest = typeof MotionSearchRequestSchema.infer

export const MotionSearchResultSchema = type({
  timestamp: type('number').describe('Timestamp where change was detected'),
  change_percentage: type('number').describe('Percentage of ROI area that changed'),
}).describe('A single search result with timestamp and change info.')

export type MotionSearchResult = typeof MotionSearchResultSchema.infer

export const MotionSearchStartResponseSchema = type({
  success: 'boolean',
  message: 'string',
  job_id: 'string',
}).describe('Response when motion search job starts.')

export type MotionSearchStartResponse = typeof MotionSearchStartResponseSchema.infer

export const MotionSearchStatusResponseSchema = type({
  success: 'boolean',
  message: 'string',
  status: 'string',
  'results?': type(type(MotionSearchResultSchema).array()).or('null'),
  'total_frames_processed?': 'number.integer | null',
  'error_message?': 'string | null',
  'metrics?': type(MotionSearchMetricsResponseSchema).or('null'),
  'scanning_timestamp?': 'number | null',
  'progress?': 'number | null',
}).describe('Response containing job status and results.')

export type MotionSearchStatusResponse = typeof MotionSearchStatusResponseSchema.infer

export const PreviewModelSchema = type({
  camera: type('string').describe('Camera name for this preview'),
  src: type('string').describe('Path to the preview video file'),
  type: type('string').describe('MIME type of the preview video (video/mp4)'),
  start: type('number').describe('Unix timestamp when the preview starts'),
  end: type('number').describe('Unix timestamp when the preview ends'),
}).describe('Model representing a single preview clip.')

export type PreviewModel = typeof PreviewModelSchema.infer

export const RegenerateDescriptionEnumSchema = type("'thumbnails' | 'snapshot'")

export type RegenerateDescriptionEnum = typeof RegenerateDescriptionEnumSchema.infer

export const RenameFaceBodySchema = type({
  new_name: type('string').describe('New name for the face'),
})

export type RenameFaceBody = typeof RenameFaceBodySchema.infer

export const ReviewActivityMotionResponseSchema = type({
  start_time: 'number.integer',
  motion: 'number',
  camera: 'string',
})

export type ReviewActivityMotionResponse = typeof ReviewActivityMotionResponseSchema.infer

export const ReviewModifyMultipleBodySchema = type({
  ids: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'reviewed?': 'boolean',
})

export type ReviewModifyMultipleBody = typeof ReviewModifyMultipleBodySchema.infer

export const SeverityEnumSchema = type("'alert' | 'detection'")

export type SeverityEnum = typeof SeverityEnumSchema.infer

export const ReviewSegmentResponseSchema = type({
  id: 'string',
  camera: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  has_been_reviewed: 'boolean',
  severity: SeverityEnumSchema,
  thumb_path: 'string',
  data: 'unknown',
})

export type ReviewSegmentResponse = typeof ReviewSegmentResponseSchema.infer

export const ReviewSummaryResponseSchema = type({
  last24Hours: Last24HoursReviewSchema,
  root: type({ '[string]': DayReviewSchema }),
})

export type ReviewSummaryResponse = typeof ReviewSummaryResponseSchema.infer

export const StartExportResponseSchema = type({
  success: type('boolean').describe('Whether the export was started successfully'),
  message: type('string').describe('Status or error message'),
  'export_id?': type('string | null').describe('The export ID if successfully started'),
  'status?': type('string | null').describe('Queue status for the export job'),
}).describe('Response model for starting an export.')

export type StartExportResponse = typeof StartExportResponseSchema.infer

export const SubmitPlusBodySchema = type({ 'include_annotation?': 'number.integer' })

export type SubmitPlusBody = typeof SubmitPlusBodySchema.infer

export const ToolExecuteRequestSchema = type({
  tool_name: 'string',
  arguments: 'unknown',
}).describe('Request model for tool execution.')

export type ToolExecuteRequest = typeof ToolExecuteRequestSchema.infer

export const TriggerTypeSchema = type("'thumbnail' | 'description'")

export type TriggerType = typeof TriggerTypeSchema.infer

export const TriggerEmbeddingBodySchema = type({
  type: TriggerTypeSchema,
  data: 'string',
  'threshold?': 'number >= 0 & number <= 1',
})

export type TriggerEmbeddingBody = typeof TriggerEmbeddingBodySchema.infer

export const VLMMonitorRequestSchema = type({
  camera: 'string',
  condition: 'string',
  'max_duration_minutes?': 'number.integer >= 1 & number.integer <= 1440',
  'labels?': 'string[]',
  'zones?': 'string[]',
}).describe('Request model for starting a VLM watch job.')

export type VLMMonitorRequest = typeof VLMMonitorRequestSchema.infer

export const VodStreamPreferenceSchema = type("'main' | 'sub'").describe(
  'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
)

export type VodStreamPreference = typeof VodStreamPreferenceSchema.infer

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
  response: { '~standard': type('unknown')['~standard'] },
})

export const getAuthFirstTimeLoginHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getAuthHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getProfileHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getProfileActiveHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getLogoutHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postLoginHandler = defineHandler({
  json: { '~standard': AppPostLoginBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getUsersHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postUsersHandler = defineHandler({
  json: { '~standard': AppPostUsersBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putUsersUsernamePasswordHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': AppPutPasswordBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putUsersUsernameRoleHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': AppPutRoleBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getGo2rtcStreamsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getGo2rtcStreamsStreamNameHandler = defineHandler({
  param: {
    '~standard': type({
      stream_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putGo2rtcStreamsStreamNameHandler = defineHandler({
  param: { '~standard': type({ stream_name: 'string' })['~standard'] },
  query: { '~standard': type({ 'src?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteGo2rtcStreamsStreamNameHandler = defineHandler({
  param: { '~standard': type({ stream_name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getGo2rtcStreamsStreamNameBitrateHandler = defineHandler({
  param: { '~standard': type({ stream_name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getFfprobeHandler = defineHandler({
  query: {
    '~standard': type({
      'paths?': 'string',
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getFfprobeSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'url?': 'string',
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getKeyframeAnalysisHandler = defineHandler({
  query: { '~standard': type({ 'camera?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getReolinkDetectHandler = defineHandler({
  query: {
    '~standard': type({ 'host?': 'string', 'username?': 'string', 'password?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getOnvifProbeHandler = defineHandler({
  query: {
    '~standard': type({
      'host?': 'string',
      'port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'username?': 'string',
      'password?': 'string',
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'auth_type?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteCamerasCameraNameHandler = defineHandler({
  param: { '~standard': type({ camera_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'delete_exports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putCameraCameraNameSetFeatureSubCommandHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: 'string',
      feature: 'string',
      sub_command: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  json: { '~standard': CameraSetBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putCameraCameraNameSetFeatureHandler = defineHandler({
  param: { '~standard': type({ camera_name: 'string', feature: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sub_command?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  json: { '~standard': CameraSetBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getChatToolsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postChatExecuteHandler = defineHandler({
  json: { '~standard': ToolExecuteRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postChatCompletionHandler = defineHandler({
  json: { '~standard': ChatCompletionRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVlmMonitorHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postVlmMonitorHandler = defineHandler({
  json: { '~standard': VLMMonitorRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteVlmMonitorHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getFacesHandler = defineHandler({
  response: { '~standard': FacesResponseSchema['~standard'] },
})

export const postFacesReprocessHandler = defineHandler({
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postFacesTrainNameClassifyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postFacesNameCreateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postFacesNameRegisterHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  form: { '~standard': BodyRegisterFaceFacesNameRegisterPostSchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postFacesRecognizeHandler = defineHandler({
  form: { '~standard': BodyRecognizeFaceFacesRecognizePostSchema['~standard'] },
  response: { '~standard': FaceRecognitionResponseSchema['~standard'] },
})

export const postFacesNameReclassifyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postFacesNameDeleteHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': DeleteFaceImagesBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const putFacesOldNameRenameHandler = defineHandler({
  param: { '~standard': type({ old_name: 'string' })['~standard'] },
  json: { '~standard': RenameFaceBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const putLprReprocessHandler = defineHandler({
  query: { '~standard': type({ event_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putReindexHandler = defineHandler({
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const putAudioTranscribeHandler = defineHandler({
  json: { '~standard': AudioTranscriptionBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getClassificationNameDatasetHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getClassificationAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      'object_type?': 'string',
      'group_by_model?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getClassificationNameTrainHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postClassificationNameTrainHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postClassificationNameDatasetCategoryDeleteHandler = defineHandler({
  param: { '~standard': type({ name: 'string', category: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postClassificationNameDatasetCategoryReclassifyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', category: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const putClassificationNameDatasetOldCategoryRenameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', old_category: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postClassificationNameDatasetCategorizeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postClassificationNameDatasetCategoryCreateHandler = defineHandler({
  param: { '~standard': type({ name: 'string', category: 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postClassificationNameTrainDeleteHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postClassificationGenerateExamplesStateHandler = defineHandler({
  json: { '~standard': GenerateStateExamplesBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postClassificationGenerateExamplesObjectHandler = defineHandler({
  json: { '~standard': GenerateObjectExamplesBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const deleteClassificationNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getReviewHandler = defineHandler({
  query: {
    '~standard': type({
      'cameras?': 'string',
      'labels?': 'string',
      'zones?': 'string',
      'reviewed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'severity?': SeverityEnumSchema,
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ReviewSegmentResponseSchema).array()['~standard'] },
})

export const getReviewSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'cameras?': 'string',
      'labels?': 'string',
      'zones?': 'string',
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReviewSummaryResponseSchema['~standard'] },
})

export const getReviewActivityMotionHandler = defineHandler({
  query: {
    '~standard': type({
      'cameras?': 'string',
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'scale?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(ReviewActivityMotionResponseSchema).array()['~standard'] },
})

export const getReviewEventEventIdHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  response: { '~standard': ReviewSegmentResponseSchema['~standard'] },
})

export const getReviewReviewIdHandler = defineHandler({
  param: { '~standard': type({ review_id: 'string' })['~standard'] },
  response: { '~standard': ReviewSegmentResponseSchema['~standard'] },
})

export const putReviewReviewIdRegenerateDescriptionHandler = defineHandler({
  param: { '~standard': type({ review_id: 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const deleteReviewReviewIdViewedHandler = defineHandler({
  param: { '~standard': type({ review_id: 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postReviewSummarizeStartStartTsEndEndTsHandler = defineHandler({
  param: {
    '~standard': type({
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getReviewReviewIdClipMp4Handler = defineHandler({
  param: { '~standard': type({ review_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'padding?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Padding to apply to clip.'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getReviewEventIdPreviewHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'gif' | 'mp4'" })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getReviewIdsHandler = defineHandler({
  query: { '~standard': type({ ids: 'string' })['~standard'] },
  response: { '~standard': type(ReviewSegmentResponseSchema).array()['~standard'] },
})

export const postReviewsViewedHandler = defineHandler({
  json: { '~standard': ReviewModifyMultipleBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postReviewsDeleteHandler = defineHandler({
  json: { '~standard': ReviewModifyMultipleBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getHandler = defineHandler({})

export const getConfigSchemaJsonHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getConfigHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getConfigRawPathsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getConfigRawHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postConfigSaveHandler = defineHandler({
  query: { '~standard': type({ save_option: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putConfigSetHandler = defineHandler({
  json: { '~standard': AppConfigSetBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVersionHandler = defineHandler({})

export const getStatsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getStatsHistoryHandler = defineHandler({
  query: { '~standard': type({ 'keys?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getMetricsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getGenaiModelsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getGenaiRolesHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postGenaiProbeHandler = defineHandler({
  json: { '~standard': GenAIProbeBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getProfilesHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getFfmpegPresetsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVainfoHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getNvinfoHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getLogsServiceHandler = defineHandler({
  param: { '~standard': type({ service: "'frigate' | 'nginx' | 'go2rtc'" })['~standard'] },
  query: {
    '~standard': type({
      'download?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'stream?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'start?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'end?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestartHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postMediaSyncHandler = defineHandler({
  json: { '~standard': MediaSyncBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getMediaSyncCurrentHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getMediaSyncStatusJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getLabelsHandler = defineHandler({
  query: { '~standard': type({ 'camera?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getSubLabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'split_joined?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCategorizedObjectNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'object_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getAudioLabelsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getPlusModelsHandler = defineHandler({
  query: {
    '~standard': type({
      'filterByCurrentModelDetector?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postPlusValidateHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRecognizedLicensePlatesHandler = defineHandler({
  query: {
    '~standard': type({
      'split_joined?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getTimelineHandler = defineHandler({
  query: {
    '~standard': type({
      'camera?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getTimelineHourlyHandler = defineHandler({
  query: {
    '~standard': type({
      'cameras?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'labels?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'after?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'before?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'timezone?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getPreviewCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: 'string',
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PreviewModelSchema).array()['~standard'] },
})

export const getPreviewYearMonthDayHourCameraNameTzNameHandler = defineHandler({
  param: {
    '~standard': type({
      year_month: 'string',
      day: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      hour: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      camera_name: 'string',
      tz_name: 'string',
    })['~standard'],
  },
  response: { '~standard': type(PreviewModelSchema).array()['~standard'] },
})

export const getPreviewCameraNameStartStartTsEndEndTsFramesHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getPreviewFileNameThumbnailWebpHandler = defineHandler({
  param: { '~standard': type({ file_name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getPreviewFileNameThumbnailJpgHandler = defineHandler({
  param: { '~standard': type({ file_name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getNotificationsPubkeyHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postNotificationsRegisterHandler = defineHandler({
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getExportsHandler = defineHandler({
  query: {
    '~standard': type({
      'export_case_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'cameras?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'end_date?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ExportModelSchema).array()['~standard'] },
})

export const postExportsBatchHandler = defineHandler({
  json: { '~standard': BatchExportBodySchema['~standard'] },
  response: { '~standard': BatchExportResponseSchema['~standard'] },
})

export const getExportsExportIdHandler = defineHandler({
  param: { '~standard': type({ export_id: 'string' })['~standard'] },
  response: { '~standard': ExportModelSchema['~standard'] },
})

export const postExportsDeleteHandler = defineHandler({
  json: { '~standard': ExportBulkDeleteBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postExportsReassignHandler = defineHandler({
  json: { '~standard': ExportBulkReassignBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getCasesHandler = defineHandler({
  response: { '~standard': type(ExportCaseModelSchema).array()['~standard'] },
})

export const postCasesHandler = defineHandler({
  json: { '~standard': ExportCaseCreateBodySchema['~standard'] },
  response: { '~standard': ExportCaseModelSchema['~standard'] },
})

export const getCasesCaseIdHandler = defineHandler({
  param: { '~standard': type({ case_id: 'string' })['~standard'] },
  response: { '~standard': ExportCaseModelSchema['~standard'] },
})

export const deleteCasesCaseIdHandler = defineHandler({
  param: { '~standard': type({ case_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'delete_exports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const patchCasesCaseIdHandler = defineHandler({
  param: { '~standard': type({ case_id: 'string' })['~standard'] },
  json: { '~standard': ExportCaseUpdateBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getCasesCaseIdDownloadHandler = defineHandler({
  param: { '~standard': type({ case_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getJobsExportHandler = defineHandler({
  response: { '~standard': type(ExportJobModelSchema).array()['~standard'] },
})

export const getJobsExportExportIdHandler = defineHandler({
  param: { '~standard': type({ export_id: 'string' })['~standard'] },
  response: { '~standard': ExportJobModelSchema['~standard'] },
})

export const postExportCameraNameStartStartTimeEndEndTimeHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': ExportRecordingsBodySchema['~standard'] },
  response: { '~standard': StartExportResponseSchema['~standard'] },
})

export const patchExportEventIdRenameHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  json: { '~standard': ExportRenameBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postExportCustomCameraNameStartStartTimeEndEndTimeHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': ExportRecordingsCustomBodySchema['~standard'] },
  response: { '~standard': StartExportResponseSchema['~standard'] },
})

export const getHardwareProbeHandler = defineHandler({
  query: {
    '~standard': type({
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(DetectionHardwareSchema).array()['~standard'] },
})

export const getHardwareHwaccelHandler = defineHandler({
  query: {
    '~standard': type({
      'detector?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'codecs?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': HwaccelRecommendationSchema['~standard'] },
})

export const getNoticesHandler = defineHandler({
  query: {
    '~standard': type({
      'include_hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getNoticesStatsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getNoticesMutedChecksHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteNoticesHiddenHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postNoticesNoticeIdAcknowledgeHandler = defineHandler({
  param: { '~standard': type({ notice_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postNoticesNoticeIdMuteHandler = defineHandler({
  param: { '~standard': type({ notice_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteNoticesNoticeIdHiddenHandler = defineHandler({
  param: { '~standard': type({ notice_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'camera?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'cameras?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'label?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'labels?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'sub_label?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'sub_labels?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'attributes?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'zone?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'zones?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'offset?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'after?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'before?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'time_range?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'has_clip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'has_snapshot?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'in_progress?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'include_thumbnails?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'min_score?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'max_score?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'min_speed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'max_speed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'recognized_license_plate?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'is_submitted?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'min_length?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'max_length?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'event_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'sort?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'timezone?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type(EventResponseSchema).array()['~standard'] },
})

export const getEventsExploreHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(EventResponseSchema).array()['~standard'] },
})

export const getEventsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'event_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'search_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'include_thumbnails?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'offset?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'cameras?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'labels?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'sub_labels?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'attributes?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'zones?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'after?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'before?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'time_range?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'has_clip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'has_snapshot?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'is_submitted?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'timezone?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'min_score?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'max_score?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'min_speed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'max_speed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'recognized_license_plate?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'sort?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getEventsSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'timezone?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'has_clip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'has_snapshot?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getEventsEventIdHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  response: { '~standard': EventResponseSchema['~standard'] },
})

export const deleteEventsEventIdHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postEventsEventIdPlusHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  json: { '~standard': SubmitPlusBodySchema['~standard'] },
  response: { '~standard': EventUploadPlusResponseSchema['~standard'] },
})

export const putEventsEventIdFalsePositiveHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  response: { '~standard': EventUploadPlusResponseSchema['~standard'] },
})

export const postEventsEventIdSubLabelHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  json: { '~standard': EventsSubLabelBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postEventsEventIdRecognizedLicensePlateHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  json: { '~standard': EventsLPRBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postEventsEventIdAttributesHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  json: { '~standard': EventsAttributesBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postEventsEventIdDescriptionHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  json: { '~standard': EventsDescriptionBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const putEventsEventIdDescriptionRegenerateHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'source?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              RegenerateDescriptionEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'force?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const deleteEventsIndexHandler = defineHandler({
  json: { '~standard': EventsDeleteBodySchema['~standard'] },
  response: { '~standard': EventMultiDeleteResponseSchema['~standard'] },
})

export const postEventsCameraNameLabelCreateHandler = defineHandler({
  param: { '~standard': type({ camera_name: 'string', label: 'string' })['~standard'] },
  json: { '~standard': EventsCreateBodySchema['~standard'] },
  response: { '~standard': EventCreateResponseSchema['~standard'] },
})

export const putEventsEventIdEndHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  json: { '~standard': EventsEndBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const getEventsEventIdSnapshotJpgHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'download?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'timestamp?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'bbox?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'crop?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'height?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'quality?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getEventsEventIdThumbnailExtensionHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string', extension: ExtensionSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_cache_age?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Max cache age in seconds. Default 30 days in seconds.'),
      'format?': "'ios' | 'android'",
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getEventsEventIdSnapshotCleanWebpHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getEventsEventIdClipMp4Handler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'padding?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Padding to apply to clip.'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getEventsEventIdPreviewGifHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getEventIdsHandler = defineHandler({
  query: { '~standard': type({ ids: 'string' })['~standard'] },
  response: { '~standard': type(EventResponseSchema).array()['~standard'] },
})

export const postDescriptionGenerateHandler = defineHandler({
  json: { '~standard': EventsDescriptionBodySchema['~standard'] },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postTriggerEmbeddingHandler = defineHandler({
  query: { '~standard': type({ camera_name: 'string', name: 'string' })['~standard'] },
  json: { '~standard': TriggerEmbeddingBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putTriggerEmbeddingCameraNameNameHandler = defineHandler({
  param: { '~standard': type({ camera_name: 'string', name: 'string' })['~standard'] },
  json: { '~standard': TriggerEmbeddingBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteTriggerEmbeddingCameraNameNameHandler = defineHandler({
  param: { '~standard': type({ camera_name: 'string', name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getTriggersStatusCameraNameHandler = defineHandler({
  param: { '~standard': type({ camera_name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bbox?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'timestamp?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'zones?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'motion?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'regions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNamePtzInfoHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameLatestExtensionHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      extension: ExtensionSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'bbox?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'timestamp?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'zones?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'motion?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'paths?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'regions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'quality?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'height?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'store?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameRecordingsFrameTimeSnapshotFormatHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      frame_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      format: "'png' | 'jpg'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postCameraNamePlusFrameTimeHandler = defineHandler({
  param: { '~standard': type({ camera_name: 'string', frame_time: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameStartStartTsEndEndTsClipMp4Handler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameGridJpgHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'color?': 'string',
      'font_scale?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteCameraNameRegionGridHandler = defineHandler({
  param: { '~standard': type({ camera_name: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameStartStartTsEndEndTsPreviewGifHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_cache_age?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Max cache age in seconds. Default 30 days in seconds.'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameStartStartTsEndEndTsPreviewMp4Handler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_cache_age?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Max cache age in seconds. Default 7 days in seconds.'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameLabelThumbnailJpgHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      label: 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameLabelBestJpgHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      label: 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameLabelClipMp4Handler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      label: 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameLabelSnapshotJpgHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      label: 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postCameraNameSearchMotionHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  json: { '~standard': MotionSearchRequestSchema['~standard'] },
  response: { '~standard': MotionSearchStartResponseSchema['~standard'] },
})

export const getCameraNameSearchMotionJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      job_id: 'string',
    })['~standard'],
  },
  response: { '~standard': MotionSearchStatusResponseSchema['~standard'] },
})

export const postCameraNameSearchMotionJobIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      job_id: 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameRecordingsSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'timezone?': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameRecordingsCoverageHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      after: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      before: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timelines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getCameraNameRecordingsHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'before?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVodCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'force_discontinuity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVodYearMonthDayHourCameraNameHandler = defineHandler({
  param: {
    '~standard': type({
      year_month: 'string',
      day: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      hour: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVodYearMonthDayHourCameraNameTzNameHandler = defineHandler({
  param: {
    '~standard': type({
      year_month: 'string',
      day: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      hour: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      tz_name: 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVodEventEventIdHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'padding?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('Padding to apply to the vod.'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVodClipCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVodCameraNameStreamStartStartTsEndEndTsHandler = defineHandler({
  param: {
    '~standard': type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      stream: VodStreamPreferenceSchema,
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'force_discontinuity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRecordingsStorageHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRecordingsSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'timezone?': 'string',
      'cameras?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRecordingsUnavailableHandler = defineHandler({
  query: {
    '~standard': type({
      'cameras?': 'string',
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'scale?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const deleteRecordingsStartStartEndEndHandler = defineHandler({
  param: {
    '~standard': type({
      start: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Start timestamp (unix)'),
      end: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('End timestamp (unix)'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'keep?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'cameras?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': GenericResponseSchema['~standard'] },
})

export const postDebugReplayStartHandler = defineHandler({
  json: { '~standard': DebugReplayStartBodySchema['~standard'] },
  response: { '~standard': DebugReplayStartResponseSchema['~standard'] },
})

export const postDebugReplayStartFromExportHandler = defineHandler({
  json: { '~standard': DebugReplayStartFromExportBodySchema['~standard'] },
  response: { '~standard': DebugReplayStartResponseSchema['~standard'] },
})

export const getDebugReplayStatusHandler = defineHandler({
  response: { '~standard': DebugReplayStatusResponseSchema['~standard'] },
})

export const postDebugReplayStopHandler = defineHandler({
  response: { '~standard': DebugReplayStopResponseSchema['~standard'] },
})
