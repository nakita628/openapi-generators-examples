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

export const AdministratorSchema = Type.Object(
  {},
  { ref: 'Administrator', description: 'Empty message representing an administrator.' },
)

export type Administrator = Static<typeof AdministratorSchema>

export const AnonymousUserSchema = Type.Object(
  {},
  {
    ref: 'AnonymousUser',
    description:
      'Empty message representing an anonymous user or indicating the authenticated user should be anonymized.',
  },
)

export type AnonymousUser = Static<typeof AnonymousUserSchema>

export const DeletedUserSchema = Type.Object(
  {},
  { ref: 'DeletedUser', description: 'A user whose account has since been deleted.' },
)

export type DeletedUser = Static<typeof DeletedUserSchema>

export const KnownUserSchema = Type.Object(
  {
    isCurrentUser: Type.Optional(
      Type.Boolean({ description: 'True if this is the user making the request.' }),
    ),
    personName: Type.Optional(
      Type.String({
        description:
          'The identifier for this user that can be used with the People API to get more information. The format is `people/ACCOUNT_ID`. See https://developers.google.com/people/.',
      }),
    ),
  },
  { ref: 'KnownUser', description: 'A known user.' },
)

export type KnownUser = Static<typeof KnownUserSchema>

export const UnknownUserSchema = Type.Object(
  {},
  { ref: 'UnknownUser', description: 'A user about whom nothing is currently known.' },
)

export type UnknownUser = Static<typeof UnknownUserSchema>

export const UserSchema = Type.Object(
  {
    deletedUser: Type.Optional(DeletedUserSchema),
    knownUser: Type.Optional(KnownUserSchema),
    unknownUser: Type.Optional(UnknownUserSchema),
  },
  { ref: 'User', description: 'Information about an end user.' },
)

export type User = Static<typeof UserSchema>

export const ImpersonationSchema = Type.Object(
  { impersonatedUser: Type.Optional(UserSchema) },
  {
    ref: 'Impersonation',
    description:
      'Information about an impersonation, where an admin acts on behalf of an end user. Information about the acting admin is not currently available.',
  },
)

export type Impersonation = Static<typeof ImpersonationSchema>

export const SystemEventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('USER_DELETION'),
          Type.Literal('TRASH_AUTO_PURGE'),
        ],
        { description: 'The type of the system event that may triggered activity.' },
      ),
    ),
  },
  { ref: 'SystemEvent', description: 'Event triggered by system operations instead of end users.' },
)

export type SystemEvent = Static<typeof SystemEventSchema>

export const ActorSchema = Type.Object(
  {
    administrator: Type.Optional(AdministratorSchema),
    anonymous: Type.Optional(AnonymousUserSchema),
    impersonation: Type.Optional(ImpersonationSchema),
    system: Type.Optional(SystemEventSchema),
    user: Type.Optional(UserSchema),
  },
  { ref: 'Actor', description: 'The actor of a Drive activity.' },
)

export type Actor = Static<typeof ActorSchema>

export const DateSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'Date value.' })) },
  { ref: 'Date', description: 'Wrapper for Date Field value.' },
)

export type Date = Static<typeof DateSchema>

export const IntegerSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'Integer value.' })) },
  { ref: 'Integer', description: 'Wrapper for Integer Field value.' },
)

export type Integer = Static<typeof IntegerSchema>

export const SelectionSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Selection value as human-readable display string.' }),
    ),
    value: Type.Optional(Type.String({ description: 'Selection value as Field Choice ID.' })),
  },
  {
    ref: 'Selection',
    description:
      'Wrapper for Selection Field value as combined value/display_name pair for selected choice.',
  },
)

export type Selection = Static<typeof SelectionSchema>

export const SelectionListSchema = Type.Object(
  { values: Type.Optional(Type.Array(SelectionSchema, { description: 'Selection values.' })) },
  { ref: 'SelectionList', description: 'Wrapper for SelectionList Field value.' },
)

export type SelectionList = Static<typeof SelectionListSchema>

export const TextSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'Value of Text Field.' })) },
  { ref: 'Text', description: 'Wrapper for Text Field value.' },
)

export type Text = Static<typeof TextSchema>

export const TextListSchema = Type.Object(
  { values: Type.Optional(Type.Array(TextSchema, { description: 'Text values.' })) },
  { ref: 'TextList', description: 'Wrapper for Text List Field value.' },
)

export type TextList = Static<typeof TextListSchema>

export const SingleUserSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'User value as email.' })) },
  { ref: 'SingleUser', description: 'Wrapper for User Field value.' },
)

export type SingleUser = Static<typeof SingleUserSchema>

export const UserListSchema = Type.Object(
  { values: Type.Optional(Type.Array(SingleUserSchema, { description: 'User values.' })) },
  { ref: 'UserList', description: 'Wrapper for UserList Field value.' },
)

export type UserList = Static<typeof UserListSchema>

export const FieldValueSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    integer: Type.Optional(IntegerSchema),
    selection: Type.Optional(SelectionSchema),
    selectionList: Type.Optional(SelectionListSchema),
    text: Type.Optional(TextSchema),
    textList: Type.Optional(TextListSchema),
    user: Type.Optional(SingleUserSchema),
    userList: Type.Optional(UserListSchema),
  },
  { ref: 'FieldValue', description: 'Contains a value of a Field.' },
)

export type FieldValue = Static<typeof FieldValueSchema>

export const FieldValueChangeSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable display name for this field.' }),
    ),
    fieldId: Type.Optional(
      Type.String({ description: 'The ID of this field. Field IDs are unique within a Label.' }),
    ),
    newValue: Type.Optional(FieldValueSchema),
    oldValue: Type.Optional(FieldValueSchema),
  },
  { ref: 'FieldValueChange', description: 'Change to a Field value.' },
)

export type FieldValueChange = Static<typeof FieldValueChangeSchema>

export const AppliedLabelChangeDetailSchema = Type.Object(
  {
    fieldChanges: Type.Optional(
      Type.Array(FieldValueChangeSchema, {
        description: 'Field Changes. Only present if `types` contains `LABEL_FIELD_VALUE_CHANGED`.',
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The Label name representing the Label that changed. This name always contains the revision of the Label that was used when this Action occurred. The format is `labels/id@revision`.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The human-readable title of the label that changed.' }),
    ),
    types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('LABEL_ADDED'),
          Type.Literal('LABEL_REMOVED'),
          Type.Literal('LABEL_FIELD_VALUE_CHANGED'),
          Type.Literal('LABEL_APPLIED_BY_ITEM_CREATE'),
        ]),
        { description: 'The types of changes made to the Label on the Target.' },
      ),
    ),
  },
  { ref: 'AppliedLabelChangeDetail', description: 'A change made to a Label on the Target.' },
)

export type AppliedLabelChangeDetail = Static<typeof AppliedLabelChangeDetailSchema>

export const AppliedLabelChangeSchema = Type.Object(
  {
    changes: Type.Optional(
      Type.Array(AppliedLabelChangeDetailSchema, {
        description: 'Changes that were made to the Label on the Target.',
      }),
    ),
  },
  { ref: 'AppliedLabelChange', description: 'Label changes that were made on the Target.' },
)

export type AppliedLabelChange = Static<typeof AppliedLabelChangeSchema>

export const AssignmentSchema = Type.Object(
  {
    assignedUser: Type.Optional(UserSchema),
    subtype: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBTYPE_UNSPECIFIED'),
          Type.Literal('ADDED'),
          Type.Literal('DELETED'),
          Type.Literal('REPLY_ADDED'),
          Type.Literal('REPLY_DELETED'),
          Type.Literal('RESOLVED'),
          Type.Literal('REOPENED'),
          Type.Literal('REASSIGNED'),
        ],
        { description: 'The sub-type of this event.' },
      ),
    ),
  },
  { ref: 'Assignment', description: 'A comment with an assignment.' },
)

export type Assignment = Static<typeof AssignmentSchema>

export const PostSchema = Type.Object(
  {
    subtype: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBTYPE_UNSPECIFIED'),
          Type.Literal('ADDED'),
          Type.Literal('DELETED'),
          Type.Literal('REPLY_ADDED'),
          Type.Literal('REPLY_DELETED'),
          Type.Literal('RESOLVED'),
          Type.Literal('REOPENED'),
        ],
        { description: 'The sub-type of this event.' },
      ),
    ),
  },
  { ref: 'Post', description: 'A regular posted comment.' },
)

export type Post = Static<typeof PostSchema>

export const SuggestionSchema = Type.Object(
  {
    subtype: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBTYPE_UNSPECIFIED'),
          Type.Literal('ADDED'),
          Type.Literal('DELETED'),
          Type.Literal('REPLY_ADDED'),
          Type.Literal('REPLY_DELETED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('REJECTED'),
          Type.Literal('ACCEPT_DELETED'),
          Type.Literal('REJECT_DELETED'),
        ],
        { description: 'The sub-type of this event.' },
      ),
    ),
  },
  { ref: 'Suggestion', description: 'A suggestion.' },
)

export type Suggestion = Static<typeof SuggestionSchema>

export const CommentSchema = Type.Object(
  {
    assignment: Type.Optional(AssignmentSchema),
    mentionedUsers: Type.Optional(
      Type.Array(UserSchema, { description: 'Users who are mentioned in this comment.' }),
    ),
    post: Type.Optional(PostSchema),
    suggestion: Type.Optional(SuggestionSchema),
  },
  { ref: 'Comment', description: 'A change about comments on an object.' },
)

export type Comment = Static<typeof CommentSchema>

export const DriveReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the shared drive.' })),
  },
  { ref: 'DriveReference', description: 'A lightweight reference to a shared drive.' },
)

export type DriveReference = Static<typeof DriveReferenceSchema>

export const DriveFileSchema = Type.Object(
  {},
  { ref: 'DriveFile', description: 'A Drive item which is a file.' },
)

export type DriveFile = Static<typeof DriveFileSchema>

export const DriveFolderSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('MY_DRIVE_ROOT'),
          Type.Literal('SHARED_DRIVE_ROOT'),
          Type.Literal('STANDARD_FOLDER'),
        ],
        { description: 'The type of Drive folder.' },
      ),
    ),
  },
  { ref: 'DriveFolder', description: 'A Drive item which is a folder.' },
)

export type DriveFolder = Static<typeof DriveFolderSchema>

export const FileSchema = Type.Object(
  {},
  { ref: 'File', description: 'This item is deprecated; please see `DriveFile` instead.' },
)

export type File = Static<typeof FileSchema>

export const FolderSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('MY_DRIVE_ROOT'),
          Type.Literal('TEAM_DRIVE_ROOT'),
          Type.Literal('STANDARD_FOLDER'),
        ],
        { description: 'This field is deprecated; please see `DriveFolder.type` instead.' },
      ),
    ),
  },
  { ref: 'Folder', description: 'This item is deprecated; please see `DriveFolder` instead.' },
)

export type Folder = Static<typeof FolderSchema>

export const DriveItemReferenceSchema = Type.Object(
  {
    driveFile: Type.Optional(DriveFileSchema),
    driveFolder: Type.Optional(DriveFolderSchema),
    file: Type.Optional(FileSchema),
    folder: Type.Optional(FolderSchema),
    name: Type.Optional(
      Type.String({ description: 'The target Drive item. The format is `items/ITEM_ID`.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the Drive item.' })),
  },
  {
    ref: 'DriveItemReference',
    description: 'A lightweight reference to a Drive item, such as a file or folder.',
  },
)

export type DriveItemReference = Static<typeof DriveItemReferenceSchema>

export const TeamDriveReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'This field is deprecated; please see `DriveReference.name` instead.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'This field is deprecated; please see `DriveReference.title` instead.',
      }),
    ),
  },
  {
    ref: 'TeamDriveReference',
    description: 'This item is deprecated; please see `DriveReference` instead.',
  },
)

export type TeamDriveReference = Static<typeof TeamDriveReferenceSchema>

export const TargetReferenceSchema = Type.Object(
  {
    drive: Type.Optional(DriveReferenceSchema),
    driveItem: Type.Optional(DriveItemReferenceSchema),
    teamDrive: Type.Optional(TeamDriveReferenceSchema),
  },
  { ref: 'TargetReference', description: 'A lightweight reference to the target of activity.' },
)

export type TargetReference = Static<typeof TargetReferenceSchema>

export const CopySchema = Type.Object(
  { originalObject: Type.Optional(TargetReferenceSchema) },
  { ref: 'Copy', description: 'An object was created by copying an existing object.' },
)

export type Copy = Static<typeof CopySchema>

export const NewSchema = Type.Object(
  {},
  { ref: 'New', description: 'An object was created from scratch.' },
)

export type New = Static<typeof NewSchema>

export const UploadSchema = Type.Object(
  {},
  { ref: 'Upload', description: 'An object was uploaded into Drive.' },
)

export type Upload = Static<typeof UploadSchema>

export const CreateSchema = Type.Object(
  {
    copy: Type.Optional(CopySchema),
    new: Type.Optional(NewSchema),
    upload: Type.Optional(UploadSchema),
  },
  { ref: 'Create', description: 'An object was created.' },
)

export type Create = Static<typeof CreateSchema>

export const DeleteSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('TRASH'), Type.Literal('PERMANENT_DELETE')],
        { description: 'The type of delete action taken.' },
      ),
    ),
  },
  { ref: 'Delete', description: 'An object was deleted.' },
)

export type Delete = Static<typeof DeleteSchema>

export const DataLeakPreventionChangeSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('FLAGGED'), Type.Literal('CLEARED')],
        { description: 'The type of Data Leak Prevention (DLP) change.' },
      ),
    ),
  },
  {
    ref: 'DataLeakPreventionChange',
    description: "A change in the object's data leak prevention status.",
  },
)

export type DataLeakPreventionChange = Static<typeof DataLeakPreventionChangeSchema>

export const EditSchema = Type.Object(
  {},
  { ref: 'Edit', description: 'An empty message indicating an object was edited.' },
)

export type Edit = Static<typeof EditSchema>

export const MoveSchema = Type.Object(
  {
    addedParents: Type.Optional(
      Type.Array(TargetReferenceSchema, { description: 'The added parent object(s).' }),
    ),
    removedParents: Type.Optional(
      Type.Array(TargetReferenceSchema, { description: 'The removed parent object(s).' }),
    ),
  },
  { ref: 'Move', description: 'An object was moved.' },
)

export type Move = Static<typeof MoveSchema>

export const AnyoneSchema = Type.Object(
  {},
  { ref: 'Anyone', description: 'Represents any user (including a logged out user).' },
)

export type Anyone = Static<typeof AnyoneSchema>

export const DomainSchema = Type.Object(
  {
    legacyId: Type.Optional(
      Type.String({ description: 'An opaque string used to identify this domain.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the domain, e.g. `google.com`.' })),
  },
  { ref: 'Domain', description: 'Information about a domain.' },
)

export type Domain = Static<typeof DomainSchema>

export const GroupSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'The email address of the group.' })),
    title: Type.Optional(Type.String({ description: 'The title of the group.' })),
  },
  { ref: 'Group', description: 'Information about a group.' },
)

export type Group = Static<typeof GroupSchema>

export const PermissionSchema = Type.Object(
  {
    allowDiscovery: Type.Optional(
      Type.Boolean({
        description:
          'If true, the item can be discovered (e.g. in the user\'s "Shared with me" collection) without needing a link to the item.',
      }),
    ),
    anyone: Type.Optional(AnyoneSchema),
    domain: Type.Optional(DomainSchema),
    group: Type.Optional(GroupSchema),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('OWNER'),
          Type.Literal('ORGANIZER'),
          Type.Literal('FILE_ORGANIZER'),
          Type.Literal('EDITOR'),
          Type.Literal('COMMENTER'),
          Type.Literal('VIEWER'),
          Type.Literal('PUBLISHED_VIEWER'),
        ],
        {
          description:
            "Indicates the [Google Drive permissions role](https://developers.google.com/drive/web/manage-sharing#roles). The role determines a user's ability to read, write, and comment on items.",
        },
      ),
    ),
    user: Type.Optional(UserSchema),
  },
  { ref: 'Permission', description: 'The permission setting of an object.' },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionChangeSchema = Type.Object(
  {
    addedPermissions: Type.Optional(
      Type.Array(PermissionSchema, { description: 'The set of permissions added by this change.' }),
    ),
    removedPermissions: Type.Optional(
      Type.Array(PermissionSchema, {
        description: 'The set of permissions removed by this change.',
      }),
    ),
  },
  { ref: 'PermissionChange', description: 'A change of the permission setting on an item.' },
)

export type PermissionChange = Static<typeof PermissionChangeSchema>

export const ApplicationReferenceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('UNSPECIFIED_REFERENCE_TYPE'), Type.Literal('LINK'), Type.Literal('DISCUSS')],
        { description: 'The reference type corresponding to this event.' },
      ),
    ),
  },
  { ref: 'ApplicationReference', description: 'Activity in applications other than Drive.' },
)

export type ApplicationReference = Static<typeof ApplicationReferenceSchema>

export const RenameSchema = Type.Object(
  {
    newTitle: Type.Optional(Type.String({ description: 'The new title of the drive object.' })),
    oldTitle: Type.Optional(
      Type.String({ description: 'The previous title of the drive object.' }),
    ),
  },
  { ref: 'Rename', description: 'An object was renamed.' },
)

export type Rename = Static<typeof RenameSchema>

export const RestoreSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('UNTRASH')], {
        description: 'The type of restore action taken.',
      }),
    ),
  },
  { ref: 'Restore', description: 'A deleted object was restored.' },
)

export type Restore = Static<typeof RestoreSchema>

export const RestrictionChangeSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('SHARING_OUTSIDE_DOMAIN'),
          Type.Literal('DIRECT_SHARING'),
          Type.Literal('ITEM_DUPLICATION'),
          Type.Literal('DRIVE_FILE_STREAM'),
          Type.Literal('FILE_ORGANIZER_CAN_SHARE_FOLDERS'),
        ],
        { description: 'The feature which had a change in restriction policy.' },
      ),
    ),
    newRestriction: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESTRICTION_UNSPECIFIED'),
          Type.Literal('UNRESTRICTED'),
          Type.Literal('FULLY_RESTRICTED'),
        ],
        { description: 'The restriction in place after the change.' },
      ),
    ),
  },
  {
    ref: 'RestrictionChange',
    description: 'Information about restriction policy changes to a feature.',
  },
)

export type RestrictionChange = Static<typeof RestrictionChangeSchema>

export const SettingsChangeSchema = Type.Object(
  {
    restrictionChanges: Type.Optional(
      Type.Array(RestrictionChangeSchema, {
        description: 'The set of changes made to restrictions.',
      }),
    ),
  },
  { ref: 'SettingsChange', description: 'Information about settings changes.' },
)

export type SettingsChange = Static<typeof SettingsChangeSchema>

export const ActionDetailSchema = Type.Object(
  {
    appliedLabelChange: Type.Optional(AppliedLabelChangeSchema),
    comment: Type.Optional(CommentSchema),
    create: Type.Optional(CreateSchema),
    delete: Type.Optional(DeleteSchema),
    dlpChange: Type.Optional(DataLeakPreventionChangeSchema),
    edit: Type.Optional(EditSchema),
    move: Type.Optional(MoveSchema),
    permissionChange: Type.Optional(PermissionChangeSchema),
    reference: Type.Optional(ApplicationReferenceSchema),
    rename: Type.Optional(RenameSchema),
    restore: Type.Optional(RestoreSchema),
    settingsChange: Type.Optional(SettingsChangeSchema),
  },
  {
    ref: 'ActionDetail',
    description: 'Data describing the type and additional information of an action.',
  },
)

export type ActionDetail = Static<typeof ActionDetailSchema>

export const OwnerSchema = Type.Object(
  {
    domain: Type.Optional(DomainSchema),
    drive: Type.Optional(DriveReferenceSchema),
    teamDrive: Type.Optional(TeamDriveReferenceSchema),
    user: Type.Optional(UserSchema),
  },
  { ref: 'Owner', description: 'Information about the owner of a Drive item.' },
)

export type Owner = Static<typeof OwnerSchema>

export const DriveItemSchema = Type.Object(
  {
    driveFile: Type.Optional(DriveFileSchema),
    driveFolder: Type.Optional(DriveFolderSchema),
    file: Type.Optional(FileSchema),
    folder: Type.Optional(FolderSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The MIME type of the Drive item. See https://developers.google.com/drive/v3/web/mime-types.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The target Drive item. The format is `items/ITEM_ID`.' }),
    ),
    owner: Type.Optional(OwnerSchema),
    title: Type.Optional(Type.String({ description: 'The title of the Drive item.' })),
  },
  { ref: 'DriveItem', description: 'A Drive item, such as a file or folder.' },
)

export type DriveItem = Static<typeof DriveItemSchema>

export const DriveSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
      }),
    ),
    root: Type.Optional(DriveItemSchema),
    title: Type.Optional(Type.String({ description: 'The title of the shared drive.' })),
  },
  { ref: 'Drive', description: 'Information about a shared drive.' },
)

export type Drive = Static<typeof DriveSchema>

export const FileCommentSchema = Type.Object(
  {
    legacyCommentId: Type.Optional(
      Type.String({
        description:
          'The comment in the discussion thread. This identifier is an opaque string compatible with the Drive API; see https://developers.google.com/drive/v3/reference/comments/get',
      }),
    ),
    legacyDiscussionId: Type.Optional(
      Type.String({
        description:
          'The discussion thread to which the comment was added. This identifier is an opaque string compatible with the Drive API and references the first comment in a discussion; see https://developers.google.com/drive/v3/reference/comments/get',
      }),
    ),
    linkToDiscussion: Type.Optional(
      Type.String({
        description:
          'The link to the discussion thread containing this comment, for example, `https://docs.google.com/DOCUMENT_ID/edit?disco=THREAD_ID`.',
      }),
    ),
    parent: Type.Optional(DriveItemSchema),
  },
  { ref: 'FileComment', description: 'A comment on a file.' },
)

export type FileComment = Static<typeof FileCommentSchema>

export const TeamDriveSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'This field is deprecated; please see `Drive.name` instead.' }),
    ),
    root: Type.Optional(DriveItemSchema),
    title: Type.Optional(
      Type.String({ description: 'This field is deprecated; please see `Drive.title` instead.' }),
    ),
  },
  { ref: 'TeamDrive', description: 'This item is deprecated; please see `Drive` instead.' },
)

export type TeamDrive = Static<typeof TeamDriveSchema>

export const TargetSchema = Type.Object(
  {
    drive: Type.Optional(DriveSchema),
    driveItem: Type.Optional(DriveItemSchema),
    fileComment: Type.Optional(FileCommentSchema),
    teamDrive: Type.Optional(TeamDriveSchema),
  },
  {
    ref: 'Target',
    description:
      'Information about the target of activity. For more information on how activity history is shared with users, see [Activity history visibility](https://developers.google.com/drive/activity/v2#activityhistory).',
  },
)

export type Target = Static<typeof TargetSchema>

export const TimeRangeSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'The end of the time range.' })),
    startTime: Type.Optional(Type.String({ description: 'The start of the time range.' })),
  },
  { ref: 'TimeRange', description: 'Information about time ranges.' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const ActionSchema = Type.Object(
  {
    actor: Type.Optional(ActorSchema),
    detail: Type.Optional(ActionDetailSchema),
    target: Type.Optional(TargetSchema),
    timeRange: Type.Optional(TimeRangeSchema),
    timestamp: Type.Optional(
      Type.String({ description: 'The action occurred at this specific time.' }),
    ),
  },
  { ref: 'Action', description: 'Information about the action.' },
)

export type Action = Static<typeof ActionSchema>

export const LegacySchema = Type.Object(
  {},
  {
    ref: 'Legacy',
    description:
      'A strategy that consolidates activities using the grouping rules from the legacy V1 Activity API. Similar actions occurring within a window of time can be grouped across multiple targets (such as moving a set of files at once) or multiple actors (such as several users editing the same item). Grouping rules for this strategy are specific to each type of action.',
  },
)

export type Legacy = Static<typeof LegacySchema>

export const NoConsolidationSchema = Type.Object(
  {},
  {
    ref: 'NoConsolidation',
    description: 'A strategy that does no consolidation of individual activities.',
  },
)

export type NoConsolidation = Static<typeof NoConsolidationSchema>

export const ConsolidationStrategySchema = Type.Object(
  { legacy: Type.Optional(LegacySchema), none: Type.Optional(NoConsolidationSchema) },
  {
    ref: 'ConsolidationStrategy',
    description:
      'How the individual activities are consolidated. If a set of activities is related they can be consolidated into one combined activity, such as one actor performing the same action on multiple targets, or multiple actors performing the same action on a single target. The strategy defines the rules for which activities are related.',
  },
)

export type ConsolidationStrategy = Static<typeof ConsolidationStrategySchema>

export const DriveActivitySchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(ActionSchema, { description: 'Details on all actions in this activity.' }),
    ),
    actors: Type.Optional(
      Type.Array(ActorSchema, { description: 'All actor(s) responsible for the activity.' }),
    ),
    primaryActionDetail: Type.Optional(ActionDetailSchema),
    targets: Type.Optional(
      Type.Array(TargetSchema, {
        description:
          'All Google Drive objects this activity is about (e.g. file, folder, drive). This represents the state of the target immediately after the actions occurred.',
      }),
    ),
    timeRange: Type.Optional(TimeRangeSchema),
    timestamp: Type.Optional(
      Type.String({ description: 'The activity occurred at this specific time.' }),
    ),
  },
  {
    ref: 'DriveActivity',
    description:
      'A single Drive activity comprising one or more Actions by one or more Actors on one or more Targets. Some Action groupings occur spontaneously, such as moving an item into a shared folder triggering a permission change. Other groupings of related Actions, such as multiple Actors editing one item or moving multiple files into a new folder, are controlled by the selection of a ConsolidationStrategy in the QueryDriveActivityRequest.',
  },
)

export type DriveActivity = Static<typeof DriveActivitySchema>

export const QueryDriveActivityRequestSchema = Type.Object(
  {
    ancestorName: Type.Optional(
      Type.String({
        description:
          'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
      }),
    ),
    consolidationStrategy: Type.Optional(ConsolidationStrategySchema),
    filter: Type.Optional(
      Type.String({
        description:
          'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
      }),
    ),
    itemName: Type.Optional(
      Type.String({
        description: 'Return activities for this Drive item. The format is `items/ITEM_ID`.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
      }),
    ),
  },
  {
    ref: 'QueryDriveActivityRequest',
    description: 'The request message for querying Drive activity.',
  },
)

export type QueryDriveActivityRequest = Static<typeof QueryDriveActivityRequestSchema>

export const QueryDriveActivityResponseSchema = Type.Object(
  {
    activities: Type.Optional(
      Type.Array(DriveActivitySchema, { description: 'List of activity requested.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'QueryDriveActivityResponse',
    description: 'Response message for querying Drive activity.',
  },
)

export type QueryDriveActivityResponse = Static<typeof QueryDriveActivityResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
