import { type } from 'arktype'

export const AddNewCollaboratorRequestSchema = type({
  'collaborator_type?': 'string',
  'user_email?': 'string',
  'user_id?': 'string.uuid',
}).describe('required subset of collaborator data to get a permission')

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
}).describe('Base model for all types')

export type BaseModel = typeof BaseModelSchema.infer

export const CachePostRequestSchema = type({
  'current_user_id?': 'string.uuid',
  'nonce?': 'string.uuid',
  'subdocument?': 'string',
})

export type CachePostRequest = typeof CachePostRequestSchema.infer

export const CollaboratorBulkUpdateRequestSchema = type({
  'active?': 'boolean',
  'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user_id?': 'string.uuid',
}).describe('allows for bulk updating of user_ids and active status based on a lead id or user_id')

export type CollaboratorBulkUpdateRequest = typeof CollaboratorBulkUpdateRequestSchema.infer

export const CreateSessionRequestSchema = type({
  'collaboratorUserId?': 'string.uuid',
  'host?': 'string',
}).describe('Request body for creating a session')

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

export type Event = typeof EventSchema.infer

export const FileUploadSchema = type({
  'content_length?': 'number.integer',
  'file?': 'string',
  'file_name?': 'string',
  'mimetype?': 'string',
}).describe('A Base64 encoded file object')

export type FileUpload = typeof FileUploadSchema.infer

export const ManageEventSchema = type({
  'action?': "'create' | 'fire' | 'change' | 'delete'",
  'action_params?': 'unknown',
  'name?': 'string | null',
})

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
}).describe('A conversation message')

export type Message = typeof MessageSchema.infer

export const ModifyInactiveCollaboratorSchema = type({
  'action?': 'string',
  'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user_id?': 'string.uuid',
}).describe(
  'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
)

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

export type OoxmlDocument = typeof OoxmlDocumentSchema.infer

export const OutlineSchema = type({ 'outline?': 'string' }).describe('story_outline (json object)')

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

export type PermissionType = typeof PermissionTypeSchema.infer

export const ProblemDetailSchema = type({
  'detail?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string',
  'type?': 'string',
}).describe('Error reponse model')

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

export type Session = typeof SessionSchema.infer

export const StatusSchema = type({ 'status?': 'string' }).describe(
  'Status response when returning 202s',
)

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

export type Story = typeof StorySchema.infer

export const D3IdParamsSchema = type('string')
export const FigureIdParamsSchema = type('string')
export const FullParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const IdParamsSchema = type('string.uuid')
export const IncludeOutlineParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const IncludeRelationshipsParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const NonceParamsSchema = type('string.uuid')
export const ObsoleteIdParamsSchema = type('string.uuid')
export const OoxmlAutomationIdParamsSchema = type('string.uuid')
export const PermissiontypeParamsSchema = type('string')
export const RefreshCacheParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ReplaceExistingParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const SchemaVersionParamsSchema = type('string')
export const SessionIdParamsSchema = type('string.uuid')
export const StoryCollaboratorUseridParamsSchema = type('string.uuid')
export const ViewIdParamsSchema = type('string.uuid')

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const AcceptedResponse = {
  content: { 'application/json': { schema: StatusSchema } },
  description: 'Accepted',
}
export const BadrequestResponse = {
  content: { 'application/json': { schema: ProblemDetailSchema } },
  description: 'Bad Request',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: ProblemDetailSchema } },
  description: 'Forbidden',
}
export const GoneResponse = { description: 'Gone' }
export const NotfoundResponse = {
  content: { 'application/json': { schema: ProblemDetailSchema } },
  description: 'Not found',
}
export const OutlineResponse = {
  content: { 'application/json': { schema: OutlineSchema } },
  description: 'Success responses with story object',
}
export const StoryResponse = {
  content: { 'application/json': { schema: StorySchema } },
  description: 'Success responses with story object',
}
export const SuccessResponseNoContentResponse = { description: 'Success' }
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: ProblemDetailSchema } },
  description: 'Unauthorized',
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: ProblemDetailSchema } },
  description: 'Unprocessable Entity',
}
export const UnsupportedMediaTypeResponse = {
  content: { 'application/json': { schema: ProblemDetailSchema } },
  description: 'Unsupported Media Type',
}
