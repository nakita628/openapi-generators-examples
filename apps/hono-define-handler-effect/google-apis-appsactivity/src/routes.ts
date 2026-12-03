import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ParentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: "The parent's ID." })),
  isRoot: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this is the root folder.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The parent's title." })),
}).annotate({
  description:
    'Contains information about a parent object. For example, a folder in Drive is a parent for all files within it.',
})

export type Parent = Schema.Schema.Type<typeof ParentSchema>

export const MoveSchema = Schema.Struct({
  addedParents: Schema.optionalKey(
    Schema.Array(ParentSchema).annotate({ description: 'The added parent(s).' }),
  ),
  removedParents: Schema.optionalKey(
    Schema.Array(ParentSchema).annotate({ description: 'The removed parent(s).' }),
  ),
}).annotate({
  description:
    "Contains information about changes in an object's parents as a result of a move type event.",
})

export type Move = Schema.Schema.Type<typeof MoveSchema>

export const PhotoSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the photo.' })),
}).annotate({ description: 'Photo information for a user.' })

export type Photo = Schema.Schema.Type<typeof PhotoSchema>

export const UserSchema = Schema.Struct({
  isDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean which indicates whether the specified User was deleted. If true, name, photo and permission_id will be omitted.',
    }),
  ),
  isMe: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user is the authenticated user.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The displayable name of the user.' }),
  ),
  permissionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The permission ID associated with this user. Equivalent to the Drive API's permission ID for this user, returned as part of the Drive Permissions resource.",
    }),
  ),
  photo: Schema.optionalKey(
    PhotoSchema.annotate({
      description: 'The profile photo of the user. Not present if the user has no profile photo.',
    }),
  ),
}).annotate({ description: 'A representation of a user.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const PermissionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user or group the permission applies to.',
    }),
  ),
  permissionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID for this permission. Corresponds to the Drive API's permission ID returned as part of the Drive Permissions resource.",
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'commenter',
      'fileOrganizer',
      'owner',
      'publishedReader',
      'reader',
      'writer',
    ]).annotate({
      description:
        "Indicates the Google Drive permissions role. The role determines a user's ability to read, write, or comment on the file.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['anyone', 'domain', 'group', 'user']).annotate({
      description: 'Indicates how widely permissions are granted.',
    }),
  ),
  user: Schema.optionalKey(
    UserSchema.annotate({ description: "The user's information if the type is USER." }),
  ),
  withLink: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the permission requires a link to the file.' }),
  ),
}).annotate({
  description:
    'Contains information about the permissions and type of access allowed with regards to a Google Drive object. This is a subset of the fields contained in a corresponding Drive Permissions object.',
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const PermissionChangeSchema = Schema.Struct({
  addedPermissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({ description: 'Lists all Permission objects added.' }),
  ),
  removedPermissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({
      description: 'Lists all Permission objects removed.',
    }),
  ),
}).annotate({
  description:
    "Contains information about a Drive object's permissions that changed as a result of a permissionChange type event.",
})

export type PermissionChange = Schema.Schema.Type<typeof PermissionChangeSchema>

export const RenameSchema = Schema.Struct({
  newTitle: Schema.optionalKey(Schema.String.annotate({ description: 'The new title.' })),
  oldTitle: Schema.optionalKey(Schema.String.annotate({ description: 'The old title.' })),
}).annotate({ description: 'Contains information about a renametype event.' })

export type Rename = Schema.Schema.Type<typeof RenameSchema>

export const TargetSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the target. For example, in Google Drive, this is the file or folder ID.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of the target.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the target. For example, in Google Drive, this is the title of the file.',
    }),
  ),
}).annotate({ description: 'Information about the object modified by the event.' })

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const EventSchema = Schema.Struct({
  additionalEventTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'comment',
        'create',
        'edit',
        'emptyTrash',
        'move',
        'permissionChange',
        'rename',
        'trash',
        'unknown',
        'untrash',
        'upload',
      ]),
    ).annotate({
      description:
        'Additional event types. Some events may have multiple types when multiple actions are part of a single event. For example, creating a document, renaming it, and sharing it may be part of a single file-creation event.',
    }),
  ),
  eventTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the event occurred formatted as Unix time in milliseconds.',
    }),
  ),
  fromUserDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this event is caused by a user being deleted.',
    }),
  ),
  move: Schema.optionalKey(
    MoveSchema.annotate({
      description:
        "Extra information for move type events, such as changes in an object's parents.",
    }),
  ),
  permissionChanges: Schema.optionalKey(
    Schema.Array(PermissionChangeSchema).annotate({
      description:
        'Extra information for permissionChange type events, such as the user or group the new permission applies to.',
    }),
  ),
  primaryEventType: Schema.optionalKey(
    Schema.Literals([
      'comment',
      'create',
      'edit',
      'emptyTrash',
      'move',
      'permissionChange',
      'rename',
      'trash',
      'unknown',
      'untrash',
      'upload',
    ]).annotate({ description: 'The main type of event that occurred.' }),
  ),
  rename: Schema.optionalKey(
    RenameSchema.annotate({
      description: 'Extra information for rename type events, such as the old and new names.',
    }),
  ),
  target: Schema.optionalKey(
    TargetSchema.annotate({
      description: 'Information specific to the Target object modified by the event.',
    }),
  ),
  user: Schema.optionalKey(
    UserSchema.annotate({ description: 'Represents the user responsible for the event.' }),
  ),
}).annotate({ description: 'Represents the changes associated with an action taken by a user.' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ActivitySchema = Schema.Struct({
  combinedEvent: Schema.optionalKey(
    EventSchema.annotate({
      description: 'The fields common to all of the singleEvents that make up the Activity.',
    }),
  ),
  singleEvents: Schema.optionalKey(
    Schema.Array(EventSchema).annotate({
      description: 'A list of all the Events that make up the Activity.',
    }),
  ),
}).annotate({
  description:
    'An Activity resource is a combined view of multiple events. An activity has a list of individual events and a combined view of the common fields among all events.',
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const ListActivitiesResponseSchema = Schema.Struct({
  activities: Schema.optionalKey(
    Schema.Array(ActivitySchema).annotate({ description: 'List of activities.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token for the next page of results.' }),
  ),
}).annotate({
  description:
    'The response from the list request. Contains a list of activities and a token to retrieve the next page of results.',
})

export type ListActivitiesResponse = Schema.Schema.Type<typeof ListActivitiesResponseSchema>

export const AltParamsSchema = Schema.Literal('json')
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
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
export const QuotaUserParamsSchema = Schema.String
export const UserIpParamsSchema = Schema.String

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

export const getActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      'drive.ancestorId': Schema.optionalKey(Schema.String),
      'drive.fileId': Schema.optionalKey(Schema.String),
      groupingStrategy: Schema.optionalKey(Schema.Literals(['driveUi', 'none'])),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      userId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListActivitiesResponseSchema),
})
