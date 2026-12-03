import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ParentSchema = type({
  'id?': type('string').describe("The parent's ID."),
  'isRoot?': type('boolean').describe('Whether this is the root folder.'),
  'title?': type('string').describe("The parent's title."),
}).describe(
  'Contains information about a parent object. For example, a folder in Drive is a parent for all files within it.',
)

export type Parent = typeof ParentSchema.infer

export const MoveSchema = type({
  'addedParents?': type(ParentSchema).array().describe('The added parent(s).'),
  'removedParents?': type(ParentSchema).array().describe('The removed parent(s).'),
}).describe(
  "Contains information about changes in an object's parents as a result of a move type event.",
)

export type Move = typeof MoveSchema.infer

export const PhotoSchema = type({
  'url?': type('string').describe('The URL of the photo.'),
}).describe('Photo information for a user.')

export type Photo = typeof PhotoSchema.infer

export const UserSchema = type({
  'isDeleted?': type('boolean').describe(
    'A boolean which indicates whether the specified User was deleted. If true, name, photo and permission_id will be omitted.',
  ),
  'isMe?': type('boolean').describe('Whether the user is the authenticated user.'),
  'name?': type('string').describe('The displayable name of the user.'),
  'permissionId?': type('string').describe(
    "The permission ID associated with this user. Equivalent to the Drive API's permission ID for this user, returned as part of the Drive Permissions resource.",
  ),
  'photo?': PhotoSchema.describe(
    'The profile photo of the user. Not present if the user has no profile photo.',
  ),
}).describe('A representation of a user.')

export type User = typeof UserSchema.infer

export const PermissionSchema = type({
  'name?': type('string').describe('The name of the user or group the permission applies to.'),
  'permissionId?': type('string').describe(
    "The ID for this permission. Corresponds to the Drive API's permission ID returned as part of the Drive Permissions resource.",
  ),
  'role?': type(
    "'commenter' | 'fileOrganizer' | 'owner' | 'publishedReader' | 'reader' | 'writer'",
  ).describe(
    "Indicates the Google Drive permissions role. The role determines a user's ability to read, write, or comment on the file.",
  ),
  'type?': type("'anyone' | 'domain' | 'group' | 'user'").describe(
    'Indicates how widely permissions are granted.',
  ),
  'user?': UserSchema.describe("The user's information if the type is USER."),
  'withLink?': type('boolean').describe('Whether the permission requires a link to the file.'),
}).describe(
  'Contains information about the permissions and type of access allowed with regards to a Google Drive object. This is a subset of the fields contained in a corresponding Drive Permissions object.',
)

export type Permission = typeof PermissionSchema.infer

export const PermissionChangeSchema = type({
  'addedPermissions?': type(PermissionSchema)
    .array()
    .describe('Lists all Permission objects added.'),
  'removedPermissions?': type(PermissionSchema)
    .array()
    .describe('Lists all Permission objects removed.'),
}).describe(
  "Contains information about a Drive object's permissions that changed as a result of a permissionChange type event.",
)

export type PermissionChange = typeof PermissionChangeSchema.infer

export const RenameSchema = type({
  'newTitle?': type('string').describe('The new title.'),
  'oldTitle?': type('string').describe('The old title.'),
}).describe('Contains information about a renametype event.')

export type Rename = typeof RenameSchema.infer

export const TargetSchema = type({
  'id?': type('string').describe(
    'The ID of the target. For example, in Google Drive, this is the file or folder ID.',
  ),
  'mimeType?': type('string').describe('The MIME type of the target.'),
  'name?': type('string').describe(
    'The name of the target. For example, in Google Drive, this is the title of the file.',
  ),
}).describe('Information about the object modified by the event.')

export type Target = typeof TargetSchema.infer

export const EventSchema = type({
  'additionalEventTypes?': type(
    "'comment' | 'create' | 'edit' | 'emptyTrash' | 'move' | 'permissionChange' | 'rename' | 'trash' | 'unknown' | 'untrash' | 'upload'",
  )
    .array()
    .describe(
      'Additional event types. Some events may have multiple types when multiple actions are part of a single event. For example, creating a document, renaming it, and sharing it may be part of a single file-creation event.',
    ),
  'eventTimeMillis?': type('string').describe(
    'The time at which the event occurred formatted as Unix time in milliseconds.',
  ),
  'fromUserDeletion?': type('boolean').describe(
    'Whether this event is caused by a user being deleted.',
  ),
  'move?': MoveSchema.describe(
    "Extra information for move type events, such as changes in an object's parents.",
  ),
  'permissionChanges?': type(PermissionChangeSchema)
    .array()
    .describe(
      'Extra information for permissionChange type events, such as the user or group the new permission applies to.',
    ),
  'primaryEventType?': type(
    "'comment' | 'create' | 'edit' | 'emptyTrash' | 'move' | 'permissionChange' | 'rename' | 'trash' | 'unknown' | 'untrash' | 'upload'",
  ).describe('The main type of event that occurred.'),
  'rename?': RenameSchema.describe(
    'Extra information for rename type events, such as the old and new names.',
  ),
  'target?': TargetSchema.describe(
    'Information specific to the Target object modified by the event.',
  ),
  'user?': UserSchema.describe('Represents the user responsible for the event.'),
}).describe('Represents the changes associated with an action taken by a user.')

export type Event = typeof EventSchema.infer

export const ActivitySchema = type({
  'combinedEvent?': EventSchema.describe(
    'The fields common to all of the singleEvents that make up the Activity.',
  ),
  'singleEvents?': type(EventSchema)
    .array()
    .describe('A list of all the Events that make up the Activity.'),
}).describe(
  'An Activity resource is a combined view of multiple events. An activity has a list of individual events and a combined view of the common fields among all events.',
)

export type Activity = typeof ActivitySchema.infer

export const ListActivitiesResponseSchema = type({
  'activities?': type(ActivitySchema).array().describe('List of activities.'),
  'nextPageToken?': type('string').describe('Token for the next page of results.'),
}).describe(
  'The response from the list request. Contains a list of activities and a token to retrieve the next page of results.',
)

export type ListActivitiesResponse = typeof ListActivitiesResponseSchema.infer

export const AltParamsSchema = type("'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'drive.ancestorId?': 'string',
      'drive.fileId?': 'string',
      'groupingStrategy?': "'driveUi' | 'none'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'source?': 'string',
      'userId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListActivitiesResponseSchema['~standard'] },
})
