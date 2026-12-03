import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppConfigSetBodySchema = z.object({
  requires_restart: z.int().default(1).exactOptional(),
  update_topic: z.union([z.string(), z.null()]).exactOptional(),
  config_data: z.union([z.any(), z.null()]).exactOptional(),
  skip_save: z.boolean().default(false).exactOptional(),
  replace_paths: z.array(z.string()).exactOptional(),
})

export type AppConfigSetBody = z.infer<typeof AppConfigSetBodySchema>

export const AppPostLoginBodySchema = z.object({ user: z.string(), password: z.string() })

export type AppPostLoginBody = z.infer<typeof AppPostLoginBodySchema>

export const AppPostUsersBodySchema = z.object({
  username: z.string(),
  password: z.string(),
  role: z.union([z.string(), z.null()]).default('viewer').exactOptional(),
})

export type AppPostUsersBody = z.infer<typeof AppPostUsersBodySchema>

export const AppPutPasswordBodySchema = z.object({
  password: z.string(),
  old_password: z.union([z.string(), z.null()]).exactOptional(),
})

export type AppPutPasswordBody = z.infer<typeof AppPutPasswordBodySchema>

export const AppPutRoleBodySchema = z.object({ role: z.string() })

export type AppPutRoleBody = z.infer<typeof AppPutRoleBodySchema>

export const AudioTranscriptionBodySchema = z.object({
  event_id: z.string().meta({ description: 'ID of the event to transcribe audio for' }),
})

export type AudioTranscriptionBody = z.infer<typeof AudioTranscriptionBodySchema>

export const BatchExportItemSchema = z.object({
  camera: z.string(),
  start_time: z.number(),
  end_time: z.number(),
  image_path: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional existing image to use as the export thumbnail' })
    .exactOptional(),
  friendly_name: z
    .union([z.string().max(256), z.null()])
    .meta({ description: 'Optional friendly name for this specific export item' })
    .exactOptional(),
  client_item_id: z
    .union([z.string().max(128), z.null()])
    .meta({ description: 'Optional opaque client identifier echoed back in results' })
    .exactOptional(),
})

export type BatchExportItem = z.infer<typeof BatchExportItemSchema>

export const ExportStreamEnumSchema = z
  .enum(['auto', 'main', 'sub'])
  .meta({
    description:
      'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
  })

export type ExportStreamEnum = z.infer<typeof ExportStreamEnumSchema>

export const BatchExportBodySchema = z.object({
  items: z
    .array(BatchExportItemSchema)
    .min(1)
    .max(50)
    .meta({ description: 'List of export items. Each item has its own camera and time range.' }),
  export_case_id: z
    .union([z.string().max(30), z.null()])
    .meta({
      description:
        'Existing export case ID to assign all exports to. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
    })
    .exactOptional(),
  new_case_name: z
    .union([z.string().max(100), z.null()])
    .meta({ description: 'Name of a new export case to create when export_case_id is omitted' })
    .exactOptional(),
  new_case_description: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional description for a newly created export case' })
    .exactOptional(),
  stream: ExportStreamEnumSchema.default('auto')
    .meta({
      description:
        "Which recorded stream every item in the batch is exported from. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the exports to that stream.",
    })
    .exactOptional(),
})

export type BatchExportBody = z.infer<typeof BatchExportBodySchema>

export const BatchExportResultModelSchema = z
  .object({
    camera: z.string().meta({ description: 'Camera name for this export attempt' }),
    export_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'The export ID when the export was successfully queued' })
      .exactOptional(),
    success: z.boolean().meta({ description: 'Whether the export was successfully queued' }),
    status: z
      .union([z.string(), z.null()])
      .meta({ description: 'Queue status for this camera export' })
      .exactOptional(),
    error: z
      .union([z.string(), z.null()])
      .meta({ description: 'Validation or queueing error for this item, if any' })
      .exactOptional(),
    item_index: z
      .union([z.int(), z.null()])
      .meta({ description: 'Zero-based index of this result within the request items list' })
      .exactOptional(),
    client_item_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Opaque client-supplied item identifier echoed from the request' })
      .exactOptional(),
  })
  .meta({ description: 'Per-item result for a batch export request.' })

export type BatchExportResultModel = z.infer<typeof BatchExportResultModelSchema>

export const BatchExportResponseSchema = z
  .object({
    export_case_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Export case ID associated with the batch' })
      .exactOptional(),
    export_ids: z.array(z.string()).meta({ description: 'Export IDs successfully queued' }),
    results: z
      .array(BatchExportResultModelSchema)
      .meta({ description: 'Per-item batch export results' }),
  })
  .meta({ description: 'Response model for starting an export batch.' })

export type BatchExportResponse = z.infer<typeof BatchExportResponseSchema>

export const BodyRecognizeFaceFacesRecognizePostSchema = z.object({ file: z.string() })

export type BodyRecognizeFaceFacesRecognizePost = z.infer<
  typeof BodyRecognizeFaceFacesRecognizePostSchema
>

export const BodyRegisterFaceFacesNameRegisterPostSchema = z.object({ file: z.string() })

export type BodyRegisterFaceFacesNameRegisterPost = z.infer<
  typeof BodyRegisterFaceFacesNameRegisterPostSchema
>

export const CameraSetBodySchema = z.object({
  value: z.string().meta({ description: 'The value to set for the feature' }),
})

export type CameraSetBody = z.infer<typeof CameraSetBodySchema>

export const ChaptersEnumSchema = z.enum(['none', 'recording_segments', 'review_items'])

export type ChaptersEnum = z.infer<typeof ChaptersEnumSchema>

export const ChatMessageSchema = z
  .object({
    role: z
      .string()
      .meta({ description: "Message role: 'user', 'assistant', 'system', or 'tool'" }),
    content: z
      .union([z.any(), z.null()])
      .meta({
        description:
          'Message content. Usually a string, but may be a multimodal content list (e.g. text + image_url) or null for assistant turns that only request tool calls.',
      })
      .exactOptional(),
    tool_call_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'For tool messages, the ID of the tool call' })
      .exactOptional(),
    name: z
      .union([z.string(), z.null()])
      .meta({ description: 'For tool messages, the tool name' })
      .exactOptional(),
    tool_calls: z
      .union([z.array(z.any()), z.null()])
      .meta({
        description:
          "For assistant messages replayed from prior turns, the OpenAI-format tool calls the model previously requested. Replaying these verbatim keeps the conversation prefix byte-for-byte identical so the model server's prompt cache hits on follow-up turns.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A single message in a chat conversation.' })

export type ChatMessage = z.infer<typeof ChatMessageSchema>

export const ChatCompletionRequestSchema = z
  .object({
    messages: z
      .array(ChatMessageSchema)
      .meta({ description: 'List of messages in the conversation' }),
    max_tool_iterations: z
      .int()
      .min(1)
      .max(10)
      .default(5)
      .meta({ description: 'Maximum number of tool call iterations (default: 5)' })
      .exactOptional(),
    stream: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, stream the final assistant response in the body as newline-delimited JSON.',
      })
      .exactOptional(),
    enable_thinking: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          'Per-request thinking toggle. None means use the provider default. Ignored by providers that do not expose a per-request thinking switch.',
      })
      .exactOptional(),
    tool_decisions: z
      .record(z.string(), z.enum(['approve', 'reject']))
      .meta({
        description:
          'Decisions for tool calls that paused for approval, keyed by tool call ID. Send these with the conversation chain returned alongside an approval request; rejected calls are reported to the model as declined instead of being executed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for chat completion with tool calling.' })

export type ChatCompletionRequest = z.infer<typeof ChatCompletionRequestSchema>

export const DayReviewSchema = z.object({
  day: z.iso.datetime({ offset: true }),
  reviewed_alert: z.int(),
  reviewed_detection: z.int(),
  total_alert: z.int(),
  total_detection: z.int(),
})

export type DayReview = z.infer<typeof DayReviewSchema>

export const DebugReplayStartBodySchema = z
  .object({ camera: z.string(), start_time: z.number(), end_time: z.number() })
  .meta({ description: 'Request body for starting a debug replay session.' })

export type DebugReplayStartBody = z.infer<typeof DebugReplayStartBodySchema>

export const DebugReplayStartFromExportBodySchema = z
  .object({ export_id: z.string() })
  .meta({ description: 'Request body for starting a debug replay session from an export.' })

export type DebugReplayStartFromExportBody = z.infer<typeof DebugReplayStartFromExportBodySchema>

export const DebugReplayStartResponseSchema = z
  .object({ success: z.boolean(), replay_camera: z.string(), job_id: z.string() })
  .meta({ description: 'Response for starting a debug replay session.' })

export type DebugReplayStartResponse = z.infer<typeof DebugReplayStartResponseSchema>

export const DebugReplayStatusResponseSchema = z
  .object({
    active: z.boolean(),
    replay_camera: z.union([z.string(), z.null()]).exactOptional(),
    source_camera: z.union([z.string(), z.null()]).exactOptional(),
    start_time: z.union([z.number(), z.null()]).exactOptional(),
    end_time: z.union([z.number(), z.null()]).exactOptional(),
    live_ready: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      'Response for debug replay status.\n\nReturns only session-presence fields. Startup progress and error\ndetails flow through the job_state WebSocket topic via the\ndebug_replay job (see frigate.jobs.debug_replay); the\nReplay page subscribes there with useJobStatus("debug_replay").',
  })

export type DebugReplayStatusResponse = z.infer<typeof DebugReplayStatusResponseSchema>

export const DebugReplayStopResponseSchema = z
  .object({ success: z.boolean() })
  .meta({ description: 'Response for stopping a debug replay session.' })

export type DebugReplayStopResponse = z.infer<typeof DebugReplayStopResponseSchema>

export const DeleteFaceImagesBodySchema = z.object({
  ids: z
    .array(z.string())
    .meta({ description: 'List of image filenames to delete from the face folder' }),
})

export type DeleteFaceImagesBody = z.infer<typeof DeleteFaceImagesBodySchema>

export const HardwareUnitSchema = z
  .object({
    device: z
      .string()
      .meta({
        description: "The value to put in a model's devices list, for example 'edgetpu:pci:1'.",
      }),
    label: z
      .string()
      .meta({
        description:
          "How to identify this unit among others of the same kind, for example 'PCIe 1'.",
      }),
  })
  .meta({ description: 'One physical piece of hardware.' })

export type HardwareUnit = z.infer<typeof HardwareUnitSchema>

export const DetectionHardwareSchema = z
  .object({
    key: z.string().meta({ description: 'Stable identifier for this kind of hardware.' }),
    detector: z.string().meta({ description: 'The detector that drives this hardware.' }),
    name: z.string().meta({ description: 'Human readable name for this kind of hardware.' }),
    units: z
      .array(HardwareUnitSchema)
      .meta({ description: 'Each physical piece of this hardware that was found.' }),
    count: z.int().meta({ description: 'How many units were found.' }),
    unlimited: z
      .boolean()
      .meta({
        description: 'Whether this hardware can run more inference processes than there are units.',
      }),
  })
  .meta({ description: 'A kind of detection hardware, and every unit of it that was found.' })

export type DetectionHardware = z.infer<typeof DetectionHardwareSchema>

export const EventCreateResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  event_id: z.string(),
})

export type EventCreateResponse = z.infer<typeof EventCreateResponseSchema>

export const EventMultiDeleteResponseSchema = z.object({
  success: z.boolean(),
  deleted_events: z.array(z.string()),
  not_found_events: z.array(z.string()),
})

export type EventMultiDeleteResponse = z.infer<typeof EventMultiDeleteResponseSchema>

export const EventResponseSchema = z.object({
  id: z.string(),
  label: z.string(),
  sub_label: z.union([z.string(), z.null()]),
  camera: z.string(),
  start_time: z.number(),
  end_time: z.union([z.number(), z.null()]),
  false_positive: z.union([z.boolean(), z.null()]),
  zones: z.array(z.string()),
  thumbnail: z.union([z.string(), z.null()]),
  has_clip: z.boolean(),
  has_snapshot: z.boolean(),
  plus_id: z.union([z.string(), z.null()]),
  model_hash: z.union([z.string(), z.null()]),
  detector_type: z.union([z.string(), z.null()]),
  model_type: z.union([z.string(), z.null()]),
  data: z.any(),
})

export type EventResponse = z.infer<typeof EventResponseSchema>

export const EventUploadPlusResponseSchema = z.object({ success: z.boolean(), plus_id: z.string() })

export type EventUploadPlusResponse = z.infer<typeof EventUploadPlusResponseSchema>

export const EventsAttributesBodySchema = z.object({
  attributes: z.array(z.string()).exactOptional(),
})

export type EventsAttributesBody = z.infer<typeof EventsAttributesBodySchema>

export const EventsCreateBodySchema = z.object({
  sub_label: z.union([z.string(), z.null()]).exactOptional(),
  score: z.union([z.number(), z.null()]).default(0).exactOptional(),
  duration: z.union([z.int(), z.null()]).default(30).exactOptional(),
  include_recording: z.union([z.boolean(), z.null()]).default(true).exactOptional(),
  draw: z.union([z.any(), z.null()]).default({}).exactOptional(),
  pre_capture: z.union([z.int(), z.null()]).exactOptional(),
})

export type EventsCreateBody = z.infer<typeof EventsCreateBodySchema>

export const EventsDeleteBodySchema = z.object({ event_ids: z.array(z.string()) })

export type EventsDeleteBody = z.infer<typeof EventsDeleteBodySchema>

export const EventsDescriptionBodySchema = z.object({
  description: z.union([z.string(), z.null()]),
})

export type EventsDescriptionBody = z.infer<typeof EventsDescriptionBodySchema>

export const EventsEndBodySchema = z.object({
  end_time: z.union([z.number(), z.null()]).exactOptional(),
})

export type EventsEndBody = z.infer<typeof EventsEndBodySchema>

export const EventsLPRBodySchema = z.object({
  recognizedLicensePlate: z.string().max(100),
  recognizedLicensePlateScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
})

export type EventsLPRBody = z.infer<typeof EventsLPRBodySchema>

export const EventsSubLabelBodySchema = z.object({
  subLabel: z.string().max(100),
  subLabelScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
  camera: z.union([z.string(), z.null()]).exactOptional(),
})

export type EventsSubLabelBody = z.infer<typeof EventsSubLabelBodySchema>

export const ExportBulkDeleteBodySchema = z
  .object({ ids: z.array(z.string().min(1)).min(1) })
  .meta({ description: 'Request body for bulk deleting exports.' })

export type ExportBulkDeleteBody = z.infer<typeof ExportBulkDeleteBodySchema>

export const ExportBulkReassignBodySchema = z
  .object({
    ids: z.array(z.string().min(1)).min(1),
    export_case_id: z
      .union([z.string().max(30), z.null()])
      .meta({ description: 'Case ID to assign to, or null to unassign from current case' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for bulk reassigning exports to a case.' })

export type ExportBulkReassignBody = z.infer<typeof ExportBulkReassignBodySchema>

export const ExportCaseCreateBodySchema = z
  .object({
    name: z.string().max(100).meta({ description: 'Friendly name of the export case' }),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Optional description of the export case' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating a new export case.' })

export type ExportCaseCreateBody = z.infer<typeof ExportCaseCreateBodySchema>

export const ExportCaseModelSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for the export case' }),
    name: z.string().meta({ description: 'Friendly name of the export case' }),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Optional description of the export case' })
      .exactOptional(),
    created_at: z.number().meta({ description: 'Unix timestamp when the export case was created' }),
    updated_at: z
      .number()
      .meta({ description: 'Unix timestamp when the export case was last updated' }),
  })
  .meta({ description: 'Model representing a single export case.' })

export type ExportCaseModel = z.infer<typeof ExportCaseModelSchema>

export const ExportCaseUpdateBodySchema = z
  .object({
    name: z
      .union([z.string().max(100), z.null()])
      .meta({ description: 'Updated friendly name of the export case' })
      .exactOptional(),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Updated description of the export case' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for updating an existing export case.' })

export type ExportCaseUpdateBody = z.infer<typeof ExportCaseUpdateBodySchema>

export const ExportJobModelSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for the export job' }),
    job_type: z.string().meta({ description: 'Job type' }),
    status: z.string().meta({ description: 'Current job status' }),
    camera: z.string().meta({ description: 'Camera associated with this export job' }),
    name: z
      .union([z.string(), z.null()])
      .meta({ description: 'Friendly name for the export' })
      .exactOptional(),
    export_case_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'ID of the export case this export belongs to' })
      .exactOptional(),
    request_start_time: z.number().meta({ description: 'Requested export start time' }),
    request_end_time: z.number().meta({ description: 'Requested export end time' }),
    start_time: z
      .union([z.number(), z.null()])
      .meta({ description: 'Unix timestamp when execution started' })
      .exactOptional(),
    end_time: z
      .union([z.number(), z.null()])
      .meta({ description: 'Unix timestamp when execution completed' })
      .exactOptional(),
    error_message: z
      .union([z.string(), z.null()])
      .meta({ description: 'Error message for failed jobs' })
      .exactOptional(),
    results: z
      .union([z.any(), z.null()])
      .meta({ description: 'Result metadata for completed jobs' })
      .exactOptional(),
    current_step: z
      .string()
      .default('queued')
      .meta({
        description:
          'Current execution step (queued, preparing, encoding, encoding_retry, finalizing)',
      })
      .exactOptional(),
    progress_percent: z
      .number()
      .default(0)
      .meta({ description: 'Progress percentage of the current step (0.0 - 100.0)' })
      .exactOptional(),
  })
  .meta({ description: 'Model representing a queued or running export job.' })

export type ExportJobModel = z.infer<typeof ExportJobModelSchema>

export const ExportModelSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for the export' }),
    camera: z.string().meta({ description: 'Camera name associated with this export' }),
    name: z.string().meta({ description: 'Friendly name of the export' }),
    date: z.number().meta({ description: 'Unix timestamp when the export was created' }),
    video_path: z.string().meta({ description: 'File path to the exported video' }),
    thumb_path: z.string().meta({ description: 'File path to the export thumbnail' }),
    in_progress: z
      .boolean()
      .meta({ description: 'Whether the export is currently being processed' }),
    export_case_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'ID of the export case this export belongs to' })
      .exactOptional(),
  })
  .meta({ description: 'Model representing a single export.' })

export type ExportModel = z.infer<typeof ExportModelSchema>

export const PlaybackSourceEnumSchema = z.enum(['recordings', 'preview'])

export type PlaybackSourceEnum = z.infer<typeof PlaybackSourceEnumSchema>

export const ExportRecordingsBodySchema = z.object({
  source: PlaybackSourceEnumSchema.default('recordings').exactOptional(),
  name: z.union([z.string().max(256), z.null()]).exactOptional(),
  image_path: z.string().exactOptional(),
  export_case_id: z
    .union([z.string().max(30), z.null()])
    .meta({ description: 'ID of the export case to assign this export to' })
    .exactOptional(),
  chapters: z
    .union([ChaptersEnumSchema, z.null()])
    .meta({
      description:
        "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
    })
    .exactOptional(),
  stream: ExportStreamEnumSchema.default('auto')
    .meta({
      description:
        "Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.",
    })
    .exactOptional(),
})

export type ExportRecordingsBody = z.infer<typeof ExportRecordingsBodySchema>

export const ExportRecordingsCustomBodySchema = z.object({
  source: PlaybackSourceEnumSchema.default('recordings').exactOptional(),
  name: z.string().max(256).exactOptional(),
  image_path: z.string().exactOptional(),
  export_case_id: z
    .union([z.string().max(30), z.null()])
    .meta({ description: 'ID of the export case to assign this export to' })
    .exactOptional(),
  ffmpeg_input_args: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
    })
    .exactOptional(),
  ffmpeg_output_args: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
    })
    .exactOptional(),
  cpu_fallback: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, retry export without hardware acceleration if the initial export fails.',
    })
    .exactOptional(),
})

export type ExportRecordingsCustomBody = z.infer<typeof ExportRecordingsCustomBodySchema>

export const ExportRenameBodySchema = z.object({ name: z.string().max(256) })

export type ExportRenameBody = z.infer<typeof ExportRenameBodySchema>

export const ExtensionSchema = z.enum(['webp', 'png', 'jpg', 'jpeg'])

export type Extension = z.infer<typeof ExtensionSchema>

export const FaceRecognitionResponseSchema = z
  .object({
    success: z.boolean().meta({ description: 'Whether the face recognition was successful' }),
    score: z
      .union([z.number(), z.null()])
      .meta({ description: 'Confidence score of the recognition (0-1)' })
      .exactOptional(),
    face_name: z
      .union([z.string(), z.null()])
      .meta({ description: 'The recognized face name if successful' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response model for face recognition endpoint.\n\nReturns the result of attempting to recognize a face from an uploaded image.',
  })

export type FaceRecognitionResponse = z.infer<typeof FaceRecognitionResponseSchema>

export const FacesResponseSchema = z
  .record(z.string(), z.array(z.string()))
  .meta({
    description:
      'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
  })

export type FacesResponse = z.infer<typeof FacesResponseSchema>

export const GenAIProviderEnumSchema = z.enum([
  'openai',
  'azure_openai',
  'gemini',
  'ollama',
  'llamacpp',
])

export type GenAIProviderEnum = z.infer<typeof GenAIProviderEnumSchema>

export const GenAIProbeBodySchema = z.object({
  provider: GenAIProviderEnumSchema,
  name: z.union([z.string(), z.null()]).exactOptional(),
  api_key: z.union([z.string(), z.null()]).exactOptional(),
  base_url: z.union([z.string(), z.null()]).exactOptional(),
  provider_options: z.any().exactOptional(),
})

export type GenAIProbeBody = z.infer<typeof GenAIProbeBodySchema>

export const GenerateObjectExamplesBodySchema = z.object({
  model_name: z.string().meta({ description: 'Name of the classification model' }),
  label: z
    .string()
    .meta({ description: "Object label to collect examples for (e.g., 'person', 'car')" }),
})

export type GenerateObjectExamplesBody = z.infer<typeof GenerateObjectExamplesBodySchema>

export const GenerateStateExamplesBodySchema = z.object({
  model_name: z.string().meta({ description: 'Name of the classification model' }),
  cameras: z
    .record(z.string(), z.tuple([z.number(), z.number(), z.number(), z.number()]))
    .meta({
      description:
        'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
    }),
})

export type GenerateStateExamplesBody = z.infer<typeof GenerateStateExamplesBodySchema>

export const GenericResponseSchema = z.object({ success: z.boolean(), message: z.string() })

export type GenericResponse = z.infer<typeof GenericResponseSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
  input: z.any().exactOptional(),
  ctx: z.object({}).exactOptional(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const HwaccelFamilySchema = z
  .object({
    key: z.string().meta({ description: 'Stable identifier for this kind of hardware decoding.' }),
    presets: z
      .record(z.string(), z.string())
      .meta({
        description:
          "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
      }),
  })
  .meta({ description: 'A kind of hardware decoding, and the presets that drive it.' })

export type HwaccelFamily = z.infer<typeof HwaccelFamilySchema>

export const HwaccelRecommendationSchema = z
  .object({
    recommended: z
      .string()
      .meta({
        description:
          'Key of the family that fits this system best, or an empty string when none does.',
      }),
    available: z
      .array(HwaccelFamilySchema)
      .meta({ description: "Every family this system's hardware can use, best first." })
      .exactOptional(),
  })
  .meta({ description: 'The hardware decoding this system can do.' })

export type HwaccelRecommendation = z.infer<typeof HwaccelRecommendationSchema>

export const Last24HoursReviewSchema = z.object({
  reviewed_alert: z.int(),
  reviewed_detection: z.int(),
  total_alert: z.int(),
  total_detection: z.int(),
})

export type Last24HoursReview = z.infer<typeof Last24HoursReviewSchema>

export const MediaSyncBodySchema = z.object({
  dry_run: z
    .boolean()
    .default(true)
    .meta({ description: 'If True, only report orphans without deleting them' })
    .exactOptional(),
  media_types: z
    .array(z.string())
    .default(['all'])
    .meta({
      description:
        "Types of media to sync: 'all', 'event_snapshots', 'event_thumbnails', 'review_thumbnails', 'previews', 'exports', 'recordings'",
    })
    .exactOptional(),
  force: z
    .boolean()
    .default(false)
    .meta({ description: 'If True, bypass safety threshold checks' })
    .exactOptional(),
  verbose: z
    .boolean()
    .default(false)
    .meta({ description: 'If True, write full orphan file list to disk' })
    .exactOptional(),
})

export type MediaSyncBody = z.infer<typeof MediaSyncBodySchema>

export const MotionSearchMetricsResponseSchema = z
  .object({
    segments_scanned: z.int().default(0).exactOptional(),
    segments_processed: z.int().default(0).exactOptional(),
    metadata_inactive_segments: z.int().default(0).exactOptional(),
    heatmap_roi_skip_segments: z.int().default(0).exactOptional(),
    fallback_full_range_segments: z.int().default(0).exactOptional(),
    frames_decoded: z.int().default(0).exactOptional(),
    wall_time_seconds: z.number().default(0).exactOptional(),
    segments_with_errors: z.int().default(0).exactOptional(),
  })
  .meta({ description: 'Metrics collected during motion search execution.' })

export type MotionSearchMetricsResponse = z.infer<typeof MotionSearchMetricsResponseSchema>

export const MotionSearchRequestSchema = z
  .object({
    start_time: z.number().meta({ description: 'Start timestamp for the search range' }),
    end_time: z.number().meta({ description: 'End timestamp for the search range' }),
    polygon_points: z
      .array(z.array(z.number()))
      .meta({
        description: 'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
      }),
    threshold: z
      .int()
      .min(1)
      .max(255)
      .default(30)
      .meta({ description: 'Pixel difference threshold (1-255)' })
      .exactOptional(),
    min_area: z
      .number()
      .min(0.1)
      .max(100)
      .default(5)
      .meta({ description: 'Minimum change area as a percentage of the ROI' })
      .exactOptional(),
    parallel: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable parallel scanning across segments' })
      .exactOptional(),
    max_results: z
      .int()
      .min(1)
      .max(200)
      .default(25)
      .meta({ description: 'Maximum number of search results to return' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for motion search.' })

export type MotionSearchRequest = z.infer<typeof MotionSearchRequestSchema>

export const MotionSearchResultSchema = z
  .object({
    timestamp: z.number().meta({ description: 'Timestamp where change was detected' }),
    change_percentage: z.number().meta({ description: 'Percentage of ROI area that changed' }),
  })
  .meta({ description: 'A single search result with timestamp and change info.' })

export type MotionSearchResult = z.infer<typeof MotionSearchResultSchema>

export const MotionSearchStartResponseSchema = z
  .object({ success: z.boolean(), message: z.string(), job_id: z.string() })
  .meta({ description: 'Response when motion search job starts.' })

export type MotionSearchStartResponse = z.infer<typeof MotionSearchStartResponseSchema>

export const MotionSearchStatusResponseSchema = z
  .object({
    success: z.boolean(),
    message: z.string(),
    status: z.string(),
    results: z.union([z.array(MotionSearchResultSchema), z.null()]).exactOptional(),
    total_frames_processed: z.union([z.int(), z.null()]).exactOptional(),
    error_message: z.union([z.string(), z.null()]).exactOptional(),
    metrics: z.union([MotionSearchMetricsResponseSchema, z.null()]).exactOptional(),
    scanning_timestamp: z.union([z.number(), z.null()]).exactOptional(),
    progress: z.union([z.number(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Response containing job status and results.' })

export type MotionSearchStatusResponse = z.infer<typeof MotionSearchStatusResponseSchema>

export const PreviewModelSchema = z
  .object({
    camera: z.string().meta({ description: 'Camera name for this preview' }),
    src: z.string().meta({ description: 'Path to the preview video file' }),
    type: z.string().meta({ description: 'MIME type of the preview video (video/mp4)' }),
    start: z.number().meta({ description: 'Unix timestamp when the preview starts' }),
    end: z.number().meta({ description: 'Unix timestamp when the preview ends' }),
  })
  .meta({ description: 'Model representing a single preview clip.' })

export type PreviewModel = z.infer<typeof PreviewModelSchema>

export const RegenerateDescriptionEnumSchema = z.enum(['thumbnails', 'snapshot'])

export type RegenerateDescriptionEnum = z.infer<typeof RegenerateDescriptionEnumSchema>

export const RenameFaceBodySchema = z.object({
  new_name: z.string().meta({ description: 'New name for the face' }),
})

export type RenameFaceBody = z.infer<typeof RenameFaceBodySchema>

export const ReviewActivityMotionResponseSchema = z.object({
  start_time: z.int(),
  motion: z.number(),
  camera: z.string(),
})

export type ReviewActivityMotionResponse = z.infer<typeof ReviewActivityMotionResponseSchema>

export const ReviewModifyMultipleBodySchema = z.object({
  ids: z.array(z.string().min(1)).min(1),
  reviewed: z.boolean().default(true).exactOptional(),
})

export type ReviewModifyMultipleBody = z.infer<typeof ReviewModifyMultipleBodySchema>

export const SeverityEnumSchema = z.enum(['alert', 'detection'])

export type SeverityEnum = z.infer<typeof SeverityEnumSchema>

export const ReviewSegmentResponseSchema = z.object({
  id: z.string(),
  camera: z.string(),
  start_time: z.iso.datetime({ offset: true }),
  end_time: z.iso.datetime({ offset: true }),
  has_been_reviewed: z.boolean(),
  severity: SeverityEnumSchema,
  thumb_path: z.string(),
  data: z.any(),
})

export type ReviewSegmentResponse = z.infer<typeof ReviewSegmentResponseSchema>

export const ReviewSummaryResponseSchema = z.object({
  last24Hours: Last24HoursReviewSchema,
  root: z.record(z.string(), DayReviewSchema),
})

export type ReviewSummaryResponse = z.infer<typeof ReviewSummaryResponseSchema>

export const StartExportResponseSchema = z
  .object({
    success: z.boolean().meta({ description: 'Whether the export was started successfully' }),
    message: z.string().meta({ description: 'Status or error message' }),
    export_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'The export ID if successfully started' })
      .exactOptional(),
    status: z
      .union([z.string(), z.null()])
      .meta({ description: 'Queue status for the export job' })
      .exactOptional(),
  })
  .meta({ description: 'Response model for starting an export.' })

export type StartExportResponse = z.infer<typeof StartExportResponseSchema>

export const SubmitPlusBodySchema = z.object({
  include_annotation: z.int().default(1).exactOptional(),
})

export type SubmitPlusBody = z.infer<typeof SubmitPlusBodySchema>

export const ToolExecuteRequestSchema = z
  .object({ tool_name: z.string(), arguments: z.any() })
  .meta({ description: 'Request model for tool execution.' })

export type ToolExecuteRequest = z.infer<typeof ToolExecuteRequestSchema>

export const TriggerTypeSchema = z.enum(['thumbnail', 'description'])

export type TriggerType = z.infer<typeof TriggerTypeSchema>

export const TriggerEmbeddingBodySchema = z.object({
  type: TriggerTypeSchema,
  data: z.string(),
  threshold: z.number().min(0).max(1).default(0.5).exactOptional(),
})

export type TriggerEmbeddingBody = z.infer<typeof TriggerEmbeddingBodySchema>

export const VLMMonitorRequestSchema = z
  .object({
    camera: z.string(),
    condition: z.string(),
    max_duration_minutes: z.int().min(1).max(1440).default(60).exactOptional(),
    labels: z.array(z.string()).default([]).exactOptional(),
    zones: z.array(z.string()).default([]).exactOptional(),
  })
  .meta({ description: 'Request model for starting a VLM watch job.' })

export type VLMMonitorRequest = z.infer<typeof VLMMonitorRequestSchema>

export const VodStreamPreferenceSchema = z
  .enum(['main', 'sub'])
  .meta({
    description:
      'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
  })

export type VodStreamPreference = z.infer<typeof VodStreamPreferenceSchema>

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

export const getAnalyticsPreviewHandler = defineHandler({ response: z.any() })

export const getAuthFirstTimeLoginHandler = defineHandler({ response: z.any() })

export const getAuthHandler = defineHandler({ response: z.any() })

export const getProfileHandler = defineHandler({ response: z.any() })

export const getProfileActiveHandler = defineHandler({ response: z.any() })

export const getLogoutHandler = defineHandler({ response: z.any() })

export const postLoginHandler = defineHandler({ json: AppPostLoginBodySchema, response: z.any() })

export const getUsersHandler = defineHandler({ response: z.any() })

export const postUsersHandler = defineHandler({ json: AppPostUsersBodySchema, response: z.any() })

export const deleteUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.any(),
})

export const putUsersUsernamePasswordHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: AppPutPasswordBodySchema,
  response: z.any(),
})

export const putUsersUsernameRoleHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: AppPutRoleBodySchema,
  response: z.any(),
})

export const getGo2rtcStreamsHandler = defineHandler({ response: z.any() })

export const getGo2rtcStreamsStreamNameHandler = defineHandler({
  param: z.object({
    stream_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  response: z.any(),
})

export const putGo2rtcStreamsStreamNameHandler = defineHandler({
  param: z.object({ stream_name: z.string() }),
  query: z.object({ src: z.string().default('').exactOptional() }),
  response: z.any(),
})

export const deleteGo2rtcStreamsStreamNameHandler = defineHandler({
  param: z.object({ stream_name: z.string() }),
  response: z.any(),
})

export const getGo2rtcStreamsStreamNameBitrateHandler = defineHandler({
  param: z.object({ stream_name: z.string() }),
  response: z.any(),
})

export const getFfprobeHandler = defineHandler({
  query: z.object({
    paths: z.string().default('').exactOptional(),
    detailed: z.stringbool().default(false).exactOptional(),
  }),
  response: z.any(),
})

export const getFfprobeSnapshotHandler = defineHandler({
  query: z.object({
    url: z.string().default('').exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.any(),
})

export const getKeyframeAnalysisHandler = defineHandler({
  query: z.object({ camera: z.string().default('').exactOptional() }),
  response: z.any(),
})

export const getReolinkDetectHandler = defineHandler({
  query: z.object({
    host: z.string().default('').exactOptional(),
    username: z.string().default('').exactOptional(),
    password: z.string().default('').exactOptional(),
  }),
  response: z.any(),
})

export const getOnvifProbeHandler = defineHandler({
  query: z.object({
    host: z.string().exactOptional(),
    port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(80)
      .exactOptional(),
    username: z.string().default('').exactOptional(),
    password: z.string().default('').exactOptional(),
    test: z.stringbool().default(false).exactOptional(),
    auth_type: z.string().default('basic').exactOptional(),
  }),
  response: z.any(),
})

export const deleteCamerasCameraNameHandler = defineHandler({
  param: z.object({ camera_name: z.string() }),
  query: z.object({ delete_exports: z.stringbool().default(false).exactOptional() }),
  response: z.any(),
})

export const putCameraCameraNameSetFeatureSubCommandHandler = defineHandler({
  param: z.object({
    camera_name: z.string(),
    feature: z.string(),
    sub_command: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  json: CameraSetBodySchema,
  response: z.any(),
})

export const putCameraCameraNameSetFeatureHandler = defineHandler({
  param: z.object({ camera_name: z.string(), feature: z.string() }),
  query: z.object({
    sub_command: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  json: CameraSetBodySchema,
  response: z.any(),
})

export const getChatToolsHandler = defineHandler({ response: z.any() })

export const postChatExecuteHandler = defineHandler({
  json: ToolExecuteRequestSchema,
  response: z.any(),
})

export const postChatCompletionHandler = defineHandler({
  json: ChatCompletionRequestSchema,
  response: z.any(),
})

export const getVlmMonitorHandler = defineHandler({ response: z.any() })

export const postVlmMonitorHandler = defineHandler({
  json: VLMMonitorRequestSchema,
  response: z.any(),
})

export const deleteVlmMonitorHandler = defineHandler({ response: z.any() })

export const getFacesHandler = defineHandler({ response: FacesResponseSchema })

export const postFacesReprocessHandler = defineHandler({ json: z.any(), response: z.any() })

export const postFacesTrainNameClassifyHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.any(),
  response: GenericResponseSchema,
})

export const postFacesNameCreateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: GenericResponseSchema,
})

export const postFacesNameRegisterHandler = defineHandler({
  param: z.object({ name: z.string() }),
  form: BodyRegisterFaceFacesNameRegisterPostSchema,
  response: GenericResponseSchema,
})

export const postFacesRecognizeHandler = defineHandler({
  form: BodyRecognizeFaceFacesRecognizePostSchema,
  response: FaceRecognitionResponseSchema,
})

export const postFacesNameReclassifyHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.any(),
  response: GenericResponseSchema,
})

export const postFacesNameDeleteHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: DeleteFaceImagesBodySchema,
  response: GenericResponseSchema,
})

export const putFacesOldNameRenameHandler = defineHandler({
  param: z.object({ old_name: z.string() }),
  json: RenameFaceBodySchema,
  response: GenericResponseSchema,
})

export const putLprReprocessHandler = defineHandler({
  query: z.object({ event_id: z.string() }),
  response: z.any(),
})

export const putReindexHandler = defineHandler({ response: GenericResponseSchema })

export const putAudioTranscribeHandler = defineHandler({
  json: AudioTranscriptionBodySchema,
  response: GenericResponseSchema,
})

export const getClassificationNameDatasetHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.any(),
})

export const getClassificationAttributesHandler = defineHandler({
  query: z.object({
    object_type: z.string().exactOptional(),
    group_by_model: z.stringbool().default(false).exactOptional(),
  }),
  response: z.any(),
})

export const getClassificationNameTrainHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.any(),
})

export const postClassificationNameTrainHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: GenericResponseSchema,
})

export const postClassificationNameDatasetCategoryDeleteHandler = defineHandler({
  param: z.object({ name: z.string(), category: z.string() }),
  json: z.any(),
  response: GenericResponseSchema,
})

export const postClassificationNameDatasetCategoryReclassifyHandler = defineHandler({
  param: z.object({ name: z.string(), category: z.string() }),
  json: z.any(),
  response: GenericResponseSchema,
})

export const putClassificationNameDatasetOldCategoryRenameHandler = defineHandler({
  param: z.object({ name: z.string(), old_category: z.string() }),
  json: z.any(),
  response: GenericResponseSchema,
})

export const postClassificationNameDatasetCategorizeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.any(),
  response: GenericResponseSchema,
})

export const postClassificationNameDatasetCategoryCreateHandler = defineHandler({
  param: z.object({ name: z.string(), category: z.string() }),
  response: GenericResponseSchema,
})

export const postClassificationNameTrainDeleteHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.any(),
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
  param: z.object({ name: z.string() }),
  response: GenericResponseSchema,
})

export const getReviewHandler = defineHandler({
  query: z.object({
    cameras: z.string().default('all').exactOptional(),
    labels: z.string().default('all').exactOptional(),
    zones: z.string().default('all').exactOptional(),
    reviewed: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    severity: SeverityEnumSchema.exactOptional(),
    before: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.array(ReviewSegmentResponseSchema),
})

export const getReviewSummaryHandler = defineHandler({
  query: z.object({
    cameras: z.string().default('all').exactOptional(),
    labels: z.string().default('all').exactOptional(),
    zones: z.string().default('all').exactOptional(),
    timezone: z.string().default('UTC').exactOptional(),
  }),
  response: ReviewSummaryResponseSchema,
})

export const getReviewActivityMotionHandler = defineHandler({
  query: z.object({
    cameras: z.string().default('all').exactOptional(),
    before: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    scale: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(ReviewActivityMotionResponseSchema),
})

export const getReviewEventEventIdHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  response: ReviewSegmentResponseSchema,
})

export const getReviewReviewIdHandler = defineHandler({
  param: z.object({ review_id: z.string() }),
  response: ReviewSegmentResponseSchema,
})

export const putReviewReviewIdRegenerateDescriptionHandler = defineHandler({
  param: z.object({ review_id: z.string() }),
  response: GenericResponseSchema,
})

export const deleteReviewReviewIdViewedHandler = defineHandler({
  param: z.object({ review_id: z.string() }),
  response: GenericResponseSchema,
})

export const postReviewSummarizeStartStartTsEndEndTsHandler = defineHandler({
  param: z.object({
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.any(),
})

export const getReviewReviewIdClipMp4Handler = defineHandler({
  param: z.object({ review_id: z.string() }),
  query: z.object({
    padding: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({ description: 'Padding to apply to clip.' })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getReviewEventIdPreviewHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  query: z.object({ format: z.enum(['gif', 'mp4']).default('gif').exactOptional() }),
  response: z.any(),
})

export const getReviewIdsHandler = defineHandler({
  query: z.object({ ids: z.string() }),
  response: z.array(ReviewSegmentResponseSchema),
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

export const getConfigSchemaJsonHandler = defineHandler({ response: z.any() })

export const getConfigHandler = defineHandler({ response: z.any() })

export const getConfigRawPathsHandler = defineHandler({ response: z.any() })

export const getConfigRawHandler = defineHandler({ response: z.any() })

export const postConfigSaveHandler = defineHandler({
  query: z.object({ save_option: z.string() }),
  response: z.any(),
})

export const putConfigSetHandler = defineHandler({
  json: AppConfigSetBodySchema,
  response: z.any(),
})

export const getVersionHandler = defineHandler({})

export const getStatsHandler = defineHandler({ response: z.any() })

export const getStatsHistoryHandler = defineHandler({
  query: z.object({ keys: z.string().exactOptional() }),
  response: z.any(),
})

export const getMetricsHandler = defineHandler({ response: z.any() })

export const getGenaiModelsHandler = defineHandler({ response: z.any() })

export const getGenaiRolesHandler = defineHandler({ response: z.any() })

export const postGenaiProbeHandler = defineHandler({
  json: GenAIProbeBodySchema,
  response: z.any(),
})

export const getProfilesHandler = defineHandler({ response: z.any() })

export const getFfmpegPresetsHandler = defineHandler({ response: z.any() })

export const getVainfoHandler = defineHandler({ response: z.any() })

export const getNvinfoHandler = defineHandler({ response: z.any() })

export const getLogsServiceHandler = defineHandler({
  param: z.object({ service: z.enum(['frigate', 'nginx', 'go2rtc']) }),
  query: z.object({
    download: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    stream: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default(false)
          .nullable(),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(0)
          .nullable(),
      )
      .exactOptional(),
    end: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const postRestartHandler = defineHandler({ response: z.any() })

export const postMediaSyncHandler = defineHandler({ json: MediaSyncBodySchema, response: z.any() })

export const getMediaSyncCurrentHandler = defineHandler({ response: z.any() })

export const getMediaSyncStatusJobIdHandler = defineHandler({
  param: z.object({ job_id: z.string() }),
  response: z.any(),
})

export const getLabelsHandler = defineHandler({
  query: z.object({ camera: z.string().default('').exactOptional() }),
  response: z.any(),
})

export const getSubLabelsHandler = defineHandler({
  query: z.object({
    split_joined: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getCategorizedObjectNamesHandler = defineHandler({
  query: z.object({
    object_type: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: z.any(),
})

export const getAudioLabelsHandler = defineHandler({ response: z.any() })

export const getPlusModelsHandler = defineHandler({
  query: z.object({ filterByCurrentModelDetector: z.stringbool().default(false).exactOptional() }),
  response: z.any(),
})

export const postPlusValidateHandler = defineHandler({ response: z.any() })

export const getRecognizedLicensePlatesHandler = defineHandler({
  query: z.object({
    split_joined: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getTimelineHandler = defineHandler({
  query: z.object({
    camera: z.string().default('all').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    source_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: z.any(),
})

export const getTimelineHourlyHandler = defineHandler({
  query: z.object({
    cameras: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    labels: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(200)
          .nullable(),
      )
      .exactOptional(),
    timezone: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('UTC')
      .exactOptional(),
  }),
  response: z.any(),
})

export const getPreviewCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: z.object({
    camera_name: z.string(),
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.array(PreviewModelSchema),
})

export const getPreviewYearMonthDayHourCameraNameTzNameHandler = defineHandler({
  param: z.object({
    year_month: z.string(),
    day: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    hour: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    camera_name: z.string(),
    tz_name: z.string(),
  }),
  response: z.array(PreviewModelSchema),
})

export const getPreviewCameraNameStartStartTsEndEndTsFramesHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.array(z.string()),
})

export const getPreviewFileNameThumbnailWebpHandler = defineHandler({
  param: z.object({ file_name: z.string() }),
  response: z.any(),
})

export const getPreviewFileNameThumbnailJpgHandler = defineHandler({
  param: z.object({ file_name: z.string() }),
  response: z.any(),
})

export const getNotificationsPubkeyHandler = defineHandler({ response: z.any() })

export const postNotificationsRegisterHandler = defineHandler({ json: z.any(), response: z.any() })

export const getExportsHandler = defineHandler({
  query: z.object({
    export_case_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    cameras: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    start_date: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    end_date: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.array(ExportModelSchema),
})

export const postExportsBatchHandler = defineHandler({
  json: BatchExportBodySchema,
  response: BatchExportResponseSchema,
})

export const getExportsExportIdHandler = defineHandler({
  param: z.object({ export_id: z.string() }),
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

export const getCasesHandler = defineHandler({ response: z.array(ExportCaseModelSchema) })

export const postCasesHandler = defineHandler({
  json: ExportCaseCreateBodySchema,
  response: ExportCaseModelSchema,
})

export const getCasesCaseIdHandler = defineHandler({
  param: z.object({ case_id: z.string() }),
  response: ExportCaseModelSchema,
})

export const deleteCasesCaseIdHandler = defineHandler({
  param: z.object({ case_id: z.string() }),
  query: z.object({ delete_exports: z.stringbool().default(false).exactOptional() }),
  response: GenericResponseSchema,
})

export const patchCasesCaseIdHandler = defineHandler({
  param: z.object({ case_id: z.string() }),
  json: ExportCaseUpdateBodySchema,
  response: GenericResponseSchema,
})

export const getCasesCaseIdDownloadHandler = defineHandler({
  param: z.object({ case_id: z.string() }),
  response: z.any(),
})

export const getJobsExportHandler = defineHandler({ response: z.array(ExportJobModelSchema) })

export const getJobsExportExportIdHandler = defineHandler({
  param: z.object({ export_id: z.string() }),
  response: ExportJobModelSchema,
})

export const postExportCameraNameStartStartTimeEndEndTimeHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    start_time: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_time: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: ExportRecordingsBodySchema,
  response: StartExportResponseSchema,
})

export const patchExportEventIdRenameHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  json: ExportRenameBodySchema,
  response: GenericResponseSchema,
})

export const postExportCustomCameraNameStartStartTimeEndEndTimeHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    start_time: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_time: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: ExportRecordingsCustomBodySchema,
  response: StartExportResponseSchema,
})

export const getHardwareProbeHandler = defineHandler({
  query: z.object({ refresh: z.stringbool().default(false).exactOptional() }),
  response: z.array(DetectionHardwareSchema),
})

export const getHardwareHwaccelHandler = defineHandler({
  query: z.object({
    detector: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    codecs: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: HwaccelRecommendationSchema,
})

export const getNoticesHandler = defineHandler({
  query: z.object({ include_hidden: z.stringbool().default(false).exactOptional() }),
  response: z.any(),
})

export const getNoticesStatsHandler = defineHandler({ response: z.any() })

export const getNoticesMutedChecksHandler = defineHandler({ response: z.any() })

export const deleteNoticesHiddenHandler = defineHandler({ response: z.any() })

export const postNoticesNoticeIdAcknowledgeHandler = defineHandler({
  param: z.object({ notice_id: z.string() }),
  response: z.any(),
})

export const postNoticesNoticeIdMuteHandler = defineHandler({
  param: z.object({ notice_id: z.string() }),
  response: z.any(),
})

export const deleteNoticesNoticeIdHiddenHandler = defineHandler({
  param: z.object({ notice_id: z.string() }),
  response: z.any(),
})

export const getEventsHandler = defineHandler({
  query: z.object({
    camera: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    cameras: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    label: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    labels: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    sub_label: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    sub_labels: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    attributes: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    zone: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    zones: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(100)
          .nullable(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(0)
          .nullable(),
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    time_range: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('00:00,24:00')
      .exactOptional(),
    has_clip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    has_snapshot: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    in_progress: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    include_thumbnails: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(1)
          .nullable(),
      )
      .exactOptional(),
    min_score: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    max_score: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    min_speed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    max_speed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    recognized_license_plate: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    is_submitted: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    min_length: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    max_length: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    event_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    sort: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    timezone: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('UTC')
      .exactOptional(),
  }),
  response: z.array(EventResponseSchema),
})

export const getEventsExploreHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.array(EventResponseSchema),
})

export const getEventsSearchHandler = defineHandler({
  query: z.object({
    query: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    event_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    search_type: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('thumbnail')
      .exactOptional(),
    include_thumbnails: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(1)
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(50)
          .nullable(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(0)
          .nullable(),
      )
      .exactOptional(),
    cameras: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    labels: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    sub_labels: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    attributes: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    zones: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    time_range: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('00:00,24:00')
      .exactOptional(),
    has_clip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    has_snapshot: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    is_submitted: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    timezone: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('UTC')
      .exactOptional(),
    min_score: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    max_score: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    min_speed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    max_speed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    recognized_license_plate: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
    sort: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: z.any(),
})

export const getEventsSummaryHandler = defineHandler({
  query: z.object({
    timezone: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('UTC')
      .exactOptional(),
    has_clip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    has_snapshot: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getEventsEventIdHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  response: EventResponseSchema,
})

export const deleteEventsEventIdHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  response: GenericResponseSchema,
})

export const postEventsEventIdPlusHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  json: SubmitPlusBodySchema,
  response: EventUploadPlusResponseSchema,
})

export const putEventsEventIdFalsePositiveHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  response: EventUploadPlusResponseSchema,
})

export const postEventsEventIdSubLabelHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  json: EventsSubLabelBodySchema,
  response: GenericResponseSchema,
})

export const postEventsEventIdRecognizedLicensePlateHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  json: EventsLPRBodySchema,
  response: GenericResponseSchema,
})

export const postEventsEventIdAttributesHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  json: EventsAttributesBodySchema,
  response: GenericResponseSchema,
})

export const postEventsEventIdDescriptionHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  json: EventsDescriptionBodySchema,
  response: GenericResponseSchema,
})

export const putEventsEventIdDescriptionRegenerateHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  query: z.object({
    source: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            RegenerateDescriptionEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default('thumbnails')
          .nullable(),
      )
      .exactOptional(),
    force: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default(false)
          .nullable(),
      )
      .exactOptional(),
  }),
  response: GenericResponseSchema,
})

export const deleteEventsIndexHandler = defineHandler({
  json: EventsDeleteBodySchema,
  response: EventMultiDeleteResponseSchema,
})

export const postEventsCameraNameLabelCreateHandler = defineHandler({
  param: z.object({ camera_name: z.string(), label: z.string() }),
  json: EventsCreateBodySchema.default({
    score: 0,
    duration: 30,
    include_recording: true,
    draw: {},
  }),
  response: EventCreateResponseSchema,
})

export const putEventsEventIdEndHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  json: EventsEndBodySchema,
  response: GenericResponseSchema,
})

export const getEventsEventIdSnapshotJpgHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  query: z.object({
    download: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default(false)
          .nullable(),
      )
      .exactOptional(),
    timestamp: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    bbox: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    crop: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getEventsEventIdThumbnailExtensionHandler = defineHandler({
  param: z.object({ event_id: z.string(), extension: ExtensionSchema }),
  query: z.object({
    max_cache_age: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2592000)
      .meta({ description: 'Max cache age in seconds. Default 30 days in seconds.' })
      .exactOptional(),
    format: z.enum(['ios', 'android']).default('ios').exactOptional(),
  }),
  response: z.any(),
})

export const getEventsEventIdSnapshotCleanWebpHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  query: z.object({ download: z.stringbool().default(false).exactOptional() }),
  response: z.any(),
})

export const getEventsEventIdClipMp4Handler = defineHandler({
  param: z.object({ event_id: z.string() }),
  query: z.object({
    padding: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({ description: 'Padding to apply to clip.' })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getEventsEventIdPreviewGifHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  response: z.any(),
})

export const getEventIdsHandler = defineHandler({
  query: z.object({ ids: z.string() }),
  response: z.array(EventResponseSchema),
})

export const postDescriptionGenerateHandler = defineHandler({
  json: EventsDescriptionBodySchema,
  response: GenericResponseSchema,
})

export const postTriggerEmbeddingHandler = defineHandler({
  query: z.object({ camera_name: z.string(), name: z.string() }),
  json: TriggerEmbeddingBodySchema,
  response: z.any(),
})

export const putTriggerEmbeddingCameraNameNameHandler = defineHandler({
  param: z.object({ camera_name: z.string(), name: z.string() }),
  json: TriggerEmbeddingBodySchema,
  response: z.any(),
})

export const deleteTriggerEmbeddingCameraNameNameHandler = defineHandler({
  param: z.object({ camera_name: z.string(), name: z.string() }),
  response: z.any(),
})

export const getTriggersStatusCameraNameHandler = defineHandler({
  param: z.object({ camera_name: z.string() }),
  response: z.any(),
})

export const getCameraNameHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  query: z.object({
    fps: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(3)
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(360)
      .exactOptional(),
    bbox: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    timestamp: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    zones: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    motion: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    regions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getCameraNamePtzInfoHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  response: z.any(),
})

export const getCameraNameLatestExtensionHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    extension: ExtensionSchema,
  }),
  query: z.object({
    bbox: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    timestamp: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    zones: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    motion: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    paths: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    regions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(70)
          .nullable(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    store: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getCameraNameRecordingsFrameTimeSnapshotFormatHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    frame_time: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    format: z.enum(['png', 'jpg']),
  }),
  query: z.object({
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const postCameraNamePlusFrameTimeHandler = defineHandler({
  param: z.object({ camera_name: z.string(), frame_time: z.string() }),
  response: z.any(),
})

export const getCameraNameStartStartTsEndEndTsClipMp4Handler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.any(),
})

export const getCameraNameGridJpgHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  query: z.object({
    color: z.string().default('green').exactOptional(),
    font_scale: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.5)
      .exactOptional(),
  }),
  response: z.any(),
})

export const deleteCameraNameRegionGridHandler = defineHandler({
  param: z.object({ camera_name: z.string() }),
  response: z.any(),
})

export const getCameraNameStartStartTsEndEndTsPreviewGifHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({
    max_cache_age: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2592000)
      .meta({ description: 'Max cache age in seconds. Default 30 days in seconds.' })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getCameraNameStartStartTsEndEndTsPreviewMp4Handler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({
    max_cache_age: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(604800)
      .meta({ description: 'Max cache age in seconds. Default 7 days in seconds.' })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getCameraNameLabelThumbnailJpgHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    label: z.string(),
  }),
  response: z.any(),
})

export const getCameraNameLabelBestJpgHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    label: z.string(),
  }),
  response: z.any(),
})

export const getCameraNameLabelClipMp4Handler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    label: z.string(),
  }),
  response: z.any(),
})

export const getCameraNameLabelSnapshotJpgHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    label: z.string(),
  }),
  response: z.any(),
})

export const postCameraNameSearchMotionHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  json: MotionSearchRequestSchema,
  response: MotionSearchStartResponseSchema,
})

export const getCameraNameSearchMotionJobIdHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    job_id: z.string(),
  }),
  response: MotionSearchStatusResponseSchema,
})

export const postCameraNameSearchMotionJobIdCancelHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    job_id: z.string(),
  }),
  response: z.any(),
})

export const getCameraNameRecordingsSummaryHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  query: z.object({ timezone: z.string().default('UTC').exactOptional() }),
  response: z.any(),
})

export const getCameraNameRecordingsCoverageHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  query: z.object({
    after: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    before: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    timelines: z.stringbool().default(false).exactOptional(),
  }),
  response: z.any(),
})

export const getCameraNameRecordingsHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  query: z.object({
    after: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getVodCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({ force_discontinuity: z.stringbool().default(false).exactOptional() }),
  response: z.any(),
})

export const getVodYearMonthDayHourCameraNameHandler = defineHandler({
  param: z.object({
    year_month: z.string(),
    day: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    hour: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
  }),
  response: z.any(),
})

export const getVodYearMonthDayHourCameraNameTzNameHandler = defineHandler({
  param: z.object({
    year_month: z.string(),
    day: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    hour: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    tz_name: z.string(),
  }),
  response: z.any(),
})

export const getVodEventEventIdHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  query: z.object({
    padding: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .meta({ description: 'Padding to apply to the vod.' })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getVodClipCameraNameStartStartTsEndEndTsHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.any(),
})

export const getVodCameraNameStreamStartStartTsEndEndTsHandler = defineHandler({
  param: z.object({
    camera_name: z.union([
      z.string(),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ]),
    stream: VodStreamPreferenceSchema,
    start_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    end_ts: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({ force_discontinuity: z.stringbool().default(false).exactOptional() }),
  response: z.any(),
})

export const getRecordingsStorageHandler = defineHandler({ response: z.any() })

export const getRecordingsSummaryHandler = defineHandler({
  query: z.object({
    timezone: z.string().default('UTC').exactOptional(),
    cameras: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
  }),
  response: z.any(),
})

export const getRecordingsUnavailableHandler = defineHandler({
  query: z.object({
    cameras: z.string().default('all').exactOptional(),
    before: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    scale: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(z.any()),
})

export const deleteRecordingsStartStartEndEndHandler = defineHandler({
  param: z.object({
    start: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Start timestamp (unix)' }),
    end: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'End timestamp (unix)' }),
  }),
  query: z.object({
    keep: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    cameras: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default('all')
      .exactOptional(),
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
