import * as z from 'zod'

export const AppConfigSetBodySchema = z
  .object({
    requires_restart: z.int().default(1).exactOptional(),
    update_topic: z.union([z.string(), z.null()]).exactOptional(),
    config_data: z.union([z.any(), z.null()]).exactOptional(),
    skip_save: z.boolean().default(false).exactOptional(),
    replace_paths: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'AppConfigSetBody' })

export type AppConfigSetBody = z.infer<typeof AppConfigSetBodySchema>

export const AppPostLoginBodySchema = z
  .object({ user: z.string(), password: z.string() })
  .meta({ ref: 'AppPostLoginBody' })

export type AppPostLoginBody = z.infer<typeof AppPostLoginBodySchema>

export const AppPostUsersBodySchema = z
  .object({
    username: z.string(),
    password: z.string(),
    role: z.union([z.string(), z.null()]).default('viewer').exactOptional(),
  })
  .meta({ ref: 'AppPostUsersBody' })

export type AppPostUsersBody = z.infer<typeof AppPostUsersBodySchema>

export const AppPutPasswordBodySchema = z
  .object({ password: z.string(), old_password: z.union([z.string(), z.null()]).exactOptional() })
  .meta({ ref: 'AppPutPasswordBody' })

export type AppPutPasswordBody = z.infer<typeof AppPutPasswordBodySchema>

export const AppPutRoleBodySchema = z.object({ role: z.string() }).meta({ ref: 'AppPutRoleBody' })

export type AppPutRoleBody = z.infer<typeof AppPutRoleBodySchema>

export const AudioTranscriptionBodySchema = z
  .object({ event_id: z.string().meta({ description: 'ID of the event to transcribe audio for' }) })
  .meta({ ref: 'AudioTranscriptionBody' })

export type AudioTranscriptionBody = z.infer<typeof AudioTranscriptionBodySchema>

export const BatchExportItemSchema = z
  .object({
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
  .meta({ ref: 'BatchExportItem' })

export type BatchExportItem = z.infer<typeof BatchExportItemSchema>

export const ExportStreamEnumSchema = z
  .enum(['auto', 'main', 'sub'])
  .meta({
    description:
      'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
  })
  .meta({ ref: 'ExportStreamEnum' })

export type ExportStreamEnum = z.infer<typeof ExportStreamEnumSchema>

export const BatchExportBodySchema = z
  .object({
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
  .meta({ ref: 'BatchExportBody' })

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
  .meta({ ref: 'BatchExportResultModel' })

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
  .meta({ ref: 'BatchExportResponse' })

export type BatchExportResponse = z.infer<typeof BatchExportResponseSchema>

export const BodyRecognizeFaceFacesRecognizePostSchema = z
  .object({ file: z.string() })
  .meta({ ref: 'Body_recognize_face_faces_recognize_post' })

export type BodyRecognizeFaceFacesRecognizePost = z.infer<
  typeof BodyRecognizeFaceFacesRecognizePostSchema
>

export const BodyRegisterFaceFacesNameRegisterPostSchema = z
  .object({ file: z.string() })
  .meta({ ref: 'Body_register_face_faces__name__register_post' })

export type BodyRegisterFaceFacesNameRegisterPost = z.infer<
  typeof BodyRegisterFaceFacesNameRegisterPostSchema
>

export const CameraSetBodySchema = z
  .object({ value: z.string().meta({ description: 'The value to set for the feature' }) })
  .meta({ ref: 'CameraSetBody' })

export type CameraSetBody = z.infer<typeof CameraSetBodySchema>

export const ChaptersEnumSchema = z
  .enum(['none', 'recording_segments', 'review_items'])
  .meta({ ref: 'ChaptersEnum' })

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
  .meta({ ref: 'ChatMessage' })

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
  .meta({ ref: 'ChatCompletionRequest' })

export type ChatCompletionRequest = z.infer<typeof ChatCompletionRequestSchema>

export const DayReviewSchema = z
  .object({
    day: z.iso.datetime({ offset: true }),
    reviewed_alert: z.int(),
    reviewed_detection: z.int(),
    total_alert: z.int(),
    total_detection: z.int(),
  })
  .meta({ ref: 'DayReview' })

export type DayReview = z.infer<typeof DayReviewSchema>

export const DebugReplayStartBodySchema = z
  .object({ camera: z.string(), start_time: z.number(), end_time: z.number() })
  .meta({ description: 'Request body for starting a debug replay session.' })
  .meta({ ref: 'DebugReplayStartBody' })

export type DebugReplayStartBody = z.infer<typeof DebugReplayStartBodySchema>

export const DebugReplayStartFromExportBodySchema = z
  .object({ export_id: z.string() })
  .meta({ description: 'Request body for starting a debug replay session from an export.' })
  .meta({ ref: 'DebugReplayStartFromExportBody' })

export type DebugReplayStartFromExportBody = z.infer<typeof DebugReplayStartFromExportBodySchema>

export const DebugReplayStartResponseSchema = z
  .object({ success: z.boolean(), replay_camera: z.string(), job_id: z.string() })
  .meta({ description: 'Response for starting a debug replay session.' })
  .meta({ ref: 'DebugReplayStartResponse' })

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
  .meta({ ref: 'DebugReplayStatusResponse' })

export type DebugReplayStatusResponse = z.infer<typeof DebugReplayStatusResponseSchema>

export const DebugReplayStopResponseSchema = z
  .object({ success: z.boolean() })
  .meta({ description: 'Response for stopping a debug replay session.' })
  .meta({ ref: 'DebugReplayStopResponse' })

export type DebugReplayStopResponse = z.infer<typeof DebugReplayStopResponseSchema>

export const DeleteFaceImagesBodySchema = z
  .object({
    ids: z
      .array(z.string())
      .meta({ description: 'List of image filenames to delete from the face folder' }),
  })
  .meta({ ref: 'DeleteFaceImagesBody' })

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
  .meta({ ref: 'HardwareUnit' })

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
  .meta({ ref: 'DetectionHardware' })

export type DetectionHardware = z.infer<typeof DetectionHardwareSchema>

export const EventCreateResponseSchema = z
  .object({ success: z.boolean(), message: z.string(), event_id: z.string() })
  .meta({ ref: 'EventCreateResponse' })

export type EventCreateResponse = z.infer<typeof EventCreateResponseSchema>

export const EventMultiDeleteResponseSchema = z
  .object({
    success: z.boolean(),
    deleted_events: z.array(z.string()),
    not_found_events: z.array(z.string()),
  })
  .meta({ ref: 'EventMultiDeleteResponse' })

export type EventMultiDeleteResponse = z.infer<typeof EventMultiDeleteResponseSchema>

export const EventResponseSchema = z
  .object({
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
  .meta({ ref: 'EventResponse' })

export type EventResponse = z.infer<typeof EventResponseSchema>

export const EventUploadPlusResponseSchema = z
  .object({ success: z.boolean(), plus_id: z.string() })
  .meta({ ref: 'EventUploadPlusResponse' })

export type EventUploadPlusResponse = z.infer<typeof EventUploadPlusResponseSchema>

export const EventsAttributesBodySchema = z
  .object({ attributes: z.array(z.string()).exactOptional() })
  .meta({ ref: 'EventsAttributesBody' })

export type EventsAttributesBody = z.infer<typeof EventsAttributesBodySchema>

export const EventsCreateBodySchema = z
  .object({
    sub_label: z.union([z.string(), z.null()]).exactOptional(),
    score: z.union([z.number(), z.null()]).default(0).exactOptional(),
    duration: z.union([z.int(), z.null()]).default(30).exactOptional(),
    include_recording: z.union([z.boolean(), z.null()]).default(true).exactOptional(),
    draw: z.union([z.any(), z.null()]).default({}).exactOptional(),
    pre_capture: z.union([z.int(), z.null()]).exactOptional(),
  })
  .meta({ ref: 'EventsCreateBody' })

export type EventsCreateBody = z.infer<typeof EventsCreateBodySchema>

export const EventsDeleteBodySchema = z
  .object({ event_ids: z.array(z.string()) })
  .meta({ ref: 'EventsDeleteBody' })

export type EventsDeleteBody = z.infer<typeof EventsDeleteBodySchema>

export const EventsDescriptionBodySchema = z
  .object({ description: z.union([z.string(), z.null()]) })
  .meta({ ref: 'EventsDescriptionBody' })

export type EventsDescriptionBody = z.infer<typeof EventsDescriptionBodySchema>

export const EventsEndBodySchema = z
  .object({ end_time: z.union([z.number(), z.null()]).exactOptional() })
  .meta({ ref: 'EventsEndBody' })

export type EventsEndBody = z.infer<typeof EventsEndBodySchema>

export const EventsLPRBodySchema = z
  .object({
    recognizedLicensePlate: z.string().max(100),
    recognizedLicensePlateScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
  })
  .meta({ ref: 'EventsLPRBody' })

export type EventsLPRBody = z.infer<typeof EventsLPRBodySchema>

export const EventsSubLabelBodySchema = z
  .object({
    subLabel: z.string().max(100),
    subLabelScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
    camera: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ ref: 'EventsSubLabelBody' })

export type EventsSubLabelBody = z.infer<typeof EventsSubLabelBodySchema>

export const ExportBulkDeleteBodySchema = z
  .object({ ids: z.array(z.string().min(1)).min(1) })
  .meta({ description: 'Request body for bulk deleting exports.' })
  .meta({ ref: 'ExportBulkDeleteBody' })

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
  .meta({ ref: 'ExportBulkReassignBody' })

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
  .meta({ ref: 'ExportCaseCreateBody' })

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
  .meta({ ref: 'ExportCaseModel' })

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
  .meta({ ref: 'ExportCaseUpdateBody' })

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
  .meta({ ref: 'ExportJobModel' })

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
  .meta({ ref: 'ExportModel' })

export type ExportModel = z.infer<typeof ExportModelSchema>

export const PlaybackSourceEnumSchema = z
  .enum(['recordings', 'preview'])
  .meta({ ref: 'PlaybackSourceEnum' })

export type PlaybackSourceEnum = z.infer<typeof PlaybackSourceEnumSchema>

export const ExportRecordingsBodySchema = z
  .object({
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
  .meta({ ref: 'ExportRecordingsBody' })

export type ExportRecordingsBody = z.infer<typeof ExportRecordingsBodySchema>

export const ExportRecordingsCustomBodySchema = z
  .object({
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
  .meta({ ref: 'ExportRecordingsCustomBody' })

export type ExportRecordingsCustomBody = z.infer<typeof ExportRecordingsCustomBodySchema>

export const ExportRenameBodySchema = z
  .object({ name: z.string().max(256) })
  .meta({ ref: 'ExportRenameBody' })

export type ExportRenameBody = z.infer<typeof ExportRenameBodySchema>

export const ExtensionSchema = z.enum(['webp', 'png', 'jpg', 'jpeg']).meta({ ref: 'Extension' })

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
  .meta({ ref: 'FaceRecognitionResponse' })

export type FaceRecognitionResponse = z.infer<typeof FaceRecognitionResponseSchema>

export const FacesResponseSchema = z
  .record(z.string(), z.array(z.string()))
  .meta({
    description:
      'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
  })
  .meta({ ref: 'FacesResponse' })

export type FacesResponse = z.infer<typeof FacesResponseSchema>

export const GenAIProviderEnumSchema = z
  .enum(['openai', 'azure_openai', 'gemini', 'ollama', 'llamacpp'])
  .meta({ ref: 'GenAIProviderEnum' })

export type GenAIProviderEnum = z.infer<typeof GenAIProviderEnumSchema>

export const GenAIProbeBodySchema = z
  .object({
    provider: GenAIProviderEnumSchema,
    name: z.union([z.string(), z.null()]).exactOptional(),
    api_key: z.union([z.string(), z.null()]).exactOptional(),
    base_url: z.union([z.string(), z.null()]).exactOptional(),
    provider_options: z.any().exactOptional(),
  })
  .meta({ ref: 'GenAIProbeBody' })

export type GenAIProbeBody = z.infer<typeof GenAIProbeBodySchema>

export const GenerateObjectExamplesBodySchema = z
  .object({
    model_name: z.string().meta({ description: 'Name of the classification model' }),
    label: z
      .string()
      .meta({ description: "Object label to collect examples for (e.g., 'person', 'car')" }),
  })
  .meta({ ref: 'GenerateObjectExamplesBody' })

export type GenerateObjectExamplesBody = z.infer<typeof GenerateObjectExamplesBodySchema>

export const GenerateStateExamplesBodySchema = z
  .object({
    model_name: z.string().meta({ description: 'Name of the classification model' }),
    cameras: z
      .record(z.string(), z.tuple([z.number(), z.number(), z.number(), z.number()]))
      .meta({
        description:
          'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
      }),
  })
  .meta({ ref: 'GenerateStateExamplesBody' })

export type GenerateStateExamplesBody = z.infer<typeof GenerateStateExamplesBodySchema>

export const GenericResponseSchema = z
  .object({ success: z.boolean(), message: z.string() })
  .meta({ ref: 'GenericResponse' })

export type GenericResponse = z.infer<typeof GenericResponseSchema>

export const ValidationErrorSchema = z
  .object({
    loc: z.array(z.union([z.string(), z.int()])),
    msg: z.string(),
    type: z.string(),
    input: z.any().exactOptional(),
    ctx: z.object({}).exactOptional(),
  })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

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
  .meta({ ref: 'HwaccelFamily' })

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
  .meta({ ref: 'HwaccelRecommendation' })

export type HwaccelRecommendation = z.infer<typeof HwaccelRecommendationSchema>

export const Last24HoursReviewSchema = z
  .object({
    reviewed_alert: z.int(),
    reviewed_detection: z.int(),
    total_alert: z.int(),
    total_detection: z.int(),
  })
  .meta({ ref: 'Last24HoursReview' })

export type Last24HoursReview = z.infer<typeof Last24HoursReviewSchema>

export const MediaSyncBodySchema = z
  .object({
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
  .meta({ ref: 'MediaSyncBody' })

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
  .meta({ ref: 'MotionSearchMetricsResponse' })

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
  .meta({ ref: 'MotionSearchRequest' })

export type MotionSearchRequest = z.infer<typeof MotionSearchRequestSchema>

export const MotionSearchResultSchema = z
  .object({
    timestamp: z.number().meta({ description: 'Timestamp where change was detected' }),
    change_percentage: z.number().meta({ description: 'Percentage of ROI area that changed' }),
  })
  .meta({ description: 'A single search result with timestamp and change info.' })
  .meta({ ref: 'MotionSearchResult' })

export type MotionSearchResult = z.infer<typeof MotionSearchResultSchema>

export const MotionSearchStartResponseSchema = z
  .object({ success: z.boolean(), message: z.string(), job_id: z.string() })
  .meta({ description: 'Response when motion search job starts.' })
  .meta({ ref: 'MotionSearchStartResponse' })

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
  .meta({ ref: 'MotionSearchStatusResponse' })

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
  .meta({ ref: 'PreviewModel' })

export type PreviewModel = z.infer<typeof PreviewModelSchema>

export const RegenerateDescriptionEnumSchema = z
  .enum(['thumbnails', 'snapshot'])
  .meta({ ref: 'RegenerateDescriptionEnum' })

export type RegenerateDescriptionEnum = z.infer<typeof RegenerateDescriptionEnumSchema>

export const RenameFaceBodySchema = z
  .object({ new_name: z.string().meta({ description: 'New name for the face' }) })
  .meta({ ref: 'RenameFaceBody' })

export type RenameFaceBody = z.infer<typeof RenameFaceBodySchema>

export const ReviewActivityMotionResponseSchema = z
  .object({ start_time: z.int(), motion: z.number(), camera: z.string() })
  .meta({ ref: 'ReviewActivityMotionResponse' })

export type ReviewActivityMotionResponse = z.infer<typeof ReviewActivityMotionResponseSchema>

export const ReviewModifyMultipleBodySchema = z
  .object({
    ids: z.array(z.string().min(1)).min(1),
    reviewed: z.boolean().default(true).exactOptional(),
  })
  .meta({ ref: 'ReviewModifyMultipleBody' })

export type ReviewModifyMultipleBody = z.infer<typeof ReviewModifyMultipleBodySchema>

export const SeverityEnumSchema = z.enum(['alert', 'detection']).meta({ ref: 'SeverityEnum' })

export type SeverityEnum = z.infer<typeof SeverityEnumSchema>

export const ReviewSegmentResponseSchema = z
  .object({
    id: z.string(),
    camera: z.string(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }),
    has_been_reviewed: z.boolean(),
    severity: SeverityEnumSchema,
    thumb_path: z.string(),
    data: z.any(),
  })
  .meta({ ref: 'ReviewSegmentResponse' })

export type ReviewSegmentResponse = z.infer<typeof ReviewSegmentResponseSchema>

export const ReviewSummaryResponseSchema = z
  .object({ last24Hours: Last24HoursReviewSchema, root: z.record(z.string(), DayReviewSchema) })
  .meta({ ref: 'ReviewSummaryResponse' })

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
  .meta({ ref: 'StartExportResponse' })

export type StartExportResponse = z.infer<typeof StartExportResponseSchema>

export const SubmitPlusBodySchema = z
  .object({ include_annotation: z.int().default(1).exactOptional() })
  .meta({ ref: 'SubmitPlusBody' })

export type SubmitPlusBody = z.infer<typeof SubmitPlusBodySchema>

export const ToolExecuteRequestSchema = z
  .object({ tool_name: z.string(), arguments: z.any() })
  .meta({ description: 'Request model for tool execution.' })
  .meta({ ref: 'ToolExecuteRequest' })

export type ToolExecuteRequest = z.infer<typeof ToolExecuteRequestSchema>

export const TriggerTypeSchema = z.enum(['thumbnail', 'description']).meta({ ref: 'TriggerType' })

export type TriggerType = z.infer<typeof TriggerTypeSchema>

export const TriggerEmbeddingBodySchema = z
  .object({
    type: TriggerTypeSchema,
    data: z.string(),
    threshold: z.number().min(0).max(1).default(0.5).exactOptional(),
  })
  .meta({ ref: 'TriggerEmbeddingBody' })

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
  .meta({ ref: 'VLMMonitorRequest' })

export type VLMMonitorRequest = z.infer<typeof VLMMonitorRequestSchema>

export const VodStreamPreferenceSchema = z
  .enum(['main', 'sub'])
  .meta({
    description:
      'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
  })
  .meta({ ref: 'VodStreamPreference' })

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
