import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AttachmentSchema = Type.Object(
  {
    ts: Type.Optional(Type.String({ examples: ['1970-01-01T00:00:00.000Z'] })),
    title: Type.Optional(Type.String()),
    title_link: Type.Optional(Type.String()),
    title_link_download: Type.Optional(Type.Boolean()),
    image_dimensions: Type.Optional(
      Type.Object({
        width: Type.Optional(Type.Integer({ examples: [444] })),
        height: Type.Optional(Type.Integer({ examples: [360] })),
      }),
    ),
    image_preview: Type.Optional(Type.String({ examples: ['/9j/2wBDAAYEBQ...'] })),
    image_url: Type.Optional(
      Type.String({ examples: ['/file-upload/PNTaE9SBQasdpAwk2/img_1.jpg'] }),
    ),
    image_type: Type.Optional(Type.String({ examples: ['image/jpeg'] })),
    image_size: Type.Optional(Type.Integer({ examples: [26674] })),
    type: Type.Optional(Type.String({ examples: ['file'] })),
    description: Type.Optional(Type.String({ examples: [''] })),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const SubscriptionSchema = Type.Object(
  {
    _id: Type.Optional(Type.String()),
    open: Type.Optional(Type.Boolean()),
    alert: Type.Optional(Type.Boolean()),
    unread: Type.Optional(Type.Integer()),
    userMentions: Type.Optional(Type.Integer()),
    groupMentions: Type.Optional(Type.Integer()),
    ts: Type.Optional(Type.String()),
    rid: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    fname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    t: Type.Optional(Type.String()),
    u: Type.Optional(
      Type.Object({
        _id: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    _updatedAt: Type.Optional(Type.String()),
    ls: Type.Optional(Type.String()),
    E2EKey: Type.Optional(Type.String()),
    draft: Type.Optional(
      Type.String({ description: 'The unfinished message draft for the room.' }),
    ),
    threadDrafts: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "The unfinished thread reply drafts, keyed by the ID of each thread's main message.",
      }),
    ),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const XmppFederationSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Integer({ description: 'The version of the XMPP federation data.', examples: [1] }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          "The workspace's role for the room. Rooms created on this workspace have the `host-muc` role.",
        examples: ['host-muc'],
      }),
    ),
    muc: Type.Optional(
      Type.String({
        description:
          "The room's XMPP address, built as `<room name>@<MUC subdomain>.<XMPP domain>`.",
        examples: ['xmpp-public@conference.chat.example.com'],
      }),
    ),
    origin: Type.Optional(
      Type.String({
        description: 'The XMPP domain of the server that hosts the room.',
        examples: ['chat.example.com'],
      }),
    ),
  },
  {
    ref: 'XmppFederation',
    description:
      'XMPP federation details of a room created with `extraData.xmppFederated` set to `true`. Returned only for XMPP federated rooms.',
  },
)

export type XmppFederation = Static<typeof XmppFederationSchema>

export const OptionalRoomIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalRoomNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RoomIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalTeamIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalTeamNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SortParamsSchema = resolver(toStandardSchemaV1(Type.Any()))
export const AuthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterTypeGroupParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) }))),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            success: Type.Optional(Type.Boolean()),
            error: Type.Optional(Type.String()),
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
        toStandardSchemaV1(
          Type.Object({
            success: Type.Optional(Type.Boolean()),
            error: Type.Optional(Type.String()),
            errorType: Type.Optional(Type.String()),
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
