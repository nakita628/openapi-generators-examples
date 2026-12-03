import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdministratorSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Empty message representing an administrator.'),
)

export type Administrator = v.InferOutput<typeof AdministratorSchema>

export const AnonymousUserSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Empty message representing an anonymous user or indicating the authenticated user should be anonymized.',
  ),
)

export type AnonymousUser = v.InferOutput<typeof AnonymousUserSchema>

export const DeletedUserSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A user whose account has since been deleted.'),
)

export type DeletedUser = v.InferOutput<typeof DeletedUserSchema>

export const KnownUserSchema = v.pipe(
  v.partial(
    v.object({
      isCurrentUser: v.pipe(
        v.boolean(),
        v.description('True if this is the user making the request.'),
      ),
      personName: v.pipe(
        v.string(),
        v.description(
          'The identifier for this user that can be used with the People API to get more information. The format is `people/ACCOUNT_ID`. See https://developers.google.com/people/.',
        ),
      ),
    }),
  ),
  v.description('A known user.'),
)

export type KnownUser = v.InferOutput<typeof KnownUserSchema>

export const UnknownUserSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A user about whom nothing is currently known.'),
)

export type UnknownUser = v.InferOutput<typeof UnknownUserSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      deletedUser: v.pipe(
        DeletedUserSchema,
        v.description('A user whose account has since been deleted.'),
      ),
      knownUser: v.pipe(KnownUserSchema, v.description('A known user.')),
      unknownUser: v.pipe(
        UnknownUserSchema,
        v.description('A user about whom nothing is currently known.'),
      ),
    }),
  ),
  v.description('Information about an end user.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const ImpersonationSchema = v.pipe(
  v.partial(
    v.object({ impersonatedUser: v.pipe(UserSchema, v.description('The impersonated user.')) }),
  ),
  v.description(
    'Information about an impersonation, where an admin acts on behalf of an end user. Information about the acting admin is not currently available.',
  ),
)

export type Impersonation = v.InferOutput<typeof ImpersonationSchema>

export const SystemEventSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'USER_DELETION', 'TRASH_AUTO_PURGE']),
        v.description('The type of the system event that may triggered activity.'),
      ),
    }),
  ),
  v.description('Event triggered by system operations instead of end users.'),
)

export type SystemEvent = v.InferOutput<typeof SystemEventSchema>

export const ActorSchema = v.pipe(
  v.partial(
    v.object({
      administrator: v.pipe(AdministratorSchema, v.description('An administrator.')),
      anonymous: v.pipe(AnonymousUserSchema, v.description('An anonymous user.')),
      impersonation: v.pipe(
        ImpersonationSchema,
        v.description('An account acting on behalf of another.'),
      ),
      system: v.pipe(SystemEventSchema, v.description('A non-user actor (i.e. system triggered).')),
      user: v.pipe(UserSchema, v.description('An end user.')),
    }),
  ),
  v.description('The actor of a Drive activity.'),
)

export type Actor = v.InferOutput<typeof ActorSchema>

export const DateSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('Date value.')) })),
  v.description('Wrapper for Date Field value.'),
)

export type Date = v.InferOutput<typeof DateSchema>

export const IntegerSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('Integer value.')) })),
  v.description('Wrapper for Integer Field value.'),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const SelectionSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Selection value as human-readable display string.'),
      ),
      value: v.pipe(v.string(), v.description('Selection value as Field Choice ID.')),
    }),
  ),
  v.description(
    'Wrapper for Selection Field value as combined value/display_name pair for selected choice.',
  ),
)

export type Selection = v.InferOutput<typeof SelectionSchema>

export const SelectionListSchema = v.pipe(
  v.partial(
    v.object({ values: v.pipe(v.array(SelectionSchema), v.description('Selection values.')) }),
  ),
  v.description('Wrapper for SelectionList Field value.'),
)

export type SelectionList = v.InferOutput<typeof SelectionListSchema>

export const TextSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('Value of Text Field.')) })),
  v.description('Wrapper for Text Field value.'),
)

export type Text = v.InferOutput<typeof TextSchema>

export const TextListSchema = v.pipe(
  v.partial(v.object({ values: v.pipe(v.array(TextSchema), v.description('Text values.')) })),
  v.description('Wrapper for Text List Field value.'),
)

export type TextList = v.InferOutput<typeof TextListSchema>

export const SingleUserSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('User value as email.')) })),
  v.description('Wrapper for User Field value.'),
)

export type SingleUser = v.InferOutput<typeof SingleUserSchema>

export const UserListSchema = v.pipe(
  v.partial(v.object({ values: v.pipe(v.array(SingleUserSchema), v.description('User values.')) })),
  v.description('Wrapper for UserList Field value.'),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const FieldValueSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(DateSchema, v.description('Date Field value.')),
      integer: v.pipe(IntegerSchema, v.description('Integer Field value.')),
      selection: v.pipe(SelectionSchema, v.description('Selection Field value.')),
      selectionList: v.pipe(SelectionListSchema, v.description('Selection List Field value.')),
      text: v.pipe(TextSchema, v.description('Text Field value.')),
      textList: v.pipe(TextListSchema, v.description('Text List Field value.')),
      user: v.pipe(SingleUserSchema, v.description('User Field value.')),
      userList: v.pipe(UserListSchema, v.description('User List Field value.')),
    }),
  ),
  v.description('Contains a value of a Field.'),
)

export type FieldValue = v.InferOutput<typeof FieldValueSchema>

export const FieldValueChangeSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('The human-readable display name for this field.'),
      ),
      fieldId: v.pipe(
        v.string(),
        v.description('The ID of this field. Field IDs are unique within a Label.'),
      ),
      newValue: v.pipe(
        FieldValueSchema,
        v.description(
          'The value that is now set on the field. If not present, the field was cleared. At least one of {old_value|new_value} is always set.',
        ),
      ),
      oldValue: v.pipe(
        FieldValueSchema,
        v.description(
          'The value that was previously set on the field. If not present, the field was newly set. At least one of {old_value|new_value} is always set.',
        ),
      ),
    }),
  ),
  v.description('Change to a Field value.'),
)

export type FieldValueChange = v.InferOutput<typeof FieldValueChangeSchema>

export const AppliedLabelChangeDetailSchema = v.pipe(
  v.partial(
    v.object({
      fieldChanges: v.pipe(
        v.array(FieldValueChangeSchema),
        v.description(
          'Field Changes. Only present if `types` contains `LABEL_FIELD_VALUE_CHANGED`.',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'The Label name representing the Label that changed. This name always contains the revision of the Label that was used when this Action occurred. The format is `labels/id@revision`.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('The human-readable title of the label that changed.'),
      ),
      types: v.pipe(
        v.array(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'LABEL_ADDED',
            'LABEL_REMOVED',
            'LABEL_FIELD_VALUE_CHANGED',
            'LABEL_APPLIED_BY_ITEM_CREATE',
          ]),
        ),
        v.description('The types of changes made to the Label on the Target.'),
      ),
    }),
  ),
  v.description('A change made to a Label on the Target.'),
)

export type AppliedLabelChangeDetail = v.InferOutput<typeof AppliedLabelChangeDetailSchema>

export const AppliedLabelChangeSchema = v.pipe(
  v.partial(
    v.object({
      changes: v.pipe(
        v.array(AppliedLabelChangeDetailSchema),
        v.description('Changes that were made to the Label on the Target.'),
      ),
    }),
  ),
  v.description('Label changes that were made on the Target.'),
)

export type AppliedLabelChange = v.InferOutput<typeof AppliedLabelChangeSchema>

export const AssignmentSchema = v.pipe(
  v.partial(
    v.object({
      assignedUser: v.pipe(UserSchema, v.description('The user to whom the comment was assigned.')),
      subtype: v.pipe(
        v.picklist([
          'SUBTYPE_UNSPECIFIED',
          'ADDED',
          'DELETED',
          'REPLY_ADDED',
          'REPLY_DELETED',
          'RESOLVED',
          'REOPENED',
          'REASSIGNED',
        ]),
        v.description('The sub-type of this event.'),
      ),
    }),
  ),
  v.description('A comment with an assignment.'),
)

export type Assignment = v.InferOutput<typeof AssignmentSchema>

export const PostSchema = v.pipe(
  v.partial(
    v.object({
      subtype: v.pipe(
        v.picklist([
          'SUBTYPE_UNSPECIFIED',
          'ADDED',
          'DELETED',
          'REPLY_ADDED',
          'REPLY_DELETED',
          'RESOLVED',
          'REOPENED',
        ]),
        v.description('The sub-type of this event.'),
      ),
    }),
  ),
  v.description('A regular posted comment.'),
)

export type Post = v.InferOutput<typeof PostSchema>

export const SuggestionSchema = v.pipe(
  v.partial(
    v.object({
      subtype: v.pipe(
        v.picklist([
          'SUBTYPE_UNSPECIFIED',
          'ADDED',
          'DELETED',
          'REPLY_ADDED',
          'REPLY_DELETED',
          'ACCEPTED',
          'REJECTED',
          'ACCEPT_DELETED',
          'REJECT_DELETED',
        ]),
        v.description('The sub-type of this event.'),
      ),
    }),
  ),
  v.description('A suggestion.'),
)

export type Suggestion = v.InferOutput<typeof SuggestionSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      assignment: v.pipe(AssignmentSchema, v.description('A change on an assignment.')),
      mentionedUsers: v.pipe(
        v.array(UserSchema),
        v.description('Users who are mentioned in this comment.'),
      ),
      post: v.pipe(PostSchema, v.description('A change on a regular posted comment.')),
      suggestion: v.pipe(SuggestionSchema, v.description('A change on a suggestion.')),
    }),
  ),
  v.description('A change about comments on an object.'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const DriveReferenceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of the shared drive.')),
    }),
  ),
  v.description('A lightweight reference to a shared drive.'),
)

export type DriveReference = v.InferOutput<typeof DriveReferenceSchema>

export const DriveFileSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A Drive item which is a file.'),
)

export type DriveFile = v.InferOutput<typeof DriveFileSchema>

export const DriveFolderSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'MY_DRIVE_ROOT', 'SHARED_DRIVE_ROOT', 'STANDARD_FOLDER']),
        v.description('The type of Drive folder.'),
      ),
    }),
  ),
  v.description('A Drive item which is a folder.'),
)

export type DriveFolder = v.InferOutput<typeof DriveFolderSchema>

export const FileSchema = v.pipe(
  v.partial(v.object({})),
  v.description('This item is deprecated; please see `DriveFile` instead.'),
)

export type File = v.InferOutput<typeof FileSchema>

export const FolderSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'MY_DRIVE_ROOT', 'TEAM_DRIVE_ROOT', 'STANDARD_FOLDER']),
        v.description('This field is deprecated; please see `DriveFolder.type` instead.'),
      ),
    }),
  ),
  v.description('This item is deprecated; please see `DriveFolder` instead.'),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const DriveItemReferenceSchema = v.pipe(
  v.partial(
    v.object({
      driveFile: v.pipe(DriveFileSchema, v.description('The Drive item is a file.')),
      driveFolder: v.pipe(
        DriveFolderSchema,
        v.description('The Drive item is a folder. Includes information about the type of folder.'),
      ),
      file: v.pipe(
        FileSchema,
        v.description('This field is deprecated; please use the `driveFile` field instead.'),
      ),
      folder: v.pipe(
        FolderSchema,
        v.description('This field is deprecated; please use the `driveFolder` field instead.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The target Drive item. The format is `items/ITEM_ID`.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the Drive item.')),
    }),
  ),
  v.description('A lightweight reference to a Drive item, such as a file or folder.'),
)

export type DriveItemReference = v.InferOutput<typeof DriveItemReferenceSchema>

export const TeamDriveReferenceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('This field is deprecated; please see `DriveReference.name` instead.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('This field is deprecated; please see `DriveReference.title` instead.'),
      ),
    }),
  ),
  v.description('This item is deprecated; please see `DriveReference` instead.'),
)

export type TeamDriveReference = v.InferOutput<typeof TeamDriveReferenceSchema>

export const TargetReferenceSchema = v.pipe(
  v.partial(
    v.object({
      drive: v.pipe(DriveReferenceSchema, v.description('The target is a shared drive.')),
      driveItem: v.pipe(DriveItemReferenceSchema, v.description('The target is a Drive item.')),
      teamDrive: v.pipe(
        TeamDriveReferenceSchema,
        v.description('This field is deprecated; please use the `drive` field instead.'),
      ),
    }),
  ),
  v.description('A lightweight reference to the target of activity.'),
)

export type TargetReference = v.InferOutput<typeof TargetReferenceSchema>

export const CopySchema = v.pipe(
  v.partial(
    v.object({
      originalObject: v.pipe(TargetReferenceSchema, v.description('The original object.')),
    }),
  ),
  v.description('An object was created by copying an existing object.'),
)

export type Copy = v.InferOutput<typeof CopySchema>

export const NewSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An object was created from scratch.'),
)

export type New = v.InferOutput<typeof NewSchema>

export const UploadSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An object was uploaded into Drive.'),
)

export type Upload = v.InferOutput<typeof UploadSchema>

export const CreateSchema = v.pipe(
  v.partial(
    v.object({
      copy: v.pipe(
        CopySchema,
        v.description(
          'If present, indicates the object was created by copying an existing Drive object.',
        ),
      ),
      new: v.pipe(
        NewSchema,
        v.description(
          'If present, indicates the object was newly created (e.g. as a blank document), not derived from a Drive object or external object.',
        ),
      ),
      upload: v.pipe(
        UploadSchema,
        v.description(
          'If present, indicates the object originated externally and was uploaded to Drive.',
        ),
      ),
    }),
  ),
  v.description('An object was created.'),
)

export type Create = v.InferOutput<typeof CreateSchema>

export const DeleteSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'TRASH', 'PERMANENT_DELETE']),
        v.description('The type of delete action taken.'),
      ),
    }),
  ),
  v.description('An object was deleted.'),
)

export type Delete = v.InferOutput<typeof DeleteSchema>

export const DataLeakPreventionChangeSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'FLAGGED', 'CLEARED']),
        v.description('The type of Data Leak Prevention (DLP) change.'),
      ),
    }),
  ),
  v.description("A change in the object's data leak prevention status."),
)

export type DataLeakPreventionChange = v.InferOutput<typeof DataLeakPreventionChangeSchema>

export const EditSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty message indicating an object was edited.'),
)

export type Edit = v.InferOutput<typeof EditSchema>

export const MoveSchema = v.pipe(
  v.partial(
    v.object({
      addedParents: v.pipe(
        v.array(TargetReferenceSchema),
        v.description('The added parent object(s).'),
      ),
      removedParents: v.pipe(
        v.array(TargetReferenceSchema),
        v.description('The removed parent object(s).'),
      ),
    }),
  ),
  v.description('An object was moved.'),
)

export type Move = v.InferOutput<typeof MoveSchema>

export const AnyoneSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents any user (including a logged out user).'),
)

export type Anyone = v.InferOutput<typeof AnyoneSchema>

export const DomainSchema = v.pipe(
  v.partial(
    v.object({
      legacyId: v.pipe(v.string(), v.description('An opaque string used to identify this domain.')),
      name: v.pipe(v.string(), v.description('The name of the domain, e.g. `google.com`.')),
    }),
  ),
  v.description('Information about a domain.'),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email address of the group.')),
      title: v.pipe(v.string(), v.description('The title of the group.')),
    }),
  ),
  v.description('Information about a group.'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      allowDiscovery: v.pipe(
        v.boolean(),
        v.description(
          'If true, the item can be discovered (e.g. in the user\'s "Shared with me" collection) without needing a link to the item.',
        ),
      ),
      anyone: v.pipe(
        AnyoneSchema,
        v.description('If set, this permission applies to anyone, even logged out users.'),
      ),
      domain: v.pipe(DomainSchema, v.description('The domain to whom this permission applies.')),
      group: v.pipe(GroupSchema, v.description('The group to whom this permission applies.')),
      role: v.pipe(
        v.picklist([
          'ROLE_UNSPECIFIED',
          'OWNER',
          'ORGANIZER',
          'FILE_ORGANIZER',
          'EDITOR',
          'COMMENTER',
          'VIEWER',
          'PUBLISHED_VIEWER',
        ]),
        v.description(
          "Indicates the [Google Drive permissions role](https://developers.google.com/drive/web/manage-sharing#roles). The role determines a user's ability to read, write, and comment on items.",
        ),
      ),
      user: v.pipe(UserSchema, v.description('The user to whom this permission applies.')),
    }),
  ),
  v.description('The permission setting of an object.'),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionChangeSchema = v.pipe(
  v.partial(
    v.object({
      addedPermissions: v.pipe(
        v.array(PermissionSchema),
        v.description('The set of permissions added by this change.'),
      ),
      removedPermissions: v.pipe(
        v.array(PermissionSchema),
        v.description('The set of permissions removed by this change.'),
      ),
    }),
  ),
  v.description('A change of the permission setting on an item.'),
)

export type PermissionChange = v.InferOutput<typeof PermissionChangeSchema>

export const ApplicationReferenceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['UNSPECIFIED_REFERENCE_TYPE', 'LINK', 'DISCUSS']),
        v.description('The reference type corresponding to this event.'),
      ),
    }),
  ),
  v.description('Activity in applications other than Drive.'),
)

export type ApplicationReference = v.InferOutput<typeof ApplicationReferenceSchema>

export const RenameSchema = v.pipe(
  v.partial(
    v.object({
      newTitle: v.pipe(v.string(), v.description('The new title of the drive object.')),
      oldTitle: v.pipe(v.string(), v.description('The previous title of the drive object.')),
    }),
  ),
  v.description('An object was renamed.'),
)

export type Rename = v.InferOutput<typeof RenameSchema>

export const RestoreSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'UNTRASH']),
        v.description('The type of restore action taken.'),
      ),
    }),
  ),
  v.description('A deleted object was restored.'),
)

export type Restore = v.InferOutput<typeof RestoreSchema>

export const RestrictionChangeSchema = v.pipe(
  v.partial(
    v.object({
      feature: v.pipe(
        v.picklist([
          'FEATURE_UNSPECIFIED',
          'SHARING_OUTSIDE_DOMAIN',
          'DIRECT_SHARING',
          'ITEM_DUPLICATION',
          'DRIVE_FILE_STREAM',
          'FILE_ORGANIZER_CAN_SHARE_FOLDERS',
        ]),
        v.description('The feature which had a change in restriction policy.'),
      ),
      newRestriction: v.pipe(
        v.picklist(['RESTRICTION_UNSPECIFIED', 'UNRESTRICTED', 'FULLY_RESTRICTED']),
        v.description('The restriction in place after the change.'),
      ),
    }),
  ),
  v.description('Information about restriction policy changes to a feature.'),
)

export type RestrictionChange = v.InferOutput<typeof RestrictionChangeSchema>

export const SettingsChangeSchema = v.pipe(
  v.partial(
    v.object({
      restrictionChanges: v.pipe(
        v.array(RestrictionChangeSchema),
        v.description('The set of changes made to restrictions.'),
      ),
    }),
  ),
  v.description('Information about settings changes.'),
)

export type SettingsChange = v.InferOutput<typeof SettingsChangeSchema>

export const ActionDetailSchema = v.pipe(
  v.partial(
    v.object({
      appliedLabelChange: v.pipe(AppliedLabelChangeSchema, v.description('Label was changed.')),
      comment: v.pipe(CommentSchema, v.description('A change about comments was made.')),
      create: v.pipe(CreateSchema, v.description('An object was created.')),
      delete: v.pipe(DeleteSchema, v.description('An object was deleted.')),
      dlpChange: v.pipe(
        DataLeakPreventionChangeSchema,
        v.description('A change happened in data leak prevention status.'),
      ),
      edit: v.pipe(EditSchema, v.description('An object was edited.')),
      move: v.pipe(MoveSchema, v.description('An object was moved.')),
      permissionChange: v.pipe(
        PermissionChangeSchema,
        v.description('The permission on an object was changed.'),
      ),
      reference: v.pipe(
        ApplicationReferenceSchema,
        v.description('An object was referenced in an application outside of Drive/Docs.'),
      ),
      rename: v.pipe(RenameSchema, v.description('An object was renamed.')),
      restore: v.pipe(RestoreSchema, v.description('A deleted object was restored.')),
      settingsChange: v.pipe(SettingsChangeSchema, v.description('Settings were changed.')),
    }),
  ),
  v.description('Data describing the type and additional information of an action.'),
)

export type ActionDetail = v.InferOutput<typeof ActionDetailSchema>

export const OwnerSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(DomainSchema, v.description('The domain of the Drive item owner.')),
      drive: v.pipe(DriveReferenceSchema, v.description('The drive that owns the item.')),
      teamDrive: v.pipe(
        TeamDriveReferenceSchema,
        v.description('This field is deprecated; please use the `drive` field instead.'),
      ),
      user: v.pipe(UserSchema, v.description('The user that owns the Drive item.')),
    }),
  ),
  v.description('Information about the owner of a Drive item.'),
)

export type Owner = v.InferOutput<typeof OwnerSchema>

export const DriveItemSchema = v.pipe(
  v.partial(
    v.object({
      driveFile: v.pipe(DriveFileSchema, v.description('The Drive item is a file.')),
      driveFolder: v.pipe(
        DriveFolderSchema,
        v.description('The Drive item is a folder. Includes information about the type of folder.'),
      ),
      file: v.pipe(
        FileSchema,
        v.description('This field is deprecated; please use the `driveFile` field instead.'),
      ),
      folder: v.pipe(
        FolderSchema,
        v.description('This field is deprecated; please use the `driveFolder` field instead.'),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'The MIME type of the Drive item. See https://developers.google.com/drive/v3/web/mime-types.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The target Drive item. The format is `items/ITEM_ID`.'),
      ),
      owner: v.pipe(OwnerSchema, v.description('Information about the owner of this Drive item.')),
      title: v.pipe(v.string(), v.description('The title of the Drive item.')),
    }),
  ),
  v.description('A Drive item, such as a file or folder.'),
)

export type DriveItem = v.InferOutput<typeof DriveItemSchema>

export const DriveSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
        ),
      ),
      root: v.pipe(DriveItemSchema, v.description('The root of this shared drive.')),
      title: v.pipe(v.string(), v.description('The title of the shared drive.')),
    }),
  ),
  v.description('Information about a shared drive.'),
)

export type Drive = v.InferOutput<typeof DriveSchema>

export const FileCommentSchema = v.pipe(
  v.partial(
    v.object({
      legacyCommentId: v.pipe(
        v.string(),
        v.description(
          'The comment in the discussion thread. This identifier is an opaque string compatible with the Drive API; see https://developers.google.com/drive/v3/reference/comments/get',
        ),
      ),
      legacyDiscussionId: v.pipe(
        v.string(),
        v.description(
          'The discussion thread to which the comment was added. This identifier is an opaque string compatible with the Drive API and references the first comment in a discussion; see https://developers.google.com/drive/v3/reference/comments/get',
        ),
      ),
      linkToDiscussion: v.pipe(
        v.string(),
        v.description(
          'The link to the discussion thread containing this comment, for example, `https://docs.google.com/DOCUMENT_ID/edit?disco=THREAD_ID`.',
        ),
      ),
      parent: v.pipe(DriveItemSchema, v.description('The Drive item containing this comment.')),
    }),
  ),
  v.description('A comment on a file.'),
)

export type FileComment = v.InferOutput<typeof FileCommentSchema>

export const TeamDriveSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('This field is deprecated; please see `Drive.name` instead.'),
      ),
      root: v.pipe(
        DriveItemSchema,
        v.description('This field is deprecated; please see `Drive.root` instead.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('This field is deprecated; please see `Drive.title` instead.'),
      ),
    }),
  ),
  v.description('This item is deprecated; please see `Drive` instead.'),
)

export type TeamDrive = v.InferOutput<typeof TeamDriveSchema>

export const TargetSchema = v.pipe(
  v.partial(
    v.object({
      drive: v.pipe(DriveSchema, v.description('The target is a shared drive.')),
      driveItem: v.pipe(DriveItemSchema, v.description('The target is a Drive item.')),
      fileComment: v.pipe(
        FileCommentSchema,
        v.description('The target is a comment on a Drive file.'),
      ),
      teamDrive: v.pipe(
        TeamDriveSchema,
        v.description('This field is deprecated; please use the `drive` field instead.'),
      ),
    }),
  ),
  v.description(
    'Information about the target of activity. For more information on how activity history is shared with users, see [Activity history visibility](https://developers.google.com/drive/activity/v2#activityhistory).',
  ),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const TimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description('The end of the time range.')),
      startTime: v.pipe(v.string(), v.description('The start of the time range.')),
    }),
  ),
  v.description('Information about time ranges.'),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      actor: v.pipe(
        ActorSchema,
        v.description(
          'The actor responsible for this action (or empty if all actors are responsible).',
        ),
      ),
      detail: v.pipe(
        ActionDetailSchema,
        v.description('The type and detailed information about the action.'),
      ),
      target: v.pipe(
        TargetSchema,
        v.description(
          'The target this action affects (or empty if affecting all targets). This represents the state of the target immediately after this action occurred.',
        ),
      ),
      timeRange: v.pipe(
        TimeRangeSchema,
        v.description('The action occurred over this time range.'),
      ),
      timestamp: v.pipe(v.string(), v.description('The action occurred at this specific time.')),
    }),
  ),
  v.description('Information about the action.'),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const LegacySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A strategy that consolidates activities using the grouping rules from the legacy V1 Activity API. Similar actions occurring within a window of time can be grouped across multiple targets (such as moving a set of files at once) or multiple actors (such as several users editing the same item). Grouping rules for this strategy are specific to each type of action.',
  ),
)

export type Legacy = v.InferOutput<typeof LegacySchema>

export const NoConsolidationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A strategy that does no consolidation of individual activities.'),
)

export type NoConsolidation = v.InferOutput<typeof NoConsolidationSchema>

export const ConsolidationStrategySchema = v.pipe(
  v.partial(
    v.object({
      legacy: v.pipe(
        LegacySchema,
        v.description('The individual activities are consolidated using the legacy strategy.'),
      ),
      none: v.pipe(
        NoConsolidationSchema,
        v.description('The individual activities are not consolidated.'),
      ),
    }),
  ),
  v.description(
    'How the individual activities are consolidated. If a set of activities is related they can be consolidated into one combined activity, such as one actor performing the same action on multiple targets, or multiple actors performing the same action on a single target. The strategy defines the rules for which activities are related.',
  ),
)

export type ConsolidationStrategy = v.InferOutput<typeof ConsolidationStrategySchema>

export const DriveActivitySchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(
        v.array(ActionSchema),
        v.description('Details on all actions in this activity.'),
      ),
      actors: v.pipe(
        v.array(ActorSchema),
        v.description('All actor(s) responsible for the activity.'),
      ),
      primaryActionDetail: v.pipe(
        ActionDetailSchema,
        v.description(
          'Key information about the primary action for this activity. This is either representative, or the most important, of all actions in the activity, according to the ConsolidationStrategy in the request.',
        ),
      ),
      targets: v.pipe(
        v.array(TargetSchema),
        v.description(
          'All Google Drive objects this activity is about (e.g. file, folder, drive). This represents the state of the target immediately after the actions occurred.',
        ),
      ),
      timeRange: v.pipe(
        TimeRangeSchema,
        v.description('The activity occurred over this time range.'),
      ),
      timestamp: v.pipe(v.string(), v.description('The activity occurred at this specific time.')),
    }),
  ),
  v.description(
    'A single Drive activity comprising one or more Actions by one or more Actors on one or more Targets. Some Action groupings occur spontaneously, such as moving an item into a shared folder triggering a permission change. Other groupings of related Actions, such as multiple Actors editing one item or moving multiple files into a new folder, are controlled by the selection of a ConsolidationStrategy in the QueryDriveActivityRequest.',
  ),
)

export type DriveActivity = v.InferOutput<typeof DriveActivitySchema>

export const QueryDriveActivityRequestSchema = v.pipe(
  v.partial(
    v.object({
      ancestorName: v.pipe(
        v.string(),
        v.description(
          'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
        ),
      ),
      consolidationStrategy: v.pipe(
        ConsolidationStrategySchema,
        v.description(
          "Details on how to consolidate related actions that make up the activity. If not set, then related actions aren't consolidated.",
        ),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
        ),
      ),
      itemName: v.pipe(
        v.string(),
        v.description('Return activities for this Drive item. The format is `items/ITEM_ID`.'),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
        ),
      ),
    }),
  ),
  v.description('The request message for querying Drive activity.'),
)

export type QueryDriveActivityRequest = v.InferOutput<typeof QueryDriveActivityRequestSchema>

export const QueryDriveActivityResponseSchema = v.pipe(
  v.partial(
    v.object({
      activities: v.pipe(
        v.array(DriveActivitySchema),
        v.description('List of activity requested.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Response message for querying Drive activity.'),
)

export type QueryDriveActivityResponse = v.InferOutput<typeof QueryDriveActivityResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const postV2ActivityQueryHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: QueryDriveActivityRequestSchema,
  response: QueryDriveActivityResponseSchema,
})
