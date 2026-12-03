import { t } from 'elysia'

export const IndividualStudentsOptionsSchema = t.Object(
  {
    studentIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Identifiers for the students that have access to the coursework/announcement.',
      }),
    ),
  },
  {
    description:
      'Assignee details about a coursework/announcement. This field is set if and only if `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
  },
)

export const DriveFileSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({ description: 'URL that can be used to access the Drive item. Read-only.' }),
    ),
    id: t.Optional(t.String({ description: 'Drive API resource ID.' })),
    thumbnailUrl: t.Optional(
      t.String({ description: 'URL of a thumbnail image of the Drive item. Read-only.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the Drive item. Read-only.' })),
  },
  { description: 'Representation of a Google Drive file.' },
)

export const SharedDriveFileSchema = t.Object(
  {
    driveFile: t.Optional(DriveFileSchema),
    shareMode: t.Optional(
      t.UnionEnum(['UNKNOWN_SHARE_MODE', 'VIEW', 'EDIT', 'STUDENT_COPY'], {
        description: 'Mechanism by which students access the Drive item.',
        default: undefined,
      }),
    ),
  },
  { description: 'Drive file that is used as material for course work.' },
)

export const FormSchema = t.Object(
  {
    formUrl: t.Optional(t.String({ description: 'URL of the form.' })),
    responseUrl: t.Optional(
      t.String({
        description:
          'URL of the form responses document. Only set if responses have been recorded and only when the requesting user is an editor of the form. Read-only.',
      }),
    ),
    thumbnailUrl: t.Optional(
      t.String({ description: 'URL of a thumbnail image of the Form. Read-only.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the Form. Read-only.' })),
  },
  { description: 'Google Forms item.' },
)

export const LinkSchema = t.Object(
  {
    thumbnailUrl: t.Optional(
      t.String({ description: 'URL of a thumbnail image of the target URL. Read-only.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the target of the URL. Read-only.' })),
    url: t.Optional(
      t.String({
        description:
          'URL to link to. This must be a valid UTF-8 string containing between 1 and 2024 characters.',
      }),
    ),
  },
  { description: 'URL item.' },
)

export const YouTubeVideoSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({ description: 'URL that can be used to view the YouTube video. Read-only.' }),
    ),
    id: t.Optional(t.String({ description: 'YouTube API resource ID.' })),
    thumbnailUrl: t.Optional(
      t.String({ description: 'URL of a thumbnail image of the YouTube video. Read-only.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the YouTube video. Read-only.' })),
  },
  { description: 'YouTube video item.' },
)

export const MaterialSchema = t.Object(
  {
    driveFile: t.Optional(SharedDriveFileSchema),
    form: t.Optional(FormSchema),
    link: t.Optional(LinkSchema),
    youtubeVideo: t.Optional(YouTubeVideoSchema),
  },
  {
    description:
      'Material attached to course work. When creating attachments, setting the `form` field is not supported.',
  },
)

export const AnnouncementSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({
        description:
          'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      }),
    ),
    assigneeMode: t.Optional(
      t.UnionEnum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'], {
        description:
          'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
        default: undefined,
      }),
    ),
    courseId: t.Optional(t.String({ description: 'Identifier of the course. Read-only.' })),
    creationTime: t.Optional(
      t.String({ description: 'Timestamp when this announcement was created. Read-only.' }),
    ),
    creatorUserId: t.Optional(
      t.String({
        description: 'Identifier for the user that created the announcement. Read-only.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
      }),
    ),
    individualStudentsOptions: t.Optional(IndividualStudentsOptionsSchema),
    materials: t.Optional(
      t.Array(MaterialSchema, {
        description:
          'Additional materials. Announcements must have no more than 20 material items.',
      }),
    ),
    scheduledTime: t.Optional(
      t.String({
        description: 'Optional timestamp when this announcement is scheduled to be published.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'], {
        description: 'Status of this announcement. If unspecified, the default state is `DRAFT`.',
        default: undefined,
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'Timestamp of the most recent change to this announcement. Read-only.',
      }),
    ),
  },
  { description: 'Announcement created by a teacher for students of the course' },
)

export const DriveFolderSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({ description: 'URL that can be used to access the Drive folder. Read-only.' }),
    ),
    id: t.Optional(t.String({ description: 'Drive API resource ID.' })),
    title: t.Optional(t.String({ description: 'Title of the Drive folder. Read-only.' })),
  },
  { description: 'Representation of a Google Drive folder.' },
)

export const AssignmentSchema = t.Object(
  { studentWorkFolder: t.Optional(DriveFolderSchema) },
  { description: 'Additional details for assignments.' },
)

export const AttachmentSchema = t.Object(
  {
    driveFile: t.Optional(DriveFileSchema),
    form: t.Optional(FormSchema),
    link: t.Optional(LinkSchema),
    youTubeVideo: t.Optional(YouTubeVideoSchema),
  },
  {
    description:
      'Attachment added to student assignment work. When creating attachments, setting the `form` field is not supported.',
  },
)

export const AssignmentSubmissionSchema = t.Object(
  {
    attachments: t.Optional(
      t.Array(AttachmentSchema, {
        description:
          'Attachments added by the student. Drive files that correspond to materials with a share mode of STUDENT_COPY may not exist yet if the student has not accessed the assignment in Classroom. Some attachment metadata is only populated if the requesting user has permission to access it. Identifier and alternate_link fields are always available, but others (for example, title) may not be.',
      }),
    ),
  },
  { description: 'Student work for an assignment.' },
)

export const CloudPubsubTopicSchema = t.Object(
  {
    topicName: t.Optional(
      t.String({
        description:
          'The `name` field of a Cloud Pub/Sub [Topic](https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
      }),
    ),
  },
  {
    description:
      'A reference to a Cloud Pub/Sub topic. To register for notifications, the owner of the topic must grant `classroom-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
  },
)

export const CourseMaterialSchema = t.Object(
  {
    driveFile: t.Optional(DriveFileSchema),
    form: t.Optional(FormSchema),
    link: t.Optional(LinkSchema),
    youTubeVideo: t.Optional(YouTubeVideoSchema),
  },
  { description: 'A material attached to a course as part of a material set.' },
)

export const CourseMaterialSetSchema = t.Object(
  {
    materials: t.Optional(
      t.Array(CourseMaterialSchema, { description: 'Materials attached to this set.' }),
    ),
    title: t.Optional(t.String({ description: 'Title for this set.' })),
  },
  {
    description:
      'A set of materials that appears on the "About" page of the course. These materials might include a syllabus, schedule, or other background information relating to the course as a whole.',
  },
)

export const GradeCategorySchema = t.Object(
  {
    defaultGradeDenominator: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Default value of denominator. Only applicable when grade calculation type is TOTAL_POINTS.',
      }),
    ),
    id: t.Optional(t.String({ description: 'ID of the grade category.' })),
    name: t.Optional(t.String({ description: 'Name of the grade category.' })),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The weight of the category average as part of overall average. A weight of 12.34% is represented as 123400 (100% is 1,000,000). The last two digits should always be zero since we use two decimal precision. Only applicable when grade calculation type is WEIGHTED_CATEGORIES.',
      }),
    ),
  },
  {
    description:
      'Details for a grade category in a course. Coursework may have zero or one grade category, and the category may be used in computing the overall grade. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
  },
)

export const GradebookSettingsSchema = t.Object(
  {
    calculationType: t.Optional(
      t.UnionEnum(['CALCULATION_TYPE_UNSPECIFIED', 'TOTAL_POINTS', 'WEIGHTED_CATEGORIES'], {
        description: 'Indicates how the overall grade is calculated.',
        default: undefined,
      }),
    ),
    displaySetting: t.Optional(
      t.UnionEnum(
        [
          'DISPLAY_SETTING_UNSPECIFIED',
          'SHOW_OVERALL_GRADE',
          'HIDE_OVERALL_GRADE',
          'SHOW_TEACHERS_ONLY',
        ],
        { description: 'Indicates who can see the overall grade..', default: undefined },
      ),
    ),
    gradeCategories: t.Optional(
      t.Array(GradeCategorySchema, {
        description: 'Grade categories that are available for coursework in the course.',
      }),
    ),
  },
  {
    description:
      'The gradebook settings for a course. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
  },
)

export const CourseSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({ description: 'Absolute link to this course in the Classroom web UI. Read-only.' }),
    ),
    calendarId: t.Optional(
      t.String({
        description:
          'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
      }),
    ),
    courseGroupEmail: t.Optional(
      t.String({
        description:
          'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
      }),
    ),
    courseMaterialSets: t.Optional(
      t.Array(CourseMaterialSetSchema, {
        description: 'Sets of materials that appear on the "about" page of this course. Read-only.',
        deprecated: true,
      }),
    ),
    courseState: t.Optional(
      t.UnionEnum(
        ['COURSE_STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PROVISIONED', 'DECLINED', 'SUSPENDED'],
        {
          description: 'State of the course. If unspecified, the default state is `PROVISIONED`.',
          default: undefined,
        },
      ),
    ),
    creationTime: t.Optional(
      t.String({
        description:
          'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
      }),
    ),
    descriptionHeading: t.Optional(
      t.String({
        description:
          'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
      }),
    ),
    enrollmentCode: t.Optional(
      t.String({
        description:
          'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
      }),
    ),
    gradebookSettings: t.Optional(GradebookSettingsSchema),
    guardiansEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether or not guardian notifications are enabled for this course. Read-only.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
      }),
    ),
    ownerId: t.Optional(
      t.String({
        description:
          'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
      }),
    ),
    room: t.Optional(
      t.String({
        description:
          'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
      }),
    ),
    section: t.Optional(
      t.String({
        description:
          'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
      }),
    ),
    teacherFolder: t.Optional(DriveFolderSchema),
    teacherGroupEmail: t.Optional(
      t.String({
        description:
          'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description:
          'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
      }),
    ),
  },
  { description: 'A Course in Classroom.' },
)

export const CourseAliasSchema = t.Object(
  {
    alias: t.Optional(
      t.String({
        description:
          'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
      }),
    ),
  },
  {
    description:
      "Alternative identifier for a course. An alias uniquely identifies a course. It must be unique within one of the following scopes: * domain: A domain-scoped alias is visible to all users within the alias creator's domain and can be created only by a domain admin. A domain-scoped alias is often used when a course has an identifier external to Classroom. * project: A project-scoped alias is visible to any request from an application using the Developer Console project ID that created the alias and can be created by any project. A project-scoped alias is often used when an application has alternative identifiers. A random value can also be used to avoid duplicate courses in the event of transmission failures, as retrying a request will return `ALREADY_EXISTS` if a previous one has succeeded.",
  },
)

export const CourseRosterChangesInfoSchema = t.Object(
  {
    courseId: t.Optional(
      t.String({
        description: 'The `course_id` of the course to subscribe to roster changes for.',
      }),
    ),
  },
  { description: 'Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`.' },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const MultipleChoiceQuestionSchema = t.Object(
  { choices: t.Optional(t.Array(t.String(), { description: 'Possible choices.' })) },
  { description: 'Additional details for multiple-choice questions.' },
)

export const CourseWorkSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({
        description:
          'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      }),
    ),
    assigneeMode: t.Optional(
      t.UnionEnum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'], {
        description:
          'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
        default: undefined,
      }),
    ),
    assignment: t.Optional(AssignmentSchema),
    associatedWithDeveloper: t.Optional(
      t.Boolean({
        description:
          'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
      }),
    ),
    courseId: t.Optional(t.String({ description: 'Identifier of the course. Read-only.' })),
    creationTime: t.Optional(
      t.String({ description: 'Timestamp when this course work was created. Read-only.' }),
    ),
    creatorUserId: t.Optional(
      t.String({ description: 'Identifier for the user that created the coursework. Read-only.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
      }),
    ),
    dueDate: t.Optional(DateSchema),
    dueTime: t.Optional(TimeOfDaySchema),
    gradeCategory: t.Optional(GradeCategorySchema),
    id: t.Optional(
      t.String({
        description:
          'Classroom-assigned identifier of this course work, unique per course. Read-only.',
      }),
    ),
    individualStudentsOptions: t.Optional(IndividualStudentsOptionsSchema),
    materials: t.Optional(
      t.Array(MaterialSchema, {
        description: 'Additional materials. CourseWork must have no more than 20 material items.',
      }),
    ),
    maxPoints: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
      }),
    ),
    multipleChoiceQuestion: t.Optional(MultipleChoiceQuestionSchema),
    scheduledTime: t.Optional(
      t.String({
        description: 'Optional timestamp when this course work is scheduled to be published.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'], {
        description: 'Status of this course work. If unspecified, the default state is `DRAFT`.',
        default: undefined,
      }),
    ),
    submissionModificationMode: t.Optional(
      t.UnionEnum(
        ['SUBMISSION_MODIFICATION_MODE_UNSPECIFIED', 'MODIFIABLE_UNTIL_TURNED_IN', 'MODIFIABLE'],
        {
          description:
            'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
          default: undefined,
        },
      ),
    ),
    title: t.Optional(
      t.String({
        description:
          'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
      }),
    ),
    topicId: t.Optional(
      t.String({
        description:
          'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'Timestamp of the most recent change to this course work. Read-only.',
      }),
    ),
    workType: t.Optional(
      t.UnionEnum(
        [
          'COURSE_WORK_TYPE_UNSPECIFIED',
          'ASSIGNMENT',
          'SHORT_ANSWER_QUESTION',
          'MULTIPLE_CHOICE_QUESTION',
        ],
        {
          description:
            'Type of this course work. The type is set when the course work is created and cannot be changed.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Course work created by a teacher for students of the course.' },
)

export const CourseWorkChangesInfoSchema = t.Object(
  {
    courseId: t.Optional(
      t.String({ description: 'The `course_id` of the course to subscribe to work changes for.' }),
    ),
  },
  { description: 'Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`.' },
)

export const CourseWorkMaterialSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({
        description:
          'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      }),
    ),
    assigneeMode: t.Optional(
      t.UnionEnum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'], {
        description:
          'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
        default: undefined,
      }),
    ),
    courseId: t.Optional(t.String({ description: 'Identifier of the course. Read-only.' })),
    creationTime: t.Optional(
      t.String({ description: 'Timestamp when this course work material was created. Read-only.' }),
    ),
    creatorUserId: t.Optional(
      t.String({
        description: 'Identifier for the user that created the course work material. Read-only.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
      }),
    ),
    individualStudentsOptions: t.Optional(IndividualStudentsOptionsSchema),
    materials: t.Optional(
      t.Array(MaterialSchema, {
        description:
          'Additional materials. A course work material must have no more than 20 material items.',
      }),
    ),
    scheduledTime: t.Optional(
      t.String({
        description:
          'Optional timestamp when this course work material is scheduled to be published.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'], {
        description:
          'Status of this course work material. If unspecified, the default state is `DRAFT`.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
      }),
    ),
    topicId: t.Optional(
      t.String({
        description:
          'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'Timestamp of the most recent change to this course work material. Read-only.',
      }),
    ),
  },
  { description: 'Course work material created by a teacher for students of the course' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FeedSchema = t.Object(
  {
    courseRosterChangesInfo: t.Optional(CourseRosterChangesInfoSchema),
    courseWorkChangesInfo: t.Optional(CourseWorkChangesInfoSchema),
    feedType: t.Optional(
      t.UnionEnum(
        [
          'FEED_TYPE_UNSPECIFIED',
          'DOMAIN_ROSTER_CHANGES',
          'COURSE_ROSTER_CHANGES',
          'COURSE_WORK_CHANGES',
        ],
        { description: 'The type of feed.', default: undefined },
      ),
    ),
  },
  {
    description:
      'A class of notifications that an application can register to receive. For example: "all roster changes for a domain".',
  },
)

export const GlobalPermissionSchema = t.Object(
  {
    permission: t.Optional(
      t.UnionEnum(['PERMISSION_UNSPECIFIED', 'CREATE_COURSE'], {
        description: 'Permission value.',
        default: undefined,
      }),
    ),
  },
  { description: 'Global user permission description.' },
)

export const GradeHistorySchema = t.Object(
  {
    actorUserId: t.Optional(t.String({ description: 'The teacher who made the grade change.' })),
    gradeChangeType: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_GRADE_CHANGE_TYPE',
          'DRAFT_GRADE_POINTS_EARNED_CHANGE',
          'ASSIGNED_GRADE_POINTS_EARNED_CHANGE',
          'MAX_POINTS_CHANGE',
        ],
        {
          description: 'The type of grade change at this time in the submission grade history.',
          default: undefined,
        },
      ),
    ),
    gradeTimestamp: t.Optional(
      t.String({ description: 'When the grade of the submission was changed.' }),
    ),
    maxPoints: t.Optional(
      t.Number({
        format: 'double',
        description: 'The denominator of the grade at this time in the submission grade history.',
      }),
    ),
    pointsEarned: t.Optional(
      t.Number({
        format: 'double',
        description: 'The numerator of the grade at this time in the submission grade history.',
      }),
    ),
  },
  { description: 'The history of each grade on this submission.' },
)

export const NameSchema = t.Object(
  {
    familyName: t.Optional(t.String({ description: "The user's last name. Read-only." })),
    fullName: t.Optional(
      t.String({
        description:
          "The user's full name formed by concatenating the first and last name values. Read-only.",
      }),
    ),
    givenName: t.Optional(t.String({ description: "The user's first name. Read-only." })),
  },
  { description: "Details of the user's name." },
)

export const UserProfileSchema = t.Object(
  {
    emailAddress: t.Optional(
      t.String({
        description:
          'Email address of the user. Must request `https://www.googleapis.com/auth/classroom.profile.emails` scope for this field to be populated in a response body. Read-only.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Identifier of the user. Read-only.' })),
    name: t.Optional(NameSchema),
    permissions: t.Optional(
      t.Array(GlobalPermissionSchema, {
        description: 'Global permissions of the user. Read-only.',
      }),
    ),
    photoUrl: t.Optional(
      t.String({
        description:
          "URL of user's profile photo. Must request `https://www.googleapis.com/auth/classroom.profile.photos` scope for this field to be populated in a response body. Read-only.",
      }),
    ),
    verifiedTeacher: t.Optional(
      t.Boolean({
        description:
          "Represents whether a Google Workspace for Education user's domain administrator has explicitly verified them as being a teacher. This field is always false if the user is not a member of a Google Workspace for Education domain. Read-only",
      }),
    ),
  },
  { description: 'Global information for a user.' },
)

export const GuardianSchema = t.Object(
  {
    guardianId: t.Optional(t.String({ description: 'Identifier for the guardian.' })),
    guardianProfile: t.Optional(UserProfileSchema),
    invitedEmailAddress: t.Optional(
      t.String({
        description:
          'The email address to which the initial guardian invitation was sent. This field is only visible to domain administrators.',
      }),
    ),
    studentId: t.Optional(
      t.String({
        description: 'Identifier for the student to whom the guardian relationship applies.',
      }),
    ),
  },
  {
    description:
      "Association between a student and a guardian of that student. The guardian may receive information about the student's course work.",
  },
)

export const GuardianInvitationSchema = t.Object(
  {
    creationTime: t.Optional(
      t.String({ description: 'The time that this invitation was created. Read-only.' }),
    ),
    invitationId: t.Optional(
      t.String({ description: 'Unique identifier for this invitation. Read-only.' }),
    ),
    invitedEmailAddress: t.Optional(
      t.String({
        description:
          'Email address that the invitation was sent to. This field is only visible to domain administrators.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE'], {
        description: 'The state that this invitation is in.',
        default: undefined,
      }),
    ),
    studentId: t.Optional(t.String({ description: 'ID of the student (in standard format)' })),
  },
  {
    description:
      'An invitation to become the guardian of a specified user, sent to a specified email address.',
  },
)

export const InvitationSchema = t.Object(
  {
    courseId: t.Optional(
      t.String({ description: 'Identifier of the course to invite the user to.' }),
    ),
    id: t.Optional(t.String({ description: 'Identifier assigned by Classroom. Read-only.' })),
    role: t.Optional(
      t.UnionEnum(['COURSE_ROLE_UNSPECIFIED', 'STUDENT', 'TEACHER', 'OWNER'], {
        description: 'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.',
        default: undefined,
      }),
    ),
    userId: t.Optional(
      t.String({
        description:
          'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      }),
    ),
  },
  { description: 'An invitation to join a course.' },
)

export const ListAnnouncementsResponseSchema = t.Object(
  {
    announcements: t.Optional(
      t.Array(AnnouncementSchema, { description: 'Announcement items that match the request.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { description: 'Response when listing course work.' },
)

export const ListCourseAliasesResponseSchema = t.Object(
  {
    aliases: t.Optional(t.Array(CourseAliasSchema, { description: 'The course aliases.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { description: 'Response when listing course aliases.' },
)

export const ListCourseWorkMaterialResponseSchema = t.Object(
  {
    courseWorkMaterial: t.Optional(
      t.Array(CourseWorkMaterialSchema, {
        description: 'Course work material items that match the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { description: 'Response when listing course work material.' },
)

export const ListCourseWorkResponseSchema = t.Object(
  {
    courseWork: t.Optional(
      t.Array(CourseWorkSchema, { description: 'Course work items that match the request.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { description: 'Response when listing course work.' },
)

export const ListCoursesResponseSchema = t.Object(
  {
    courses: t.Optional(
      t.Array(CourseSchema, { description: 'Courses that match the list request.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { description: 'Response when listing courses.' },
)

export const ListGuardianInvitationsResponseSchema = t.Object(
  {
    guardianInvitations: t.Optional(
      t.Array(GuardianInvitationSchema, {
        description: 'Guardian invitations that matched the list request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { description: 'Response when listing guardian invitations.' },
)

export const ListGuardiansResponseSchema = t.Object(
  {
    guardians: t.Optional(
      t.Array(GuardianSchema, {
        description:
          'Guardians on this page of results that met the criteria specified in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { description: 'Response when listing guardians.' },
)

export const ListInvitationsResponseSchema = t.Object(
  {
    invitations: t.Optional(
      t.Array(InvitationSchema, { description: 'Invitations that match the list request.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { description: 'Response when listing invitations.' },
)

export const MultipleChoiceSubmissionSchema = t.Object(
  { answer: t.Optional(t.String({ description: "Student's select choice." })) },
  { description: 'Student work for a multiple-choice question.' },
)

export const ShortAnswerSubmissionSchema = t.Object(
  { answer: t.Optional(t.String({ description: 'Student response to a short-answer question.' })) },
  { description: 'Student work for a short answer question.' },
)

export const StateHistorySchema = t.Object(
  {
    actorUserId: t.Optional(
      t.String({ description: 'The teacher or student who made the change.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'CREATED',
          'TURNED_IN',
          'RETURNED',
          'RECLAIMED_BY_STUDENT',
          'STUDENT_EDITED_AFTER_TURN_IN',
        ],
        { description: 'The workflow pipeline stage.', default: undefined },
      ),
    ),
    stateTimestamp: t.Optional(
      t.String({ description: 'When the submission entered this state.' }),
    ),
  },
  { description: 'The history of each state this submission has been in.' },
)

export const SubmissionHistorySchema = t.Object(
  { gradeHistory: t.Optional(GradeHistorySchema), stateHistory: t.Optional(StateHistorySchema) },
  {
    description:
      'The history of the submission. This currently includes state and grade histories.',
  },
)

export const StudentSubmissionSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({
        description: 'Absolute link to the submission in the Classroom web UI. Read-only.',
      }),
    ),
    assignedGrade: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
      }),
    ),
    assignmentSubmission: t.Optional(AssignmentSubmissionSchema),
    associatedWithDeveloper: t.Optional(
      t.Boolean({
        description:
          'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
      }),
    ),
    courseId: t.Optional(t.String({ description: 'Identifier of the course. Read-only.' })),
    courseWorkId: t.Optional(
      t.String({ description: 'Identifier for the course work this corresponds to. Read-only.' }),
    ),
    courseWorkType: t.Optional(
      t.UnionEnum(
        [
          'COURSE_WORK_TYPE_UNSPECIFIED',
          'ASSIGNMENT',
          'SHORT_ANSWER_QUESTION',
          'MULTIPLE_CHOICE_QUESTION',
        ],
        {
          description: 'Type of course work this submission is for. Read-only.',
          default: undefined,
        },
      ),
    ),
    creationTime: t.Optional(
      t.String({
        description:
          'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
      }),
    ),
    draftGrade: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Classroom-assigned Identifier for the student submission. This is unique among submissions for the relevant course work. Read-only.',
      }),
    ),
    late: t.Optional(t.Boolean({ description: 'Whether this submission is late. Read-only.' })),
    multipleChoiceSubmission: t.Optional(MultipleChoiceSubmissionSchema),
    shortAnswerSubmission: t.Optional(ShortAnswerSubmissionSchema),
    state: t.Optional(
      t.UnionEnum(
        [
          'SUBMISSION_STATE_UNSPECIFIED',
          'NEW',
          'CREATED',
          'TURNED_IN',
          'RETURNED',
          'RECLAIMED_BY_STUDENT',
        ],
        { description: 'State of this submission. Read-only.', default: undefined },
      ),
    ),
    submissionHistory: t.Optional(
      t.Array(SubmissionHistorySchema, {
        description:
          'The history of the submission (includes state and grade histories). Read-only.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description:
          'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
      }),
    ),
    userId: t.Optional(
      t.String({ description: 'Identifier for the student that owns this submission. Read-only.' }),
    ),
  },
  {
    description:
      'Student submission for course work. `StudentSubmission` items are generated when a `CourseWork` item is created. Student submissions that have never been accessed (i.e. with `state` = NEW) may not have a creation time or update time.',
  },
)

export const ListStudentSubmissionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
    studentSubmissions: t.Optional(
      t.Array(StudentSubmissionSchema, { description: 'Student work that matches the request.' }),
    ),
  },
  { description: 'Response when listing student submissions.' },
)

export const StudentSchema = t.Object(
  {
    courseId: t.Optional(t.String({ description: 'Identifier of the course. Read-only.' })),
    profile: t.Optional(UserProfileSchema),
    studentWorkFolder: t.Optional(DriveFolderSchema),
    userId: t.Optional(
      t.String({
        description:
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      }),
    ),
  },
  { description: 'Student in a course.' },
)

export const ListStudentsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
    students: t.Optional(
      t.Array(StudentSchema, { description: 'Students who match the list request.' }),
    ),
  },
  { description: 'Response when listing students.' },
)

export const TeacherSchema = t.Object(
  {
    courseId: t.Optional(t.String({ description: 'Identifier of the course. Read-only.' })),
    profile: t.Optional(UserProfileSchema),
    userId: t.Optional(
      t.String({
        description:
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      }),
    ),
  },
  { description: 'Teacher of a course.' },
)

export const ListTeachersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
    teachers: t.Optional(
      t.Array(TeacherSchema, { description: 'Teachers who match the list request.' }),
    ),
  },
  { description: 'Response when listing teachers.' },
)

export const TopicSchema = t.Object(
  {
    courseId: t.Optional(t.String({ description: 'Identifier of the course. Read-only.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
      }),
    ),
    topicId: t.Optional(t.String({ description: 'Unique identifier for the topic. Read-only.' })),
    updateTime: t.Optional(
      t.String({ description: 'The time the topic was last updated by the system. Read-only.' }),
    ),
  },
  { description: 'Topic created by a teacher for the course' },
)

export const ListTopicResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
    topic: t.Optional(t.Array(TopicSchema, { description: 'Topic items that match the request.' })),
  },
  { description: 'Response when listing topics.' },
)

export const ModifyIndividualStudentsOptionsSchema = t.Object(
  {
    addStudentIds: t.Optional(
      t.Array(t.String(), {
        description:
          'IDs of students to be added as having access to this coursework/announcement.',
      }),
    ),
    removeStudentIds: t.Optional(
      t.Array(t.String(), {
        description:
          'IDs of students to be removed from having access to this coursework/announcement.',
      }),
    ),
  },
  {
    description:
      'Contains fields to add or remove students from a course work or announcement where the `assigneeMode` is set to `INDIVIDUAL_STUDENTS`.',
  },
)

export const ModifyAnnouncementAssigneesRequestSchema = t.Object(
  {
    assigneeMode: t.Optional(
      t.UnionEnum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'], {
        description:
          'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
        default: undefined,
      }),
    ),
    modifyIndividualStudentsOptions: t.Optional(ModifyIndividualStudentsOptionsSchema),
  },
  { description: 'Request to modify assignee mode and options of an announcement.' },
)

export const ModifyAttachmentsRequestSchema = t.Object(
  {
    addAttachments: t.Optional(
      t.Array(AttachmentSchema, {
        description:
          'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
      }),
    ),
  },
  { description: 'Request to modify the attachments of a student submission.' },
)

export const ModifyCourseWorkAssigneesRequestSchema = t.Object(
  {
    assigneeMode: t.Optional(
      t.UnionEnum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'], {
        description:
          'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
        default: undefined,
      }),
    ),
    modifyIndividualStudentsOptions: t.Optional(ModifyIndividualStudentsOptionsSchema),
  },
  { description: 'Request to modify assignee mode and options of a coursework.' },
)

export const ReclaimStudentSubmissionRequestSchema = t.Object(
  {},
  { description: 'Request to reclaim a student submission.' },
)

export const RegistrationSchema = t.Object(
  {
    cloudPubsubTopic: t.Optional(CloudPubsubTopicSchema),
    expiryTime: t.Optional(
      t.String({
        description:
          'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
      }),
    ),
    feed: t.Optional(FeedSchema),
    registrationId: t.Optional(
      t.String({
        description: 'A server-generated unique identifier for this `Registration`. Read-only.',
      }),
    ),
  },
  {
    description:
      'An instruction to Classroom to send notifications from the `feed` to the provided destination.',
  },
)

export const ReturnStudentSubmissionRequestSchema = t.Object(
  {},
  { description: 'Request to return a student submission.' },
)

export const TurnInStudentSubmissionRequestSchema = t.Object(
  {},
  { description: 'Request to turn in a student submission.' },
)
