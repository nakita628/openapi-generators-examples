import { t } from 'elysia'

export const AddNewCollaboratorRequestSchema = t.Object(
  {
    collaborator_type: t.Optional(t.String()),
    user_email: t.Optional(t.String()),
    user_id: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    title: 'Collaborator permission data',
    description: 'required subset of collaborator data to get a permission',
  },
)

export const BaseModelSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    created_by: t.Optional(t.String({ format: 'uuid' })),
    id: t.Optional(t.String({ format: 'uuid' })),
    updated_at: t.Optional(t.Date()),
    updated_by: t.Optional(t.String({ format: 'uuid' })),
  },
  { title: 'BaseModel', description: 'Base model for all types' },
)

export const CachePostRequestSchema = t.Object(
  {
    current_user_id: t.Optional(t.String({ format: 'uuid' })),
    nonce: t.Optional(t.String({ format: 'uuid' })),
    subdocument: t.Optional(t.String()),
  },
  { title: 'Cache Post Request body' },
)

export const CollaboratorBulkUpdateRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean()),
    lead_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    user_id: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    title: 'Collaborator data to change',
    description:
      'allows for bulk updating of user_ids and active status based on a lead id or user_id',
  },
)

export const CreateSessionRequestSchema = t.Object(
  { collaboratorUserId: t.Optional(t.String({ format: 'uuid' })), host: t.Optional(t.String()) },
  { title: 'session-create', description: 'Request body for creating a session' },
)

export const EventSchema = t.Intersect(
  [
    BaseModelSchema,
    t.Object({
      attributes: t.Optional(t.String()),
      chat_prompt: t.Optional(t.String()),
      conversation_id: t.Optional(t.String()),
      dom_selectors: t.Optional(t.String()),
      is_chat_hidden: t.Optional(t.Boolean()),
      is_notify_enabled: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
    }),
  ],
  { title: 'Event', description: 'An Story Event object' },
)

export const FileUploadSchema = t.Object(
  {
    content_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    file: t.Optional(t.String()),
    file_name: t.Optional(t.String()),
    mimetype: t.Optional(t.String()),
  },
  { title: 'File Upload', description: 'A Base64 encoded file object' },
)

export const ManageEventSchema = t.Object(
  {
    action: t.Optional(t.UnionEnum(['create', 'fire', 'change', 'delete'], { default: undefined })),
    action_params: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { title: 'Event Actions' },
)

export const MessageSchema = t.Object(
  {
    body: t.Optional(t.String()),
    id: t.Optional(t.String()),
    remote: t.Optional(t.Boolean()),
    timestamp: t.Optional(t.Date()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    userName: t.Optional(t.String()),
  },
  { title: 'Message', description: 'A conversation message' },
)

export const ModifyInactiveCollaboratorSchema = t.Object(
  {
    action: t.Optional(t.String()),
    lead_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    user_id: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    title: 'Collaborator permission data',
    description:
      'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
  },
)

export const OoxmlDocumentSchema = t.Intersect(
  [
    BaseModelSchema,
    t.Object({
      delete_target_on_story_delete: t.Optional(t.Boolean()),
      ooxml_automation_id: t.Optional(t.String({ format: 'uuid' })),
      story_id: t.Optional(t.String({ format: 'uuid' })),
    }),
  ],
  {
    title: 'Ooxml Document',
    description:
      'A reference to an Ooxml Automation Document from the Presalytics Ooxml Automation API',
  },
)

export const OutlineSchema = t.Object(
  { outline: t.Optional(t.String()) },
  { title: 'Story Outline', description: 'story_outline (json object)' },
)

export const PermissionTypeSchema = t.Intersect(
  [
    BaseModelSchema,
    t.Object({
      can_add_collaborators: t.Optional(t.Boolean()),
      can_delete: t.Optional(t.Boolean()),
      can_edit: t.Optional(t.Boolean()),
      can_view: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
    }),
  ],
  {
    title: 'Permission Type',
    description: 'A permission type that can be applied to story collaborator',
  },
)

export const ProblemDetailSchema = t.Object(
  {
    detail: t.Optional(t.String()),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { title: 'Problem Detail', description: 'Error reponse model' },
)

export const StoryCollaboratorSchema = t.Intersect(
  [
    BaseModelSchema,
    t.Object({
      active: t.Optional(t.Union([t.Boolean(), t.Null()])),
      email: t.Optional(t.String()),
      lead_id: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      name: t.Optional(t.String()),
      permission_type: t.Optional(PermissionTypeSchema),
      permission_type_id: t.Optional(t.String({ format: 'uuid' })),
      story_id: t.Optional(t.String({ format: 'uuid' })),
      user_id: t.Optional(t.String({ format: 'uuid' })),
    }),
  ],
  {
    title: 'Story Collaborator',
    description: 'Description of a user that can collaborate on a story',
  },
)

export const ViewSchema = t.Intersect(
  [
    BaseModelSchema,
    t.Object({
      active_msecs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      additional: t.Optional(t.String()),
      end_time: t.Optional(t.Date()),
      page_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      session_id: t.Optional(t.String({ format: 'uuid' })),
      start_time: t.Optional(t.Date()),
      total_msecs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ],
  { title: 'View', description: 'A Page view within a session-create' },
)

export const SessionSchema = t.Intersect(
  [
    BaseModelSchema,
    t.Object({
      collaborator: t.Optional(StoryCollaboratorSchema),
      collaborator_id: t.Optional(t.String({ format: 'uuid' })),
      host: t.Optional(t.String()),
      outline_revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      views: t.Optional(t.Array(ViewSchema)),
    }),
  ],
  { title: 'Session', description: 'A user session with an open story' },
)

export const StatusSchema = t.Object(
  { status: t.Optional(t.String()) },
  { title: 'Status', description: 'Status response when returning 202s' },
)

export const StoryOutlineHistorySchema = t.Intersect(
  [
    BaseModelSchema,
    t.Object({
      collaborator_user_id: t.Optional(t.String({ format: 'uuid' })),
      outline: t.Optional(t.String()),
      revision_number: t.Optional(t.Integer({ format: 'Int32', maximum: 9007199254740991 })),
      story_id: t.Optional(t.String({ format: 'uuid' })),
    }),
  ],
  { title: 'Story Outline History', description: 'A revision repository for story outlines' },
)

export const StorySchema = t.Intersect(
  [
    BaseModelSchema,
    t.Object({
      collaborators: t.Optional(t.Array(StoryCollaboratorSchema)),
      is_public: t.Optional(t.Boolean()),
      ooxml_documents: t.Optional(t.Array(OoxmlDocumentSchema)),
      outline: t.Optional(t.Union([t.String(), t.Null()])),
      outline_history: t.Optional(t.Array(StoryOutlineHistorySchema)),
      revision: t.Optional(t.Integer({ format: 'Int32', maximum: 9007199254740991 })),
      title: t.Optional(t.String()),
    }),
  ],
  { title: 'Story', description: 'Model for story objects' },
)
