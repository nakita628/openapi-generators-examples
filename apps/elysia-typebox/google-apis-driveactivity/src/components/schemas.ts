import { t } from 'elysia'

export const AdministratorSchema = t.Object(
  {},
  { description: 'Empty message representing an administrator.' },
)

export const AnonymousUserSchema = t.Object(
  {},
  {
    description:
      'Empty message representing an anonymous user or indicating the authenticated user should be anonymized.',
  },
)

export const DeletedUserSchema = t.Object(
  {},
  { description: 'A user whose account has since been deleted.' },
)

export const KnownUserSchema = t.Object(
  {
    isCurrentUser: t.Optional(
      t.Boolean({ description: 'True if this is the user making the request.' }),
    ),
    personName: t.Optional(
      t.String({
        description:
          'The identifier for this user that can be used with the People API to get more information. The format is `people/ACCOUNT_ID`. See https://developers.google.com/people/.',
      }),
    ),
  },
  { description: 'A known user.' },
)

export const UnknownUserSchema = t.Object(
  {},
  { description: 'A user about whom nothing is currently known.' },
)

export const UserSchema = t.Object(
  {
    deletedUser: t.Optional(DeletedUserSchema),
    knownUser: t.Optional(KnownUserSchema),
    unknownUser: t.Optional(UnknownUserSchema),
  },
  { description: 'Information about an end user.' },
)

export const ImpersonationSchema = t.Object(
  { impersonatedUser: t.Optional(UserSchema) },
  {
    description:
      'Information about an impersonation, where an admin acts on behalf of an end user. Information about the acting admin is not currently available.',
  },
)

export const SystemEventSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'USER_DELETION', 'TRASH_AUTO_PURGE'], {
        description: 'The type of the system event that may triggered activity.',
        default: undefined,
      }),
    ),
  },
  { description: 'Event triggered by system operations instead of end users.' },
)

export const ActorSchema = t.Object(
  {
    administrator: t.Optional(AdministratorSchema),
    anonymous: t.Optional(AnonymousUserSchema),
    impersonation: t.Optional(ImpersonationSchema),
    system: t.Optional(SystemEventSchema),
    user: t.Optional(UserSchema),
  },
  { description: 'The actor of a Drive activity.' },
)

export const DateSchema = t.Object(
  { value: t.Optional(t.String({ description: 'Date value.' })) },
  { description: 'Wrapper for Date Field value.' },
)

export const IntegerSchema = t.Object(
  { value: t.Optional(t.String({ description: 'Integer value.' })) },
  { description: 'Wrapper for Integer Field value.' },
)

export const SelectionSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'Selection value as human-readable display string.' }),
    ),
    value: t.Optional(t.String({ description: 'Selection value as Field Choice ID.' })),
  },
  {
    description:
      'Wrapper for Selection Field value as combined value/display_name pair for selected choice.',
  },
)

export const SelectionListSchema = t.Object(
  { values: t.Optional(t.Array(SelectionSchema, { description: 'Selection values.' })) },
  { description: 'Wrapper for SelectionList Field value.' },
)

export const TextSchema = t.Object(
  { value: t.Optional(t.String({ description: 'Value of Text Field.' })) },
  { description: 'Wrapper for Text Field value.' },
)

export const TextListSchema = t.Object(
  { values: t.Optional(t.Array(TextSchema, { description: 'Text values.' })) },
  { description: 'Wrapper for Text List Field value.' },
)

export const SingleUserSchema = t.Object(
  { value: t.Optional(t.String({ description: 'User value as email.' })) },
  { description: 'Wrapper for User Field value.' },
)

export const UserListSchema = t.Object(
  { values: t.Optional(t.Array(SingleUserSchema, { description: 'User values.' })) },
  { description: 'Wrapper for UserList Field value.' },
)

export const FieldValueSchema = t.Object(
  {
    date: t.Optional(DateSchema),
    integer: t.Optional(IntegerSchema),
    selection: t.Optional(SelectionSchema),
    selectionList: t.Optional(SelectionListSchema),
    text: t.Optional(TextSchema),
    textList: t.Optional(TextListSchema),
    user: t.Optional(SingleUserSchema),
    userList: t.Optional(UserListSchema),
  },
  { description: 'Contains a value of a Field.' },
)

export const FieldValueChangeSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'The human-readable display name for this field.' }),
    ),
    fieldId: t.Optional(
      t.String({ description: 'The ID of this field. Field IDs are unique within a Label.' }),
    ),
    newValue: t.Optional(FieldValueSchema),
    oldValue: t.Optional(FieldValueSchema),
  },
  { description: 'Change to a Field value.' },
)

export const AppliedLabelChangeDetailSchema = t.Object(
  {
    fieldChanges: t.Optional(
      t.Array(FieldValueChangeSchema, {
        description: 'Field Changes. Only present if `types` contains `LABEL_FIELD_VALUE_CHANGED`.',
      }),
    ),
    label: t.Optional(
      t.String({
        description:
          'The Label name representing the Label that changed. This name always contains the revision of the Label that was used when this Action occurred. The format is `labels/id@revision`.',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'The human-readable title of the label that changed.' }),
    ),
    types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'TYPE_UNSPECIFIED',
            'LABEL_ADDED',
            'LABEL_REMOVED',
            'LABEL_FIELD_VALUE_CHANGED',
            'LABEL_APPLIED_BY_ITEM_CREATE',
          ],
          { default: undefined },
        ),
        { description: 'The types of changes made to the Label on the Target.' },
      ),
    ),
  },
  { description: 'A change made to a Label on the Target.' },
)

export const AppliedLabelChangeSchema = t.Object(
  {
    changes: t.Optional(
      t.Array(AppliedLabelChangeDetailSchema, {
        description: 'Changes that were made to the Label on the Target.',
      }),
    ),
  },
  { description: 'Label changes that were made on the Target.' },
)

export const AssignmentSchema = t.Object(
  {
    assignedUser: t.Optional(UserSchema),
    subtype: t.Optional(
      t.UnionEnum(
        [
          'SUBTYPE_UNSPECIFIED',
          'ADDED',
          'DELETED',
          'REPLY_ADDED',
          'REPLY_DELETED',
          'RESOLVED',
          'REOPENED',
          'REASSIGNED',
        ],
        { description: 'The sub-type of this event.', default: undefined },
      ),
    ),
  },
  { description: 'A comment with an assignment.' },
)

export const PostSchema = t.Object(
  {
    subtype: t.Optional(
      t.UnionEnum(
        [
          'SUBTYPE_UNSPECIFIED',
          'ADDED',
          'DELETED',
          'REPLY_ADDED',
          'REPLY_DELETED',
          'RESOLVED',
          'REOPENED',
        ],
        { description: 'The sub-type of this event.', default: undefined },
      ),
    ),
  },
  { description: 'A regular posted comment.' },
)

export const SuggestionSchema = t.Object(
  {
    subtype: t.Optional(
      t.UnionEnum(
        [
          'SUBTYPE_UNSPECIFIED',
          'ADDED',
          'DELETED',
          'REPLY_ADDED',
          'REPLY_DELETED',
          'ACCEPTED',
          'REJECTED',
          'ACCEPT_DELETED',
          'REJECT_DELETED',
        ],
        { description: 'The sub-type of this event.', default: undefined },
      ),
    ),
  },
  { description: 'A suggestion.' },
)

export const CommentSchema = t.Object(
  {
    assignment: t.Optional(AssignmentSchema),
    mentionedUsers: t.Optional(
      t.Array(UserSchema, { description: 'Users who are mentioned in this comment.' }),
    ),
    post: t.Optional(PostSchema),
    suggestion: t.Optional(SuggestionSchema),
  },
  { description: 'A change about comments on an object.' },
)

export const DriveReferenceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the shared drive.' })),
  },
  { description: 'A lightweight reference to a shared drive.' },
)

export const DriveFileSchema = t.Object({}, { description: 'A Drive item which is a file.' })

export const DriveFolderSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'MY_DRIVE_ROOT', 'SHARED_DRIVE_ROOT', 'STANDARD_FOLDER'], {
        description: 'The type of Drive folder.',
        default: undefined,
      }),
    ),
  },
  { description: 'A Drive item which is a folder.' },
)

export const FileSchema = t.Object(
  {},
  { description: 'This item is deprecated; please see `DriveFile` instead.' },
)

export const FolderSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'MY_DRIVE_ROOT', 'TEAM_DRIVE_ROOT', 'STANDARD_FOLDER'], {
        description: 'This field is deprecated; please see `DriveFolder.type` instead.',
        default: undefined,
      }),
    ),
  },
  { description: 'This item is deprecated; please see `DriveFolder` instead.' },
)

export const DriveItemReferenceSchema = t.Object(
  {
    driveFile: t.Optional(DriveFileSchema),
    driveFolder: t.Optional(DriveFolderSchema),
    file: t.Optional(FileSchema),
    folder: t.Optional(FolderSchema),
    name: t.Optional(
      t.String({ description: 'The target Drive item. The format is `items/ITEM_ID`.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the Drive item.' })),
  },
  { description: 'A lightweight reference to a Drive item, such as a file or folder.' },
)

export const TeamDriveReferenceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description: 'This field is deprecated; please see `DriveReference.name` instead.',
      }),
    ),
    title: t.Optional(
      t.String({
        description: 'This field is deprecated; please see `DriveReference.title` instead.',
      }),
    ),
  },
  { description: 'This item is deprecated; please see `DriveReference` instead.' },
)

export const TargetReferenceSchema = t.Object(
  {
    drive: t.Optional(DriveReferenceSchema),
    driveItem: t.Optional(DriveItemReferenceSchema),
    teamDrive: t.Optional(TeamDriveReferenceSchema),
  },
  { description: 'A lightweight reference to the target of activity.' },
)

export const CopySchema = t.Object(
  { originalObject: t.Optional(TargetReferenceSchema) },
  { description: 'An object was created by copying an existing object.' },
)

export const NewSchema = t.Object({}, { description: 'An object was created from scratch.' })

export const UploadSchema = t.Object({}, { description: 'An object was uploaded into Drive.' })

export const CreateSchema = t.Object(
  { copy: t.Optional(CopySchema), new: t.Optional(NewSchema), upload: t.Optional(UploadSchema) },
  { description: 'An object was created.' },
)

export const DeleteSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'TRASH', 'PERMANENT_DELETE'], {
        description: 'The type of delete action taken.',
        default: undefined,
      }),
    ),
  },
  { description: 'An object was deleted.' },
)

export const DataLeakPreventionChangeSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'FLAGGED', 'CLEARED'], {
        description: 'The type of Data Leak Prevention (DLP) change.',
        default: undefined,
      }),
    ),
  },
  { description: "A change in the object's data leak prevention status." },
)

export const EditSchema = t.Object(
  {},
  { description: 'An empty message indicating an object was edited.' },
)

export const MoveSchema = t.Object(
  {
    addedParents: t.Optional(
      t.Array(TargetReferenceSchema, { description: 'The added parent object(s).' }),
    ),
    removedParents: t.Optional(
      t.Array(TargetReferenceSchema, { description: 'The removed parent object(s).' }),
    ),
  },
  { description: 'An object was moved.' },
)

export const AnyoneSchema = t.Object(
  {},
  { description: 'Represents any user (including a logged out user).' },
)

export const DomainSchema = t.Object(
  {
    legacyId: t.Optional(
      t.String({ description: 'An opaque string used to identify this domain.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the domain, e.g. `google.com`.' })),
  },
  { description: 'Information about a domain.' },
)

export const GroupSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'The email address of the group.' })),
    title: t.Optional(t.String({ description: 'The title of the group.' })),
  },
  { description: 'Information about a group.' },
)

export const PermissionSchema = t.Object(
  {
    allowDiscovery: t.Optional(
      t.Boolean({
        description:
          'If true, the item can be discovered (e.g. in the user\'s "Shared with me" collection) without needing a link to the item.',
      }),
    ),
    anyone: t.Optional(AnyoneSchema),
    domain: t.Optional(DomainSchema),
    group: t.Optional(GroupSchema),
    role: t.Optional(
      t.UnionEnum(
        [
          'ROLE_UNSPECIFIED',
          'OWNER',
          'ORGANIZER',
          'FILE_ORGANIZER',
          'EDITOR',
          'COMMENTER',
          'VIEWER',
          'PUBLISHED_VIEWER',
        ],
        {
          description:
            "Indicates the [Google Drive permissions role](https://developers.google.com/drive/web/manage-sharing#roles). The role determines a user's ability to read, write, and comment on items.",
          default: undefined,
        },
      ),
    ),
    user: t.Optional(UserSchema),
  },
  { description: 'The permission setting of an object.' },
)

export const PermissionChangeSchema = t.Object(
  {
    addedPermissions: t.Optional(
      t.Array(PermissionSchema, { description: 'The set of permissions added by this change.' }),
    ),
    removedPermissions: t.Optional(
      t.Array(PermissionSchema, { description: 'The set of permissions removed by this change.' }),
    ),
  },
  { description: 'A change of the permission setting on an item.' },
)

export const ApplicationReferenceSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['UNSPECIFIED_REFERENCE_TYPE', 'LINK', 'DISCUSS'], {
        description: 'The reference type corresponding to this event.',
        default: undefined,
      }),
    ),
  },
  { description: 'Activity in applications other than Drive.' },
)

export const RenameSchema = t.Object(
  {
    newTitle: t.Optional(t.String({ description: 'The new title of the drive object.' })),
    oldTitle: t.Optional(t.String({ description: 'The previous title of the drive object.' })),
  },
  { description: 'An object was renamed.' },
)

export const RestoreSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'UNTRASH'], {
        description: 'The type of restore action taken.',
        default: undefined,
      }),
    ),
  },
  { description: 'A deleted object was restored.' },
)

export const RestrictionChangeSchema = t.Object(
  {
    feature: t.Optional(
      t.UnionEnum(
        [
          'FEATURE_UNSPECIFIED',
          'SHARING_OUTSIDE_DOMAIN',
          'DIRECT_SHARING',
          'ITEM_DUPLICATION',
          'DRIVE_FILE_STREAM',
          'FILE_ORGANIZER_CAN_SHARE_FOLDERS',
        ],
        {
          description: 'The feature which had a change in restriction policy.',
          default: undefined,
        },
      ),
    ),
    newRestriction: t.Optional(
      t.UnionEnum(['RESTRICTION_UNSPECIFIED', 'UNRESTRICTED', 'FULLY_RESTRICTED'], {
        description: 'The restriction in place after the change.',
        default: undefined,
      }),
    ),
  },
  { description: 'Information about restriction policy changes to a feature.' },
)

export const SettingsChangeSchema = t.Object(
  {
    restrictionChanges: t.Optional(
      t.Array(RestrictionChangeSchema, { description: 'The set of changes made to restrictions.' }),
    ),
  },
  { description: 'Information about settings changes.' },
)

export const ActionDetailSchema = t.Object(
  {
    appliedLabelChange: t.Optional(AppliedLabelChangeSchema),
    comment: t.Optional(CommentSchema),
    create: t.Optional(CreateSchema),
    delete: t.Optional(DeleteSchema),
    dlpChange: t.Optional(DataLeakPreventionChangeSchema),
    edit: t.Optional(EditSchema),
    move: t.Optional(MoveSchema),
    permissionChange: t.Optional(PermissionChangeSchema),
    reference: t.Optional(ApplicationReferenceSchema),
    rename: t.Optional(RenameSchema),
    restore: t.Optional(RestoreSchema),
    settingsChange: t.Optional(SettingsChangeSchema),
  },
  { description: 'Data describing the type and additional information of an action.' },
)

export const OwnerSchema = t.Object(
  {
    domain: t.Optional(DomainSchema),
    drive: t.Optional(DriveReferenceSchema),
    teamDrive: t.Optional(TeamDriveReferenceSchema),
    user: t.Optional(UserSchema),
  },
  { description: 'Information about the owner of a Drive item.' },
)

export const DriveItemSchema = t.Object(
  {
    driveFile: t.Optional(DriveFileSchema),
    driveFolder: t.Optional(DriveFolderSchema),
    file: t.Optional(FileSchema),
    folder: t.Optional(FolderSchema),
    mimeType: t.Optional(
      t.String({
        description:
          'The MIME type of the Drive item. See https://developers.google.com/drive/v3/web/mime-types.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The target Drive item. The format is `items/ITEM_ID`.' }),
    ),
    owner: t.Optional(OwnerSchema),
    title: t.Optional(t.String({ description: 'The title of the Drive item.' })),
  },
  { description: 'A Drive item, such as a file or folder.' },
)

export const DriveSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name of the shared drive. The format is `COLLECTION_ID/DRIVE_ID`. Clients should not assume a specific collection ID for this resource name.',
      }),
    ),
    root: t.Optional(DriveItemSchema),
    title: t.Optional(t.String({ description: 'The title of the shared drive.' })),
  },
  { description: 'Information about a shared drive.' },
)

export const FileCommentSchema = t.Object(
  {
    legacyCommentId: t.Optional(
      t.String({
        description:
          'The comment in the discussion thread. This identifier is an opaque string compatible with the Drive API; see https://developers.google.com/drive/v3/reference/comments/get',
      }),
    ),
    legacyDiscussionId: t.Optional(
      t.String({
        description:
          'The discussion thread to which the comment was added. This identifier is an opaque string compatible with the Drive API and references the first comment in a discussion; see https://developers.google.com/drive/v3/reference/comments/get',
      }),
    ),
    linkToDiscussion: t.Optional(
      t.String({
        description:
          'The link to the discussion thread containing this comment, for example, `https://docs.google.com/DOCUMENT_ID/edit?disco=THREAD_ID`.',
      }),
    ),
    parent: t.Optional(DriveItemSchema),
  },
  { description: 'A comment on a file.' },
)

export const TeamDriveSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'This field is deprecated; please see `Drive.name` instead.' }),
    ),
    root: t.Optional(DriveItemSchema),
    title: t.Optional(
      t.String({ description: 'This field is deprecated; please see `Drive.title` instead.' }),
    ),
  },
  { description: 'This item is deprecated; please see `Drive` instead.' },
)

export const TargetSchema = t.Object(
  {
    drive: t.Optional(DriveSchema),
    driveItem: t.Optional(DriveItemSchema),
    fileComment: t.Optional(FileCommentSchema),
    teamDrive: t.Optional(TeamDriveSchema),
  },
  {
    description:
      'Information about the target of activity. For more information on how activity history is shared with users, see [Activity history visibility](https://developers.google.com/drive/activity/v2#activityhistory).',
  },
)

export const TimeRangeSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'The end of the time range.' })),
    startTime: t.Optional(t.String({ description: 'The start of the time range.' })),
  },
  { description: 'Information about time ranges.' },
)

export const ActionSchema = t.Object(
  {
    actor: t.Optional(ActorSchema),
    detail: t.Optional(ActionDetailSchema),
    target: t.Optional(TargetSchema),
    timeRange: t.Optional(TimeRangeSchema),
    timestamp: t.Optional(t.String({ description: 'The action occurred at this specific time.' })),
  },
  { description: 'Information about the action.' },
)

export const LegacySchema = t.Object(
  {},
  {
    description:
      'A strategy that consolidates activities using the grouping rules from the legacy V1 Activity API. Similar actions occurring within a window of time can be grouped across multiple targets (such as moving a set of files at once) or multiple actors (such as several users editing the same item). Grouping rules for this strategy are specific to each type of action.',
  },
)

export const NoConsolidationSchema = t.Object(
  {},
  { description: 'A strategy that does no consolidation of individual activities.' },
)

export const ConsolidationStrategySchema = t.Object(
  { legacy: t.Optional(LegacySchema), none: t.Optional(NoConsolidationSchema) },
  {
    description:
      'How the individual activities are consolidated. If a set of activities is related they can be consolidated into one combined activity, such as one actor performing the same action on multiple targets, or multiple actors performing the same action on a single target. The strategy defines the rules for which activities are related.',
  },
)

export const DriveActivitySchema = t.Object(
  {
    actions: t.Optional(
      t.Array(ActionSchema, { description: 'Details on all actions in this activity.' }),
    ),
    actors: t.Optional(
      t.Array(ActorSchema, { description: 'All actor(s) responsible for the activity.' }),
    ),
    primaryActionDetail: t.Optional(ActionDetailSchema),
    targets: t.Optional(
      t.Array(TargetSchema, {
        description:
          'All Google Drive objects this activity is about (e.g. file, folder, drive). This represents the state of the target immediately after the actions occurred.',
      }),
    ),
    timeRange: t.Optional(TimeRangeSchema),
    timestamp: t.Optional(
      t.String({ description: 'The activity occurred at this specific time.' }),
    ),
  },
  {
    description:
      'A single Drive activity comprising one or more Actions by one or more Actors on one or more Targets. Some Action groupings occur spontaneously, such as moving an item into a shared folder triggering a permission change. Other groupings of related Actions, such as multiple Actors editing one item or moving multiple files into a new folder, are controlled by the selection of a ConsolidationStrategy in the QueryDriveActivityRequest.',
  },
)

export const QueryDriveActivityRequestSchema = t.Object(
  {
    ancestorName: t.Optional(
      t.String({
        description:
          'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
      }),
    ),
    consolidationStrategy: t.Optional(ConsolidationStrategySchema),
    filter: t.Optional(
      t.String({
        description:
          'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
      }),
    ),
    itemName: t.Optional(
      t.String({
        description: 'Return activities for this Drive item. The format is `items/ITEM_ID`.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
      }),
    ),
  },
  { description: 'The request message for querying Drive activity.' },
)

export const QueryDriveActivityResponseSchema = t.Object(
  {
    activities: t.Optional(
      t.Array(DriveActivitySchema, { description: 'List of activity requested.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Response message for querying Drive activity.' },
)
