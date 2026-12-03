import { Type, Codec, type Static } from 'typebox'

export const AddNewCollaboratorRequestSchema = Type.Object(
  {
    collaborator_type: Type.Optional(Type.String()),
    user_email: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { description: 'required subset of collaborator data to get a permission' },
)

export type AddNewCollaboratorRequest = Static<typeof AddNewCollaboratorRequestSchema>

export const BaseModelSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_by: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { description: 'Base model for all types' },
)

export type BaseModel = Static<typeof BaseModelSchema>

export const CachePostRequestSchema = Type.Object({
  current_user_id: Type.Optional(Type.String({ format: 'uuid' })),
  nonce: Type.Optional(Type.String({ format: 'uuid' })),
  subdocument: Type.Optional(Type.String()),
})

export type CachePostRequest = Static<typeof CachePostRequestSchema>

export const CollaboratorBulkUpdateRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    lead_id: Type.Optional(Type.Integer()),
    user_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    description:
      'allows for bulk updating of user_ids and active status based on a lead id or user_id',
  },
)

export type CollaboratorBulkUpdateRequest = Static<typeof CollaboratorBulkUpdateRequestSchema>

export const CreateSessionRequestSchema = Type.Object(
  {
    collaboratorUserId: Type.Optional(Type.String({ format: 'uuid' })),
    host: Type.Optional(Type.String()),
  },
  { description: 'Request body for creating a session' },
)

export type CreateSessionRequest = Static<typeof CreateSessionRequestSchema>

export const EventSchema = Type.Intersect(
  [
    BaseModelSchema,
    Type.Object({
      attributes: Type.Optional(Type.String()),
      chat_prompt: Type.Optional(Type.String()),
      conversation_id: Type.Optional(Type.String()),
      dom_selectors: Type.Optional(Type.String()),
      is_chat_hidden: Type.Optional(Type.Boolean()),
      is_notify_enabled: Type.Optional(Type.Boolean()),
      name: Type.Optional(Type.String()),
    }),
  ],
  { description: 'An Story Event object' },
)

export type Event = Static<typeof EventSchema>

export const FileUploadSchema = Type.Object(
  {
    content_length: Type.Optional(Type.Integer()),
    file: Type.Optional(Type.String()),
    file_name: Type.Optional(Type.String()),
    mimetype: Type.Optional(Type.String()),
  },
  { description: 'A Base64 encoded file object' },
)

export type FileUpload = Static<typeof FileUploadSchema>

export const ManageEventSchema = Type.Object({
  action: Type.Optional(
    Type.Union([
      Type.Literal('create'),
      Type.Literal('fire'),
      Type.Literal('change'),
      Type.Literal('delete'),
    ]),
  ),
  action_params: Type.Optional(Type.Any()),
  name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
})

export type ManageEvent = Static<typeof ManageEventSchema>

export const MessageSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    remote: Type.Optional(Type.Boolean()),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    userName: Type.Optional(Type.String()),
  },
  { description: 'A conversation message' },
)

export type Message = Static<typeof MessageSchema>

export const ModifyInactiveCollaboratorSchema = Type.Object(
  {
    action: Type.Optional(Type.String()),
    lead_id: Type.Optional(Type.Integer()),
    user_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    description:
      'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
  },
)

export type ModifyInactiveCollaborator = Static<typeof ModifyInactiveCollaboratorSchema>

export const OoxmlDocumentSchema = Type.Intersect(
  [
    BaseModelSchema,
    Type.Object({
      delete_target_on_story_delete: Type.Optional(Type.Boolean()),
      ooxml_automation_id: Type.Optional(Type.String({ format: 'uuid' })),
      story_id: Type.Optional(Type.String({ format: 'uuid' })),
    }),
  ],
  {
    description:
      'A reference to an Ooxml Automation Document from the Presalytics Ooxml Automation API',
  },
)

export type OoxmlDocument = Static<typeof OoxmlDocumentSchema>

export const OutlineSchema = Type.Object(
  { outline: Type.Optional(Type.String()) },
  { description: 'story_outline (json object)' },
)

export type Outline = Static<typeof OutlineSchema>

export const PermissionTypeSchema = Type.Intersect(
  [
    BaseModelSchema,
    Type.Object({
      can_add_collaborators: Type.Optional(Type.Boolean()),
      can_delete: Type.Optional(Type.Boolean()),
      can_edit: Type.Optional(Type.Boolean()),
      can_view: Type.Optional(Type.Boolean()),
      name: Type.Optional(Type.String()),
    }),
  ],
  { description: 'A permission type that can be applied to story collaborator' },
)

export type PermissionType = Static<typeof PermissionTypeSchema>

export const ProblemDetailSchema = Type.Object(
  {
    detail: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { description: 'Error reponse model' },
)

export type ProblemDetail = Static<typeof ProblemDetailSchema>

export const StoryCollaboratorSchema = Type.Intersect(
  [
    BaseModelSchema,
    Type.Object({
      active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      email: Type.Optional(Type.String()),
      lead_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      name: Type.Optional(Type.String()),
      permission_type: Type.Optional(Type.Union([PermissionTypeSchema, Type.Null()])),
      permission_type_id: Type.Optional(Type.String({ format: 'uuid' })),
      story_id: Type.Optional(Type.String({ format: 'uuid' })),
      user_id: Type.Optional(Type.String({ format: 'uuid' })),
    }),
  ],
  { description: 'Description of a user that can collaborate on a story' },
)

export type StoryCollaborator = Static<typeof StoryCollaboratorSchema>

export const ViewSchema = Type.Intersect(
  [
    BaseModelSchema,
    Type.Object({
      active_msecs: Type.Optional(Type.Integer()),
      additional: Type.Optional(Type.String()),
      end_time: Type.Optional(Type.String({ format: 'date-time' })),
      page_number: Type.Optional(Type.Integer()),
      session_id: Type.Optional(Type.String({ format: 'uuid' })),
      start_time: Type.Optional(Type.String({ format: 'date-time' })),
      total_msecs: Type.Optional(Type.Integer()),
    }),
  ],
  { description: 'A Page view within a session-create' },
)

export type View = Static<typeof ViewSchema>

export const SessionSchema = Type.Intersect(
  [
    BaseModelSchema,
    Type.Object({
      collaborator: Type.Optional(StoryCollaboratorSchema),
      collaborator_id: Type.Optional(Type.String({ format: 'uuid' })),
      host: Type.Optional(Type.String()),
      outline_revision: Type.Optional(Type.Integer()),
      views: Type.Optional(Type.Array(ViewSchema)),
    }),
  ],
  { description: 'A user session with an open story' },
)

export type Session = Static<typeof SessionSchema>

export const StatusSchema = Type.Object(
  { status: Type.Optional(Type.String()) },
  { description: 'Status response when returning 202s' },
)

export type Status = Static<typeof StatusSchema>

export const StoryOutlineHistorySchema = Type.Intersect(
  [
    BaseModelSchema,
    Type.Object({
      collaborator_user_id: Type.Optional(Type.String({ format: 'uuid' })),
      outline: Type.Optional(Type.String()),
      revision_number: Type.Optional(Type.Integer()),
      story_id: Type.Optional(Type.String({ format: 'uuid' })),
    }),
  ],
  { description: 'A revision repository for story outlines' },
)

export type StoryOutlineHistory = Static<typeof StoryOutlineHistorySchema>

export const StorySchema = Type.Intersect(
  [
    BaseModelSchema,
    Type.Object({
      collaborators: Type.Optional(Type.Array(StoryCollaboratorSchema)),
      is_public: Type.Optional(Type.Boolean()),
      ooxml_documents: Type.Optional(Type.Array(OoxmlDocumentSchema)),
      outline: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      outline_history: Type.Optional(Type.Array(StoryOutlineHistorySchema)),
      revision: Type.Optional(Type.Integer()),
      title: Type.Optional(Type.String()),
    }),
  ],
  { description: 'Model for story objects' },
)

export type Story = Static<typeof StorySchema>

export const D3IdParamsSchema = Type.String()
export const FigureIdParamsSchema = Type.String()
export const FullParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const IdParamsSchema = Type.String({ format: 'uuid' })
export const IncludeOutlineParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const IncludeRelationshipsParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const NonceParamsSchema = Type.String({ format: 'uuid' })
export const ObsoleteIdParamsSchema = Type.String({ format: 'uuid' })
export const OoxmlAutomationIdParamsSchema = Type.String({ format: 'uuid' })
export const PermissiontypeParamsSchema = Type.String()
export const RefreshCacheParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const ReplaceExistingParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const SchemaVersionParamsSchema = Type.String()
export const SessionIdParamsSchema = Type.String({ format: 'uuid' })
export const StoryCollaboratorUseridParamsSchema = Type.String({ format: 'uuid' })
export const ViewIdParamsSchema = Type.String({ format: 'uuid' })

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
