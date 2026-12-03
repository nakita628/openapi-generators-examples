import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AdministratorSchema = type({})
  .describe('Empty message representing an administrator.')
  .configure({ ref: 'Administrator' })

export type Administrator = typeof AdministratorSchema.infer

export const AnonymousUserSchema = type({})
  .describe(
    'Empty message representing an anonymous user or indicating the authenticated user should be anonymized.',
  )
  .configure({ ref: 'AnonymousUser' })

export type AnonymousUser = typeof AnonymousUserSchema.infer

export const DeletedUserSchema = type({})
  .describe('A user whose account has since been deleted.')
  .configure({ ref: 'DeletedUser' })

export type DeletedUser = typeof DeletedUserSchema.infer

export const KnownUserSchema = type({
  'isCurrentUser?': type('boolean').describe('True if this is the user making the request.'),
  'personName?': type('string').describe(
    'The identifier for this user that can be used with the People API to get more information. The format is `people/ACCOUNT_ID`. See https://developers.google.com/people/.',
  ),
})
  .describe('A known user.')
  .configure({ ref: 'KnownUser' })

export type KnownUser = typeof KnownUserSchema.infer

export const UnknownUserSchema = type({})
  .describe('A user about whom nothing is currently known.')
  .configure({ ref: 'UnknownUser' })

export type UnknownUser = typeof UnknownUserSchema.infer

export const UserSchema = type({
  'deletedUser?': DeletedUserSchema.describe('A user whose account has since been deleted.'),
  'knownUser?': KnownUserSchema.describe('A known user.'),
  'unknownUser?': UnknownUserSchema.describe('A user about whom nothing is currently known.'),
})
  .describe('Information about an end user.')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ImpersonationSchema = type({
  'impersonatedUser?': UserSchema.describe('The impersonated user.'),
})
  .describe(
    'Information about an impersonation, where an admin acts on behalf of an end user. Information about the acting admin is not currently available.',
  )
  .configure({ ref: 'Impersonation' })

export type Impersonation = typeof ImpersonationSchema.infer

export const SystemEventSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'USER_DELETION' | 'TRASH_AUTO_PURGE'").describe(
    'The type of the system event that may triggered activity.',
  ),
})
  .describe('Event triggered by system operations instead of end users.')
  .configure({ ref: 'SystemEvent' })

export type SystemEvent = typeof SystemEventSchema.infer

export const ActorSchema = type({
  'administrator?': AdministratorSchema.describe('An administrator.'),
  'anonymous?': AnonymousUserSchema.describe('An anonymous user.'),
  'impersonation?': ImpersonationSchema.describe('An account acting on behalf of another.'),
  'system?': SystemEventSchema.describe('A non-user actor (i.e. system triggered).'),
  'user?': UserSchema.describe('An end user.'),
})
  .describe('The actor of a Drive activity.')
  .configure({ ref: 'Actor' })

export type Actor = typeof ActorSchema.infer

export const DateSchema = type({ 'value?': type('string').describe('Date value.') })
  .describe('Wrapper for Date Field value.')
  .configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const IntegerSchema = type({ 'value?': type('string').describe('Integer value.') })
  .describe('Wrapper for Integer Field value.')
  .configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const SelectionSchema = type({
  'displayName?': type('string').describe('Selection value as human-readable display string.'),
  'value?': type('string').describe('Selection value as Field Choice ID.'),
})
  .describe(
    'Wrapper for Selection Field value as combined value/display_name pair for selected choice.',
  )
  .configure({ ref: 'Selection' })

export type Selection = typeof SelectionSchema.infer

export const SelectionListSchema = type({
  'values?': type(SelectionSchema).array().describe('Selection values.'),
})
  .describe('Wrapper for SelectionList Field value.')
  .configure({ ref: 'SelectionList' })

export type SelectionList = typeof SelectionListSchema.infer

export const TextSchema = type({ 'value?': type('string').describe('Value of Text Field.') })
  .describe('Wrapper for Text Field value.')
  .configure({ ref: 'Text' })

export type Text = typeof TextSchema.infer

export const TextListSchema = type({ 'values?': type(TextSchema).array().describe('Text values.') })
  .describe('Wrapper for Text List Field value.')
  .configure({ ref: 'TextList' })

export type TextList = typeof TextListSchema.infer

export const SingleUserSchema = type({ 'value?': type('string').describe('User value as email.') })
  .describe('Wrapper for User Field value.')
  .configure({ ref: 'SingleUser' })

export type SingleUser = typeof SingleUserSchema.infer

export const UserListSchema = type({
  'values?': type(SingleUserSchema).array().describe('User values.'),
})
  .describe('Wrapper for UserList Field value.')
  .configure({ ref: 'UserList' })

export type UserList = typeof UserListSchema.infer

export const FieldValueSchema = type({
  'date?': DateSchema.describe('Date Field value.'),
  'integer?': IntegerSchema.describe('Integer Field value.'),
  'selection?': SelectionSchema.describe('Selection Field value.'),
  'selectionList?': SelectionListSchema.describe('Selection List Field value.'),
  'text?': TextSchema.describe('Text Field value.'),
  'textList?': TextListSchema.describe('Text List Field value.'),
  'user?': SingleUserSchema.describe('User Field value.'),
  'userList?': UserListSchema.describe('User List Field value.'),
})
  .describe('Contains a value of a Field.')
  .configure({ ref: 'FieldValue' })

export type FieldValue = typeof FieldValueSchema.infer

export const FieldValueChangeSchema = type({
  'displayName?': type('string').describe('The human-readable display name for this field.'),
  'fieldId?': type('string').describe('The ID of this field. Field IDs are unique within a Label.'),
  'newValue?': FieldValueSchema.describe(
    'The value that is now set on the field. If not present, the field was cleared. At least one of {old_value|new_value} is always set.',
  ),
  'oldValue?': FieldValueSchema.describe(
    'The value that was previously set on the field. If not present, the field was newly set. At least one of {old_value|new_value} is always set.',
  ),
})
  .describe('Change to a Field value.')
  .configure({ ref: 'FieldValueChange' })

export type FieldValueChange = typeof FieldValueChangeSchema.infer

export const AppliedLabelChangeDetailSchema = type({
  'fieldChanges?': type(FieldValueChangeSchema)
    .array()
    .describe('Field Changes. Only present if `types` contains `LABEL_FIELD_VALUE_CHANGED`.'),
  'label?': type('string').describe(
    'The Label name representing the Label that changed. This name always contains the revision of the Label that was used when this Action occurred. The format is `labels/id@revision`.',
  ),
  'title?': type('string').describe('The human-readable title of the label that changed.'),
  'types?': type(
    "'TYPE_UNSPECIFIED' | 'LABEL_ADDED' | 'LABEL_REMOVED' | 'LABEL_FIELD_VALUE_CHANGED' | 'LABEL_APPLIED_BY_ITEM_CREATE'",
  )
    .array()
    .describe('The types of changes made to the Label on the Target.'),
})
  .describe('A change made to a Label on the Target.')
  .configure({ ref: 'AppliedLabelChangeDetail' })

export type AppliedLabelChangeDetail = typeof AppliedLabelChangeDetailSchema.infer

export const AppliedLabelChangeSchema = type({
  'changes?': type(AppliedLabelChangeDetailSchema)
    .array()
    .describe('Changes that were made to the Label on the Target.'),
})
  .describe('Label changes that were made on the Target.')
  .configure({ ref: 'AppliedLabelChange' })

export type AppliedLabelChange = typeof AppliedLabelChangeSchema.infer

export const AssignmentSchema = type({
  'assignedUser?': UserSchema.describe('The user to whom the comment was assigned.'),
  'subtype?': type(
    "'SUBTYPE_UNSPECIFIED' | 'ADDED' | 'DELETED' | 'REPLY_ADDED' | 'REPLY_DELETED' | 'RESOLVED' | 'REOPENED' | 'REASSIGNED'",
  ).describe('The sub-type of this event.'),
})
  .describe('A comment with an assignment.')
  .configure({ ref: 'Assignment' })

export type Assignment = typeof AssignmentSchema.infer

export const PostSchema = type({
  'subtype?': type(
    "'SUBTYPE_UNSPECIFIED' | 'ADDED' | 'DELETED' | 'REPLY_ADDED' | 'REPLY_DELETED' | 'RESOLVED' | 'REOPENED'",
  ).describe('The sub-type of this event.'),
})
  .describe('A regular posted comment.')
  .configure({ ref: 'Post' })

export type Post = typeof PostSchema.infer

export const SuggestionSchema = type({
  'subtype?': type(
    "'SUBTYPE_UNSPECIFIED' | 'ADDED' | 'DELETED' | 'REPLY_ADDED' | 'REPLY_DELETED' | 'ACCEPTED' | 'REJECTED' | 'ACCEPT_DELETED' | 'REJECT_DELETED'",
  ).describe('The sub-type of this event.'),
})
  .describe('A suggestion.')
  .configure({ ref: 'Suggestion' })

export type Suggestion = typeof SuggestionSchema.infer

export const CommentSchema = type({
  'assignment?': AssignmentSchema.describe('A change on an assignment.'),
  'mentionedUsers?': type(UserSchema).array().describe('Users who are mentioned in this comment.'),
  'post?': PostSchema.describe('A change on a regular posted comment.'),
  'suggestion?': SuggestionSchema.describe('A change on a suggestion.'),
})
  .describe('A change about comments on an object.')
  .configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const DriveReferenceSchema = type({
  'name?': type('string').describe(
    'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
  ),
  'title?': type('string').describe('The title of the shared drive.'),
})
  .describe('A lightweight reference to a shared drive.')
  .configure({ ref: 'DriveReference' })

export type DriveReference = typeof DriveReferenceSchema.infer

export const DriveFileSchema = type({})
  .describe('A Drive item which is a file.')
  .configure({ ref: 'DriveFile' })

export type DriveFile = typeof DriveFileSchema.infer

export const DriveFolderSchema = type({
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'MY_DRIVE_ROOT' | 'SHARED_DRIVE_ROOT' | 'STANDARD_FOLDER'",
  ).describe('The type of Drive folder.'),
})
  .describe('A Drive item which is a folder.')
  .configure({ ref: 'DriveFolder' })

export type DriveFolder = typeof DriveFolderSchema.infer

export const FileSchema = type({})
  .describe('This item is deprecated; please see `DriveFile` instead.')
  .configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const FolderSchema = type({
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'MY_DRIVE_ROOT' | 'TEAM_DRIVE_ROOT' | 'STANDARD_FOLDER'",
  ).describe('This field is deprecated; please see `DriveFolder.type` instead.'),
})
  .describe('This item is deprecated; please see `DriveFolder` instead.')
  .configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const DriveItemReferenceSchema = type({
  'driveFile?': DriveFileSchema.describe('The Drive item is a file.'),
  'driveFolder?': DriveFolderSchema.describe(
    'The Drive item is a folder. Includes information about the type of folder.',
  ),
  'file?': FileSchema.describe(
    'This field is deprecated; please use the `driveFile` field instead.',
  ),
  'folder?': FolderSchema.describe(
    'This field is deprecated; please use the `driveFolder` field instead.',
  ),
  'name?': type('string').describe('The target Drive item. The format is `items/ITEM_ID`.'),
  'title?': type('string').describe('The title of the Drive item.'),
})
  .describe('A lightweight reference to a Drive item, such as a file or folder.')
  .configure({ ref: 'DriveItemReference' })

export type DriveItemReference = typeof DriveItemReferenceSchema.infer

export const TeamDriveReferenceSchema = type({
  'name?': type('string').describe(
    'This field is deprecated; please see `DriveReference.name` instead.',
  ),
  'title?': type('string').describe(
    'This field is deprecated; please see `DriveReference.title` instead.',
  ),
})
  .describe('This item is deprecated; please see `DriveReference` instead.')
  .configure({ ref: 'TeamDriveReference' })

export type TeamDriveReference = typeof TeamDriveReferenceSchema.infer

export const TargetReferenceSchema = type({
  'drive?': DriveReferenceSchema.describe('The target is a shared drive.'),
  'driveItem?': DriveItemReferenceSchema.describe('The target is a Drive item.'),
  'teamDrive?': TeamDriveReferenceSchema.describe(
    'This field is deprecated; please use the `drive` field instead.',
  ),
})
  .describe('A lightweight reference to the target of activity.')
  .configure({ ref: 'TargetReference' })

export type TargetReference = typeof TargetReferenceSchema.infer

export const CopySchema = type({
  'originalObject?': TargetReferenceSchema.describe('The original object.'),
})
  .describe('An object was created by copying an existing object.')
  .configure({ ref: 'Copy' })

export type Copy = typeof CopySchema.infer

export const NewSchema = type({})
  .describe('An object was created from scratch.')
  .configure({ ref: 'New' })

export type New = typeof NewSchema.infer

export const UploadSchema = type({})
  .describe('An object was uploaded into Drive.')
  .configure({ ref: 'Upload' })

export type Upload = typeof UploadSchema.infer

export const CreateSchema = type({
  'copy?': CopySchema.describe(
    'If present, indicates the object was created by copying an existing Drive object.',
  ),
  'new?': NewSchema.describe(
    'If present, indicates the object was newly created (e.g. as a blank document), not derived from a Drive object or external object.',
  ),
  'upload?': UploadSchema.describe(
    'If present, indicates the object originated externally and was uploaded to Drive.',
  ),
})
  .describe('An object was created.')
  .configure({ ref: 'Create' })

export type Create = typeof CreateSchema.infer

export const DeleteSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'TRASH' | 'PERMANENT_DELETE'").describe(
    'The type of delete action taken.',
  ),
})
  .describe('An object was deleted.')
  .configure({ ref: 'Delete' })

export type Delete = typeof DeleteSchema.infer

export const DataLeakPreventionChangeSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'FLAGGED' | 'CLEARED'").describe(
    'The type of Data Leak Prevention (DLP) change.',
  ),
})
  .describe("A change in the object's data leak prevention status.")
  .configure({ ref: 'DataLeakPreventionChange' })

export type DataLeakPreventionChange = typeof DataLeakPreventionChangeSchema.infer

export const EditSchema = type({})
  .describe('An empty message indicating an object was edited.')
  .configure({ ref: 'Edit' })

export type Edit = typeof EditSchema.infer

export const MoveSchema = type({
  'addedParents?': type(TargetReferenceSchema).array().describe('The added parent object(s).'),
  'removedParents?': type(TargetReferenceSchema).array().describe('The removed parent object(s).'),
})
  .describe('An object was moved.')
  .configure({ ref: 'Move' })

export type Move = typeof MoveSchema.infer

export const AnyoneSchema = type({})
  .describe('Represents any user (including a logged out user).')
  .configure({ ref: 'Anyone' })

export type Anyone = typeof AnyoneSchema.infer

export const DomainSchema = type({
  'legacyId?': type('string').describe('An opaque string used to identify this domain.'),
  'name?': type('string').describe('The name of the domain, e.g. `google.com`.'),
})
  .describe('Information about a domain.')
  .configure({ ref: 'Domain' })

export type Domain = typeof DomainSchema.infer

export const GroupSchema = type({
  'email?': type('string').describe('The email address of the group.'),
  'title?': type('string').describe('The title of the group.'),
})
  .describe('Information about a group.')
  .configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const PermissionSchema = type({
  'allowDiscovery?': type('boolean').describe(
    'If true, the item can be discovered (e.g. in the user\'s "Shared with me" collection) without needing a link to the item.',
  ),
  'anyone?': AnyoneSchema.describe(
    'If set, this permission applies to anyone, even logged out users.',
  ),
  'domain?': DomainSchema.describe('The domain to whom this permission applies.'),
  'group?': GroupSchema.describe('The group to whom this permission applies.'),
  'role?': type(
    "'ROLE_UNSPECIFIED' | 'OWNER' | 'ORGANIZER' | 'FILE_ORGANIZER' | 'EDITOR' | 'COMMENTER' | 'VIEWER' | 'PUBLISHED_VIEWER'",
  ).describe(
    "Indicates the [Google Drive permissions role](https://developers.google.com/drive/web/manage-sharing#roles). The role determines a user's ability to read, write, and comment on items.",
  ),
  'user?': UserSchema.describe('The user to whom this permission applies.'),
})
  .describe('The permission setting of an object.')
  .configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const PermissionChangeSchema = type({
  'addedPermissions?': type(PermissionSchema)
    .array()
    .describe('The set of permissions added by this change.'),
  'removedPermissions?': type(PermissionSchema)
    .array()
    .describe('The set of permissions removed by this change.'),
})
  .describe('A change of the permission setting on an item.')
  .configure({ ref: 'PermissionChange' })

export type PermissionChange = typeof PermissionChangeSchema.infer

export const ApplicationReferenceSchema = type({
  'type?': type("'UNSPECIFIED_REFERENCE_TYPE' | 'LINK' | 'DISCUSS'").describe(
    'The reference type corresponding to this event.',
  ),
})
  .describe('Activity in applications other than Drive.')
  .configure({ ref: 'ApplicationReference' })

export type ApplicationReference = typeof ApplicationReferenceSchema.infer

export const RenameSchema = type({
  'newTitle?': type('string').describe('The new title of the drive object.'),
  'oldTitle?': type('string').describe('The previous title of the drive object.'),
})
  .describe('An object was renamed.')
  .configure({ ref: 'Rename' })

export type Rename = typeof RenameSchema.infer

export const RestoreSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'UNTRASH'").describe('The type of restore action taken.'),
})
  .describe('A deleted object was restored.')
  .configure({ ref: 'Restore' })

export type Restore = typeof RestoreSchema.infer

export const RestrictionChangeSchema = type({
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'SHARING_OUTSIDE_DOMAIN' | 'DIRECT_SHARING' | 'ITEM_DUPLICATION' | 'DRIVE_FILE_STREAM' | 'FILE_ORGANIZER_CAN_SHARE_FOLDERS'",
  ).describe('The feature which had a change in restriction policy.'),
  'newRestriction?': type(
    "'RESTRICTION_UNSPECIFIED' | 'UNRESTRICTED' | 'FULLY_RESTRICTED'",
  ).describe('The restriction in place after the change.'),
})
  .describe('Information about restriction policy changes to a feature.')
  .configure({ ref: 'RestrictionChange' })

export type RestrictionChange = typeof RestrictionChangeSchema.infer

export const SettingsChangeSchema = type({
  'restrictionChanges?': type(RestrictionChangeSchema)
    .array()
    .describe('The set of changes made to restrictions.'),
})
  .describe('Information about settings changes.')
  .configure({ ref: 'SettingsChange' })

export type SettingsChange = typeof SettingsChangeSchema.infer

export const ActionDetailSchema = type({
  'appliedLabelChange?': AppliedLabelChangeSchema.describe('Label was changed.'),
  'comment?': CommentSchema.describe('A change about comments was made.'),
  'create?': CreateSchema.describe('An object was created.'),
  'delete?': DeleteSchema.describe('An object was deleted.'),
  'dlpChange?': DataLeakPreventionChangeSchema.describe(
    'A change happened in data leak prevention status.',
  ),
  'edit?': EditSchema.describe('An object was edited.'),
  'move?': MoveSchema.describe('An object was moved.'),
  'permissionChange?': PermissionChangeSchema.describe('The permission on an object was changed.'),
  'reference?': ApplicationReferenceSchema.describe(
    'An object was referenced in an application outside of Drive/Docs.',
  ),
  'rename?': RenameSchema.describe('An object was renamed.'),
  'restore?': RestoreSchema.describe('A deleted object was restored.'),
  'settingsChange?': SettingsChangeSchema.describe('Settings were changed.'),
})
  .describe('Data describing the type and additional information of an action.')
  .configure({ ref: 'ActionDetail' })

export type ActionDetail = typeof ActionDetailSchema.infer

export const OwnerSchema = type({
  'domain?': DomainSchema.describe('The domain of the Drive item owner.'),
  'drive?': DriveReferenceSchema.describe('The drive that owns the item.'),
  'teamDrive?': TeamDriveReferenceSchema.describe(
    'This field is deprecated; please use the `drive` field instead.',
  ),
  'user?': UserSchema.describe('The user that owns the Drive item.'),
})
  .describe('Information about the owner of a Drive item.')
  .configure({ ref: 'Owner' })

export type Owner = typeof OwnerSchema.infer

export const DriveItemSchema = type({
  'driveFile?': DriveFileSchema.describe('The Drive item is a file.'),
  'driveFolder?': DriveFolderSchema.describe(
    'The Drive item is a folder. Includes information about the type of folder.',
  ),
  'file?': FileSchema.describe(
    'This field is deprecated; please use the `driveFile` field instead.',
  ),
  'folder?': FolderSchema.describe(
    'This field is deprecated; please use the `driveFolder` field instead.',
  ),
  'mimeType?': type('string').describe(
    'The MIME type of the Drive item. See https://developers.google.com/drive/v3/web/mime-types.',
  ),
  'name?': type('string').describe('The target Drive item. The format is `items/ITEM_ID`.'),
  'owner?': OwnerSchema.describe('Information about the owner of this Drive item.'),
  'title?': type('string').describe('The title of the Drive item.'),
})
  .describe('A Drive item, such as a file or folder.')
  .configure({ ref: 'DriveItem' })

export type DriveItem = typeof DriveItemSchema.infer

export const DriveSchema = type({
  'name?': type('string').describe(
    'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
  ),
  'root?': DriveItemSchema.describe('The root of this shared drive.'),
  'title?': type('string').describe('The title of the shared drive.'),
})
  .describe('Information about a shared drive.')
  .configure({ ref: 'Drive' })

export type Drive = typeof DriveSchema.infer

export const FileCommentSchema = type({
  'legacyCommentId?': type('string').describe(
    'The comment in the discussion thread. This identifier is an opaque string compatible with the Drive API; see https://developers.google.com/drive/v3/reference/comments/get',
  ),
  'legacyDiscussionId?': type('string').describe(
    'The discussion thread to which the comment was added. This identifier is an opaque string compatible with the Drive API and references the first comment in a discussion; see https://developers.google.com/drive/v3/reference/comments/get',
  ),
  'linkToDiscussion?': type('string').describe(
    'The link to the discussion thread containing this comment, for example, `https://docs.google.com/DOCUMENT_ID/edit?disco=THREAD_ID`.',
  ),
  'parent?': DriveItemSchema.describe('The Drive item containing this comment.'),
})
  .describe('A comment on a file.')
  .configure({ ref: 'FileComment' })

export type FileComment = typeof FileCommentSchema.infer

export const TeamDriveSchema = type({
  'name?': type('string').describe('This field is deprecated; please see `Drive.name` instead.'),
  'root?': DriveItemSchema.describe('This field is deprecated; please see `Drive.root` instead.'),
  'title?': type('string').describe('This field is deprecated; please see `Drive.title` instead.'),
})
  .describe('This item is deprecated; please see `Drive` instead.')
  .configure({ ref: 'TeamDrive' })

export type TeamDrive = typeof TeamDriveSchema.infer

export const TargetSchema = type({
  'drive?': DriveSchema.describe('The target is a shared drive.'),
  'driveItem?': DriveItemSchema.describe('The target is a Drive item.'),
  'fileComment?': FileCommentSchema.describe('The target is a comment on a Drive file.'),
  'teamDrive?': TeamDriveSchema.describe(
    'This field is deprecated; please use the `drive` field instead.',
  ),
})
  .describe(
    'Information about the target of activity. For more information on how activity history is shared with users, see [Activity history visibility](https://developers.google.com/drive/activity/v2#activityhistory).',
  )
  .configure({ ref: 'Target' })

export type Target = typeof TargetSchema.infer

export const TimeRangeSchema = type({
  'endTime?': type('string').describe('The end of the time range.'),
  'startTime?': type('string').describe('The start of the time range.'),
})
  .describe('Information about time ranges.')
  .configure({ ref: 'TimeRange' })

export type TimeRange = typeof TimeRangeSchema.infer

export const ActionSchema = type({
  'actor?': ActorSchema.describe(
    'The actor responsible for this action (or empty if all actors are responsible).',
  ),
  'detail?': ActionDetailSchema.describe('The type and detailed information about the action.'),
  'target?': TargetSchema.describe(
    'The target this action affects (or empty if affecting all targets). This represents the state of the target immediately after this action occurred.',
  ),
  'timeRange?': TimeRangeSchema.describe('The action occurred over this time range.'),
  'timestamp?': type('string').describe('The action occurred at this specific time.'),
})
  .describe('Information about the action.')
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const LegacySchema = type({})
  .describe(
    'A strategy that consolidates activities using the grouping rules from the legacy V1 Activity API. Similar actions occurring within a window of time can be grouped across multiple targets (such as moving a set of files at once) or multiple actors (such as several users editing the same item). Grouping rules for this strategy are specific to each type of action.',
  )
  .configure({ ref: 'Legacy' })

export type Legacy = typeof LegacySchema.infer

export const NoConsolidationSchema = type({})
  .describe('A strategy that does no consolidation of individual activities.')
  .configure({ ref: 'NoConsolidation' })

export type NoConsolidation = typeof NoConsolidationSchema.infer

export const ConsolidationStrategySchema = type({
  'legacy?': LegacySchema.describe(
    'The individual activities are consolidated using the legacy strategy.',
  ),
  'none?': NoConsolidationSchema.describe('The individual activities are not consolidated.'),
})
  .describe(
    'How the individual activities are consolidated. If a set of activities is related they can be consolidated into one combined activity, such as one actor performing the same action on multiple targets, or multiple actors performing the same action on a single target. The strategy defines the rules for which activities are related.',
  )
  .configure({ ref: 'ConsolidationStrategy' })

export type ConsolidationStrategy = typeof ConsolidationStrategySchema.infer

export const DriveActivitySchema = type({
  'actions?': type(ActionSchema).array().describe('Details on all actions in this activity.'),
  'actors?': type(ActorSchema).array().describe('All actor(s) responsible for the activity.'),
  'primaryActionDetail?': ActionDetailSchema.describe(
    'Key information about the primary action for this activity. This is either representative, or the most important, of all actions in the activity, according to the ConsolidationStrategy in the request.',
  ),
  'targets?': type(TargetSchema)
    .array()
    .describe(
      'All Google Drive objects this activity is about (e.g. file, folder, drive). This represents the state of the target immediately after the actions occurred.',
    ),
  'timeRange?': TimeRangeSchema.describe('The activity occurred over this time range.'),
  'timestamp?': type('string').describe('The activity occurred at this specific time.'),
})
  .describe(
    'A single Drive activity comprising one or more Actions by one or more Actors on one or more Targets. Some Action groupings occur spontaneously, such as moving an item into a shared folder triggering a permission change. Other groupings of related Actions, such as multiple Actors editing one item or moving multiple files into a new folder, are controlled by the selection of a ConsolidationStrategy in the QueryDriveActivityRequest.',
  )
  .configure({ ref: 'DriveActivity' })

export type DriveActivity = typeof DriveActivitySchema.infer

export const QueryDriveActivityRequestSchema = type({
  'ancestorName?': type('string').describe(
    'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
  ),
  'consolidationStrategy?': ConsolidationStrategySchema.describe(
    "Details on how to consolidate related actions that make up the activity. If not set, then related actions aren't consolidated.",
  ),
  'filter?': type('string').describe(
    'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
  ),
  'itemName?': type('string').describe(
    'Return activities for this Drive item. The format is `items/ITEM_ID`.',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
  ),
  'pageToken?': type('string').describe(
    'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
  ),
})
  .describe('The request message for querying Drive activity.')
  .configure({ ref: 'QueryDriveActivityRequest' })

export type QueryDriveActivityRequest = typeof QueryDriveActivityRequestSchema.infer

export const QueryDriveActivityResponseSchema = type({
  'activities?': type(DriveActivitySchema).array().describe('List of activity requested.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})
  .describe('Response message for querying Drive activity.')
  .configure({ ref: 'QueryDriveActivityResponse' })

export type QueryDriveActivityResponse = typeof QueryDriveActivityResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
