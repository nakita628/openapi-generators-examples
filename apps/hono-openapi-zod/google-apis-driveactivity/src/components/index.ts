import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AdministratorSchema = z
  .object({})
  .meta({ description: 'Empty message representing an administrator.' })
  .meta({ ref: 'Administrator' })

export type Administrator = z.infer<typeof AdministratorSchema>

export const AnonymousUserSchema = z
  .object({})
  .meta({
    description:
      'Empty message representing an anonymous user or indicating the authenticated user should be anonymized.',
  })
  .meta({ ref: 'AnonymousUser' })

export type AnonymousUser = z.infer<typeof AnonymousUserSchema>

export const DeletedUserSchema = z
  .object({})
  .meta({ description: 'A user whose account has since been deleted.' })
  .meta({ ref: 'DeletedUser' })

export type DeletedUser = z.infer<typeof DeletedUserSchema>

export const KnownUserSchema = z
  .object({
    isCurrentUser: z
      .boolean()
      .meta({ description: 'True if this is the user making the request.' })
      .exactOptional(),
    personName: z
      .string()
      .meta({
        description:
          'The identifier for this user that can be used with the People API to get more information. The format is `people/ACCOUNT_ID`. See https://developers.google.com/people/.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A known user.' })
  .meta({ ref: 'KnownUser' })

export type KnownUser = z.infer<typeof KnownUserSchema>

export const UnknownUserSchema = z
  .object({})
  .meta({ description: 'A user about whom nothing is currently known.' })
  .meta({ ref: 'UnknownUser' })

export type UnknownUser = z.infer<typeof UnknownUserSchema>

export const UserSchema = z
  .object({
    deletedUser: DeletedUserSchema.meta({
      description: 'A user whose account has since been deleted.',
    }).exactOptional(),
    knownUser: KnownUserSchema.meta({ description: 'A known user.' }).exactOptional(),
    unknownUser: UnknownUserSchema.meta({
      description: 'A user about whom nothing is currently known.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about an end user.' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const ImpersonationSchema = z
  .object({
    impersonatedUser: UserSchema.meta({ description: 'The impersonated user.' }).exactOptional(),
  })
  .meta({
    description:
      'Information about an impersonation, where an admin acts on behalf of an end user. Information about the acting admin is not currently available.',
  })
  .meta({ ref: 'Impersonation' })

export type Impersonation = z.infer<typeof ImpersonationSchema>

export const SystemEventSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'USER_DELETION', 'TRASH_AUTO_PURGE'])
      .meta({ description: 'The type of the system event that may triggered activity.' })
      .exactOptional(),
  })
  .meta({ description: 'Event triggered by system operations instead of end users.' })
  .meta({ ref: 'SystemEvent' })

export type SystemEvent = z.infer<typeof SystemEventSchema>

export const ActorSchema = z
  .object({
    administrator: AdministratorSchema.meta({ description: 'An administrator.' }).exactOptional(),
    anonymous: AnonymousUserSchema.meta({ description: 'An anonymous user.' }).exactOptional(),
    impersonation: ImpersonationSchema.meta({
      description: 'An account acting on behalf of another.',
    }).exactOptional(),
    system: SystemEventSchema.meta({
      description: 'A non-user actor (i.e. system triggered).',
    }).exactOptional(),
    user: UserSchema.meta({ description: 'An end user.' }).exactOptional(),
  })
  .meta({ description: 'The actor of a Drive activity.' })
  .meta({ ref: 'Actor' })

export type Actor = z.infer<typeof ActorSchema>

export const DateSchema = z
  .object({ value: z.string().meta({ description: 'Date value.' }).exactOptional() })
  .meta({ description: 'Wrapper for Date Field value.' })
  .meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const IntegerSchema = z
  .object({ value: z.string().meta({ description: 'Integer value.' }).exactOptional() })
  .meta({ description: 'Wrapper for Integer Field value.' })
  .meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const SelectionSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Selection value as human-readable display string.' })
      .exactOptional(),
    value: z.string().meta({ description: 'Selection value as Field Choice ID.' }).exactOptional(),
  })
  .meta({
    description:
      'Wrapper for Selection Field value as combined value/display_name pair for selected choice.',
  })
  .meta({ ref: 'Selection' })

export type Selection = z.infer<typeof SelectionSchema>

export const SelectionListSchema = z
  .object({
    values: z.array(SelectionSchema).meta({ description: 'Selection values.' }).exactOptional(),
  })
  .meta({ description: 'Wrapper for SelectionList Field value.' })
  .meta({ ref: 'SelectionList' })

export type SelectionList = z.infer<typeof SelectionListSchema>

export const TextSchema = z
  .object({ value: z.string().meta({ description: 'Value of Text Field.' }).exactOptional() })
  .meta({ description: 'Wrapper for Text Field value.' })
  .meta({ ref: 'Text' })

export type Text = z.infer<typeof TextSchema>

export const TextListSchema = z
  .object({ values: z.array(TextSchema).meta({ description: 'Text values.' }).exactOptional() })
  .meta({ description: 'Wrapper for Text List Field value.' })
  .meta({ ref: 'TextList' })

export type TextList = z.infer<typeof TextListSchema>

export const SingleUserSchema = z
  .object({ value: z.string().meta({ description: 'User value as email.' }).exactOptional() })
  .meta({ description: 'Wrapper for User Field value.' })
  .meta({ ref: 'SingleUser' })

export type SingleUser = z.infer<typeof SingleUserSchema>

export const UserListSchema = z
  .object({
    values: z.array(SingleUserSchema).meta({ description: 'User values.' }).exactOptional(),
  })
  .meta({ description: 'Wrapper for UserList Field value.' })
  .meta({ ref: 'UserList' })

export type UserList = z.infer<typeof UserListSchema>

export const FieldValueSchema = z
  .object({
    date: DateSchema.meta({ description: 'Date Field value.' }).exactOptional(),
    integer: IntegerSchema.meta({ description: 'Integer Field value.' }).exactOptional(),
    selection: SelectionSchema.meta({ description: 'Selection Field value.' }).exactOptional(),
    selectionList: SelectionListSchema.meta({
      description: 'Selection List Field value.',
    }).exactOptional(),
    text: TextSchema.meta({ description: 'Text Field value.' }).exactOptional(),
    textList: TextListSchema.meta({ description: 'Text List Field value.' }).exactOptional(),
    user: SingleUserSchema.meta({ description: 'User Field value.' }).exactOptional(),
    userList: UserListSchema.meta({ description: 'User List Field value.' }).exactOptional(),
  })
  .meta({ description: 'Contains a value of a Field.' })
  .meta({ ref: 'FieldValue' })

export type FieldValue = z.infer<typeof FieldValueSchema>

export const FieldValueChangeSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable display name for this field.' })
      .exactOptional(),
    fieldId: z
      .string()
      .meta({ description: 'The ID of this field. Field IDs are unique within a Label.' })
      .exactOptional(),
    newValue: FieldValueSchema.meta({
      description:
        'The value that is now set on the field. If not present, the field was cleared. At least one of {old_value|new_value} is always set.',
    }).exactOptional(),
    oldValue: FieldValueSchema.meta({
      description:
        'The value that was previously set on the field. If not present, the field was newly set. At least one of {old_value|new_value} is always set.',
    }).exactOptional(),
  })
  .meta({ description: 'Change to a Field value.' })
  .meta({ ref: 'FieldValueChange' })

export type FieldValueChange = z.infer<typeof FieldValueChangeSchema>

export const AppliedLabelChangeDetailSchema = z
  .object({
    fieldChanges: z
      .array(FieldValueChangeSchema)
      .meta({
        description: 'Field Changes. Only present if `types` contains `LABEL_FIELD_VALUE_CHANGED`.',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'The Label name representing the Label that changed. This name always contains the revision of the Label that was used when this Action occurred. The format is `labels/id@revision`.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The human-readable title of the label that changed.' })
      .exactOptional(),
    types: z
      .array(
        z.enum([
          'TYPE_UNSPECIFIED',
          'LABEL_ADDED',
          'LABEL_REMOVED',
          'LABEL_FIELD_VALUE_CHANGED',
          'LABEL_APPLIED_BY_ITEM_CREATE',
        ]),
      )
      .meta({ description: 'The types of changes made to the Label on the Target.' })
      .exactOptional(),
  })
  .meta({ description: 'A change made to a Label on the Target.' })
  .meta({ ref: 'AppliedLabelChangeDetail' })

export type AppliedLabelChangeDetail = z.infer<typeof AppliedLabelChangeDetailSchema>

export const AppliedLabelChangeSchema = z
  .object({
    changes: z
      .array(AppliedLabelChangeDetailSchema)
      .meta({ description: 'Changes that were made to the Label on the Target.' })
      .exactOptional(),
  })
  .meta({ description: 'Label changes that were made on the Target.' })
  .meta({ ref: 'AppliedLabelChange' })

export type AppliedLabelChange = z.infer<typeof AppliedLabelChangeSchema>

export const AssignmentSchema = z
  .object({
    assignedUser: UserSchema.meta({
      description: 'The user to whom the comment was assigned.',
    }).exactOptional(),
    subtype: z
      .enum([
        'SUBTYPE_UNSPECIFIED',
        'ADDED',
        'DELETED',
        'REPLY_ADDED',
        'REPLY_DELETED',
        'RESOLVED',
        'REOPENED',
        'REASSIGNED',
      ])
      .meta({ description: 'The sub-type of this event.' })
      .exactOptional(),
  })
  .meta({ description: 'A comment with an assignment.' })
  .meta({ ref: 'Assignment' })

export type Assignment = z.infer<typeof AssignmentSchema>

export const PostSchema = z
  .object({
    subtype: z
      .enum([
        'SUBTYPE_UNSPECIFIED',
        'ADDED',
        'DELETED',
        'REPLY_ADDED',
        'REPLY_DELETED',
        'RESOLVED',
        'REOPENED',
      ])
      .meta({ description: 'The sub-type of this event.' })
      .exactOptional(),
  })
  .meta({ description: 'A regular posted comment.' })
  .meta({ ref: 'Post' })

export type Post = z.infer<typeof PostSchema>

export const SuggestionSchema = z
  .object({
    subtype: z
      .enum([
        'SUBTYPE_UNSPECIFIED',
        'ADDED',
        'DELETED',
        'REPLY_ADDED',
        'REPLY_DELETED',
        'ACCEPTED',
        'REJECTED',
        'ACCEPT_DELETED',
        'REJECT_DELETED',
      ])
      .meta({ description: 'The sub-type of this event.' })
      .exactOptional(),
  })
  .meta({ description: 'A suggestion.' })
  .meta({ ref: 'Suggestion' })

export type Suggestion = z.infer<typeof SuggestionSchema>

export const CommentSchema = z
  .object({
    assignment: AssignmentSchema.meta({
      description: 'A change on an assignment.',
    }).exactOptional(),
    mentionedUsers: z
      .array(UserSchema)
      .meta({ description: 'Users who are mentioned in this comment.' })
      .exactOptional(),
    post: PostSchema.meta({ description: 'A change on a regular posted comment.' }).exactOptional(),
    suggestion: SuggestionSchema.meta({ description: 'A change on a suggestion.' }).exactOptional(),
  })
  .meta({ description: 'A change about comments on an object.' })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const DriveReferenceSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the shared drive.' }).exactOptional(),
  })
  .meta({ description: 'A lightweight reference to a shared drive.' })
  .meta({ ref: 'DriveReference' })

export type DriveReference = z.infer<typeof DriveReferenceSchema>

export const DriveFileSchema = z
  .object({})
  .meta({ description: 'A Drive item which is a file.' })
  .meta({ ref: 'DriveFile' })

export type DriveFile = z.infer<typeof DriveFileSchema>

export const DriveFolderSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'MY_DRIVE_ROOT', 'SHARED_DRIVE_ROOT', 'STANDARD_FOLDER'])
      .meta({ description: 'The type of Drive folder.' })
      .exactOptional(),
  })
  .meta({ description: 'A Drive item which is a folder.' })
  .meta({ ref: 'DriveFolder' })

export type DriveFolder = z.infer<typeof DriveFolderSchema>

export const FileSchema = z
  .object({})
  .meta({ description: 'This item is deprecated; please see `DriveFile` instead.' })
  .meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const FolderSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'MY_DRIVE_ROOT', 'TEAM_DRIVE_ROOT', 'STANDARD_FOLDER'])
      .meta({ description: 'This field is deprecated; please see `DriveFolder.type` instead.' })
      .exactOptional(),
  })
  .meta({ description: 'This item is deprecated; please see `DriveFolder` instead.' })
  .meta({ ref: 'Folder' })

export type Folder = z.infer<typeof FolderSchema>

export const DriveItemReferenceSchema = z
  .object({
    driveFile: DriveFileSchema.meta({ description: 'The Drive item is a file.' }).exactOptional(),
    driveFolder: DriveFolderSchema.meta({
      description: 'The Drive item is a folder. Includes information about the type of folder.',
    }).exactOptional(),
    file: FileSchema.meta({
      description: 'This field is deprecated; please use the `driveFile` field instead.',
    }).exactOptional(),
    folder: FolderSchema.meta({
      description: 'This field is deprecated; please use the `driveFolder` field instead.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The target Drive item. The format is `items/ITEM_ID`.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the Drive item.' }).exactOptional(),
  })
  .meta({ description: 'A lightweight reference to a Drive item, such as a file or folder.' })
  .meta({ ref: 'DriveItemReference' })

export type DriveItemReference = z.infer<typeof DriveItemReferenceSchema>

export const TeamDriveReferenceSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'This field is deprecated; please see `DriveReference.name` instead.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'This field is deprecated; please see `DriveReference.title` instead.' })
      .exactOptional(),
  })
  .meta({ description: 'This item is deprecated; please see `DriveReference` instead.' })
  .meta({ ref: 'TeamDriveReference' })

export type TeamDriveReference = z.infer<typeof TeamDriveReferenceSchema>

export const TargetReferenceSchema = z
  .object({
    drive: DriveReferenceSchema.meta({
      description: 'The target is a shared drive.',
    }).exactOptional(),
    driveItem: DriveItemReferenceSchema.meta({
      description: 'The target is a Drive item.',
    }).exactOptional(),
    teamDrive: TeamDriveReferenceSchema.meta({
      description: 'This field is deprecated; please use the `drive` field instead.',
    }).exactOptional(),
  })
  .meta({ description: 'A lightweight reference to the target of activity.' })
  .meta({ ref: 'TargetReference' })

export type TargetReference = z.infer<typeof TargetReferenceSchema>

export const CopySchema = z
  .object({
    originalObject: TargetReferenceSchema.meta({
      description: 'The original object.',
    }).exactOptional(),
  })
  .meta({ description: 'An object was created by copying an existing object.' })
  .meta({ ref: 'Copy' })

export type Copy = z.infer<typeof CopySchema>

export const NewSchema = z
  .object({})
  .meta({ description: 'An object was created from scratch.' })
  .meta({ ref: 'New' })

export type New = z.infer<typeof NewSchema>

export const UploadSchema = z
  .object({})
  .meta({ description: 'An object was uploaded into Drive.' })
  .meta({ ref: 'Upload' })

export type Upload = z.infer<typeof UploadSchema>

export const CreateSchema = z
  .object({
    copy: CopySchema.meta({
      description:
        'If present, indicates the object was created by copying an existing Drive object.',
    }).exactOptional(),
    new: NewSchema.meta({
      description:
        'If present, indicates the object was newly created (e.g. as a blank document), not derived from a Drive object or external object.',
    }).exactOptional(),
    upload: UploadSchema.meta({
      description:
        'If present, indicates the object originated externally and was uploaded to Drive.',
    }).exactOptional(),
  })
  .meta({ description: 'An object was created.' })
  .meta({ ref: 'Create' })

export type Create = z.infer<typeof CreateSchema>

export const DeleteSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'TRASH', 'PERMANENT_DELETE'])
      .meta({ description: 'The type of delete action taken.' })
      .exactOptional(),
  })
  .meta({ description: 'An object was deleted.' })
  .meta({ ref: 'Delete' })

export type Delete = z.infer<typeof DeleteSchema>

export const DataLeakPreventionChangeSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'FLAGGED', 'CLEARED'])
      .meta({ description: 'The type of Data Leak Prevention (DLP) change.' })
      .exactOptional(),
  })
  .meta({ description: "A change in the object's data leak prevention status." })
  .meta({ ref: 'DataLeakPreventionChange' })

export type DataLeakPreventionChange = z.infer<typeof DataLeakPreventionChangeSchema>

export const EditSchema = z
  .object({})
  .meta({ description: 'An empty message indicating an object was edited.' })
  .meta({ ref: 'Edit' })

export type Edit = z.infer<typeof EditSchema>

export const MoveSchema = z
  .object({
    addedParents: z
      .array(TargetReferenceSchema)
      .meta({ description: 'The added parent object(s).' })
      .exactOptional(),
    removedParents: z
      .array(TargetReferenceSchema)
      .meta({ description: 'The removed parent object(s).' })
      .exactOptional(),
  })
  .meta({ description: 'An object was moved.' })
  .meta({ ref: 'Move' })

export type Move = z.infer<typeof MoveSchema>

export const AnyoneSchema = z
  .object({})
  .meta({ description: 'Represents any user (including a logged out user).' })
  .meta({ ref: 'Anyone' })

export type Anyone = z.infer<typeof AnyoneSchema>

export const DomainSchema = z
  .object({
    legacyId: z
      .string()
      .meta({ description: 'An opaque string used to identify this domain.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the domain, e.g. `google.com`.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a domain.' })
  .meta({ ref: 'Domain' })

export type Domain = z.infer<typeof DomainSchema>

export const GroupSchema = z
  .object({
    email: z.string().meta({ description: 'The email address of the group.' }).exactOptional(),
    title: z.string().meta({ description: 'The title of the group.' }).exactOptional(),
  })
  .meta({ description: 'Information about a group.' })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const PermissionSchema = z
  .object({
    allowDiscovery: z
      .boolean()
      .meta({
        description:
          'If true, the item can be discovered (e.g. in the user\'s "Shared with me" collection) without needing a link to the item.',
      })
      .exactOptional(),
    anyone: AnyoneSchema.meta({
      description: 'If set, this permission applies to anyone, even logged out users.',
    }).exactOptional(),
    domain: DomainSchema.meta({
      description: 'The domain to whom this permission applies.',
    }).exactOptional(),
    group: GroupSchema.meta({
      description: 'The group to whom this permission applies.',
    }).exactOptional(),
    role: z
      .enum([
        'ROLE_UNSPECIFIED',
        'OWNER',
        'ORGANIZER',
        'FILE_ORGANIZER',
        'EDITOR',
        'COMMENTER',
        'VIEWER',
        'PUBLISHED_VIEWER',
      ])
      .meta({
        description:
          "Indicates the [Google Drive permissions role](https://developers.google.com/drive/web/manage-sharing#roles). The role determines a user's ability to read, write, and comment on items.",
      })
      .exactOptional(),
    user: UserSchema.meta({
      description: 'The user to whom this permission applies.',
    }).exactOptional(),
  })
  .meta({ description: 'The permission setting of an object.' })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionChangeSchema = z
  .object({
    addedPermissions: z
      .array(PermissionSchema)
      .meta({ description: 'The set of permissions added by this change.' })
      .exactOptional(),
    removedPermissions: z
      .array(PermissionSchema)
      .meta({ description: 'The set of permissions removed by this change.' })
      .exactOptional(),
  })
  .meta({ description: 'A change of the permission setting on an item.' })
  .meta({ ref: 'PermissionChange' })

export type PermissionChange = z.infer<typeof PermissionChangeSchema>

export const ApplicationReferenceSchema = z
  .object({
    type: z
      .enum(['UNSPECIFIED_REFERENCE_TYPE', 'LINK', 'DISCUSS'])
      .meta({ description: 'The reference type corresponding to this event.' })
      .exactOptional(),
  })
  .meta({ description: 'Activity in applications other than Drive.' })
  .meta({ ref: 'ApplicationReference' })

export type ApplicationReference = z.infer<typeof ApplicationReferenceSchema>

export const RenameSchema = z
  .object({
    newTitle: z
      .string()
      .meta({ description: 'The new title of the drive object.' })
      .exactOptional(),
    oldTitle: z
      .string()
      .meta({ description: 'The previous title of the drive object.' })
      .exactOptional(),
  })
  .meta({ description: 'An object was renamed.' })
  .meta({ ref: 'Rename' })

export type Rename = z.infer<typeof RenameSchema>

export const RestoreSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'UNTRASH'])
      .meta({ description: 'The type of restore action taken.' })
      .exactOptional(),
  })
  .meta({ description: 'A deleted object was restored.' })
  .meta({ ref: 'Restore' })

export type Restore = z.infer<typeof RestoreSchema>

export const RestrictionChangeSchema = z
  .object({
    feature: z
      .enum([
        'FEATURE_UNSPECIFIED',
        'SHARING_OUTSIDE_DOMAIN',
        'DIRECT_SHARING',
        'ITEM_DUPLICATION',
        'DRIVE_FILE_STREAM',
        'FILE_ORGANIZER_CAN_SHARE_FOLDERS',
      ])
      .meta({ description: 'The feature which had a change in restriction policy.' })
      .exactOptional(),
    newRestriction: z
      .enum(['RESTRICTION_UNSPECIFIED', 'UNRESTRICTED', 'FULLY_RESTRICTED'])
      .meta({ description: 'The restriction in place after the change.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about restriction policy changes to a feature.' })
  .meta({ ref: 'RestrictionChange' })

export type RestrictionChange = z.infer<typeof RestrictionChangeSchema>

export const SettingsChangeSchema = z
  .object({
    restrictionChanges: z
      .array(RestrictionChangeSchema)
      .meta({ description: 'The set of changes made to restrictions.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about settings changes.' })
  .meta({ ref: 'SettingsChange' })

export type SettingsChange = z.infer<typeof SettingsChangeSchema>

export const ActionDetailSchema = z
  .object({
    appliedLabelChange: AppliedLabelChangeSchema.meta({
      description: 'Label was changed.',
    }).exactOptional(),
    comment: CommentSchema.meta({
      description: 'A change about comments was made.',
    }).exactOptional(),
    create: CreateSchema.meta({ description: 'An object was created.' }).exactOptional(),
    delete: DeleteSchema.meta({ description: 'An object was deleted.' }).exactOptional(),
    dlpChange: DataLeakPreventionChangeSchema.meta({
      description: 'A change happened in data leak prevention status.',
    }).exactOptional(),
    edit: EditSchema.meta({ description: 'An object was edited.' }).exactOptional(),
    move: MoveSchema.meta({ description: 'An object was moved.' }).exactOptional(),
    permissionChange: PermissionChangeSchema.meta({
      description: 'The permission on an object was changed.',
    }).exactOptional(),
    reference: ApplicationReferenceSchema.meta({
      description: 'An object was referenced in an application outside of Drive/Docs.',
    }).exactOptional(),
    rename: RenameSchema.meta({ description: 'An object was renamed.' }).exactOptional(),
    restore: RestoreSchema.meta({ description: 'A deleted object was restored.' }).exactOptional(),
    settingsChange: SettingsChangeSchema.meta({
      description: 'Settings were changed.',
    }).exactOptional(),
  })
  .meta({ description: 'Data describing the type and additional information of an action.' })
  .meta({ ref: 'ActionDetail' })

export type ActionDetail = z.infer<typeof ActionDetailSchema>

export const OwnerSchema = z
  .object({
    domain: DomainSchema.meta({
      description: 'The domain of the Drive item owner.',
    }).exactOptional(),
    drive: DriveReferenceSchema.meta({
      description: 'The drive that owns the item.',
    }).exactOptional(),
    teamDrive: TeamDriveReferenceSchema.meta({
      description: 'This field is deprecated; please use the `drive` field instead.',
    }).exactOptional(),
    user: UserSchema.meta({ description: 'The user that owns the Drive item.' }).exactOptional(),
  })
  .meta({ description: 'Information about the owner of a Drive item.' })
  .meta({ ref: 'Owner' })

export type Owner = z.infer<typeof OwnerSchema>

export const DriveItemSchema = z
  .object({
    driveFile: DriveFileSchema.meta({ description: 'The Drive item is a file.' }).exactOptional(),
    driveFolder: DriveFolderSchema.meta({
      description: 'The Drive item is a folder. Includes information about the type of folder.',
    }).exactOptional(),
    file: FileSchema.meta({
      description: 'This field is deprecated; please use the `driveFile` field instead.',
    }).exactOptional(),
    folder: FolderSchema.meta({
      description: 'This field is deprecated; please use the `driveFolder` field instead.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'The MIME type of the Drive item. See https://developers.google.com/drive/v3/web/mime-types.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The target Drive item. The format is `items/ITEM_ID`.' })
      .exactOptional(),
    owner: OwnerSchema.meta({
      description: 'Information about the owner of this Drive item.',
    }).exactOptional(),
    title: z.string().meta({ description: 'The title of the Drive item.' }).exactOptional(),
  })
  .meta({ description: 'A Drive item, such as a file or folder.' })
  .meta({ ref: 'DriveItem' })

export type DriveItem = z.infer<typeof DriveItemSchema>

export const DriveSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
      })
      .exactOptional(),
    root: DriveItemSchema.meta({ description: 'The root of this shared drive.' }).exactOptional(),
    title: z.string().meta({ description: 'The title of the shared drive.' }).exactOptional(),
  })
  .meta({ description: 'Information about a shared drive.' })
  .meta({ ref: 'Drive' })

export type Drive = z.infer<typeof DriveSchema>

export const FileCommentSchema = z
  .object({
    legacyCommentId: z
      .string()
      .meta({
        description:
          'The comment in the discussion thread. This identifier is an opaque string compatible with the Drive API; see https://developers.google.com/drive/v3/reference/comments/get',
      })
      .exactOptional(),
    legacyDiscussionId: z
      .string()
      .meta({
        description:
          'The discussion thread to which the comment was added. This identifier is an opaque string compatible with the Drive API and references the first comment in a discussion; see https://developers.google.com/drive/v3/reference/comments/get',
      })
      .exactOptional(),
    linkToDiscussion: z
      .string()
      .meta({
        description:
          'The link to the discussion thread containing this comment, for example, `https://docs.google.com/DOCUMENT_ID/edit?disco=THREAD_ID`.',
      })
      .exactOptional(),
    parent: DriveItemSchema.meta({
      description: 'The Drive item containing this comment.',
    }).exactOptional(),
  })
  .meta({ description: 'A comment on a file.' })
  .meta({ ref: 'FileComment' })

export type FileComment = z.infer<typeof FileCommentSchema>

export const TeamDriveSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'This field is deprecated; please see `Drive.name` instead.' })
      .exactOptional(),
    root: DriveItemSchema.meta({
      description: 'This field is deprecated; please see `Drive.root` instead.',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'This field is deprecated; please see `Drive.title` instead.' })
      .exactOptional(),
  })
  .meta({ description: 'This item is deprecated; please see `Drive` instead.' })
  .meta({ ref: 'TeamDrive' })

export type TeamDrive = z.infer<typeof TeamDriveSchema>

export const TargetSchema = z
  .object({
    drive: DriveSchema.meta({ description: 'The target is a shared drive.' }).exactOptional(),
    driveItem: DriveItemSchema.meta({ description: 'The target is a Drive item.' }).exactOptional(),
    fileComment: FileCommentSchema.meta({
      description: 'The target is a comment on a Drive file.',
    }).exactOptional(),
    teamDrive: TeamDriveSchema.meta({
      description: 'This field is deprecated; please use the `drive` field instead.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Information about the target of activity. For more information on how activity history is shared with users, see [Activity history visibility](https://developers.google.com/drive/activity/v2#activityhistory).',
  })
  .meta({ ref: 'Target' })

export type Target = z.infer<typeof TargetSchema>

export const TimeRangeSchema = z
  .object({
    endTime: z.string().meta({ description: 'The end of the time range.' }).exactOptional(),
    startTime: z.string().meta({ description: 'The start of the time range.' }).exactOptional(),
  })
  .meta({ description: 'Information about time ranges.' })
  .meta({ ref: 'TimeRange' })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const ActionSchema = z
  .object({
    actor: ActorSchema.meta({
      description:
        'The actor responsible for this action (or empty if all actors are responsible).',
    }).exactOptional(),
    detail: ActionDetailSchema.meta({
      description: 'The type and detailed information about the action.',
    }).exactOptional(),
    target: TargetSchema.meta({
      description:
        'The target this action affects (or empty if affecting all targets). This represents the state of the target immediately after this action occurred.',
    }).exactOptional(),
    timeRange: TimeRangeSchema.meta({
      description: 'The action occurred over this time range.',
    }).exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'The action occurred at this specific time.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the action.' })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const LegacySchema = z
  .object({})
  .meta({
    description:
      'A strategy that consolidates activities using the grouping rules from the legacy V1 Activity API. Similar actions occurring within a window of time can be grouped across multiple targets (such as moving a set of files at once) or multiple actors (such as several users editing the same item). Grouping rules for this strategy are specific to each type of action.',
  })
  .meta({ ref: 'Legacy' })

export type Legacy = z.infer<typeof LegacySchema>

export const NoConsolidationSchema = z
  .object({})
  .meta({ description: 'A strategy that does no consolidation of individual activities.' })
  .meta({ ref: 'NoConsolidation' })

export type NoConsolidation = z.infer<typeof NoConsolidationSchema>

export const ConsolidationStrategySchema = z
  .object({
    legacy: LegacySchema.meta({
      description: 'The individual activities are consolidated using the legacy strategy.',
    }).exactOptional(),
    none: NoConsolidationSchema.meta({
      description: 'The individual activities are not consolidated.',
    }).exactOptional(),
  })
  .meta({
    description:
      'How the individual activities are consolidated. If a set of activities is related they can be consolidated into one combined activity, such as one actor performing the same action on multiple targets, or multiple actors performing the same action on a single target. The strategy defines the rules for which activities are related.',
  })
  .meta({ ref: 'ConsolidationStrategy' })

export type ConsolidationStrategy = z.infer<typeof ConsolidationStrategySchema>

export const DriveActivitySchema = z
  .object({
    actions: z
      .array(ActionSchema)
      .meta({ description: 'Details on all actions in this activity.' })
      .exactOptional(),
    actors: z
      .array(ActorSchema)
      .meta({ description: 'All actor(s) responsible for the activity.' })
      .exactOptional(),
    primaryActionDetail: ActionDetailSchema.meta({
      description:
        'Key information about the primary action for this activity. This is either representative, or the most important, of all actions in the activity, according to the ConsolidationStrategy in the request.',
    }).exactOptional(),
    targets: z
      .array(TargetSchema)
      .meta({
        description:
          'All Google Drive objects this activity is about (e.g. file, folder, drive). This represents the state of the target immediately after the actions occurred.',
      })
      .exactOptional(),
    timeRange: TimeRangeSchema.meta({
      description: 'The activity occurred over this time range.',
    }).exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'The activity occurred at this specific time.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A single Drive activity comprising one or more Actions by one or more Actors on one or more Targets. Some Action groupings occur spontaneously, such as moving an item into a shared folder triggering a permission change. Other groupings of related Actions, such as multiple Actors editing one item or moving multiple files into a new folder, are controlled by the selection of a ConsolidationStrategy in the QueryDriveActivityRequest.',
  })
  .meta({ ref: 'DriveActivity' })

export type DriveActivity = z.infer<typeof DriveActivitySchema>

export const QueryDriveActivityRequestSchema = z
  .object({
    ancestorName: z
      .string()
      .meta({
        description:
          'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
      })
      .exactOptional(),
    consolidationStrategy: ConsolidationStrategySchema.meta({
      description:
        "Details on how to consolidate related actions that make up the activity. If not set, then related actions aren't consolidated.",
    }).exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
      })
      .exactOptional(),
    itemName: z
      .string()
      .meta({
        description: 'Return activities for this Drive item. The format is `items/ITEM_ID`.',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for querying Drive activity.' })
  .meta({ ref: 'QueryDriveActivityRequest' })

export type QueryDriveActivityRequest = z.infer<typeof QueryDriveActivityRequestSchema>

export const QueryDriveActivityResponseSchema = z
  .object({
    activities: z
      .array(DriveActivitySchema)
      .meta({ description: 'List of activity requested.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for querying Drive activity.' })
  .meta({ ref: 'QueryDriveActivityResponse' })

export type QueryDriveActivityResponse = z.infer<typeof QueryDriveActivityResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive.activity':
          'View and add to the activity record of files in your Google Drive',
        'https://www.googleapis.com/auth/drive.activity.readonly':
          'View the activity record of files in your Google Drive',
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
        'https://www.googleapis.com/auth/drive.activity':
          'View and add to the activity record of files in your Google Drive',
        'https://www.googleapis.com/auth/drive.activity.readonly':
          'View the activity record of files in your Google Drive',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
