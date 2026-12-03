import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ParentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description("The parent's ID.")),
        isRoot: v.pipe(v.boolean(), v.description('Whether this is the root folder.')),
        title: v.pipe(v.string(), v.description("The parent's title.")),
      }),
    ),
    v.description(
      'Contains information about a parent object. For example, a folder in Drive is a parent for all files within it.',
    ),
  ),
  v.metadata({ ref: 'Parent' }),
)

export type Parent = v.InferOutput<typeof ParentSchema>

export const MoveSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addedParents: v.pipe(v.array(ParentSchema), v.description('The added parent(s).')),
        removedParents: v.pipe(v.array(ParentSchema), v.description('The removed parent(s).')),
      }),
    ),
    v.description(
      "Contains information about changes in an object's parents as a result of a move type event.",
    ),
  ),
  v.metadata({ ref: 'Move' }),
)

export type Move = v.InferOutput<typeof MoveSchema>

export const PhotoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ url: v.pipe(v.string(), v.description('The URL of the photo.')) })),
    v.description('Photo information for a user.'),
  ),
  v.metadata({ ref: 'Photo' }),
)

export type Photo = v.InferOutput<typeof PhotoSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isDeleted: v.pipe(
          v.boolean(),
          v.description(
            'A boolean which indicates whether the specified User was deleted. If true, name, photo and permission_id will be omitted.',
          ),
        ),
        isMe: v.pipe(v.boolean(), v.description('Whether the user is the authenticated user.')),
        name: v.pipe(v.string(), v.description('The displayable name of the user.')),
        permissionId: v.pipe(
          v.string(),
          v.description(
            "The permission ID associated with this user. Equivalent to the Drive API's permission ID for this user, returned as part of the Drive Permissions resource.",
          ),
        ),
        photo: v.pipe(
          PhotoSchema,
          v.description(
            'The profile photo of the user. Not present if the user has no profile photo.',
          ),
        ),
      }),
    ),
    v.description('A representation of a user.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const PermissionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the user or group the permission applies to.'),
        ),
        permissionId: v.pipe(
          v.string(),
          v.description(
            "The ID for this permission. Corresponds to the Drive API's permission ID returned as part of the Drive Permissions resource.",
          ),
        ),
        role: v.pipe(
          v.picklist([
            'commenter',
            'fileOrganizer',
            'owner',
            'publishedReader',
            'reader',
            'writer',
          ]),
          v.description(
            "Indicates the Google Drive permissions role. The role determines a user's ability to read, write, or comment on the file.",
          ),
        ),
        type: v.pipe(
          v.picklist(['anyone', 'domain', 'group', 'user']),
          v.description('Indicates how widely permissions are granted.'),
        ),
        user: v.pipe(UserSchema, v.description("The user's information if the type is USER.")),
        withLink: v.pipe(
          v.boolean(),
          v.description('Whether the permission requires a link to the file.'),
        ),
      }),
    ),
    v.description(
      'Contains information about the permissions and type of access allowed with regards to a Google Drive object. This is a subset of the fields contained in a corresponding Drive Permissions object.',
    ),
  ),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addedPermissions: v.pipe(
          v.array(PermissionSchema),
          v.description('Lists all Permission objects added.'),
        ),
        removedPermissions: v.pipe(
          v.array(PermissionSchema),
          v.description('Lists all Permission objects removed.'),
        ),
      }),
    ),
    v.description(
      "Contains information about a Drive object's permissions that changed as a result of a permissionChange type event.",
    ),
  ),
  v.metadata({ ref: 'PermissionChange' }),
)

export type PermissionChange = v.InferOutput<typeof PermissionChangeSchema>

export const RenameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        newTitle: v.pipe(v.string(), v.description('The new title.')),
        oldTitle: v.pipe(v.string(), v.description('The old title.')),
      }),
    ),
    v.description('Contains information about a renametype event.'),
  ),
  v.metadata({ ref: 'Rename' }),
)

export type Rename = v.InferOutput<typeof RenameSchema>

export const TargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of the target. For example, in Google Drive, this is the file or folder ID.',
          ),
        ),
        mimeType: v.pipe(v.string(), v.description('The MIME type of the target.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the target. For example, in Google Drive, this is the title of the file.',
          ),
        ),
      }),
    ),
    v.description('Information about the object modified by the event.'),
  ),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalEventTypes: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            'Additional event types. Some events may have multiple types when multiple actions are part of a single event. For example, creating a document, renaming it, and sharing it may be part of a single file-creation event.',
          ),
        ),
        eventTimeMillis: v.pipe(
          v.string(),
          v.description(
            'The time at which the event occurred formatted as Unix time in milliseconds.',
          ),
        ),
        fromUserDeletion: v.pipe(
          v.boolean(),
          v.description('Whether this event is caused by a user being deleted.'),
        ),
        move: v.pipe(
          MoveSchema,
          v.description(
            "Extra information for move type events, such as changes in an object's parents.",
          ),
        ),
        permissionChanges: v.pipe(
          v.array(PermissionChangeSchema),
          v.description(
            'Extra information for permissionChange type events, such as the user or group the new permission applies to.',
          ),
        ),
        primaryEventType: v.pipe(
          v.picklist([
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
          v.description('The main type of event that occurred.'),
        ),
        rename: v.pipe(
          RenameSchema,
          v.description('Extra information for rename type events, such as the old and new names.'),
        ),
        target: v.pipe(
          TargetSchema,
          v.description('Information specific to the Target object modified by the event.'),
        ),
        user: v.pipe(UserSchema, v.description('Represents the user responsible for the event.')),
      }),
    ),
    v.description('Represents the changes associated with an action taken by a user.'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ActivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        combinedEvent: v.pipe(
          EventSchema,
          v.description('The fields common to all of the singleEvents that make up the Activity.'),
        ),
        singleEvents: v.pipe(
          v.array(EventSchema),
          v.description('A list of all the Events that make up the Activity.'),
        ),
      }),
    ),
    v.description(
      'An Activity resource is a combined view of multiple events. An activity has a list of individual events and a combined view of the common fields among all events.',
    ),
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const ListActivitiesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activities: v.pipe(v.array(ActivitySchema), v.description('List of activities.')),
        nextPageToken: v.pipe(v.string(), v.description('Token for the next page of results.')),
      }),
    ),
    v.description(
      'The response from the list request. Contains a list of activities and a token to retrieve the next page of results.',
    ),
  ),
  v.metadata({ ref: 'ListActivitiesResponse' }),
)

export type ListActivitiesResponse = v.InferOutput<typeof ListActivitiesResponseSchema>

export const AltParamsSchema = resolver(v.literal('json'))
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UserIpParamsSchema = resolver(v.string())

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
