import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AddNewCollaboratorRequestSchema = z
  .object({
    collaborator_type: z.string().exactOptional(),
    user_email: z.string().exactOptional(),
    user_id: z.uuid().exactOptional(),
  })
  .meta({ description: 'required subset of collaborator data to get a permission' })
  .meta({ ref: 'add_new_collaborator_request' })

export type AddNewCollaboratorRequest = z.infer<typeof AddNewCollaboratorRequestSchema>

export const BaseModelSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_by: z.uuid().exactOptional(),
  })
  .meta({ description: 'Base model for all types' })
  .meta({ ref: 'base_model' })

export type BaseModel = z.infer<typeof BaseModelSchema>

export const CachePostRequestSchema = z
  .object({
    current_user_id: z.uuid().exactOptional(),
    nonce: z.uuid().exactOptional(),
    subdocument: z.string().exactOptional(),
  })
  .meta({ ref: 'cache_post_request' })

export type CachePostRequest = z.infer<typeof CachePostRequestSchema>

export const CollaboratorBulkUpdateRequestSchema = z
  .object({
    active: z.boolean().exactOptional(),
    lead_id: z.int32().exactOptional(),
    user_id: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'allows for bulk updating of user_ids and active status based on a lead id or user_id',
  })
  .meta({ ref: 'collaborator_bulk_update_request' })

export type CollaboratorBulkUpdateRequest = z.infer<typeof CollaboratorBulkUpdateRequestSchema>

export const CreateSessionRequestSchema = z
  .object({ collaboratorUserId: z.uuid().exactOptional(), host: z.string().exactOptional() })
  .meta({ description: 'Request body for creating a session' })
  .meta({ ref: 'create_session_request' })

export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>

export const EventSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      attributes: z.string().exactOptional(),
      chat_prompt: z.string().exactOptional(),
      conversation_id: z.string().exactOptional(),
      dom_selectors: z.string().exactOptional(),
      is_chat_hidden: z.boolean().exactOptional(),
      is_notify_enabled: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .meta({ description: 'An Story Event object' })
  .meta({ ref: 'event' })

export type Event = z.infer<typeof EventSchema>

export const FileUploadSchema = z
  .object({
    content_length: z.int().exactOptional(),
    file: z.string().exactOptional(),
    file_name: z.string().exactOptional(),
    mimetype: z.string().exactOptional(),
  })
  .meta({ description: 'A Base64 encoded file object' })
  .meta({ ref: 'file_upload' })

export type FileUpload = z.infer<typeof FileUploadSchema>

export const ManageEventSchema = z
  .object({
    action: z.enum(['create', 'fire', 'change', 'delete']).exactOptional(),
    action_params: z.any().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'manage_event' })

export type ManageEvent = z.infer<typeof ManageEventSchema>

export const MessageSchema = z
  .object({
    body: z.string().exactOptional(),
    id: z.string().exactOptional(),
    remote: z.boolean().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    userId: z.uuid().exactOptional(),
    userName: z.string().exactOptional(),
  })
  .meta({ description: 'A conversation message' })
  .meta({ ref: 'message' })

export type Message = z.infer<typeof MessageSchema>

export const ModifyInactiveCollaboratorSchema = z
  .object({
    action: z.string().exactOptional(),
    lead_id: z.int32().exactOptional(),
    user_id: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
  })
  .meta({ ref: 'modify_inactive_collaborator' })

export type ModifyInactiveCollaborator = z.infer<typeof ModifyInactiveCollaboratorSchema>

export const OoxmlDocumentSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      delete_target_on_story_delete: z.boolean().exactOptional(),
      ooxml_automation_id: z.uuid().exactOptional(),
      story_id: z.uuid().exactOptional(),
    }),
  )
  .meta({
    description:
      'A reference to an Ooxml Automation Document from the Presalytics Ooxml Automation API',
  })
  .meta({ ref: 'ooxml_document' })

export type OoxmlDocument = z.infer<typeof OoxmlDocumentSchema>

export const OutlineSchema = z
  .object({ outline: z.string().exactOptional() })
  .meta({ description: 'story_outline (json object)' })
  .meta({ ref: 'outline' })

export type Outline = z.infer<typeof OutlineSchema>

export const PermissionTypeSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      can_add_collaborators: z.boolean().exactOptional(),
      can_delete: z.boolean().exactOptional(),
      can_edit: z.boolean().exactOptional(),
      can_view: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .meta({ description: 'A permission type that can be applied to story collaborator' })
  .meta({ ref: 'permission_type' })

export type PermissionType = z.infer<typeof PermissionTypeSchema>

export const ProblemDetailSchema = z
  .object({
    detail: z.string().exactOptional(),
    status: z.int32().exactOptional(),
    title: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'Error reponse model' })
  .meta({ ref: 'problem_detail' })

export type ProblemDetail = z.infer<typeof ProblemDetailSchema>

export const StoryCollaboratorSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      active: z.boolean().nullable().exactOptional(),
      email: z.string().exactOptional(),
      lead_id: z.int32().nullable().exactOptional(),
      name: z.string().exactOptional(),
      permission_type: PermissionTypeSchema.nullable().exactOptional(),
      permission_type_id: z.uuid().exactOptional(),
      story_id: z.uuid().exactOptional(),
      user_id: z.uuid().exactOptional(),
    }),
  )
  .meta({ description: 'Description of a user that can collaborate on a story' })
  .meta({ ref: 'story_collaborator' })

export type StoryCollaborator = z.infer<typeof StoryCollaboratorSchema>

export const ViewSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      active_msecs: z.int().exactOptional(),
      additional: z.string().exactOptional(),
      end_time: z.iso.datetime({ offset: true }).exactOptional(),
      page_number: z.int().exactOptional(),
      session_id: z.uuid().exactOptional(),
      start_time: z.iso.datetime({ offset: true }).exactOptional(),
      total_msecs: z.int().exactOptional(),
    }),
  )
  .meta({ description: 'A Page view within a session-create' })
  .meta({ ref: 'view' })

export type View = z.infer<typeof ViewSchema>

export const SessionSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      collaborator: StoryCollaboratorSchema.exactOptional(),
      collaborator_id: z.uuid().exactOptional(),
      host: z.string().exactOptional(),
      outline_revision: z.int().exactOptional(),
      views: z.array(ViewSchema).exactOptional(),
    }),
  )
  .meta({ description: 'A user session with an open story' })
  .meta({ ref: 'session' })

export type Session = z.infer<typeof SessionSchema>

export const StatusSchema = z
  .object({ status: z.string().exactOptional() })
  .meta({ description: 'Status response when returning 202s' })
  .meta({ ref: 'status' })

export type Status = z.infer<typeof StatusSchema>

export const StoryOutlineHistorySchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      collaborator_user_id: z.uuid().exactOptional(),
      outline: z.string().exactOptional(),
      revision_number: z.int().exactOptional(),
      story_id: z.uuid().exactOptional(),
    }),
  )
  .meta({ description: 'A revision repository for story outlines' })
  .meta({ ref: 'story_outline_history' })

export type StoryOutlineHistory = z.infer<typeof StoryOutlineHistorySchema>

export const StorySchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      collaborators: z.array(StoryCollaboratorSchema).exactOptional(),
      is_public: z.boolean().exactOptional(),
      ooxml_documents: z.array(OoxmlDocumentSchema).exactOptional(),
      outline: z.string().nullable().exactOptional(),
      outline_history: z.array(StoryOutlineHistorySchema).exactOptional(),
      revision: z.int().exactOptional(),
      title: z.string().exactOptional(),
    }),
  )
  .meta({ description: 'Model for story objects' })
  .meta({ ref: 'story' })

export type Story = z.infer<typeof StorySchema>

export const D3IdParamsSchema = resolver(z.string())
export const FigureIdParamsSchema = resolver(z.string())
export const FullParamsSchema = resolver(z.stringbool())
export const IdParamsSchema = resolver(z.uuid())
export const IncludeOutlineParamsSchema = resolver(z.stringbool())
export const IncludeRelationshipsParamsSchema = resolver(z.stringbool())
export const NonceParamsSchema = resolver(z.uuid())
export const ObsoleteIdParamsSchema = resolver(z.uuid())
export const OoxmlAutomationIdParamsSchema = resolver(z.uuid())
export const PermissiontypeParamsSchema = resolver(z.string())
export const RefreshCacheParamsSchema = resolver(z.stringbool())
export const ReplaceExistingParamsSchema = resolver(z.stringbool())
export const SchemaVersionParamsSchema = resolver(z.string())
export const SessionIdParamsSchema = resolver(z.uuid())
export const StoryCollaboratorUseridParamsSchema = resolver(z.uuid())
export const ViewIdParamsSchema = resolver(z.uuid())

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
