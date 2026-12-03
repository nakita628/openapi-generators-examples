import { t } from 'elysia'

export const ParentSchema = t.Object(
  {
    id: t.Optional(t.String({ description: "The parent's ID." })),
    isRoot: t.Optional(t.Boolean({ description: 'Whether this is the root folder.' })),
    title: t.Optional(t.String({ description: "The parent's title." })),
  },
  {
    description:
      'Contains information about a parent object. For example, a folder in Drive is a parent for all files within it.',
  },
)

export const MoveSchema = t.Object(
  {
    addedParents: t.Optional(t.Array(ParentSchema, { description: 'The added parent(s).' })),
    removedParents: t.Optional(t.Array(ParentSchema, { description: 'The removed parent(s).' })),
  },
  {
    description:
      "Contains information about changes in an object's parents as a result of a move type event.",
  },
)

export const PhotoSchema = t.Object(
  { url: t.Optional(t.String({ description: 'The URL of the photo.' })) },
  { description: 'Photo information for a user.' },
)

export const UserSchema = t.Object(
  {
    isDeleted: t.Optional(
      t.Boolean({
        description:
          'A boolean which indicates whether the specified User was deleted. If true, name, photo and permission_id will be omitted.',
      }),
    ),
    isMe: t.Optional(t.Boolean({ description: 'Whether the user is the authenticated user.' })),
    name: t.Optional(t.String({ description: 'The displayable name of the user.' })),
    permissionId: t.Optional(
      t.String({
        description:
          "The permission ID associated with this user. Equivalent to the Drive API's permission ID for this user, returned as part of the Drive Permissions resource.",
      }),
    ),
    photo: t.Optional(PhotoSchema),
  },
  { description: 'A representation of a user.' },
)

export const PermissionSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'The name of the user or group the permission applies to.' }),
    ),
    permissionId: t.Optional(
      t.String({
        description:
          "The ID for this permission. Corresponds to the Drive API's permission ID returned as part of the Drive Permissions resource.",
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['commenter', 'fileOrganizer', 'owner', 'publishedReader', 'reader', 'writer'], {
        description:
          "Indicates the Google Drive permissions role. The role determines a user's ability to read, write, or comment on the file.",
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['anyone', 'domain', 'group', 'user'], {
        description: 'Indicates how widely permissions are granted.',
        default: undefined,
      }),
    ),
    user: t.Optional(UserSchema),
    withLink: t.Optional(
      t.Boolean({ description: 'Whether the permission requires a link to the file.' }),
    ),
  },
  {
    description:
      'Contains information about the permissions and type of access allowed with regards to a Google Drive object. This is a subset of the fields contained in a corresponding Drive Permissions object.',
  },
)

export const PermissionChangeSchema = t.Object(
  {
    addedPermissions: t.Optional(
      t.Array(PermissionSchema, { description: 'Lists all Permission objects added.' }),
    ),
    removedPermissions: t.Optional(
      t.Array(PermissionSchema, { description: 'Lists all Permission objects removed.' }),
    ),
  },
  {
    description:
      "Contains information about a Drive object's permissions that changed as a result of a permissionChange type event.",
  },
)

export const RenameSchema = t.Object(
  {
    newTitle: t.Optional(t.String({ description: 'The new title.' })),
    oldTitle: t.Optional(t.String({ description: 'The old title.' })),
  },
  { description: 'Contains information about a renametype event.' },
)

export const TargetSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'The ID of the target. For example, in Google Drive, this is the file or folder ID.',
      }),
    ),
    mimeType: t.Optional(t.String({ description: 'The MIME type of the target.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the target. For example, in Google Drive, this is the title of the file.',
      }),
    ),
  },
  { description: 'Information about the object modified by the event.' },
)

export const EventSchema = t.Object(
  {
    additionalEventTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Additional event types. Some events may have multiple types when multiple actions are part of a single event. For example, creating a document, renaming it, and sharing it may be part of a single file-creation event.',
        },
      ),
    ),
    eventTimeMillis: t.Optional(
      t.String({
        description: 'The time at which the event occurred formatted as Unix time in milliseconds.',
      }),
    ),
    fromUserDeletion: t.Optional(
      t.Boolean({ description: 'Whether this event is caused by a user being deleted.' }),
    ),
    move: t.Optional(MoveSchema),
    permissionChanges: t.Optional(
      t.Array(PermissionChangeSchema, {
        description:
          'Extra information for permissionChange type events, such as the user or group the new permission applies to.',
      }),
    ),
    primaryEventType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The main type of event that occurred.', default: undefined },
      ),
    ),
    rename: t.Optional(RenameSchema),
    target: t.Optional(TargetSchema),
    user: t.Optional(UserSchema),
  },
  { description: 'Represents the changes associated with an action taken by a user.' },
)

export const ActivitySchema = t.Object(
  {
    combinedEvent: t.Optional(EventSchema),
    singleEvents: t.Optional(
      t.Array(EventSchema, { description: 'A list of all the Events that make up the Activity.' }),
    ),
  },
  {
    description:
      'An Activity resource is a combined view of multiple events. An activity has a list of individual events and a combined view of the common fields among all events.',
  },
)

export const ListActivitiesResponseSchema = t.Object(
  {
    activities: t.Optional(t.Array(ActivitySchema, { description: 'List of activities.' })),
    nextPageToken: t.Optional(t.String({ description: 'Token for the next page of results.' })),
  },
  {
    description:
      'The response from the list request. Contains a list of activities and a token to retrieve the next page of results.',
  },
)
