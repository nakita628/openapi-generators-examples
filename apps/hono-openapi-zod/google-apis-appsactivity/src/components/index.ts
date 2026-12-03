import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ParentSchema = z
  .object({
    id: z.string().meta({ description: "The parent's ID." }).exactOptional(),
    isRoot: z.boolean().meta({ description: 'Whether this is the root folder.' }).exactOptional(),
    title: z.string().meta({ description: "The parent's title." }).exactOptional(),
  })
  .meta({
    description:
      'Contains information about a parent object. For example, a folder in Drive is a parent for all files within it.',
  })
  .meta({ ref: 'Parent' })

export type Parent = z.infer<typeof ParentSchema>

export const MoveSchema = z
  .object({
    addedParents: z
      .array(ParentSchema)
      .meta({ description: 'The added parent(s).' })
      .exactOptional(),
    removedParents: z
      .array(ParentSchema)
      .meta({ description: 'The removed parent(s).' })
      .exactOptional(),
  })
  .meta({
    description:
      "Contains information about changes in an object's parents as a result of a move type event.",
  })
  .meta({ ref: 'Move' })

export type Move = z.infer<typeof MoveSchema>

export const PhotoSchema = z
  .object({ url: z.string().meta({ description: 'The URL of the photo.' }).exactOptional() })
  .meta({ description: 'Photo information for a user.' })
  .meta({ ref: 'Photo' })

export type Photo = z.infer<typeof PhotoSchema>

export const UserSchema = z
  .object({
    isDeleted: z
      .boolean()
      .meta({
        description:
          'A boolean which indicates whether the specified User was deleted. If true, name, photo and permission_id will be omitted.',
      })
      .exactOptional(),
    isMe: z
      .boolean()
      .meta({ description: 'Whether the user is the authenticated user.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The displayable name of the user.' }).exactOptional(),
    permissionId: z
      .string()
      .meta({
        description:
          "The permission ID associated with this user. Equivalent to the Drive API's permission ID for this user, returned as part of the Drive Permissions resource.",
      })
      .exactOptional(),
    photo: PhotoSchema.meta({
      description: 'The profile photo of the user. Not present if the user has no profile photo.',
    }).exactOptional(),
  })
  .meta({ description: 'A representation of a user.' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const PermissionSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the user or group the permission applies to.' })
      .exactOptional(),
    permissionId: z
      .string()
      .meta({
        description:
          "The ID for this permission. Corresponds to the Drive API's permission ID returned as part of the Drive Permissions resource.",
      })
      .exactOptional(),
    role: z
      .enum(['commenter', 'fileOrganizer', 'owner', 'publishedReader', 'reader', 'writer'])
      .meta({
        description:
          "Indicates the Google Drive permissions role. The role determines a user's ability to read, write, or comment on the file.",
      })
      .exactOptional(),
    type: z
      .enum(['anyone', 'domain', 'group', 'user'])
      .meta({ description: 'Indicates how widely permissions are granted.' })
      .exactOptional(),
    user: UserSchema.meta({
      description: "The user's information if the type is USER.",
    }).exactOptional(),
    withLink: z
      .boolean()
      .meta({ description: 'Whether the permission requires a link to the file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the permissions and type of access allowed with regards to a Google Drive object. This is a subset of the fields contained in a corresponding Drive Permissions object.',
  })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionChangeSchema = z
  .object({
    addedPermissions: z
      .array(PermissionSchema)
      .meta({ description: 'Lists all Permission objects added.' })
      .exactOptional(),
    removedPermissions: z
      .array(PermissionSchema)
      .meta({ description: 'Lists all Permission objects removed.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Contains information about a Drive object's permissions that changed as a result of a permissionChange type event.",
  })
  .meta({ ref: 'PermissionChange' })

export type PermissionChange = z.infer<typeof PermissionChangeSchema>

export const RenameSchema = z
  .object({
    newTitle: z.string().meta({ description: 'The new title.' }).exactOptional(),
    oldTitle: z.string().meta({ description: 'The old title.' }).exactOptional(),
  })
  .meta({ description: 'Contains information about a renametype event.' })
  .meta({ ref: 'Rename' })

export type Rename = z.infer<typeof RenameSchema>

export const TargetSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The ID of the target. For example, in Google Drive, this is the file or folder ID.',
      })
      .exactOptional(),
    mimeType: z.string().meta({ description: 'The MIME type of the target.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the target. For example, in Google Drive, this is the title of the file.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the object modified by the event.' })
  .meta({ ref: 'Target' })

export type Target = z.infer<typeof TargetSchema>

export const EventSchema = z
  .object({
    additionalEventTypes: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Additional event types. Some events may have multiple types when multiple actions are part of a single event. For example, creating a document, renaming it, and sharing it may be part of a single file-creation event.',
      })
      .exactOptional(),
    eventTimeMillis: z
      .string()
      .meta({
        description: 'The time at which the event occurred formatted as Unix time in milliseconds.',
      })
      .exactOptional(),
    fromUserDeletion: z
      .boolean()
      .meta({ description: 'Whether this event is caused by a user being deleted.' })
      .exactOptional(),
    move: MoveSchema.meta({
      description:
        "Extra information for move type events, such as changes in an object's parents.",
    }).exactOptional(),
    permissionChanges: z
      .array(PermissionChangeSchema)
      .meta({
        description:
          'Extra information for permissionChange type events, such as the user or group the new permission applies to.',
      })
      .exactOptional(),
    primaryEventType: z
      .enum([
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
      ])
      .meta({ description: 'The main type of event that occurred.' })
      .exactOptional(),
    rename: RenameSchema.meta({
      description: 'Extra information for rename type events, such as the old and new names.',
    }).exactOptional(),
    target: TargetSchema.meta({
      description: 'Information specific to the Target object modified by the event.',
    }).exactOptional(),
    user: UserSchema.meta({
      description: 'Represents the user responsible for the event.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents the changes associated with an action taken by a user.' })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const ActivitySchema = z
  .object({
    combinedEvent: EventSchema.meta({
      description: 'The fields common to all of the singleEvents that make up the Activity.',
    }).exactOptional(),
    singleEvents: z
      .array(EventSchema)
      .meta({ description: 'A list of all the Events that make up the Activity.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An Activity resource is a combined view of multiple events. An activity has a list of individual events and a combined view of the common fields among all events.',
  })
  .meta({ ref: 'Activity' })

export type Activity = z.infer<typeof ActivitySchema>

export const ListActivitiesResponseSchema = z
  .object({
    activities: z
      .array(ActivitySchema)
      .meta({ description: 'List of activities.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token for the next page of results.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The response from the list request. Contains a list of activities and a token to retrieve the next page of results.',
  })
  .meta({ ref: 'ListActivitiesResponse' })

export type ListActivitiesResponse = z.infer<typeof ListActivitiesResponseSchema>

export const AltParamsSchema = resolver(z.literal('json'))
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UserIpParamsSchema = resolver(z.string())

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
