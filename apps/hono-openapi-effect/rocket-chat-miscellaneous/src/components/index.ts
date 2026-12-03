import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ContactSchema = Schema.Struct({
  _id: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(
    Schema.Literals(['local', 'outlook']).annotate({
      description:
        '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String),
  givenName: Schema.optionalKey(Schema.String),
  surname: Schema.optionalKey(Schema.String),
  companyName: Schema.optionalKey(Schema.String),
  officeLocation: Schema.optionalKey(Schema.String),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        address: Schema.optionalKey(Schema.String),
        label: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Present on local contacts. Exchange imports may omit it.',
          }),
        ),
      }),
    ),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        raw: Schema.optionalKey(Schema.String),
        e164: Schema.optionalKey(
          Schema.String.annotate({
            description: 'E.164 form when `raw` includes a resolvable country code.',
          }),
        ),
        label: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  categories: Schema.optionalKey(Schema.Array(Schema.String)),
  favorite: Schema.optionalKey(Schema.Boolean),
  syncProvider: Schema.optionalKey(
    Schema.Literals(['ews', 'graph']).annotate({
      description: 'Set on Outlook-synced contacts. Either `ews` or `graph`.',
    }),
  ),
  _updatedAt: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
  })
  .annotate({ identifier: 'Contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const CountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const SortParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Unknown))
export const AuthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
      ),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            success: Schema.optionalKey(Schema.Boolean),
            error: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            success: Schema.optionalKey(Schema.Boolean),
            error: Schema.optionalKey(Schema.String),
            errorType: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}
