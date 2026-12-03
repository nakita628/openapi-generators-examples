import * as v from 'valibot'

export const AppConfigSetBodySchema = v.pipe(
  v.object({
    requires_restart: v.optional(v.pipe(v.number(), v.integer()), 1),
    update_topic: v.optional(v.union([v.string(), v.null()])),
    config_data: v.optional(v.union([v.any(), v.null()])),
    skip_save: v.optional(v.boolean(), false),
    replace_paths: v.optional(v.array(v.string())),
  }),
  v.metadata({ ref: 'AppConfigSetBody' }),
)

export type AppConfigSetBody = v.InferOutput<typeof AppConfigSetBodySchema>

export const AppPostLoginBodySchema = v.pipe(
  v.object({ user: v.string(), password: v.string() }),
  v.metadata({ ref: 'AppPostLoginBody' }),
)

export type AppPostLoginBody = v.InferOutput<typeof AppPostLoginBodySchema>

export const AppPostUsersBodySchema = v.pipe(
  v.object({
    username: v.string(),
    password: v.string(),
    role: v.optional(v.union([v.string(), v.null()]), 'viewer'),
  }),
  v.metadata({ ref: 'AppPostUsersBody' }),
)

export type AppPostUsersBody = v.InferOutput<typeof AppPostUsersBodySchema>

export const AppPutPasswordBodySchema = v.pipe(
  v.object({ password: v.string(), old_password: v.optional(v.union([v.string(), v.null()])) }),
  v.metadata({ ref: 'AppPutPasswordBody' }),
)

export type AppPutPasswordBody = v.InferOutput<typeof AppPutPasswordBodySchema>

export const AppPutRoleBodySchema = v.pipe(
  v.object({ role: v.string() }),
  v.metadata({ ref: 'AppPutRoleBody' }),
)

export type AppPutRoleBody = v.InferOutput<typeof AppPutRoleBodySchema>

export const AudioTranscriptionBodySchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('ID of the event to transcribe audio for')),
  }),
  v.metadata({ ref: 'AudioTranscriptionBody' }),
)

export type AudioTranscriptionBody = v.InferOutput<typeof AudioTranscriptionBodySchema>

export const BatchExportItemSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BatchExportItem' }),
)

export type BatchExportItem = v.InferOutput<typeof BatchExportItemSchema>

export const ExportStreamEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['auto', 'main', 'sub']),
    v.description(
      'Which recorded stream an export should be built from.\n\n``auto`` keeps the merged timeline: main where it exists, sub filling\nthe gaps main has already aged out of. Pinning to one stream trades\nthat coverage for a uniform source, which is always a plain stream\ncopy since nothing hands off mid-export.',
    ),
  ),
  v.metadata({ ref: 'ExportStreamEnum' }),
)

export type ExportStreamEnum = v.InferOutput<typeof ExportStreamEnumSchema>

export const BatchExportBodySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BatchExportBody' }),
)

export type BatchExportBody = v.InferOutput<typeof BatchExportBodySchema>

export const BatchExportResultModelSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Queue status for this camera export'),
        ),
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
  ),
  v.metadata({ ref: 'BatchExportResultModel' }),
)

export type BatchExportResultModel = v.InferOutput<typeof BatchExportResultModelSchema>

export const BatchExportResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchExportResponse' }),
)

export type BatchExportResponse = v.InferOutput<typeof BatchExportResponseSchema>

export const BodyRecognizeFaceFacesRecognizePostSchema = v.pipe(
  v.object({ file: v.string() }),
  v.metadata({ ref: 'Body_recognize_face_faces_recognize_post' }),
)

export type BodyRecognizeFaceFacesRecognizePost = v.InferOutput<
  typeof BodyRecognizeFaceFacesRecognizePostSchema
>

export const BodyRegisterFaceFacesNameRegisterPostSchema = v.pipe(
  v.object({ file: v.string() }),
  v.metadata({ ref: 'Body_register_face_faces__name__register_post' }),
)

export type BodyRegisterFaceFacesNameRegisterPost = v.InferOutput<
  typeof BodyRegisterFaceFacesNameRegisterPostSchema
>

export const CameraSetBodySchema = v.pipe(
  v.object({ value: v.pipe(v.string(), v.description('The value to set for the feature')) }),
  v.metadata({ ref: 'CameraSetBody' }),
)

export type CameraSetBody = v.InferOutput<typeof CameraSetBodySchema>

export const ChaptersEnumSchema = v.pipe(
  v.picklist(['none', 'recording_segments', 'review_items']),
  v.metadata({ ref: 'ChaptersEnum' }),
)

export type ChaptersEnum = v.InferOutput<typeof ChaptersEnumSchema>

export const ChatMessageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ChatMessage' }),
)

export type ChatMessage = v.InferOutput<typeof ChatMessageSchema>

export const ChatCompletionRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ChatCompletionRequest' }),
)

export type ChatCompletionRequest = v.InferOutput<typeof ChatCompletionRequestSchema>

export const DayReviewSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DayReview' }),
)

export type DayReview = v.InferOutput<typeof DayReviewSchema>

export const DebugReplayStartBodySchema = v.pipe(
  v.pipe(
    v.object({ camera: v.string(), start_time: v.number(), end_time: v.number() }),
    v.description('Request body for starting a debug replay session.'),
  ),
  v.metadata({ ref: 'DebugReplayStartBody' }),
)

export type DebugReplayStartBody = v.InferOutput<typeof DebugReplayStartBodySchema>

export const DebugReplayStartFromExportBodySchema = v.pipe(
  v.pipe(
    v.object({ export_id: v.string() }),
    v.description('Request body for starting a debug replay session from an export.'),
  ),
  v.metadata({ ref: 'DebugReplayStartFromExportBody' }),
)

export type DebugReplayStartFromExportBody = v.InferOutput<
  typeof DebugReplayStartFromExportBodySchema
>

export const DebugReplayStartResponseSchema = v.pipe(
  v.pipe(
    v.object({ success: v.boolean(), replay_camera: v.string(), job_id: v.string() }),
    v.description('Response for starting a debug replay session.'),
  ),
  v.metadata({ ref: 'DebugReplayStartResponse' }),
)

export type DebugReplayStartResponse = v.InferOutput<typeof DebugReplayStartResponseSchema>

export const DebugReplayStatusResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DebugReplayStatusResponse' }),
)

export type DebugReplayStatusResponse = v.InferOutput<typeof DebugReplayStatusResponseSchema>

export const DebugReplayStopResponseSchema = v.pipe(
  v.pipe(
    v.object({ success: v.boolean() }),
    v.description('Response for stopping a debug replay session.'),
  ),
  v.metadata({ ref: 'DebugReplayStopResponse' }),
)

export type DebugReplayStopResponse = v.InferOutput<typeof DebugReplayStopResponseSchema>

export const DeleteFaceImagesBodySchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.array(v.string()),
      v.description('List of image filenames to delete from the face folder'),
    ),
  }),
  v.metadata({ ref: 'DeleteFaceImagesBody' }),
)

export type DeleteFaceImagesBody = v.InferOutput<typeof DeleteFaceImagesBodySchema>

export const HardwareUnitSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HardwareUnit' }),
)

export type HardwareUnit = v.InferOutput<typeof HardwareUnitSchema>

export const DetectionHardwareSchema = v.pipe(
  v.pipe(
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
        v.description(
          'Whether this hardware can run more inference processes than there are units.',
        ),
      ),
    }),
    v.description('A kind of detection hardware, and every unit of it that was found.'),
  ),
  v.metadata({ ref: 'DetectionHardware' }),
)

export type DetectionHardware = v.InferOutput<typeof DetectionHardwareSchema>

export const EventCreateResponseSchema = v.pipe(
  v.object({ success: v.boolean(), message: v.string(), event_id: v.string() }),
  v.metadata({ ref: 'EventCreateResponse' }),
)

export type EventCreateResponse = v.InferOutput<typeof EventCreateResponseSchema>

export const EventMultiDeleteResponseSchema = v.pipe(
  v.object({
    success: v.boolean(),
    deleted_events: v.array(v.string()),
    not_found_events: v.array(v.string()),
  }),
  v.metadata({ ref: 'EventMultiDeleteResponse' }),
)

export type EventMultiDeleteResponse = v.InferOutput<typeof EventMultiDeleteResponseSchema>

export const EventResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EventResponse' }),
)

export type EventResponse = v.InferOutput<typeof EventResponseSchema>

export const EventUploadPlusResponseSchema = v.pipe(
  v.object({ success: v.boolean(), plus_id: v.string() }),
  v.metadata({ ref: 'EventUploadPlusResponse' }),
)

export type EventUploadPlusResponse = v.InferOutput<typeof EventUploadPlusResponseSchema>

export const EventsAttributesBodySchema = v.pipe(
  v.partial(v.object({ attributes: v.array(v.string()) })),
  v.metadata({ ref: 'EventsAttributesBody' }),
)

export type EventsAttributesBody = v.InferOutput<typeof EventsAttributesBodySchema>

export const EventsCreateBodySchema = v.pipe(
  v.object({
    sub_label: v.optional(v.union([v.string(), v.null()])),
    score: v.optional(v.union([v.number(), v.null()]), 0),
    duration: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 30),
    include_recording: v.optional(v.union([v.boolean(), v.null()]), true),
    draw: v.optional(v.union([v.any(), v.null()]), {}),
    pre_capture: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.metadata({ ref: 'EventsCreateBody' }),
)

export type EventsCreateBody = v.InferOutput<typeof EventsCreateBodySchema>

export const EventsDeleteBodySchema = v.pipe(
  v.object({ event_ids: v.array(v.string()) }),
  v.metadata({ ref: 'EventsDeleteBody' }),
)

export type EventsDeleteBody = v.InferOutput<typeof EventsDeleteBodySchema>

export const EventsDescriptionBodySchema = v.pipe(
  v.object({ description: v.union([v.string(), v.null()]) }),
  v.metadata({ ref: 'EventsDescriptionBody' }),
)

export type EventsDescriptionBody = v.InferOutput<typeof EventsDescriptionBodySchema>

export const EventsEndBodySchema = v.pipe(
  v.partial(v.object({ end_time: v.union([v.number(), v.null()]) })),
  v.metadata({ ref: 'EventsEndBody' }),
)

export type EventsEndBody = v.InferOutput<typeof EventsEndBodySchema>

export const EventsLPRBodySchema = v.pipe(
  v.object({
    recognizedLicensePlate: v.pipe(v.string(), v.maxCodePoints(100)),
    recognizedLicensePlateScore: v.optional(
      v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
    ),
  }),
  v.metadata({ ref: 'EventsLPRBody' }),
)

export type EventsLPRBody = v.InferOutput<typeof EventsLPRBodySchema>

export const EventsSubLabelBodySchema = v.pipe(
  v.object({
    subLabel: v.pipe(v.string(), v.maxCodePoints(100)),
    subLabelScore: v.optional(v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()])),
    camera: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'EventsSubLabelBody' }),
)

export type EventsSubLabelBody = v.InferOutput<typeof EventsSubLabelBodySchema>

export const ExportBulkDeleteBodySchema = v.pipe(
  v.pipe(
    v.object({ ids: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)) }),
    v.description('Request body for bulk deleting exports.'),
  ),
  v.metadata({ ref: 'ExportBulkDeleteBody' }),
)

export type ExportBulkDeleteBody = v.InferOutput<typeof ExportBulkDeleteBodySchema>

export const ExportBulkReassignBodySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExportBulkReassignBody' }),
)

export type ExportBulkReassignBody = v.InferOutput<typeof ExportBulkReassignBodySchema>

export const ExportCaseCreateBodySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExportCaseCreateBody' }),
)

export type ExportCaseCreateBody = v.InferOutput<typeof ExportCaseCreateBodySchema>

export const ExportCaseModelSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExportCaseModel' }),
)

export type ExportCaseModel = v.InferOutput<typeof ExportCaseModelSchema>

export const ExportCaseUpdateBodySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExportCaseUpdateBody' }),
)

export type ExportCaseUpdateBody = v.InferOutput<typeof ExportCaseUpdateBodySchema>

export const ExportJobModelSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExportJobModel' }),
)

export type ExportJobModel = v.InferOutput<typeof ExportJobModelSchema>

export const ExportModelSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExportModel' }),
)

export type ExportModel = v.InferOutput<typeof ExportModelSchema>

export const PlaybackSourceEnumSchema = v.pipe(
  v.picklist(['recordings', 'preview']),
  v.metadata({ ref: 'PlaybackSourceEnum' }),
)

export type PlaybackSourceEnum = v.InferOutput<typeof PlaybackSourceEnumSchema>

export const ExportRecordingsBodySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ExportRecordingsBody' }),
)

export type ExportRecordingsBody = v.InferOutput<typeof ExportRecordingsBodySchema>

export const ExportRecordingsCustomBodySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ExportRecordingsCustomBody' }),
)

export type ExportRecordingsCustomBody = v.InferOutput<typeof ExportRecordingsCustomBodySchema>

export const ExportRenameBodySchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.maxCodePoints(256)) }),
  v.metadata({ ref: 'ExportRenameBody' }),
)

export type ExportRenameBody = v.InferOutput<typeof ExportRenameBodySchema>

export const ExtensionSchema = v.pipe(
  v.picklist(['webp', 'png', 'jpg', 'jpeg']),
  v.metadata({ ref: 'Extension' }),
)

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const FaceRecognitionResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FaceRecognitionResponse' }),
)

export type FaceRecognitionResponse = v.InferOutput<typeof FaceRecognitionResponseSchema>

export const FacesResponseSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.array(v.string())),
    v.description(
      'Response model for the get_faces endpoint.\n\nReturns a mapping of face names to lists of image filenames.\nEach face name corresponds to a directory in the faces folder,\nand the list contains the names of image files for that face.\n\nExample:\n    {\n        "john_doe": ["face1.webp", "face2.jpg"],\n        "jane_smith": ["face3.png"]\n    }',
    ),
  ),
  v.metadata({ ref: 'FacesResponse' }),
)

export type FacesResponse = v.InferOutput<typeof FacesResponseSchema>

export const GenAIProviderEnumSchema = v.pipe(
  v.picklist(['openai', 'azure_openai', 'gemini', 'ollama', 'llamacpp']),
  v.metadata({ ref: 'GenAIProviderEnum' }),
)

export type GenAIProviderEnum = v.InferOutput<typeof GenAIProviderEnumSchema>

export const GenAIProbeBodySchema = v.pipe(
  v.object({
    provider: GenAIProviderEnumSchema,
    name: v.optional(v.union([v.string(), v.null()])),
    api_key: v.optional(v.union([v.string(), v.null()])),
    base_url: v.optional(v.union([v.string(), v.null()])),
    provider_options: v.optional(v.any()),
  }),
  v.metadata({ ref: 'GenAIProbeBody' }),
)

export type GenAIProbeBody = v.InferOutput<typeof GenAIProbeBodySchema>

export const GenerateObjectExamplesBodySchema = v.pipe(
  v.object({
    model_name: v.pipe(v.string(), v.description('Name of the classification model')),
    label: v.pipe(
      v.string(),
      v.description("Object label to collect examples for (e.g., 'person', 'car')"),
    ),
  }),
  v.metadata({ ref: 'GenerateObjectExamplesBody' }),
)

export type GenerateObjectExamplesBody = v.InferOutput<typeof GenerateObjectExamplesBodySchema>

export const GenerateStateExamplesBodySchema = v.pipe(
  v.object({
    model_name: v.pipe(v.string(), v.description('Name of the classification model')),
    cameras: v.pipe(
      v.record(v.string(), v.tuple([v.number(), v.number(), v.number(), v.number()])),
      v.description(
        'Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)',
      ),
    ),
  }),
  v.metadata({ ref: 'GenerateStateExamplesBody' }),
)

export type GenerateStateExamplesBody = v.InferOutput<typeof GenerateStateExamplesBodySchema>

export const GenericResponseSchema = v.pipe(
  v.object({ success: v.boolean(), message: v.string() }),
  v.metadata({ ref: 'GenericResponse' }),
)

export type GenericResponse = v.InferOutput<typeof GenericResponseSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    msg: v.string(),
    type: v.string(),
    input: v.optional(v.any()),
    ctx: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const HwaccelFamilySchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('Stable identifier for this kind of hardware decoding.'),
      ),
      presets: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.",
        ),
      ),
    }),
    v.description('A kind of hardware decoding, and the presets that drive it.'),
  ),
  v.metadata({ ref: 'HwaccelFamily' }),
)

export type HwaccelFamily = v.InferOutput<typeof HwaccelFamilySchema>

export const HwaccelRecommendationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HwaccelRecommendation' }),
)

export type HwaccelRecommendation = v.InferOutput<typeof HwaccelRecommendationSchema>

export const Last24HoursReviewSchema = v.pipe(
  v.object({
    reviewed_alert: v.pipe(v.number(), v.integer()),
    reviewed_detection: v.pipe(v.number(), v.integer()),
    total_alert: v.pipe(v.number(), v.integer()),
    total_detection: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'Last24HoursReview' }),
)

export type Last24HoursReview = v.InferOutput<typeof Last24HoursReviewSchema>

export const MediaSyncBodySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'MediaSyncBody' }),
)

export type MediaSyncBody = v.InferOutput<typeof MediaSyncBodySchema>

export const MotionSearchMetricsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MotionSearchMetricsResponse' }),
)

export type MotionSearchMetricsResponse = v.InferOutput<typeof MotionSearchMetricsResponseSchema>

export const MotionSearchRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MotionSearchRequest' }),
)

export type MotionSearchRequest = v.InferOutput<typeof MotionSearchRequestSchema>

export const MotionSearchResultSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.pipe(v.number(), v.description('Timestamp where change was detected')),
      change_percentage: v.pipe(v.number(), v.description('Percentage of ROI area that changed')),
    }),
    v.description('A single search result with timestamp and change info.'),
  ),
  v.metadata({ ref: 'MotionSearchResult' }),
)

export type MotionSearchResult = v.InferOutput<typeof MotionSearchResultSchema>

export const MotionSearchStartResponseSchema = v.pipe(
  v.pipe(
    v.object({ success: v.boolean(), message: v.string(), job_id: v.string() }),
    v.description('Response when motion search job starts.'),
  ),
  v.metadata({ ref: 'MotionSearchStartResponse' }),
)

export type MotionSearchStartResponse = v.InferOutput<typeof MotionSearchStartResponseSchema>

export const MotionSearchStatusResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MotionSearchStatusResponse' }),
)

export type MotionSearchStatusResponse = v.InferOutput<typeof MotionSearchStatusResponseSchema>

export const PreviewModelSchema = v.pipe(
  v.pipe(
    v.object({
      camera: v.pipe(v.string(), v.description('Camera name for this preview')),
      src: v.pipe(v.string(), v.description('Path to the preview video file')),
      type: v.pipe(v.string(), v.description('MIME type of the preview video (video/mp4)')),
      start: v.pipe(v.number(), v.description('Unix timestamp when the preview starts')),
      end: v.pipe(v.number(), v.description('Unix timestamp when the preview ends')),
    }),
    v.description('Model representing a single preview clip.'),
  ),
  v.metadata({ ref: 'PreviewModel' }),
)

export type PreviewModel = v.InferOutput<typeof PreviewModelSchema>

export const RegenerateDescriptionEnumSchema = v.pipe(
  v.picklist(['thumbnails', 'snapshot']),
  v.metadata({ ref: 'RegenerateDescriptionEnum' }),
)

export type RegenerateDescriptionEnum = v.InferOutput<typeof RegenerateDescriptionEnumSchema>

export const RenameFaceBodySchema = v.pipe(
  v.object({ new_name: v.pipe(v.string(), v.description('New name for the face')) }),
  v.metadata({ ref: 'RenameFaceBody' }),
)

export type RenameFaceBody = v.InferOutput<typeof RenameFaceBodySchema>

export const ReviewActivityMotionResponseSchema = v.pipe(
  v.object({ start_time: v.pipe(v.number(), v.integer()), motion: v.number(), camera: v.string() }),
  v.metadata({ ref: 'ReviewActivityMotionResponse' }),
)

export type ReviewActivityMotionResponse = v.InferOutput<typeof ReviewActivityMotionResponseSchema>

export const ReviewModifyMultipleBodySchema = v.pipe(
  v.object({
    ids: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
    reviewed: v.optional(v.boolean(), true),
  }),
  v.metadata({ ref: 'ReviewModifyMultipleBody' }),
)

export type ReviewModifyMultipleBody = v.InferOutput<typeof ReviewModifyMultipleBodySchema>

export const SeverityEnumSchema = v.pipe(
  v.picklist(['alert', 'detection']),
  v.metadata({ ref: 'SeverityEnum' }),
)

export type SeverityEnum = v.InferOutput<typeof SeverityEnumSchema>

export const ReviewSegmentResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ReviewSegmentResponse' }),
)

export type ReviewSegmentResponse = v.InferOutput<typeof ReviewSegmentResponseSchema>

export const ReviewSummaryResponseSchema = v.pipe(
  v.object({ last24Hours: Last24HoursReviewSchema, root: v.record(v.string(), DayReviewSchema) }),
  v.metadata({ ref: 'ReviewSummaryResponse' }),
)

export type ReviewSummaryResponse = v.InferOutput<typeof ReviewSummaryResponseSchema>

export const StartExportResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StartExportResponse' }),
)

export type StartExportResponse = v.InferOutput<typeof StartExportResponseSchema>

export const SubmitPlusBodySchema = v.pipe(
  v.object({ include_annotation: v.optional(v.pipe(v.number(), v.integer()), 1) }),
  v.metadata({ ref: 'SubmitPlusBody' }),
)

export type SubmitPlusBody = v.InferOutput<typeof SubmitPlusBodySchema>

export const ToolExecuteRequestSchema = v.pipe(
  v.pipe(
    v.object({ tool_name: v.string(), arguments: v.any() }),
    v.description('Request model for tool execution.'),
  ),
  v.metadata({ ref: 'ToolExecuteRequest' }),
)

export type ToolExecuteRequest = v.InferOutput<typeof ToolExecuteRequestSchema>

export const TriggerTypeSchema = v.pipe(
  v.picklist(['thumbnail', 'description']),
  v.metadata({ ref: 'TriggerType' }),
)

export type TriggerType = v.InferOutput<typeof TriggerTypeSchema>

export const TriggerEmbeddingBodySchema = v.pipe(
  v.object({
    type: TriggerTypeSchema,
    data: v.string(),
    threshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.5),
  }),
  v.metadata({ ref: 'TriggerEmbeddingBody' }),
)

export type TriggerEmbeddingBody = v.InferOutput<typeof TriggerEmbeddingBodySchema>

export const VLMMonitorRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VLMMonitorRequest' }),
)

export type VLMMonitorRequest = v.InferOutput<typeof VLMMonitorRequestSchema>

export const VodStreamPreferenceSchema = v.pipe(
  v.pipe(
    v.picklist(['main', 'sub']),
    v.description(
      'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
    ),
  ),
  v.metadata({ ref: 'VodStreamPreference' }),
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
