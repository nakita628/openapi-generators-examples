import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddNewCollaboratorRequestSchema = type({
  'collaborator_type?': 'string',
  'user_email?': 'string',
  'user_id?': 'string.uuid',
})
  .describe('required subset of collaborator data to get a permission')
  .configure({ ref: 'add_new_collaborator_request' })

export type AddNewCollaboratorRequest = typeof AddNewCollaboratorRequestSchema.infer

export const BaseModelSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string.uuid',
  'id?': 'string.uuid',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_by?': 'string.uuid',
})
  .describe('Base model for all types')
  .configure({ ref: 'base_model' })

export type BaseModel = typeof BaseModelSchema.infer

export const CachePostRequestSchema = type({
  'current_user_id?': 'string.uuid',
  'nonce?': 'string.uuid',
  'subdocument?': 'string',
}).configure({ ref: 'cache_post_request' })

export type CachePostRequest = typeof CachePostRequestSchema.infer

export const CollaboratorBulkUpdateRequestSchema = type({
  'active?': 'boolean',
  'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user_id?': 'string.uuid',
})
  .describe('allows for bulk updating of user_ids and active status based on a lead id or user_id')
  .configure({ ref: 'collaborator_bulk_update_request' })

export type CollaboratorBulkUpdateRequest = typeof CollaboratorBulkUpdateRequestSchema.infer

export const CreateSessionRequestSchema = type({
  'collaboratorUserId?': 'string.uuid',
  'host?': 'string',
})
  .describe('Request body for creating a session')
  .configure({ ref: 'create_session_request' })

export type CreateSessionRequest = typeof CreateSessionRequestSchema.infer

export const EventSchema = type(BaseModelSchema)
  .and(
    type({
      'attributes?': 'string',
      'chat_prompt?': 'string',
      'conversation_id?': 'string',
      'dom_selectors?': 'string',
      'is_chat_hidden?': 'boolean',
      'is_notify_enabled?': 'boolean',
      'name?': 'string',
    }),
  )
  .describe('An Story Event object')
  .configure({ ref: 'event' })

export type Event = typeof EventSchema.infer

export const FileUploadSchema = type({
  'content_length?': 'number.integer',
  'file?': 'string',
  'file_name?': 'string',
  'mimetype?': 'string',
})
  .describe('A Base64 encoded file object')
  .configure({ ref: 'file_upload' })

export type FileUpload = typeof FileUploadSchema.infer

export const ManageEventSchema = type({
  'action?': "'create' | 'fire' | 'change' | 'delete'",
  'action_params?': 'unknown',
  'name?': 'string | null',
}).configure({ ref: 'manage_event' })

export type ManageEvent = typeof ManageEventSchema.infer

export const MessageSchema = type({
  'body?': 'string',
  'id?': 'string',
  'remote?': 'boolean',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string.uuid',
  'userName?': 'string',
})
  .describe('A conversation message')
  .configure({ ref: 'message' })

export type Message = typeof MessageSchema.infer

export const ModifyInactiveCollaboratorSchema = type({
  'action?': 'string',
  'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user_id?': 'string.uuid',
})
  .describe(
    'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
  )
  .configure({ ref: 'modify_inactive_collaborator' })

export type ModifyInactiveCollaborator = typeof ModifyInactiveCollaboratorSchema.infer

export const OoxmlDocumentSchema = type(BaseModelSchema)
  .and(
    type({
      'delete_target_on_story_delete?': 'boolean',
      'ooxml_automation_id?': 'string.uuid',
      'story_id?': 'string.uuid',
    }),
  )
  .describe('A reference to an Ooxml Automation Document from the Presalytics Ooxml Automation API')
  .configure({ ref: 'ooxml_document' })

export type OoxmlDocument = typeof OoxmlDocumentSchema.infer

export const OutlineSchema = type({ 'outline?': 'string' })
  .describe('story_outline (json object)')
  .configure({ ref: 'outline' })

export type Outline = typeof OutlineSchema.infer

export const PermissionTypeSchema = type(BaseModelSchema)
  .and(
    type({
      'can_add_collaborators?': 'boolean',
      'can_delete?': 'boolean',
      'can_edit?': 'boolean',
      'can_view?': 'boolean',
      'name?': 'string',
    }),
  )
  .describe('A permission type that can be applied to story collaborator')
  .configure({ ref: 'permission_type' })

export type PermissionType = typeof PermissionTypeSchema.infer

export const ProblemDetailSchema = type({
  'detail?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string',
  'type?': 'string',
})
  .describe('Error reponse model')
  .configure({ ref: 'problem_detail' })

export type ProblemDetail = typeof ProblemDetailSchema.infer

export const StoryCollaboratorSchema = type(BaseModelSchema)
  .and(
    type({
      'active?': 'boolean | null',
      'email?': 'string',
      'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'name?': 'string',
      'permission_type?': type(PermissionTypeSchema).or('null'),
      'permission_type_id?': 'string.uuid',
      'story_id?': 'string.uuid',
      'user_id?': 'string.uuid',
    }),
  )
  .describe('Description of a user that can collaborate on a story')
  .configure({ ref: 'story_collaborator' })

export type StoryCollaborator = typeof StoryCollaboratorSchema.infer

export const ViewSchema = type(BaseModelSchema)
  .and(
    type({
      'active_msecs?': 'number.integer',
      'additional?': 'string',
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page_number?': 'number.integer',
      'session_id?': 'string.uuid',
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'total_msecs?': 'number.integer',
    }),
  )
  .describe('A Page view within a session-create')
  .configure({ ref: 'view' })

export type View = typeof ViewSchema.infer

export const SessionSchema = type(BaseModelSchema)
  .and(
    type({
      'collaborator?': StoryCollaboratorSchema,
      'collaborator_id?': 'string.uuid',
      'host?': 'string',
      'outline_revision?': 'number.integer',
      'views?': type(ViewSchema).array(),
    }),
  )
  .describe('A user session with an open story')
  .configure({ ref: 'session' })

export type Session = typeof SessionSchema.infer

export const StatusSchema = type({ 'status?': 'string' })
  .describe('Status response when returning 202s')
  .configure({ ref: 'status' })

export type Status = typeof StatusSchema.infer

export const StoryOutlineHistorySchema = type(BaseModelSchema)
  .and(
    type({
      'collaborator_user_id?': 'string.uuid',
      'outline?': 'string',
      'revision_number?': 'number.integer',
      'story_id?': 'string.uuid',
    }),
  )
  .describe('A revision repository for story outlines')
  .configure({ ref: 'story_outline_history' })

export type StoryOutlineHistory = typeof StoryOutlineHistorySchema.infer

export const StorySchema = type(BaseModelSchema)
  .and(
    type({
      'collaborators?': type(StoryCollaboratorSchema).array(),
      'is_public?': 'boolean',
      'ooxml_documents?': type(OoxmlDocumentSchema).array(),
      'outline?': 'string | null',
      'outline_history?': type(StoryOutlineHistorySchema).array(),
      'revision?': 'number.integer',
      'title?': 'string',
    }),
  )
  .describe('Model for story objects')
  .configure({ ref: 'story' })

export type Story = typeof StorySchema.infer

export const D3IdParamsSchema = resolver(type('string'))
export const FigureIdParamsSchema = resolver(type('string'))
export const FullParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IdParamsSchema = resolver(type('string.uuid'))
export const IncludeOutlineParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncludeRelationshipsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const NonceParamsSchema = resolver(type('string.uuid'))
export const ObsoleteIdParamsSchema = resolver(type('string.uuid'))
export const OoxmlAutomationIdParamsSchema = resolver(type('string.uuid'))
export const PermissiontypeParamsSchema = resolver(type('string'))
export const RefreshCacheParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ReplaceExistingParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const SchemaVersionParamsSchema = resolver(type('string'))
export const SessionIdParamsSchema = resolver(type('string.uuid'))
export const StoryCollaboratorUseridParamsSchema = resolver(type('string.uuid'))
export const ViewIdParamsSchema = resolver(type('string.uuid'))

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
