import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AdministratorSchema = Schema.Struct({})
  .annotate({ description: 'Empty message representing an administrator.' })
  .annotate({ identifier: 'Administrator' })

export type Administrator = Schema.Schema.Type<typeof AdministratorSchema>

export const AnonymousUserSchema = Schema.Struct({})
  .annotate({
    description:
      'Empty message representing an anonymous user or indicating the authenticated user should be anonymized.',
  })
  .annotate({ identifier: 'AnonymousUser' })

export type AnonymousUser = Schema.Schema.Type<typeof AnonymousUserSchema>

export const DeletedUserSchema = Schema.Struct({})
  .annotate({ description: 'A user whose account has since been deleted.' })
  .annotate({ identifier: 'DeletedUser' })

export type DeletedUser = Schema.Schema.Type<typeof DeletedUserSchema>

export const KnownUserSchema = Schema.Struct({
  isCurrentUser: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this is the user making the request.' }),
  ),
  personName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier for this user that can be used with the People API to get more information. The format is `people/ACCOUNT_ID`. See https://developers.google.com/people/.',
    }),
  ),
})
  .annotate({ description: 'A known user.' })
  .annotate({ identifier: 'KnownUser' })

export type KnownUser = Schema.Schema.Type<typeof KnownUserSchema>

export const UnknownUserSchema = Schema.Struct({})
  .annotate({ description: 'A user about whom nothing is currently known.' })
  .annotate({ identifier: 'UnknownUser' })

export type UnknownUser = Schema.Schema.Type<typeof UnknownUserSchema>

export const UserSchema = Schema.Struct({
  deletedUser: Schema.optionalKey(
    DeletedUserSchema.annotate({ description: 'A user whose account has since been deleted.' }),
  ),
  knownUser: Schema.optionalKey(KnownUserSchema.annotate({ description: 'A known user.' })),
  unknownUser: Schema.optionalKey(
    UnknownUserSchema.annotate({ description: 'A user about whom nothing is currently known.' }),
  ),
})
  .annotate({ description: 'Information about an end user.' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ImpersonationSchema = Schema.Struct({
  impersonatedUser: Schema.optionalKey(
    UserSchema.annotate({ description: 'The impersonated user.' }),
  ),
})
  .annotate({
    description:
      'Information about an impersonation, where an admin acts on behalf of an end user. Information about the acting admin is not currently available.',
  })
  .annotate({ identifier: 'Impersonation' })

export type Impersonation = Schema.Schema.Type<typeof ImpersonationSchema>

export const SystemEventSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'USER_DELETION', 'TRASH_AUTO_PURGE']).annotate({
      description: 'The type of the system event that may triggered activity.',
    }),
  ),
})
  .annotate({ description: 'Event triggered by system operations instead of end users.' })
  .annotate({ identifier: 'SystemEvent' })

export type SystemEvent = Schema.Schema.Type<typeof SystemEventSchema>

export const ActorSchema = Schema.Struct({
  administrator: Schema.optionalKey(
    AdministratorSchema.annotate({ description: 'An administrator.' }),
  ),
  anonymous: Schema.optionalKey(
    AnonymousUserSchema.annotate({ description: 'An anonymous user.' }),
  ),
  impersonation: Schema.optionalKey(
    ImpersonationSchema.annotate({ description: 'An account acting on behalf of another.' }),
  ),
  system: Schema.optionalKey(
    SystemEventSchema.annotate({ description: 'A non-user actor (i.e. system triggered).' }),
  ),
  user: Schema.optionalKey(UserSchema.annotate({ description: 'An end user.' })),
})
  .annotate({ description: 'The actor of a Drive activity.' })
  .annotate({ identifier: 'Actor' })

export type Actor = Schema.Schema.Type<typeof ActorSchema>

export const DateSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Date value.' })),
})
  .annotate({ description: 'Wrapper for Date Field value.' })
  .annotate({ identifier: 'Date' })

export type Date = Schema.Schema.Type<typeof DateSchema>

export const IntegerSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Integer value.' })),
})
  .annotate({ description: 'Wrapper for Integer Field value.' })
  .annotate({ identifier: 'Integer' })

export type Integer = Schema.Schema.Type<typeof IntegerSchema>

export const SelectionSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Selection value as human-readable display string.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Selection value as Field Choice ID.' }),
  ),
})
  .annotate({
    description:
      'Wrapper for Selection Field value as combined value/display_name pair for selected choice.',
  })
  .annotate({ identifier: 'Selection' })

export type Selection = Schema.Schema.Type<typeof SelectionSchema>

export const SelectionListSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(SelectionSchema).annotate({ description: 'Selection values.' }),
  ),
})
  .annotate({ description: 'Wrapper for SelectionList Field value.' })
  .annotate({ identifier: 'SelectionList' })

export type SelectionList = Schema.Schema.Type<typeof SelectionListSchema>

export const TextSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of Text Field.' })),
})
  .annotate({ description: 'Wrapper for Text Field value.' })
  .annotate({ identifier: 'Text' })

export type Text = Schema.Schema.Type<typeof TextSchema>

export const TextListSchema = Schema.Struct({
  values: Schema.optionalKey(Schema.Array(TextSchema).annotate({ description: 'Text values.' })),
})
  .annotate({ description: 'Wrapper for Text List Field value.' })
  .annotate({ identifier: 'TextList' })

export type TextList = Schema.Schema.Type<typeof TextListSchema>

export const SingleUserSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'User value as email.' })),
})
  .annotate({ description: 'Wrapper for User Field value.' })
  .annotate({ identifier: 'SingleUser' })

export type SingleUser = Schema.Schema.Type<typeof SingleUserSchema>

export const UserListSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(SingleUserSchema).annotate({ description: 'User values.' }),
  ),
})
  .annotate({ description: 'Wrapper for UserList Field value.' })
  .annotate({ identifier: 'UserList' })

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const FieldValueSchema = Schema.Struct({
  date: Schema.optionalKey(DateSchema.annotate({ description: 'Date Field value.' })),
  integer: Schema.optionalKey(IntegerSchema.annotate({ description: 'Integer Field value.' })),
  selection: Schema.optionalKey(
    SelectionSchema.annotate({ description: 'Selection Field value.' }),
  ),
  selectionList: Schema.optionalKey(
    SelectionListSchema.annotate({ description: 'Selection List Field value.' }),
  ),
  text: Schema.optionalKey(TextSchema.annotate({ description: 'Text Field value.' })),
  textList: Schema.optionalKey(TextListSchema.annotate({ description: 'Text List Field value.' })),
  user: Schema.optionalKey(SingleUserSchema.annotate({ description: 'User Field value.' })),
  userList: Schema.optionalKey(UserListSchema.annotate({ description: 'User List Field value.' })),
})
  .annotate({ description: 'Contains a value of a Field.' })
  .annotate({ identifier: 'FieldValue' })

export type FieldValue = Schema.Schema.Type<typeof FieldValueSchema>

export const FieldValueChangeSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable display name for this field.' }),
  ),
  fieldId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of this field. Field IDs are unique within a Label.',
    }),
  ),
  newValue: Schema.optionalKey(
    FieldValueSchema.annotate({
      description:
        'The value that is now set on the field. If not present, the field was cleared. At least one of {old_value|new_value} is always set.',
    }),
  ),
  oldValue: Schema.optionalKey(
    FieldValueSchema.annotate({
      description:
        'The value that was previously set on the field. If not present, the field was newly set. At least one of {old_value|new_value} is always set.',
    }),
  ),
})
  .annotate({ description: 'Change to a Field value.' })
  .annotate({ identifier: 'FieldValueChange' })

export type FieldValueChange = Schema.Schema.Type<typeof FieldValueChangeSchema>

export const AppliedLabelChangeDetailSchema = Schema.Struct({
  fieldChanges: Schema.optionalKey(
    Schema.Array(FieldValueChangeSchema).annotate({
      description: 'Field Changes. Only present if `types` contains `LABEL_FIELD_VALUE_CHANGED`.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Label name representing the Label that changed. This name always contains the revision of the Label that was used when this Action occurred. The format is `labels/id@revision`.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable title of the label that changed.' }),
  ),
  types: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'TYPE_UNSPECIFIED',
        'LABEL_ADDED',
        'LABEL_REMOVED',
        'LABEL_FIELD_VALUE_CHANGED',
        'LABEL_APPLIED_BY_ITEM_CREATE',
      ]),
    ).annotate({ description: 'The types of changes made to the Label on the Target.' }),
  ),
})
  .annotate({ description: 'A change made to a Label on the Target.' })
  .annotate({ identifier: 'AppliedLabelChangeDetail' })

export type AppliedLabelChangeDetail = Schema.Schema.Type<typeof AppliedLabelChangeDetailSchema>

export const AppliedLabelChangeSchema = Schema.Struct({
  changes: Schema.optionalKey(
    Schema.Array(AppliedLabelChangeDetailSchema).annotate({
      description: 'Changes that were made to the Label on the Target.',
    }),
  ),
})
  .annotate({ description: 'Label changes that were made on the Target.' })
  .annotate({ identifier: 'AppliedLabelChange' })

export type AppliedLabelChange = Schema.Schema.Type<typeof AppliedLabelChangeSchema>

export const AssignmentSchema = Schema.Struct({
  assignedUser: Schema.optionalKey(
    UserSchema.annotate({ description: 'The user to whom the comment was assigned.' }),
  ),
  subtype: Schema.optionalKey(
    Schema.Literals([
      'SUBTYPE_UNSPECIFIED',
      'ADDED',
      'DELETED',
      'REPLY_ADDED',
      'REPLY_DELETED',
      'RESOLVED',
      'REOPENED',
      'REASSIGNED',
    ]).annotate({ description: 'The sub-type of this event.' }),
  ),
})
  .annotate({ description: 'A comment with an assignment.' })
  .annotate({ identifier: 'Assignment' })

export type Assignment = Schema.Schema.Type<typeof AssignmentSchema>

export const PostSchema = Schema.Struct({
  subtype: Schema.optionalKey(
    Schema.Literals([
      'SUBTYPE_UNSPECIFIED',
      'ADDED',
      'DELETED',
      'REPLY_ADDED',
      'REPLY_DELETED',
      'RESOLVED',
      'REOPENED',
    ]).annotate({ description: 'The sub-type of this event.' }),
  ),
})
  .annotate({ description: 'A regular posted comment.' })
  .annotate({ identifier: 'Post' })

export type Post = Schema.Schema.Type<typeof PostSchema>

export const SuggestionSchema = Schema.Struct({
  subtype: Schema.optionalKey(
    Schema.Literals([
      'SUBTYPE_UNSPECIFIED',
      'ADDED',
      'DELETED',
      'REPLY_ADDED',
      'REPLY_DELETED',
      'ACCEPTED',
      'REJECTED',
      'ACCEPT_DELETED',
      'REJECT_DELETED',
    ]).annotate({ description: 'The sub-type of this event.' }),
  ),
})
  .annotate({ description: 'A suggestion.' })
  .annotate({ identifier: 'Suggestion' })

export type Suggestion = Schema.Schema.Type<typeof SuggestionSchema>

export const CommentSchema = Schema.Struct({
  assignment: Schema.optionalKey(
    AssignmentSchema.annotate({ description: 'A change on an assignment.' }),
  ),
  mentionedUsers: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'Users who are mentioned in this comment.' }),
  ),
  post: Schema.optionalKey(
    PostSchema.annotate({ description: 'A change on a regular posted comment.' }),
  ),
  suggestion: Schema.optionalKey(
    SuggestionSchema.annotate({ description: 'A change on a suggestion.' }),
  ),
})
  .annotate({ description: 'A change about comments on an object.' })
  .annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const DriveReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the shared drive.' }),
  ),
})
  .annotate({ description: 'A lightweight reference to a shared drive.' })
  .annotate({ identifier: 'DriveReference' })

export type DriveReference = Schema.Schema.Type<typeof DriveReferenceSchema>

export const DriveFileSchema = Schema.Struct({})
  .annotate({ description: 'A Drive item which is a file.' })
  .annotate({ identifier: 'DriveFile' })

export type DriveFile = Schema.Schema.Type<typeof DriveFileSchema>

export const DriveFolderSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'MY_DRIVE_ROOT',
      'SHARED_DRIVE_ROOT',
      'STANDARD_FOLDER',
    ]).annotate({ description: 'The type of Drive folder.' }),
  ),
})
  .annotate({ description: 'A Drive item which is a folder.' })
  .annotate({ identifier: 'DriveFolder' })

export type DriveFolder = Schema.Schema.Type<typeof DriveFolderSchema>

export const FileSchema = Schema.Struct({})
  .annotate({ description: 'This item is deprecated; please see `DriveFile` instead.' })
  .annotate({ identifier: 'File' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const FolderSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'MY_DRIVE_ROOT',
      'TEAM_DRIVE_ROOT',
      'STANDARD_FOLDER',
    ]).annotate({
      description: 'This field is deprecated; please see `DriveFolder.type` instead.',
    }),
  ),
})
  .annotate({ description: 'This item is deprecated; please see `DriveFolder` instead.' })
  .annotate({ identifier: 'Folder' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const DriveItemReferenceSchema = Schema.Struct({
  driveFile: Schema.optionalKey(
    DriveFileSchema.annotate({ description: 'The Drive item is a file.' }),
  ),
  driveFolder: Schema.optionalKey(
    DriveFolderSchema.annotate({
      description: 'The Drive item is a folder. Includes information about the type of folder.',
    }),
  ),
  file: Schema.optionalKey(
    FileSchema.annotate({
      description: 'This field is deprecated; please use the `driveFile` field instead.',
    }),
  ),
  folder: Schema.optionalKey(
    FolderSchema.annotate({
      description: 'This field is deprecated; please use the `driveFolder` field instead.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The target Drive item. The format is `items/ITEM_ID`.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the Drive item.' }),
  ),
})
  .annotate({ description: 'A lightweight reference to a Drive item, such as a file or folder.' })
  .annotate({ identifier: 'DriveItemReference' })

export type DriveItemReference = Schema.Schema.Type<typeof DriveItemReferenceSchema>

export const TeamDriveReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated; please see `DriveReference.name` instead.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated; please see `DriveReference.title` instead.',
    }),
  ),
})
  .annotate({ description: 'This item is deprecated; please see `DriveReference` instead.' })
  .annotate({ identifier: 'TeamDriveReference' })

export type TeamDriveReference = Schema.Schema.Type<typeof TeamDriveReferenceSchema>

export const TargetReferenceSchema = Schema.Struct({
  drive: Schema.optionalKey(
    DriveReferenceSchema.annotate({ description: 'The target is a shared drive.' }),
  ),
  driveItem: Schema.optionalKey(
    DriveItemReferenceSchema.annotate({ description: 'The target is a Drive item.' }),
  ),
  teamDrive: Schema.optionalKey(
    TeamDriveReferenceSchema.annotate({
      description: 'This field is deprecated; please use the `drive` field instead.',
    }),
  ),
})
  .annotate({ description: 'A lightweight reference to the target of activity.' })
  .annotate({ identifier: 'TargetReference' })

export type TargetReference = Schema.Schema.Type<typeof TargetReferenceSchema>

export const CopySchema = Schema.Struct({
  originalObject: Schema.optionalKey(
    TargetReferenceSchema.annotate({ description: 'The original object.' }),
  ),
})
  .annotate({ description: 'An object was created by copying an existing object.' })
  .annotate({ identifier: 'Copy' })

export type Copy = Schema.Schema.Type<typeof CopySchema>

export const NewSchema = Schema.Struct({})
  .annotate({ description: 'An object was created from scratch.' })
  .annotate({ identifier: 'New' })

export type New = Schema.Schema.Type<typeof NewSchema>

export const UploadSchema = Schema.Struct({})
  .annotate({ description: 'An object was uploaded into Drive.' })
  .annotate({ identifier: 'Upload' })

export type Upload = Schema.Schema.Type<typeof UploadSchema>

export const CreateSchema = Schema.Struct({
  copy: Schema.optionalKey(
    CopySchema.annotate({
      description:
        'If present, indicates the object was created by copying an existing Drive object.',
    }),
  ),
  new: Schema.optionalKey(
    NewSchema.annotate({
      description:
        'If present, indicates the object was newly created (e.g. as a blank document), not derived from a Drive object or external object.',
    }),
  ),
  upload: Schema.optionalKey(
    UploadSchema.annotate({
      description:
        'If present, indicates the object originated externally and was uploaded to Drive.',
    }),
  ),
})
  .annotate({ description: 'An object was created.' })
  .annotate({ identifier: 'Create' })

export type Create = Schema.Schema.Type<typeof CreateSchema>

export const DeleteSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'TRASH', 'PERMANENT_DELETE']).annotate({
      description: 'The type of delete action taken.',
    }),
  ),
})
  .annotate({ description: 'An object was deleted.' })
  .annotate({ identifier: 'Delete' })

export type Delete = Schema.Schema.Type<typeof DeleteSchema>

export const DataLeakPreventionChangeSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'FLAGGED', 'CLEARED']).annotate({
      description: 'The type of Data Leak Prevention (DLP) change.',
    }),
  ),
})
  .annotate({ description: "A change in the object's data leak prevention status." })
  .annotate({ identifier: 'DataLeakPreventionChange' })

export type DataLeakPreventionChange = Schema.Schema.Type<typeof DataLeakPreventionChangeSchema>

export const EditSchema = Schema.Struct({})
  .annotate({ description: 'An empty message indicating an object was edited.' })
  .annotate({ identifier: 'Edit' })

export type Edit = Schema.Schema.Type<typeof EditSchema>

export const MoveSchema = Schema.Struct({
  addedParents: Schema.optionalKey(
    Schema.Array(TargetReferenceSchema).annotate({ description: 'The added parent object(s).' }),
  ),
  removedParents: Schema.optionalKey(
    Schema.Array(TargetReferenceSchema).annotate({ description: 'The removed parent object(s).' }),
  ),
})
  .annotate({ description: 'An object was moved.' })
  .annotate({ identifier: 'Move' })

export type Move = Schema.Schema.Type<typeof MoveSchema>

export const AnyoneSchema = Schema.Struct({})
  .annotate({ description: 'Represents any user (including a logged out user).' })
  .annotate({ identifier: 'Anyone' })

export type Anyone = Schema.Schema.Type<typeof AnyoneSchema>

export const DomainSchema = Schema.Struct({
  legacyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'An opaque string used to identify this domain.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the domain, e.g. `google.com`.' }),
  ),
})
  .annotate({ description: 'Information about a domain.' })
  .annotate({ identifier: 'Domain' })

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const GroupSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the group.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the group.' })),
})
  .annotate({ description: 'Information about a group.' })
  .annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const PermissionSchema = Schema.Struct({
  allowDiscovery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the item can be discovered (e.g. in the user\'s "Shared with me" collection) without needing a link to the item.',
    }),
  ),
  anyone: Schema.optionalKey(
    AnyoneSchema.annotate({
      description: 'If set, this permission applies to anyone, even logged out users.',
    }),
  ),
  domain: Schema.optionalKey(
    DomainSchema.annotate({ description: 'The domain to whom this permission applies.' }),
  ),
  group: Schema.optionalKey(
    GroupSchema.annotate({ description: 'The group to whom this permission applies.' }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ROLE_UNSPECIFIED',
      'OWNER',
      'ORGANIZER',
      'FILE_ORGANIZER',
      'EDITOR',
      'COMMENTER',
      'VIEWER',
      'PUBLISHED_VIEWER',
    ]).annotate({
      description:
        "Indicates the [Google Drive permissions role](https://developers.google.com/drive/web/manage-sharing#roles). The role determines a user's ability to read, write, and comment on items.",
    }),
  ),
  user: Schema.optionalKey(
    UserSchema.annotate({ description: 'The user to whom this permission applies.' }),
  ),
})
  .annotate({ description: 'The permission setting of an object.' })
  .annotate({ identifier: 'Permission' })

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const PermissionChangeSchema = Schema.Struct({
  addedPermissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({
      description: 'The set of permissions added by this change.',
    }),
  ),
  removedPermissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({
      description: 'The set of permissions removed by this change.',
    }),
  ),
})
  .annotate({ description: 'A change of the permission setting on an item.' })
  .annotate({ identifier: 'PermissionChange' })

export type PermissionChange = Schema.Schema.Type<typeof PermissionChangeSchema>

export const ApplicationReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_REFERENCE_TYPE', 'LINK', 'DISCUSS']).annotate({
      description: 'The reference type corresponding to this event.',
    }),
  ),
})
  .annotate({ description: 'Activity in applications other than Drive.' })
  .annotate({ identifier: 'ApplicationReference' })

export type ApplicationReference = Schema.Schema.Type<typeof ApplicationReferenceSchema>

export const RenameSchema = Schema.Struct({
  newTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new title of the drive object.' }),
  ),
  oldTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The previous title of the drive object.' }),
  ),
})
  .annotate({ description: 'An object was renamed.' })
  .annotate({ identifier: 'Rename' })

export type Rename = Schema.Schema.Type<typeof RenameSchema>

export const RestoreSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'UNTRASH']).annotate({
      description: 'The type of restore action taken.',
    }),
  ),
})
  .annotate({ description: 'A deleted object was restored.' })
  .annotate({ identifier: 'Restore' })

export type Restore = Schema.Schema.Type<typeof RestoreSchema>

export const RestrictionChangeSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'SHARING_OUTSIDE_DOMAIN',
      'DIRECT_SHARING',
      'ITEM_DUPLICATION',
      'DRIVE_FILE_STREAM',
      'FILE_ORGANIZER_CAN_SHARE_FOLDERS',
    ]).annotate({ description: 'The feature which had a change in restriction policy.' }),
  ),
  newRestriction: Schema.optionalKey(
    Schema.Literals(['RESTRICTION_UNSPECIFIED', 'UNRESTRICTED', 'FULLY_RESTRICTED']).annotate({
      description: 'The restriction in place after the change.',
    }),
  ),
})
  .annotate({ description: 'Information about restriction policy changes to a feature.' })
  .annotate({ identifier: 'RestrictionChange' })

export type RestrictionChange = Schema.Schema.Type<typeof RestrictionChangeSchema>

export const SettingsChangeSchema = Schema.Struct({
  restrictionChanges: Schema.optionalKey(
    Schema.Array(RestrictionChangeSchema).annotate({
      description: 'The set of changes made to restrictions.',
    }),
  ),
})
  .annotate({ description: 'Information about settings changes.' })
  .annotate({ identifier: 'SettingsChange' })

export type SettingsChange = Schema.Schema.Type<typeof SettingsChangeSchema>

export const ActionDetailSchema = Schema.Struct({
  appliedLabelChange: Schema.optionalKey(
    AppliedLabelChangeSchema.annotate({ description: 'Label was changed.' }),
  ),
  comment: Schema.optionalKey(
    CommentSchema.annotate({ description: 'A change about comments was made.' }),
  ),
  create: Schema.optionalKey(CreateSchema.annotate({ description: 'An object was created.' })),
  delete: Schema.optionalKey(DeleteSchema.annotate({ description: 'An object was deleted.' })),
  dlpChange: Schema.optionalKey(
    DataLeakPreventionChangeSchema.annotate({
      description: 'A change happened in data leak prevention status.',
    }),
  ),
  edit: Schema.optionalKey(EditSchema.annotate({ description: 'An object was edited.' })),
  move: Schema.optionalKey(MoveSchema.annotate({ description: 'An object was moved.' })),
  permissionChange: Schema.optionalKey(
    PermissionChangeSchema.annotate({ description: 'The permission on an object was changed.' }),
  ),
  reference: Schema.optionalKey(
    ApplicationReferenceSchema.annotate({
      description: 'An object was referenced in an application outside of Drive/Docs.',
    }),
  ),
  rename: Schema.optionalKey(RenameSchema.annotate({ description: 'An object was renamed.' })),
  restore: Schema.optionalKey(
    RestoreSchema.annotate({ description: 'A deleted object was restored.' }),
  ),
  settingsChange: Schema.optionalKey(
    SettingsChangeSchema.annotate({ description: 'Settings were changed.' }),
  ),
})
  .annotate({ description: 'Data describing the type and additional information of an action.' })
  .annotate({ identifier: 'ActionDetail' })

export type ActionDetail = Schema.Schema.Type<typeof ActionDetailSchema>

export const OwnerSchema = Schema.Struct({
  domain: Schema.optionalKey(
    DomainSchema.annotate({ description: 'The domain of the Drive item owner.' }),
  ),
  drive: Schema.optionalKey(
    DriveReferenceSchema.annotate({ description: 'The drive that owns the item.' }),
  ),
  teamDrive: Schema.optionalKey(
    TeamDriveReferenceSchema.annotate({
      description: 'This field is deprecated; please use the `drive` field instead.',
    }),
  ),
  user: Schema.optionalKey(
    UserSchema.annotate({ description: 'The user that owns the Drive item.' }),
  ),
})
  .annotate({ description: 'Information about the owner of a Drive item.' })
  .annotate({ identifier: 'Owner' })

export type Owner = Schema.Schema.Type<typeof OwnerSchema>

export const DriveItemSchema = Schema.Struct({
  driveFile: Schema.optionalKey(
    DriveFileSchema.annotate({ description: 'The Drive item is a file.' }),
  ),
  driveFolder: Schema.optionalKey(
    DriveFolderSchema.annotate({
      description: 'The Drive item is a folder. Includes information about the type of folder.',
    }),
  ),
  file: Schema.optionalKey(
    FileSchema.annotate({
      description: 'This field is deprecated; please use the `driveFile` field instead.',
    }),
  ),
  folder: Schema.optionalKey(
    FolderSchema.annotate({
      description: 'This field is deprecated; please use the `driveFolder` field instead.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The MIME type of the Drive item. See https://developers.google.com/drive/v3/web/mime-types.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The target Drive item. The format is `items/ITEM_ID`.',
    }),
  ),
  owner: Schema.optionalKey(
    OwnerSchema.annotate({ description: 'Information about the owner of this Drive item.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the Drive item.' }),
  ),
})
  .annotate({ description: 'A Drive item, such as a file or folder.' })
  .annotate({ identifier: 'DriveItem' })

export type DriveItem = Schema.Schema.Type<typeof DriveItemSchema>

export const DriveSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
    }),
  ),
  root: Schema.optionalKey(
    DriveItemSchema.annotate({ description: 'The root of this shared drive.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the shared drive.' }),
  ),
})
  .annotate({ description: 'Information about a shared drive.' })
  .annotate({ identifier: 'Drive' })

export type Drive = Schema.Schema.Type<typeof DriveSchema>

export const FileCommentSchema = Schema.Struct({
  legacyCommentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The comment in the discussion thread. This identifier is an opaque string compatible with the Drive API; see https://developers.google.com/drive/v3/reference/comments/get',
    }),
  ),
  legacyDiscussionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The discussion thread to which the comment was added. This identifier is an opaque string compatible with the Drive API and references the first comment in a discussion; see https://developers.google.com/drive/v3/reference/comments/get',
    }),
  ),
  linkToDiscussion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link to the discussion thread containing this comment, for example, `https://docs.google.com/DOCUMENT_ID/edit?disco=THREAD_ID`.',
    }),
  ),
  parent: Schema.optionalKey(
    DriveItemSchema.annotate({ description: 'The Drive item containing this comment.' }),
  ),
})
  .annotate({ description: 'A comment on a file.' })
  .annotate({ identifier: 'FileComment' })

export type FileComment = Schema.Schema.Type<typeof FileCommentSchema>

export const TeamDriveSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated; please see `Drive.name` instead.',
    }),
  ),
  root: Schema.optionalKey(
    DriveItemSchema.annotate({
      description: 'This field is deprecated; please see `Drive.root` instead.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated; please see `Drive.title` instead.',
    }),
  ),
})
  .annotate({ description: 'This item is deprecated; please see `Drive` instead.' })
  .annotate({ identifier: 'TeamDrive' })

export type TeamDrive = Schema.Schema.Type<typeof TeamDriveSchema>

export const TargetSchema = Schema.Struct({
  drive: Schema.optionalKey(DriveSchema.annotate({ description: 'The target is a shared drive.' })),
  driveItem: Schema.optionalKey(
    DriveItemSchema.annotate({ description: 'The target is a Drive item.' }),
  ),
  fileComment: Schema.optionalKey(
    FileCommentSchema.annotate({ description: 'The target is a comment on a Drive file.' }),
  ),
  teamDrive: Schema.optionalKey(
    TeamDriveSchema.annotate({
      description: 'This field is deprecated; please use the `drive` field instead.',
    }),
  ),
})
  .annotate({
    description:
      'Information about the target of activity. For more information on how activity history is shared with users, see [Activity history visibility](https://developers.google.com/drive/activity/v2#activityhistory).',
  })
  .annotate({ identifier: 'Target' })

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const TimeRangeSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end of the time range.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The start of the time range.' }),
  ),
})
  .annotate({ description: 'Information about time ranges.' })
  .annotate({ identifier: 'TimeRange' })

export type TimeRange = Schema.Schema.Type<typeof TimeRangeSchema>

export const ActionSchema = Schema.Struct({
  actor: Schema.optionalKey(
    ActorSchema.annotate({
      description:
        'The actor responsible for this action (or empty if all actors are responsible).',
    }),
  ),
  detail: Schema.optionalKey(
    ActionDetailSchema.annotate({
      description: 'The type and detailed information about the action.',
    }),
  ),
  target: Schema.optionalKey(
    TargetSchema.annotate({
      description:
        'The target this action affects (or empty if affecting all targets). This represents the state of the target immediately after this action occurred.',
    }),
  ),
  timeRange: Schema.optionalKey(
    TimeRangeSchema.annotate({ description: 'The action occurred over this time range.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The action occurred at this specific time.' }),
  ),
})
  .annotate({ description: 'Information about the action.' })
  .annotate({ identifier: 'Action' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const LegacySchema = Schema.Struct({})
  .annotate({
    description:
      'A strategy that consolidates activities using the grouping rules from the legacy V1 Activity API. Similar actions occurring within a window of time can be grouped across multiple targets (such as moving a set of files at once) or multiple actors (such as several users editing the same item). Grouping rules for this strategy are specific to each type of action.',
  })
  .annotate({ identifier: 'Legacy' })

export type Legacy = Schema.Schema.Type<typeof LegacySchema>

export const NoConsolidationSchema = Schema.Struct({})
  .annotate({ description: 'A strategy that does no consolidation of individual activities.' })
  .annotate({ identifier: 'NoConsolidation' })

export type NoConsolidation = Schema.Schema.Type<typeof NoConsolidationSchema>

export const ConsolidationStrategySchema = Schema.Struct({
  legacy: Schema.optionalKey(
    LegacySchema.annotate({
      description: 'The individual activities are consolidated using the legacy strategy.',
    }),
  ),
  none: Schema.optionalKey(
    NoConsolidationSchema.annotate({
      description: 'The individual activities are not consolidated.',
    }),
  ),
})
  .annotate({
    description:
      'How the individual activities are consolidated. If a set of activities is related they can be consolidated into one combined activity, such as one actor performing the same action on multiple targets, or multiple actors performing the same action on a single target. The strategy defines the rules for which activities are related.',
  })
  .annotate({ identifier: 'ConsolidationStrategy' })

export type ConsolidationStrategy = Schema.Schema.Type<typeof ConsolidationStrategySchema>

export const DriveActivitySchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(ActionSchema).annotate({
      description: 'Details on all actions in this activity.',
    }),
  ),
  actors: Schema.optionalKey(
    Schema.Array(ActorSchema).annotate({
      description: 'All actor(s) responsible for the activity.',
    }),
  ),
  primaryActionDetail: Schema.optionalKey(
    ActionDetailSchema.annotate({
      description:
        'Key information about the primary action for this activity. This is either representative, or the most important, of all actions in the activity, according to the ConsolidationStrategy in the request.',
    }),
  ),
  targets: Schema.optionalKey(
    Schema.Array(TargetSchema).annotate({
      description:
        'All Google Drive objects this activity is about (e.g. file, folder, drive). This represents the state of the target immediately after the actions occurred.',
    }),
  ),
  timeRange: Schema.optionalKey(
    TimeRangeSchema.annotate({ description: 'The activity occurred over this time range.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The activity occurred at this specific time.' }),
  ),
})
  .annotate({
    description:
      'A single Drive activity comprising one or more Actions by one or more Actors on one or more Targets. Some Action groupings occur spontaneously, such as moving an item into a shared folder triggering a permission change. Other groupings of related Actions, such as multiple Actors editing one item or moving multiple files into a new folder, are controlled by the selection of a ConsolidationStrategy in the QueryDriveActivityRequest.',
  })
  .annotate({ identifier: 'DriveActivity' })

export type DriveActivity = Schema.Schema.Type<typeof DriveActivitySchema>

export const QueryDriveActivityRequestSchema = Schema.Struct({
  ancestorName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
    }),
  ),
  consolidationStrategy: Schema.optionalKey(
    ConsolidationStrategySchema.annotate({
      description:
        "Details on how to consolidate related actions that make up the activity. If not set, then related actions aren't consolidated.",
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
    }),
  ),
  itemName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Return activities for this Drive item. The format is `items/ITEM_ID`.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
    }),
  ),
})
  .annotate({ description: 'The request message for querying Drive activity.' })
  .annotate({ identifier: 'QueryDriveActivityRequest' })

export type QueryDriveActivityRequest = Schema.Schema.Type<typeof QueryDriveActivityRequestSchema>

export const QueryDriveActivityResponseSchema = Schema.Struct({
  activities: Schema.optionalKey(
    Schema.Array(DriveActivitySchema).annotate({ description: 'List of activity requested.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})
  .annotate({ description: 'Response message for querying Drive activity.' })
  .annotate({ identifier: 'QueryDriveActivityResponse' })

export type QueryDriveActivityResponse = Schema.Schema.Type<typeof QueryDriveActivityResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
