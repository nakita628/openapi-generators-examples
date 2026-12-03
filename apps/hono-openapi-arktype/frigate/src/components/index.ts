import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AppConfigSetBodySchema = type({
  'requires_restart?': 'number.integer',
  'update_topic?': 'string | null',
  'config_data?': 'unknown | null',
  'skip_save?': 'boolean',
  'replace_paths?': 'string[]',
}).configure({ ref: 'AppConfigSetBody' })

export type AppConfigSetBody = typeof AppConfigSetBodySchema.infer

export const AppPostLoginBodySchema = type({ user: 'string', password: 'string' }).configure({
  ref: 'AppPostLoginBody',
})

export type AppPostLoginBody = typeof AppPostLoginBodySchema.infer

export const AppPostUsersBodySchema = type({
  username: 'string',
  password: 'string',
  'role?': 'string | null',
}).configure({ ref: 'AppPostUsersBody' })

export type AppPostUsersBody = typeof AppPostUsersBodySchema.infer

export const AppPutPasswordBodySchema = type({
  password: 'string',
  'old_password?': 'string | null',
}).configure({ ref: 'AppPutPasswordBody' })

export type AppPutPasswordBody = typeof AppPutPasswordBodySchema.infer

export const AppPutRoleBodySchema = type({ role: 'string' }).configure({ ref: 'AppPutRoleBody' })

export type AppPutRoleBody = typeof AppPutRoleBodySchema.infer

export const AudioTranscriptionBodySchema = type({
  event_id: type('string').describe('ID of the event to transcribe audio for'),
}).configure({ ref: 'AudioTranscriptionBody' })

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
}).configure({ ref: 'BatchExportItem' })

export type BatchExportItem = typeof BatchExportItemSchema.infer

export const ExportStreamEnumSchema = type("'auto' | 'main' | 'sub'")
  .describe(
    'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
  )
  .configure({ ref: 'ExportStreamEnum' })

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
}).configure({ ref: 'BatchExportBody' })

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
})
  .describe('Per-item result for a batch export request.')
  .configure({ ref: 'BatchExportResultModel' })

export type BatchExportResultModel = typeof BatchExportResultModelSchema.infer

export const BatchExportResponseSchema = type({
  'export_case_id?': type('string | null').describe('Export case ID associated with the batch'),
  export_ids: type('string[]').describe('Export IDs successfully queued'),
  results: type(BatchExportResultModelSchema).array().describe('Per-item batch export results'),
})
  .describe('Response model for starting an export batch.')
  .configure({ ref: 'BatchExportResponse' })

export type BatchExportResponse = typeof BatchExportResponseSchema.infer

export const BodyRecognizeFaceFacesRecognizePostSchema = type({ file: 'string' }).configure({
  ref: 'Body_recognize_face_faces_recognize_post',
})

export type BodyRecognizeFaceFacesRecognizePost =
  typeof BodyRecognizeFaceFacesRecognizePostSchema.infer

export const BodyRegisterFaceFacesNameRegisterPostSchema = type({ file: 'string' }).configure({
  ref: 'Body_register_face_faces__name__register_post',
})

export type BodyRegisterFaceFacesNameRegisterPost =
  typeof BodyRegisterFaceFacesNameRegisterPostSchema.infer

export const CameraSetBodySchema = type({
  value: type('string').describe('The value to set for the feature'),
}).configure({ ref: 'CameraSetBody' })

export type CameraSetBody = typeof CameraSetBodySchema.infer

export const ChaptersEnumSchema = type("'none' | 'recording_segments' | 'review_items'").configure({
  ref: 'ChaptersEnum',
})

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
})
  .describe('A single message in a chat conversation.')
  .configure({ ref: 'ChatMessage' })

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
})
  .describe('Request for chat completion with tool calling.')
  .configure({ ref: 'ChatCompletionRequest' })

export type ChatCompletionRequest = typeof ChatCompletionRequestSchema.infer

export const DayReviewSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  reviewed_alert: 'number.integer',
  reviewed_detection: 'number.integer',
  total_alert: 'number.integer',
  total_detection: 'number.integer',
}).configure({ ref: 'DayReview' })

export type DayReview = typeof DayReviewSchema.infer

export const DebugReplayStartBodySchema = type({
  camera: 'string',
  start_time: 'number',
  end_time: 'number',
})
  .describe('Request body for starting a debug replay session.')
  .configure({ ref: 'DebugReplayStartBody' })

export type DebugReplayStartBody = typeof DebugReplayStartBodySchema.infer

export const DebugReplayStartFromExportBodySchema = type({ export_id: 'string' })
  .describe('Request body for starting a debug replay session from an export.')
  .configure({ ref: 'DebugReplayStartFromExportBody' })

export type DebugReplayStartFromExportBody = typeof DebugReplayStartFromExportBodySchema.infer

export const DebugReplayStartResponseSchema = type({
  success: 'boolean',
  replay_camera: 'string',
  job_id: 'string',
})
  .describe('Response for starting a debug replay session.')
  .configure({ ref: 'DebugReplayStartResponse' })

export type DebugReplayStartResponse = typeof DebugReplayStartResponseSchema.infer

export const DebugReplayStatusResponseSchema = type({
  active: 'boolean',
  'replay_camera?': 'string | null',
  'source_camera?': 'string | null',
  'start_time?': 'number | null',
  'end_time?': 'number | null',
  'live_ready?': 'boolean',
})
  .describe(
    'Response for debug replay status.\n\nReturns only session-presence fields. Startup progress and error\ndetails flow through the job_state WebSocket topic via the\ndebug_replay job (see frigate.jobs.debug_replay); the\nReplay page subscribes there with useJobStatus("debug_replay").',
  )
  .configure({ ref: 'DebugReplayStatusResponse' })

export type DebugReplayStatusResponse = typeof DebugReplayStatusResponseSchema.infer

export const DebugReplayStopResponseSchema = type({ success: 'boolean' })
  .describe('Response for stopping a debug replay session.')
  .configure({ ref: 'DebugReplayStopResponse' })

export type DebugReplayStopResponse = typeof DebugReplayStopResponseSchema.infer

export const DeleteFaceImagesBodySchema = type({
  ids: type('string[]').describe('List of image filenames to delete from the face folder'),
}).configure({ ref: 'DeleteFaceImagesBody' })

export type DeleteFaceImagesBody = typeof DeleteFaceImagesBodySchema.infer

export const HardwareUnitSchema = type({
  device: type('string').describe(
    "The value to put in a model's devices list, for example 'edgetpu:pci:1'.",
  ),
  label: type('string').describe(
    "How to identify this unit among others of the same kind, for example 'PCIe 1'.",
  ),
})
  .describe('One physical piece of hardware.')
  .configure({ ref: 'HardwareUnit' })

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
})
  .describe('A kind of detection hardware, and every unit of it that was found.')
  .configure({ ref: 'DetectionHardware' })

export type DetectionHardware = typeof DetectionHardwareSchema.infer

export const EventCreateResponseSchema = type({
  success: 'boolean',
  message: 'string',
  event_id: 'string',
}).configure({ ref: 'EventCreateResponse' })

export type EventCreateResponse = typeof EventCreateResponseSchema.infer

export const EventMultiDeleteResponseSchema = type({
  success: 'boolean',
  deleted_events: 'string[]',
  not_found_events: 'string[]',
}).configure({ ref: 'EventMultiDeleteResponse' })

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
}).configure({ ref: 'EventResponse' })

export type EventResponse = typeof EventResponseSchema.infer

export const EventUploadPlusResponseSchema = type({
  success: 'boolean',
  plus_id: 'string',
}).configure({ ref: 'EventUploadPlusResponse' })

export type EventUploadPlusResponse = typeof EventUploadPlusResponseSchema.infer

export const EventsAttributesBodySchema = type({ 'attributes?': 'string[]' }).configure({
  ref: 'EventsAttributesBody',
})

export type EventsAttributesBody = typeof EventsAttributesBodySchema.infer

export const EventsCreateBodySchema = type({
  'sub_label?': 'string | null',
  'score?': 'number | null',
  'duration?': 'number.integer | null',
  'include_recording?': 'boolean | null',
  'draw?': 'unknown | null',
  'pre_capture?': 'number.integer | null',
}).configure({ ref: 'EventsCreateBody' })

export type EventsCreateBody = typeof EventsCreateBodySchema.infer

export const EventsDeleteBodySchema = type({ event_ids: 'string[]' }).configure({
  ref: 'EventsDeleteBody',
})

export type EventsDeleteBody = typeof EventsDeleteBodySchema.infer

export const EventsDescriptionBodySchema = type({ description: 'string | null' }).configure({
  ref: 'EventsDescriptionBody',
})

export type EventsDescriptionBody = typeof EventsDescriptionBodySchema.infer

export const EventsEndBodySchema = type({ 'end_time?': 'number | null' }).configure({
  ref: 'EventsEndBody',
})

export type EventsEndBody = typeof EventsEndBodySchema.infer

export const EventsLPRBodySchema = type({
  recognizedLicensePlate: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'recognizedLicensePlateScore?': 'number > 0 & number <= 1 | null',
}).configure({ ref: 'EventsLPRBody' })

export type EventsLPRBody = typeof EventsLPRBodySchema.infer

export const EventsSubLabelBodySchema = type({
  subLabel: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'subLabelScore?': 'number > 0 & number <= 1 | null',
  'camera?': 'string | null',
}).configure({ ref: 'EventsSubLabelBody' })

export type EventsSubLabelBody = typeof EventsSubLabelBodySchema.infer

export const ExportBulkDeleteBodySchema = type({
  ids: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
})
  .describe('Request body for bulk deleting exports.')
  .configure({ ref: 'ExportBulkDeleteBody' })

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
})
  .describe('Request body for bulk reassigning exports to a case.')
  .configure({ ref: 'ExportBulkReassignBody' })

export type ExportBulkReassignBody = typeof ExportBulkReassignBodySchema.infer

export const ExportCaseCreateBodySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Friendly name of the export case'),
  'description?': type('string | null').describe('Optional description of the export case'),
})
  .describe('Request body for creating a new export case.')
  .configure({ ref: 'ExportCaseCreateBody' })

export type ExportCaseCreateBody = typeof ExportCaseCreateBodySchema.infer

export const ExportCaseModelSchema = type({
  id: type('string').describe('Unique identifier for the export case'),
  name: type('string').describe('Friendly name of the export case'),
  'description?': type('string | null').describe('Optional description of the export case'),
  created_at: type('number').describe('Unix timestamp when the export case was created'),
  updated_at: type('number').describe('Unix timestamp when the export case was last updated'),
})
  .describe('Model representing a single export case.')
  .configure({ ref: 'ExportCaseModel' })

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
})
  .describe('Request body for updating an existing export case.')
  .configure({ ref: 'ExportCaseUpdateBody' })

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
})
  .describe('Model representing a queued or running export job.')
  .configure({ ref: 'ExportJobModel' })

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
})
  .describe('Model representing a single export.')
  .configure({ ref: 'ExportModel' })

export type ExportModel = typeof ExportModelSchema.infer

export const PlaybackSourceEnumSchema = type("'recordings' | 'preview'").configure({
  ref: 'PlaybackSourceEnum',
})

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
}).configure({ ref: 'ExportRecordingsBody' })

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
}).configure({ ref: 'ExportRecordingsCustomBody' })

export type ExportRecordingsCustomBody = typeof ExportRecordingsCustomBodySchema.infer

export const ExportRenameBodySchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
}).configure({ ref: 'ExportRenameBody' })

export type ExportRenameBody = typeof ExportRenameBodySchema.infer

export const ExtensionSchema = type("'webp' | 'png' | 'jpg' | 'jpeg'").configure({
  ref: 'Extension',
})

export type Extension = typeof ExtensionSchema.infer

export const FaceRecognitionResponseSchema = type({
  success: type('boolean').describe('Whether the face recognition was successful'),
  'score?': type('number | null').describe('Confidence score of the recognition (0-1)'),
  'face_name?': type('string | null').describe('The recognized face name if successful'),
})
  .describe(
    'Response model for face recognition endpoint.\n\nReturns the result of attempting to recognize a face from an uploaded image.',
  )
  .configure({ ref: 'FaceRecognitionResponse' })

export type FaceRecognitionResponse = typeof FaceRecognitionResponseSchema.infer

export const FacesResponseSchema = type({ '[string]': 'string[]' })
  .describe(
    'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
  )
  .configure({ ref: 'FacesResponse' })

export type FacesResponse = typeof FacesResponseSchema.infer

export const GenAIProviderEnumSchema = type(
  "'openai' | 'azure_openai' | 'gemini' | 'ollama' | 'llamacpp'",
).configure({ ref: 'GenAIProviderEnum' })

export type GenAIProviderEnum = typeof GenAIProviderEnumSchema.infer

export const GenAIProbeBodySchema = type({
  provider: GenAIProviderEnumSchema,
  'name?': 'string | null',
  'api_key?': 'string | null',
  'base_url?': 'string | null',
  'provider_options?': 'unknown',
}).configure({ ref: 'GenAIProbeBody' })

export type GenAIProbeBody = typeof GenAIProbeBodySchema.infer

export const GenerateObjectExamplesBodySchema = type({
  model_name: type('string').describe('Name of the classification model'),
  label: type('string').describe("Object label to collect examples for (e.g., 'person', 'car')"),
}).configure({ ref: 'GenerateObjectExamplesBody' })

export type GenerateObjectExamplesBody = typeof GenerateObjectExamplesBodySchema.infer

export const GenerateStateExamplesBodySchema = type({
  model_name: type('string').describe('Name of the classification model'),
  cameras: type({ '[string]': type(['number', 'number', 'number', 'number']) }).describe(
    'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
  ),
}).configure({ ref: 'GenerateStateExamplesBody' })

export type GenerateStateExamplesBody = typeof GenerateStateExamplesBodySchema.infer

export const GenericResponseSchema = type({ success: 'boolean', message: 'string' }).configure({
  ref: 'GenericResponse',
})

export type GenericResponse = typeof GenericResponseSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
  'input?': 'unknown',
  'ctx?': type({}),
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const HwaccelFamilySchema = type({
  key: type('string').describe('Stable identifier for this kind of hardware decoding.'),
  presets: type({ '[string]': 'string' }).describe(
    "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
  ),
})
  .describe('A kind of hardware decoding, and the presets that drive it.')
  .configure({ ref: 'HwaccelFamily' })

export type HwaccelFamily = typeof HwaccelFamilySchema.infer

export const HwaccelRecommendationSchema = type({
  recommended: type('string').describe(
    'Key of the family that fits this system best, or an empty string when none does.',
  ),
  'available?': type(HwaccelFamilySchema)
    .array()
    .describe("Every family this system's hardware can use, best first."),
})
  .describe('The hardware decoding this system can do.')
  .configure({ ref: 'HwaccelRecommendation' })

export type HwaccelRecommendation = typeof HwaccelRecommendationSchema.infer

export const Last24HoursReviewSchema = type({
  reviewed_alert: 'number.integer',
  reviewed_detection: 'number.integer',
  total_alert: 'number.integer',
  total_detection: 'number.integer',
}).configure({ ref: 'Last24HoursReview' })

export type Last24HoursReview = typeof Last24HoursReviewSchema.infer

export const MediaSyncBodySchema = type({
  'dry_run?': type('boolean').describe('If True, only report orphans without deleting them'),
  'media_types?': type('string[]').describe(
    "Types of media to sync: 'all', 'event_snapshots', 'event_thumbnails', 'review_thumbnails', 'previews', 'exports', 'recordings'",
  ),
  'force?': type('boolean').describe('If True, bypass safety threshold checks'),
  'verbose?': type('boolean').describe('If True, write full orphan file list to disk'),
}).configure({ ref: 'MediaSyncBody' })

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
})
  .describe('Metrics collected during motion search execution.')
  .configure({ ref: 'MotionSearchMetricsResponse' })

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
})
  .describe('Request body for motion search.')
  .configure({ ref: 'MotionSearchRequest' })

export type MotionSearchRequest = typeof MotionSearchRequestSchema.infer

export const MotionSearchResultSchema = type({
  timestamp: type('number').describe('Timestamp where change was detected'),
  change_percentage: type('number').describe('Percentage of ROI area that changed'),
})
  .describe('A single search result with timestamp and change info.')
  .configure({ ref: 'MotionSearchResult' })

export type MotionSearchResult = typeof MotionSearchResultSchema.infer

export const MotionSearchStartResponseSchema = type({
  success: 'boolean',
  message: 'string',
  job_id: 'string',
})
  .describe('Response when motion search job starts.')
  .configure({ ref: 'MotionSearchStartResponse' })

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
})
  .describe('Response containing job status and results.')
  .configure({ ref: 'MotionSearchStatusResponse' })

export type MotionSearchStatusResponse = typeof MotionSearchStatusResponseSchema.infer

export const PreviewModelSchema = type({
  camera: type('string').describe('Camera name for this preview'),
  src: type('string').describe('Path to the preview video file'),
  type: type('string').describe('MIME type of the preview video (video/mp4)'),
  start: type('number').describe('Unix timestamp when the preview starts'),
  end: type('number').describe('Unix timestamp when the preview ends'),
})
  .describe('Model representing a single preview clip.')
  .configure({ ref: 'PreviewModel' })

export type PreviewModel = typeof PreviewModelSchema.infer

export const RegenerateDescriptionEnumSchema = type("'thumbnails' | 'snapshot'").configure({
  ref: 'RegenerateDescriptionEnum',
})

export type RegenerateDescriptionEnum = typeof RegenerateDescriptionEnumSchema.infer

export const RenameFaceBodySchema = type({
  new_name: type('string').describe('New name for the face'),
}).configure({ ref: 'RenameFaceBody' })

export type RenameFaceBody = typeof RenameFaceBodySchema.infer

export const ReviewActivityMotionResponseSchema = type({
  start_time: 'number.integer',
  motion: 'number',
  camera: 'string',
}).configure({ ref: 'ReviewActivityMotionResponse' })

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
}).configure({ ref: 'ReviewModifyMultipleBody' })

export type ReviewModifyMultipleBody = typeof ReviewModifyMultipleBodySchema.infer

export const SeverityEnumSchema = type("'alert' | 'detection'").configure({ ref: 'SeverityEnum' })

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
}).configure({ ref: 'ReviewSegmentResponse' })

export type ReviewSegmentResponse = typeof ReviewSegmentResponseSchema.infer

export const ReviewSummaryResponseSchema = type({
  last24Hours: Last24HoursReviewSchema,
  root: type({ '[string]': DayReviewSchema }),
}).configure({ ref: 'ReviewSummaryResponse' })

export type ReviewSummaryResponse = typeof ReviewSummaryResponseSchema.infer

export const StartExportResponseSchema = type({
  success: type('boolean').describe('Whether the export was started successfully'),
  message: type('string').describe('Status or error message'),
  'export_id?': type('string | null').describe('The export ID if successfully started'),
  'status?': type('string | null').describe('Queue status for the export job'),
})
  .describe('Response model for starting an export.')
  .configure({ ref: 'StartExportResponse' })

export type StartExportResponse = typeof StartExportResponseSchema.infer

export const SubmitPlusBodySchema = type({ 'include_annotation?': 'number.integer' }).configure({
  ref: 'SubmitPlusBody',
})

export type SubmitPlusBody = typeof SubmitPlusBodySchema.infer

export const ToolExecuteRequestSchema = type({ tool_name: 'string', arguments: 'unknown' })
  .describe('Request model for tool execution.')
  .configure({ ref: 'ToolExecuteRequest' })

export type ToolExecuteRequest = typeof ToolExecuteRequestSchema.infer

export const TriggerTypeSchema = type("'thumbnail' | 'description'").configure({
  ref: 'TriggerType',
})

export type TriggerType = typeof TriggerTypeSchema.infer

export const TriggerEmbeddingBodySchema = type({
  type: TriggerTypeSchema,
  data: 'string',
  'threshold?': 'number >= 0 & number <= 1',
}).configure({ ref: 'TriggerEmbeddingBody' })

export type TriggerEmbeddingBody = typeof TriggerEmbeddingBodySchema.infer

export const VLMMonitorRequestSchema = type({
  camera: 'string',
  condition: 'string',
  'max_duration_minutes?': 'number.integer >= 1 & number.integer <= 1440',
  'labels?': 'string[]',
  'zones?': 'string[]',
})
  .describe('Request model for starting a VLM watch job.')
  .configure({ ref: 'VLMMonitorRequest' })

export type VLMMonitorRequest = typeof VLMMonitorRequestSchema.infer

export const VodStreamPreferenceSchema = type("'main' | 'sub'")
  .describe(
    'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
  )
  .configure({ ref: 'VodStreamPreference' })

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
