import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const AddShareSchema = Schema.Struct({
  recipientDisplayName: Schema.String,
  recipientUserId: Schema.optionalKey(Schema.String),
})

export type AddShare = Schema.Schema.Type<typeof AddShareSchema>

export const ErrorSchema = Schema.Struct({ message: Schema.String })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ValidationErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    validationErrors: Schema.Array(
      Schema.Struct({ name: Schema.String, message: Schema.NullOr(Schema.String) }),
    ),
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
})()

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postIndexPhpOcmSharesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      shareWith: Schema.String.annotate({
        description: 'The user who the share will be shared with',
      }),
      name: Schema.String.annotate({ description: 'The resource name (e.g. document.odt)' }),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Share description' }),
      ),
      providerId: Schema.String.annotate({ description: 'Resource UID on the provider side' }),
      owner: Schema.String.annotate({
        description: 'Provider specific UID of the user who owns the resource',
      }),
      ownerDisplayName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Display name of the user who shared the item',
        }),
      ),
      sharedBy: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Provider specific UID of the user who shared the resource',
        }),
      ),
      sharedByDisplayName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Display name of the user who shared the resource',
        }),
      ),
      protocol: Schema.Struct({
        name: Schema.String,
        options: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        webdav: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
      }).annotate({
        description:
          "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
      }),
      shareType: Schema.String.annotate({ description: "'group' or 'user' share" }),
      resourceType: Schema.String.annotate({ description: "'file', 'calendar',..." }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddShareSchema),
})

export const postIndexPhpOcmNotificationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      notificationType: Schema.String.annotate({
        description: 'Notification type, e.g. SHARE_ACCEPTED',
      }),
      resourceType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'calendar, file, contact,...' }),
      ),
      providerId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'ID of the share' }),
      ),
      notification: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
          description: 'The actual payload of the notification',
        }),
      ),
      senderDomain: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Domain of the sending server' }),
      ),
      shareType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Type of the recipient the notification is about, e.g. user',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
})
