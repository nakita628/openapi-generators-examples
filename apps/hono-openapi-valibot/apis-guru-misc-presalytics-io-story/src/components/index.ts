import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AddNewCollaboratorRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collaborator_type: v.string(),
        user_email: v.string(),
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    v.description('required subset of collaborator data to get a permission'),
  ),
  v.metadata({ ref: 'add_new_collaborator_request' }),
)

export type AddNewCollaboratorRequest = v.InferOutput<typeof AddNewCollaboratorRequestSchema>

export const BaseModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        created_by: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updated_by: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    v.description('Base model for all types'),
  ),
  v.metadata({ ref: 'base_model' }),
)

export type BaseModel = v.InferOutput<typeof BaseModelSchema>

export const CachePostRequestSchema = v.pipe(
  v.partial(
    v.object({
      current_user_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      nonce: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      subdocument: v.string(),
    }),
  ),
  v.metadata({ ref: 'cache_post_request' }),
)

export type CachePostRequest = v.InferOutput<typeof CachePostRequestSchema>

export const CollaboratorBulkUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.boolean(),
        lead_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    v.description(
      'allows for bulk updating of user_ids and active status based on a lead id or user_id',
    ),
  ),
  v.metadata({ ref: 'collaborator_bulk_update_request' }),
)

export type CollaboratorBulkUpdateRequest = v.InferOutput<
  typeof CollaboratorBulkUpdateRequestSchema
>

export const CreateSessionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collaboratorUserId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        host: v.string(),
      }),
    ),
    v.description('Request body for creating a session'),
  ),
  v.metadata({ ref: 'create_session_request' }),
)

export type CreateSessionRequest = v.InferOutput<typeof CreateSessionRequestSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseModelSchema,
      v.partial(
        v.object({
          attributes: v.string(),
          chat_prompt: v.string(),
          conversation_id: v.string(),
          dom_selectors: v.string(),
          is_chat_hidden: v.boolean(),
          is_notify_enabled: v.boolean(),
          name: v.string(),
        }),
      ),
    ]),
    v.description('An Story Event object'),
  ),
  v.metadata({ ref: 'event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const FileUploadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content_length: v.pipe(v.number(), v.integer()),
        file: v.string(),
        file_name: v.string(),
        mimetype: v.string(),
      }),
    ),
    v.description('A Base64 encoded file object'),
  ),
  v.metadata({ ref: 'file_upload' }),
)

export type FileUpload = v.InferOutput<typeof FileUploadSchema>

export const ManageEventSchema = v.pipe(
  v.partial(
    v.object({
      action: v.picklist(['create', 'fire', 'change', 'delete']),
      action_params: v.any(),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'manage_event' }),
)

export type ManageEvent = v.InferOutput<typeof ManageEventSchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        body: v.string(),
        id: v.string(),
        remote: v.boolean(),
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userName: v.string(),
      }),
    ),
    v.description('A conversation message'),
  ),
  v.metadata({ ref: 'message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ModifyInactiveCollaboratorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.string(),
        lead_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    v.description(
      'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
    ),
  ),
  v.metadata({ ref: 'modify_inactive_collaborator' }),
)

export type ModifyInactiveCollaborator = v.InferOutput<typeof ModifyInactiveCollaboratorSchema>

export const OoxmlDocumentSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseModelSchema,
      v.partial(
        v.object({
          delete_target_on_story_delete: v.boolean(),
          ooxml_automation_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          story_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'A reference to an Ooxml Automation Document from the Presalytics Ooxml Automation API',
    ),
  ),
  v.metadata({ ref: 'ooxml_document' }),
)

export type OoxmlDocument = v.InferOutput<typeof OoxmlDocumentSchema>

export const OutlineSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ outline: v.string() })),
    v.description('story_outline (json object)'),
  ),
  v.metadata({ ref: 'outline' }),
)

export type Outline = v.InferOutput<typeof OutlineSchema>

export const PermissionTypeSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseModelSchema,
      v.partial(
        v.object({
          can_add_collaborators: v.boolean(),
          can_delete: v.boolean(),
          can_edit: v.boolean(),
          can_view: v.boolean(),
          name: v.string(),
        }),
      ),
    ]),
    v.description('A permission type that can be applied to story collaborator'),
  ),
  v.metadata({ ref: 'permission_type' }),
)

export type PermissionType = v.InferOutput<typeof PermissionTypeSchema>

export const ProblemDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.string(),
        status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        title: v.string(),
        type: v.string(),
      }),
    ),
    v.description('Error reponse model'),
  ),
  v.metadata({ ref: 'problem_detail' }),
)

export type ProblemDetail = v.InferOutput<typeof ProblemDetailSchema>

export const StoryCollaboratorSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseModelSchema,
      v.partial(
        v.object({
          active: v.nullable(v.boolean()),
          email: v.string(),
          lead_id: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          name: v.string(),
          permission_type: v.nullable(PermissionTypeSchema),
          permission_type_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          story_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          user_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ]),
    v.description('Description of a user that can collaborate on a story'),
  ),
  v.metadata({ ref: 'story_collaborator' }),
)

export type StoryCollaborator = v.InferOutput<typeof StoryCollaboratorSchema>

export const ViewSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseModelSchema,
      v.partial(
        v.object({
          active_msecs: v.pipe(v.number(), v.integer()),
          additional: v.string(),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page_number: v.pipe(v.number(), v.integer()),
          session_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          start_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          total_msecs: v.pipe(v.number(), v.integer()),
        }),
      ),
    ]),
    v.description('A Page view within a session-create'),
  ),
  v.metadata({ ref: 'view' }),
)

export type View = v.InferOutput<typeof ViewSchema>

export const SessionSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseModelSchema,
      v.partial(
        v.object({
          collaborator: StoryCollaboratorSchema,
          collaborator_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          host: v.string(),
          outline_revision: v.pipe(v.number(), v.integer()),
          views: v.array(ViewSchema),
        }),
      ),
    ]),
    v.description('A user session with an open story'),
  ),
  v.metadata({ ref: 'session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ status: v.string() })),
    v.description('Status response when returning 202s'),
  ),
  v.metadata({ ref: 'status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StoryOutlineHistorySchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseModelSchema,
      v.partial(
        v.object({
          collaborator_user_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          outline: v.string(),
          revision_number: v.pipe(v.number(), v.integer()),
          story_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ]),
    v.description('A revision repository for story outlines'),
  ),
  v.metadata({ ref: 'story_outline_history' }),
)

export type StoryOutlineHistory = v.InferOutput<typeof StoryOutlineHistorySchema>

export const StorySchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseModelSchema,
      v.partial(
        v.object({
          collaborators: v.array(StoryCollaboratorSchema),
          is_public: v.boolean(),
          ooxml_documents: v.array(OoxmlDocumentSchema),
          outline: v.nullable(v.string()),
          outline_history: v.array(StoryOutlineHistorySchema),
          revision: v.pipe(v.number(), v.integer()),
          title: v.string(),
        }),
      ),
    ]),
    v.description('Model for story objects'),
  ),
  v.metadata({ ref: 'story' }),
)

export type Story = v.InferOutput<typeof StorySchema>

export const D3IdParamsSchema = resolver(v.string())
export const FigureIdParamsSchema = resolver(v.string())
export const FullParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const IncludeOutlineParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IncludeRelationshipsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const NonceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ObsoleteIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const OoxmlAutomationIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const PermissiontypeParamsSchema = resolver(v.string())
export const RefreshCacheParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ReplaceExistingParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const SchemaVersionParamsSchema = resolver(v.string())
export const SessionIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const StoryCollaboratorUseridParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ViewIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const AcceptedResponse = {
  content: { 'application/json': { schema: resolver(StatusSchema) } },
  description: 'Accepted',
}
export const BadrequestResponse = {
  content: { 'application/json': { schema: resolver(ProblemDetailSchema) } },
  description: 'Bad Request',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(ProblemDetailSchema) } },
  description: 'Forbidden',
}
export const GoneResponse = { description: 'Gone' }
export const NotfoundResponse = {
  content: { 'application/json': { schema: resolver(ProblemDetailSchema) } },
  description: 'Not found',
}
export const OutlineResponse = {
  content: { 'application/json': { schema: resolver(OutlineSchema) } },
  description: 'Success responses with story object',
}
export const StoryResponse = {
  content: { 'application/json': { schema: resolver(StorySchema) } },
  description: 'Success responses with story object',
}
export const SuccessResponseNoContentResponse = { description: 'Success' }
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: resolver(ProblemDetailSchema) } },
  description: 'Unauthorized',
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: resolver(ProblemDetailSchema) } },
  description: 'Unprocessable Entity',
}
export const UnsupportedMediaTypeResponse = {
  content: { 'application/json': { schema: resolver(ProblemDetailSchema) } },
  description: 'Unsupported Media Type',
}
