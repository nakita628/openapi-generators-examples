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

export const ParentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The parent's ID." })),
    isRoot: Type.Optional(Type.Boolean({ description: 'Whether this is the root folder.' })),
    title: Type.Optional(Type.String({ description: "The parent's title." })),
  },
  {
    ref: 'Parent',
    description:
      'Contains information about a parent object. For example, a folder in Drive is a parent for all files within it.',
  },
)

export type Parent = Static<typeof ParentSchema>

export const MoveSchema = Type.Object(
  {
    addedParents: Type.Optional(Type.Array(ParentSchema, { description: 'The added parent(s).' })),
    removedParents: Type.Optional(
      Type.Array(ParentSchema, { description: 'The removed parent(s).' }),
    ),
  },
  {
    ref: 'Move',
    description:
      "Contains information about changes in an object's parents as a result of a move type event.",
  },
)

export type Move = Static<typeof MoveSchema>

export const PhotoSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'The URL of the photo.' })) },
  { ref: 'Photo', description: 'Photo information for a user.' },
)

export type Photo = Static<typeof PhotoSchema>

export const UserSchema = Type.Object(
  {
    isDeleted: Type.Optional(
      Type.Boolean({
        description:
          'A boolean which indicates whether the specified User was deleted. If true, name, photo and permission_id will be omitted.',
      }),
    ),
    isMe: Type.Optional(
      Type.Boolean({ description: 'Whether the user is the authenticated user.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The displayable name of the user.' })),
    permissionId: Type.Optional(
      Type.String({
        description:
          "The permission ID associated with this user. Equivalent to the Drive API's permission ID for this user, returned as part of the Drive Permissions resource.",
      }),
    ),
    photo: Type.Optional(PhotoSchema),
  },
  { ref: 'User', description: 'A representation of a user.' },
)

export type User = Static<typeof UserSchema>

export const PermissionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the user or group the permission applies to.' }),
    ),
    permissionId: Type.Optional(
      Type.String({
        description:
          "The ID for this permission. Corresponds to the Drive API's permission ID returned as part of the Drive Permissions resource.",
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('commenter'),
          Type.Literal('fileOrganizer'),
          Type.Literal('owner'),
          Type.Literal('publishedReader'),
          Type.Literal('reader'),
          Type.Literal('writer'),
        ],
        {
          description:
            "Indicates the Google Drive permissions role. The role determines a user's ability to read, write, or comment on the file.",
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('anyone'),
          Type.Literal('domain'),
          Type.Literal('group'),
          Type.Literal('user'),
        ],
        { description: 'Indicates how widely permissions are granted.' },
      ),
    ),
    user: Type.Optional(UserSchema),
    withLink: Type.Optional(
      Type.Boolean({ description: 'Whether the permission requires a link to the file.' }),
    ),
  },
  {
    ref: 'Permission',
    description:
      'Contains information about the permissions and type of access allowed with regards to a Google Drive object. This is a subset of the fields contained in a corresponding Drive Permissions object.',
  },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionChangeSchema = Type.Object(
  {
    addedPermissions: Type.Optional(
      Type.Array(PermissionSchema, { description: 'Lists all Permission objects added.' }),
    ),
    removedPermissions: Type.Optional(
      Type.Array(PermissionSchema, { description: 'Lists all Permission objects removed.' }),
    ),
  },
  {
    ref: 'PermissionChange',
    description:
      "Contains information about a Drive object's permissions that changed as a result of a permissionChange type event.",
  },
)

export type PermissionChange = Static<typeof PermissionChangeSchema>

export const RenameSchema = Type.Object(
  {
    newTitle: Type.Optional(Type.String({ description: 'The new title.' })),
    oldTitle: Type.Optional(Type.String({ description: 'The old title.' })),
  },
  { ref: 'Rename', description: 'Contains information about a renametype event.' },
)

export type Rename = Static<typeof RenameSchema>

export const TargetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the target. For example, in Google Drive, this is the file or folder ID.',
      }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'The MIME type of the target.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the target. For example, in Google Drive, this is the title of the file.',
      }),
    ),
  },
  { ref: 'Target', description: 'Information about the object modified by the event.' },
)

export type Target = Static<typeof TargetSchema>

export const EventSchema = Type.Object(
  {
    additionalEventTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('comment'),
          Type.Literal('create'),
          Type.Literal('edit'),
          Type.Literal('emptyTrash'),
          Type.Literal('move'),
          Type.Literal('permissionChange'),
          Type.Literal('rename'),
          Type.Literal('trash'),
          Type.Literal('unknown'),
          Type.Literal('untrash'),
          Type.Literal('upload'),
        ]),
        {
          description:
            'Additional event types. Some events may have multiple types when multiple actions are part of a single event. For example, creating a document, renaming it, and sharing it may be part of a single file-creation event.',
        },
      ),
    ),
    eventTimeMillis: Type.Optional(
      Type.String({
        description: 'The time at which the event occurred formatted as Unix time in milliseconds.',
      }),
    ),
    fromUserDeletion: Type.Optional(
      Type.Boolean({ description: 'Whether this event is caused by a user being deleted.' }),
    ),
    move: Type.Optional(MoveSchema),
    permissionChanges: Type.Optional(
      Type.Array(PermissionChangeSchema, {
        description:
          'Extra information for permissionChange type events, such as the user or group the new permission applies to.',
      }),
    ),
    primaryEventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('comment'),
          Type.Literal('create'),
          Type.Literal('edit'),
          Type.Literal('emptyTrash'),
          Type.Literal('move'),
          Type.Literal('permissionChange'),
          Type.Literal('rename'),
          Type.Literal('trash'),
          Type.Literal('unknown'),
          Type.Literal('untrash'),
          Type.Literal('upload'),
        ],
        { description: 'The main type of event that occurred.' },
      ),
    ),
    rename: Type.Optional(RenameSchema),
    target: Type.Optional(TargetSchema),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'Event',
    description: 'Represents the changes associated with an action taken by a user.',
  },
)

export type Event = Static<typeof EventSchema>

export const ActivitySchema = Type.Object(
  {
    combinedEvent: Type.Optional(EventSchema),
    singleEvents: Type.Optional(
      Type.Array(EventSchema, {
        description: 'A list of all the Events that make up the Activity.',
      }),
    ),
  },
  {
    ref: 'Activity',
    description:
      'An Activity resource is a combined view of multiple events. An activity has a list of individual events and a combined view of the common fields among all events.',
  },
)

export type Activity = Static<typeof ActivitySchema>

export const ListActivitiesResponseSchema = Type.Object(
  {
    activities: Type.Optional(Type.Array(ActivitySchema, { description: 'List of activities.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token for the next page of results.' }),
    ),
  },
  {
    ref: 'ListActivitiesResponse',
    description:
      'The response from the list request. Contains a list of activities and a token to retrieve the next page of results.',
  },
)

export type ListActivitiesResponse = Static<typeof ListActivitiesResponseSchema>

export const AltParamsSchema = resolver(toStandardSchemaV1(Type.Literal('json')))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/activity': 'View the activity history of your Google apps',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/activity': 'View the activity history of your Google apps',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
