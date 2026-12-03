import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddNewCollaboratorRequestSchema = z
  .object({
    collaborator_type: z.string().exactOptional(),
    user_email: z.string().exactOptional(),
    user_id: z.uuid().exactOptional(),
  })
  .meta({ description: 'required subset of collaborator data to get a permission' })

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

export type BaseModel = z.infer<typeof BaseModelSchema>

export const CachePostRequestSchema = z.object({
  current_user_id: z.uuid().exactOptional(),
  nonce: z.uuid().exactOptional(),
  subdocument: z.string().exactOptional(),
})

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

export type CollaboratorBulkUpdateRequest = z.infer<typeof CollaboratorBulkUpdateRequestSchema>

export const CreateSessionRequestSchema = z
  .object({ collaboratorUserId: z.uuid().exactOptional(), host: z.string().exactOptional() })
  .meta({ description: 'Request body for creating a session' })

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

export type Event = z.infer<typeof EventSchema>

export const FileUploadSchema = z
  .object({
    content_length: z.int().exactOptional(),
    file: z.string().exactOptional(),
    file_name: z.string().exactOptional(),
    mimetype: z.string().exactOptional(),
  })
  .meta({ description: 'A Base64 encoded file object' })

export type FileUpload = z.infer<typeof FileUploadSchema>

export const ManageEventSchema = z.object({
  action: z.enum(['create', 'fire', 'change', 'delete']).exactOptional(),
  action_params: z.any().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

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

export type OoxmlDocument = z.infer<typeof OoxmlDocumentSchema>

export const OutlineSchema = z
  .object({ outline: z.string().exactOptional() })
  .meta({ description: 'story_outline (json object)' })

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

export type PermissionType = z.infer<typeof PermissionTypeSchema>

export const ProblemDetailSchema = z
  .object({
    detail: z.string().exactOptional(),
    status: z.int32().exactOptional(),
    title: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'Error reponse model' })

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

export type Session = z.infer<typeof SessionSchema>

export const StatusSchema = z
  .object({ status: z.string().exactOptional() })
  .meta({ description: 'Status response when returning 202s' })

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

export type Story = z.infer<typeof StorySchema>

export const D3IdParamsSchema = z.string()
export const FigureIdParamsSchema = z.string()
export const FullParamsSchema = z.stringbool()
export const IdParamsSchema = z.uuid()
export const IncludeOutlineParamsSchema = z.stringbool()
export const IncludeRelationshipsParamsSchema = z.stringbool()
export const NonceParamsSchema = z.uuid()
export const ObsoleteIdParamsSchema = z.uuid()
export const OoxmlAutomationIdParamsSchema = z.uuid()
export const PermissiontypeParamsSchema = z.string()
export const RefreshCacheParamsSchema = z.stringbool()
export const ReplaceExistingParamsSchema = z.stringbool()
export const SchemaVersionParamsSchema = z.string()
export const SessionIdParamsSchema = z.uuid()
export const StoryCollaboratorUseridParamsSchema = z.uuid()
export const ViewIdParamsSchema = z.uuid()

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

export const getHandler = defineHandler({
  query: z.object({
    include_relationships: z.stringbool().exactOptional(),
    include_outline: z.stringbool().exactOptional(),
  }),
  response: z.array(StorySchema),
})

export const postHandler = defineHandler({
  query: z.object({ include_outline: z.stringbool().exactOptional() }),
  json: OutlineSchema,
  response: StorySchema,
})

export const postCacheHandler = defineHandler({ json: CachePostRequestSchema })

export const getCacheNonceHandler = defineHandler({ param: z.object({ nonce: z.uuid() }) })

export const postCollaboratorsHandler = defineHandler({
  json: CollaboratorBulkUpdateRequestSchema,
  response: z.array(PermissionTypeSchema),
})

export const getEnvironmentIndexHandler = defineHandler({ response: z.object({}) })

export const postFileHandler = defineHandler({
  query: z.object({ include_outline: z.stringbool().exactOptional() }),
  form: z
    .object({
      file: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .exactOptional(),
    })
    .meta({ description: 'A pptx or xlsx object from which to start creation of a story' }),
  response: StorySchema,
})

export const postFileJsonHandler = defineHandler({
  query: z.object({ include_outline: z.stringbool().exactOptional() }),
  json: FileUploadSchema,
  response: StorySchema,
})

export const getNoTagsSpecHandler = defineHandler({})

export const getOutlineSchemaSchemaVersionStoryOutlineJsonHandler = defineHandler({
  param: z.object({ schema_version: z.string() }),
})

export const getPermissionTypesHandler = defineHandler({ response: z.array(PermissionTypeSchema) })

export const getSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.uuid() }),
  query: z.object({ include_relationships: z.stringbool().exactOptional() }),
  response: SessionSchema,
})

export const deleteSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.uuid() }),
})

export const getSessionsSessionIdViewsHandler = defineHandler({
  param: z.object({ session_id: z.uuid() }),
  response: z.array(ViewSchema),
})

export const postSessionsSessionIdViewsHandler = defineHandler({
  param: z.object({ session_id: z.uuid() }),
  json: z
    .object({
      activeMSecs: z.int().exactOptional(),
      additional: z.string().exactOptional(),
      endTime: z.iso.datetime({ offset: true }),
      pageNumber: z.int(),
      startTime: z.iso.datetime({ offset: true }),
    })
    .meta({
      description: 'A page view required a page number from the story outline to be created',
    }),
  response: ViewSchema,
})

export const getViewsViewIdHandler = defineHandler({
  param: z.object({ view_id: z.uuid() }),
  response: ViewSchema,
})

export const deleteViewsViewIdHandler = defineHandler({ param: z.object({ view_id: z.uuid() }) })

export const getIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include_relationships: z.stringbool().exactOptional(),
    include_outline: z.stringbool().exactOptional(),
    full: z.stringbool().exactOptional(),
    refresh_cache: z.stringbool().exactOptional(),
  }),
  response: StorySchema,
})

export const putIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ include_outline: z.stringbool().exactOptional() }),
  json: StorySchema,
  response: StorySchema,
})

export const deleteIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getIdAnalyticsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.string().meta({ description: 'html document with reveal.js presenation of story' }),
})

export const getIdCollaboratorsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(StoryCollaboratorSchema),
})

export const postIdCollaboratorsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: AddNewCollaboratorRequestSchema,
  response: StoryCollaboratorSchema,
})

export const getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeHandler =
  defineHandler({
    param: z.object({
      id: z.uuid(),
      story_collaborator_userid: z.uuid(),
      permissiontype: z.string(),
    }),
  })

export const postIdCollaboratorsInactiveHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: ModifyInactiveCollaboratorSchema,
  response: StoryCollaboratorSchema,
})

export const getIdCollaboratorsStoryCollaboratorUseridHandler = defineHandler({
  param: z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() }),
  response: StoryCollaboratorSchema,
})

export const putIdCollaboratorsStoryCollaboratorUseridHandler = defineHandler({
  param: z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() }),
  json: StoryCollaboratorSchema,
  response: StoryCollaboratorSchema,
})

export const deleteIdCollaboratorsStoryCollaboratorUseridHandler = defineHandler({
  param: z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() }),
})

export const getIdEventsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(EventSchema),
})

export const postIdEventsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: ManageEventSchema,
  response: z.object({}),
})

export const postIdFileHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    replace_existing: z.stringbool().exactOptional(),
    obsolete_id: z.uuid().exactOptional(),
    include_outline: z.stringbool().exactOptional(),
  }),
  form: z
    .object({
      file: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .exactOptional(),
    })
    .meta({ description: 'A pptx or xlsx object from which to start creation of a story' }),
  response: StorySchema,
})

export const getIdFileOoxmlAutomationIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), ooxml_automation_id: z.uuid() }),
})

export const deleteIdFileOoxmlAutomationIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), ooxml_automation_id: z.uuid() }),
})

export const getIdMessagesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(MessageSchema),
})

export const postIdMessagesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.string(),
})

export const getIdOutlineHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.union([z.string(), StatusSchema]),
})

export const postIdOutlineHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.string(),
})

export const getIdPublicIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.string().meta({ description: 'html document with reveal.js presenation of story' }),
})

export const getIdRevealHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.string().meta({ description: 'html document with reveal.js presenation of story' }),
})

export const getIdSessionsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ include_relationships: z.stringbool().exactOptional() }),
  response: z.array(SessionSchema),
})

export const postIdSessionsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: CreateSessionRequestSchema,
  response: SessionSchema,
})

export const getIdStatusHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: StatusSchema,
})
