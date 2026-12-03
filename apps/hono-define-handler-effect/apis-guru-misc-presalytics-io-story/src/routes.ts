import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddNewCollaboratorRequestSchema = Schema.Struct({
  collaborator_type: Schema.optionalKey(Schema.String),
  user_email: Schema.optionalKey(Schema.String),
  user_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'required subset of collaborator data to get a permission' })

export type AddNewCollaboratorRequest = Schema.Schema.Type<typeof AddNewCollaboratorRequestSchema>

export const BaseModelSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Base model for all types' })

export type BaseModel = Schema.Schema.Type<typeof BaseModelSchema>

export const CachePostRequestSchema = Schema.Struct({
  current_user_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  nonce: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  subdocument: Schema.optionalKey(Schema.String),
})

export type CachePostRequest = Schema.Schema.Type<typeof CachePostRequestSchema>

export const CollaboratorBulkUpdateRequestSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  lead_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  user_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description:
    'allows for bulk updating of user_ids and active status based on a lead id or user_id',
})

export type CollaboratorBulkUpdateRequest = Schema.Schema.Type<
  typeof CollaboratorBulkUpdateRequestSchema
>

export const CreateSessionRequestSchema = Schema.Struct({
  collaboratorUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  host: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Request body for creating a session' })

export type CreateSessionRequest = Schema.Schema.Type<typeof CreateSessionRequestSchema>

export const EventSchema = (() => {
  const M0 = BaseModelSchema
  const M1 = Schema.Struct({
    attributes: Schema.optionalKey(Schema.String),
    chat_prompt: Schema.optionalKey(Schema.String),
    conversation_id: Schema.optionalKey(Schema.String),
    dom_selectors: Schema.optionalKey(Schema.String),
    is_chat_hidden: Schema.optionalKey(Schema.Boolean),
    is_notify_enabled: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'An Story Event object' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const FileUploadSchema = Schema.Struct({
  content_length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  file: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
  mimetype: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A Base64 encoded file object' })

export type FileUpload = Schema.Schema.Type<typeof FileUploadSchema>

export const ManageEventSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.Literals(['create', 'fire', 'change', 'delete'])),
  action_params: Schema.optionalKey(Schema.Unknown),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ManageEvent = Schema.Schema.Type<typeof ManageEventSchema>

export const MessageSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  remote: Schema.optionalKey(Schema.Boolean),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userName: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A conversation message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const ModifyInactiveCollaboratorSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String),
  lead_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  user_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description:
    'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
})

export type ModifyInactiveCollaborator = Schema.Schema.Type<typeof ModifyInactiveCollaboratorSchema>

export const OoxmlDocumentSchema = (() => {
  const M0 = BaseModelSchema
  const M1 = Schema.Struct({
    delete_target_on_story_delete: Schema.optionalKey(Schema.Boolean),
    ooxml_automation_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    story_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'A reference to an Ooxml Automation Document from the Presalytics Ooxml Automation API',
})

export type OoxmlDocument = Schema.Schema.Type<typeof OoxmlDocumentSchema>

export const OutlineSchema = Schema.Struct({ outline: Schema.optionalKey(Schema.String) }).annotate(
  { description: 'story_outline (json object)' },
)

export type Outline = Schema.Schema.Type<typeof OutlineSchema>

export const PermissionTypeSchema = (() => {
  const M0 = BaseModelSchema
  const M1 = Schema.Struct({
    can_add_collaborators: Schema.optionalKey(Schema.Boolean),
    can_delete: Schema.optionalKey(Schema.Boolean),
    can_edit: Schema.optionalKey(Schema.Boolean),
    can_view: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A permission type that can be applied to story collaborator' })

export type PermissionType = Schema.Schema.Type<typeof PermissionTypeSchema>

export const ProblemDetailSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Error reponse model' })

export type ProblemDetail = Schema.Schema.Type<typeof ProblemDetailSchema>

export const StoryCollaboratorSchema = (() => {
  const M0 = BaseModelSchema
  const M1 = Schema.Struct({
    active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    email: Schema.optionalKey(Schema.String),
    lead_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    name: Schema.optionalKey(Schema.String),
    permission_type: Schema.optionalKey(Schema.NullOr(PermissionTypeSchema)),
    permission_type_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    story_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    user_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Description of a user that can collaborate on a story' })

export type StoryCollaborator = Schema.Schema.Type<typeof StoryCollaboratorSchema>

export const ViewSchema = (() => {
  const M0 = BaseModelSchema
  const M1 = Schema.Struct({
    active_msecs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    additional: Schema.optionalKey(Schema.String),
    end_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    page_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    session_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    start_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    total_msecs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A Page view within a session-create' })

export type View = Schema.Schema.Type<typeof ViewSchema>

export const SessionSchema = (() => {
  const M0 = BaseModelSchema
  const M1 = Schema.Struct({
    collaborator: Schema.optionalKey(StoryCollaboratorSchema),
    collaborator_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    host: Schema.optionalKey(Schema.String),
    outline_revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    views: Schema.optionalKey(Schema.Array(ViewSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A user session with an open story' })

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const StatusSchema = Schema.Struct({ status: Schema.optionalKey(Schema.String) }).annotate({
  description: 'Status response when returning 202s',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const StoryOutlineHistorySchema = (() => {
  const M0 = BaseModelSchema
  const M1 = Schema.Struct({
    collaborator_user_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    outline: Schema.optionalKey(Schema.String),
    revision_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    story_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A revision repository for story outlines' })

export type StoryOutlineHistory = Schema.Schema.Type<typeof StoryOutlineHistorySchema>

export const StorySchema = (() => {
  const M0 = BaseModelSchema
  const M1 = Schema.Struct({
    collaborators: Schema.optionalKey(Schema.Array(StoryCollaboratorSchema)),
    is_public: Schema.optionalKey(Schema.Boolean),
    ooxml_documents: Schema.optionalKey(Schema.Array(OoxmlDocumentSchema)),
    outline: Schema.optionalKey(Schema.NullOr(Schema.String)),
    outline_history: Schema.optionalKey(Schema.Array(StoryOutlineHistorySchema)),
    revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    title: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Model for story objects' })

export type Story = Schema.Schema.Type<typeof StorySchema>

export const D3IdParamsSchema = Schema.String
export const FigureIdParamsSchema = Schema.String
export const FullParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const IdParamsSchema = Schema.String.check(Schema.isUUID())
export const IncludeOutlineParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const IncludeRelationshipsParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const NonceParamsSchema = Schema.String.check(Schema.isUUID())
export const ObsoleteIdParamsSchema = Schema.String.check(Schema.isUUID())
export const OoxmlAutomationIdParamsSchema = Schema.String.check(Schema.isUUID())
export const PermissiontypeParamsSchema = Schema.String
export const RefreshCacheParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ReplaceExistingParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const SchemaVersionParamsSchema = Schema.String
export const SessionIdParamsSchema = Schema.String.check(Schema.isUUID())
export const StoryCollaboratorUseridParamsSchema = Schema.String.check(Schema.isUUID())
export const ViewIdParamsSchema = Schema.String.check(Schema.isUUID())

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_relationships: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_outline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StorySchema)),
})

export const postHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_outline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OutlineSchema),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const postCacheHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CachePostRequestSchema),
})

export const getCacheNonceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nonce: Schema.String.check(Schema.isUUID()) })),
})

export const postCollaboratorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollaboratorBulkUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(PermissionTypeSchema)),
})

export const getEnvironmentIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postFileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_outline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
        ),
      ),
    }).annotate({ description: 'A pptx or xlsx object from which to start creation of a story' }),
  ),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const postFileJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_outline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FileUploadSchema),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const getNoTagsSpecHandler = defineHandler({})

export const getOutlineSchemaSchemaVersionStoryOutlineJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ schema_version: Schema.String })),
})

export const getPermissionTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PermissionTypeSchema)),
})

export const getSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_relationships: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const deleteSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getSessionsSessionIdViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ViewSchema)),
})

export const postSessionsSessionIdViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      activeMSecs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      additional: Schema.optionalKey(Schema.String),
      endTime: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      pageNumber: Schema.Number.check(Schema.isInt()),
      startTime: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }).annotate({
      description: 'A page view required a page number from the story outline to be created',
    }),
  ),
  response: Schema.toStandardSchemaV1(ViewSchema),
})

export const getViewsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ view_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ViewSchema),
})

export const deleteViewsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ view_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_relationships: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_outline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      full: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      refresh_cache: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const putIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_outline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(StorySchema),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const deleteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getIdAnalyticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'html document with reveal.js presenation of story' }),
  ),
})

export const getIdCollaboratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(StoryCollaboratorSchema)),
})

export const postIdCollaboratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(AddNewCollaboratorRequestSchema),
  response: Schema.toStandardSchemaV1(StoryCollaboratorSchema),
})

export const getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        story_collaborator_userid: Schema.String.check(Schema.isUUID()),
        permissiontype: Schema.String,
      }),
    ),
  })

export const postIdCollaboratorsInactiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ModifyInactiveCollaboratorSchema),
  response: Schema.toStandardSchemaV1(StoryCollaboratorSchema),
})

export const getIdCollaboratorsStoryCollaboratorUseridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      story_collaborator_userid: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(StoryCollaboratorSchema),
})

export const putIdCollaboratorsStoryCollaboratorUseridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      story_collaborator_userid: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StoryCollaboratorSchema),
  response: Schema.toStandardSchemaV1(StoryCollaboratorSchema),
})

export const deleteIdCollaboratorsStoryCollaboratorUseridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      story_collaborator_userid: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const postIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ManageEventSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      replace_existing: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      obsolete_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      include_outline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
        ),
      ),
    }).annotate({ description: 'A pptx or xlsx object from which to start creation of a story' }),
  ),
  response: Schema.toStandardSchemaV1(StorySchema),
})

export const getIdFileOoxmlAutomationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      ooxml_automation_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const deleteIdFileOoxmlAutomationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      ooxml_automation_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(MessageSchema)),
})

export const postIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const getIdOutlineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Union([Schema.String, StatusSchema])),
})

export const postIdOutlineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const getIdPublicIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'html document with reveal.js presenation of story' }),
  ),
})

export const getIdRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'html document with reveal.js presenation of story' }),
  ),
})

export const getIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_relationships: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SessionSchema)),
})

export const postIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(CreateSessionRequestSchema),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const getIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(StatusSchema),
})
