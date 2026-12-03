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

export const IndividualStudentsOptionsSchema = Type.Object(
  {
    studentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifiers for the students that have access to the coursework/announcement.',
      }),
    ),
  },
  {
    ref: 'IndividualStudentsOptions',
    description:
      'Assignee details about a coursework/announcement. This field is set if and only if `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
  },
)

export type IndividualStudentsOptions = Static<typeof IndividualStudentsOptionsSchema>

export const DriveFileSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({ description: 'URL that can be used to access the Drive item. Read-only.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Drive API resource ID.' })),
    thumbnailUrl: Type.Optional(
      Type.String({ description: 'URL of a thumbnail image of the Drive item. Read-only.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the Drive item. Read-only.' })),
  },
  { ref: 'DriveFile', description: 'Representation of a Google Drive file.' },
)

export type DriveFile = Static<typeof DriveFileSchema>

export const SharedDriveFileSchema = Type.Object(
  {
    driveFile: Type.Optional(DriveFileSchema),
    shareMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_SHARE_MODE'),
          Type.Literal('VIEW'),
          Type.Literal('EDIT'),
          Type.Literal('STUDENT_COPY'),
        ],
        { description: 'Mechanism by which students access the Drive item.' },
      ),
    ),
  },
  { ref: 'SharedDriveFile', description: 'Drive file that is used as material for course work.' },
)

export type SharedDriveFile = Static<typeof SharedDriveFileSchema>

export const FormSchema = Type.Object(
  {
    formUrl: Type.Optional(Type.String({ description: 'URL of the form.' })),
    responseUrl: Type.Optional(
      Type.String({
        description:
          'URL of the form responses document. Only set if responses have been recorded and only when the requesting user is an editor of the form. Read-only.',
      }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({ description: 'URL of a thumbnail image of the Form. Read-only.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the Form. Read-only.' })),
  },
  { ref: 'Form', description: 'Google Forms item.' },
)

export type Form = Static<typeof FormSchema>

export const LinkSchema = Type.Object(
  {
    thumbnailUrl: Type.Optional(
      Type.String({ description: 'URL of a thumbnail image of the target URL. Read-only.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title of the target of the URL. Read-only.' }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'URL to link to. This must be a valid UTF-8 string containing between 1 and 2024 characters.',
      }),
    ),
  },
  { ref: 'Link', description: 'URL item.' },
)

export type Link = Static<typeof LinkSchema>

export const YouTubeVideoSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({ description: 'URL that can be used to view the YouTube video. Read-only.' }),
    ),
    id: Type.Optional(Type.String({ description: 'YouTube API resource ID.' })),
    thumbnailUrl: Type.Optional(
      Type.String({ description: 'URL of a thumbnail image of the YouTube video. Read-only.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the YouTube video. Read-only.' })),
  },
  { ref: 'YouTubeVideo', description: 'YouTube video item.' },
)

export type YouTubeVideo = Static<typeof YouTubeVideoSchema>

export const MaterialSchema = Type.Object(
  {
    driveFile: Type.Optional(SharedDriveFileSchema),
    form: Type.Optional(FormSchema),
    link: Type.Optional(LinkSchema),
    youtubeVideo: Type.Optional(YouTubeVideoSchema),
  },
  {
    ref: 'Material',
    description:
      'Material attached to course work. When creating attachments, setting the `form` field is not supported.',
  },
)

export type Material = Static<typeof MaterialSchema>

export const AnnouncementSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({
        description:
          'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      }),
    ),
    assigneeMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSIGNEE_MODE_UNSPECIFIED'),
          Type.Literal('ALL_STUDENTS'),
          Type.Literal('INDIVIDUAL_STUDENTS'),
        ],
        {
          description:
            'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
        },
      ),
    ),
    courseId: Type.Optional(Type.String({ description: 'Identifier of the course. Read-only.' })),
    creationTime: Type.Optional(
      Type.String({ description: 'Timestamp when this announcement was created. Read-only.' }),
    ),
    creatorUserId: Type.Optional(
      Type.String({
        description: 'Identifier for the user that created the announcement. Read-only.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
      }),
    ),
    individualStudentsOptions: Type.Optional(IndividualStudentsOptionsSchema),
    materials: Type.Optional(
      Type.Array(MaterialSchema, {
        description:
          'Additional materials. Announcements must have no more than 20 material items.',
      }),
    ),
    scheduledTime: Type.Optional(
      Type.String({
        description: 'Optional timestamp when this announcement is scheduled to be published.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNOUNCEMENT_STATE_UNSPECIFIED'),
          Type.Literal('PUBLISHED'),
          Type.Literal('DRAFT'),
          Type.Literal('DELETED'),
        ],
        {
          description: 'Status of this announcement. If unspecified, the default state is `DRAFT`.',
        },
      ),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Timestamp of the most recent change to this announcement. Read-only.',
      }),
    ),
  },
  {
    ref: 'Announcement',
    description: 'Announcement created by a teacher for students of the course',
  },
)

export type Announcement = Static<typeof AnnouncementSchema>

export const DriveFolderSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({ description: 'URL that can be used to access the Drive folder. Read-only.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Drive API resource ID.' })),
    title: Type.Optional(Type.String({ description: 'Title of the Drive folder. Read-only.' })),
  },
  { ref: 'DriveFolder', description: 'Representation of a Google Drive folder.' },
)

export type DriveFolder = Static<typeof DriveFolderSchema>

export const AssignmentSchema = Type.Object(
  { studentWorkFolder: Type.Optional(DriveFolderSchema) },
  { ref: 'Assignment', description: 'Additional details for assignments.' },
)

export type Assignment = Static<typeof AssignmentSchema>

export const AttachmentSchema = Type.Object(
  {
    driveFile: Type.Optional(DriveFileSchema),
    form: Type.Optional(FormSchema),
    link: Type.Optional(LinkSchema),
    youTubeVideo: Type.Optional(YouTubeVideoSchema),
  },
  {
    ref: 'Attachment',
    description:
      'Attachment added to student assignment work. When creating attachments, setting the `form` field is not supported.',
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AssignmentSubmissionSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Array(AttachmentSchema, {
        description:
          'Attachments added by the student. Drive files that correspond to materials with a share mode of STUDENT_COPY may not exist yet if the student has not accessed the assignment in Classroom. Some attachment metadata is only populated if the requesting user has permission to access it. Identifier and alternate_link fields are always available, but others (for example, title) may not be.',
      }),
    ),
  },
  { ref: 'AssignmentSubmission', description: 'Student work for an assignment.' },
)

export type AssignmentSubmission = Static<typeof AssignmentSubmissionSchema>

export const CloudPubsubTopicSchema = Type.Object(
  {
    topicName: Type.Optional(
      Type.String({
        description:
          'The `name` field of a Cloud Pub/Sub [Topic](https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
      }),
    ),
  },
  {
    ref: 'CloudPubsubTopic',
    description:
      'A reference to a Cloud Pub/Sub topic. To register for notifications, the owner of the topic must grant `classroom-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
  },
)

export type CloudPubsubTopic = Static<typeof CloudPubsubTopicSchema>

export const CourseMaterialSchema = Type.Object(
  {
    driveFile: Type.Optional(DriveFileSchema),
    form: Type.Optional(FormSchema),
    link: Type.Optional(LinkSchema),
    youTubeVideo: Type.Optional(YouTubeVideoSchema),
  },
  {
    ref: 'CourseMaterial',
    description: 'A material attached to a course as part of a material set.',
  },
)

export type CourseMaterial = Static<typeof CourseMaterialSchema>

export const CourseMaterialSetSchema = Type.Object(
  {
    materials: Type.Optional(
      Type.Array(CourseMaterialSchema, { description: 'Materials attached to this set.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title for this set.' })),
  },
  {
    ref: 'CourseMaterialSet',
    description:
      'A set of materials that appears on the "About" page of the course. These materials might include a syllabus, schedule, or other background information relating to the course as a whole.',
  },
)

export type CourseMaterialSet = Static<typeof CourseMaterialSetSchema>

export const GradeCategorySchema = Type.Object(
  {
    defaultGradeDenominator: Type.Optional(
      Type.Integer({
        description:
          'Default value of denominator. Only applicable when grade calculation type is TOTAL_POINTS.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of the grade category.' })),
    name: Type.Optional(Type.String({ description: 'Name of the grade category.' })),
    weight: Type.Optional(
      Type.Integer({
        description:
          'The weight of the category average as part of overall average. A weight of 12.34% is represented as 123400 (100% is 1,000,000). The last two digits should always be zero since we use two decimal precision. Only applicable when grade calculation type is WEIGHTED_CATEGORIES.',
      }),
    ),
  },
  {
    ref: 'GradeCategory',
    description:
      'Details for a grade category in a course. Coursework may have zero or one grade category, and the category may be used in computing the overall grade. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
  },
)

export type GradeCategory = Static<typeof GradeCategorySchema>

export const GradebookSettingsSchema = Type.Object(
  {
    calculationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CALCULATION_TYPE_UNSPECIFIED'),
          Type.Literal('TOTAL_POINTS'),
          Type.Literal('WEIGHTED_CATEGORIES'),
        ],
        { description: 'Indicates how the overall grade is calculated.' },
      ),
    ),
    displaySetting: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISPLAY_SETTING_UNSPECIFIED'),
          Type.Literal('SHOW_OVERALL_GRADE'),
          Type.Literal('HIDE_OVERALL_GRADE'),
          Type.Literal('SHOW_TEACHERS_ONLY'),
        ],
        { description: 'Indicates who can see the overall grade..' },
      ),
    ),
    gradeCategories: Type.Optional(
      Type.Array(GradeCategorySchema, {
        description: 'Grade categories that are available for coursework in the course.',
      }),
    ),
  },
  {
    ref: 'GradebookSettings',
    description:
      'The gradebook settings for a course. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
  },
)

export type GradebookSettings = Static<typeof GradebookSettingsSchema>

export const CourseSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({
        description: 'Absolute link to this course in the Classroom web UI. Read-only.',
      }),
    ),
    calendarId: Type.Optional(
      Type.String({
        description:
          'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
      }),
    ),
    courseGroupEmail: Type.Optional(
      Type.String({
        description:
          'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
      }),
    ),
    courseMaterialSets: Type.Optional(
      Type.Array(CourseMaterialSetSchema, {
        description: 'Sets of materials that appear on the "about" page of this course. Read-only.',
        deprecated: true,
      }),
    ),
    courseState: Type.Optional(
      Type.Union(
        [
          Type.Literal('COURSE_STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('ARCHIVED'),
          Type.Literal('PROVISIONED'),
          Type.Literal('DECLINED'),
          Type.Literal('SUSPENDED'),
        ],
        { description: 'State of the course. If unspecified, the default state is `PROVISIONED`.' },
      ),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
      }),
    ),
    descriptionHeading: Type.Optional(
      Type.String({
        description:
          'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
      }),
    ),
    enrollmentCode: Type.Optional(
      Type.String({
        description:
          'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
      }),
    ),
    gradebookSettings: Type.Optional(GradebookSettingsSchema),
    guardiansEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not guardian notifications are enabled for this course. Read-only.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
      }),
    ),
    ownerId: Type.Optional(
      Type.String({
        description:
          'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
      }),
    ),
    room: Type.Optional(
      Type.String({
        description:
          'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
      }),
    ),
    section: Type.Optional(
      Type.String({
        description:
          'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
      }),
    ),
    teacherFolder: Type.Optional(DriveFolderSchema),
    teacherGroupEmail: Type.Optional(
      Type.String({
        description:
          'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
      }),
    ),
  },
  { ref: 'Course', description: 'A Course in Classroom.' },
)

export type Course = Static<typeof CourseSchema>

export const CourseAliasSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
      }),
    ),
  },
  {
    ref: 'CourseAlias',
    description:
      "Alternative identifier for a course. An alias uniquely identifies a course. It must be unique within one of the following scopes: * domain: A domain-scoped alias is visible to all users within the alias creator's domain and can be created only by a domain admin. A domain-scoped alias is often used when a course has an identifier external to Classroom. * project: A project-scoped alias is visible to any request from an application using the Developer Console project ID that created the alias and can be created by any project. A project-scoped alias is often used when an application has alternative identifiers. A random value can also be used to avoid duplicate courses in the event of transmission failures, as retrying a request will return `ALREADY_EXISTS` if a previous one has succeeded.",
  },
)

export type CourseAlias = Static<typeof CourseAliasSchema>

export const CourseRosterChangesInfoSchema = Type.Object(
  {
    courseId: Type.Optional(
      Type.String({
        description: 'The `course_id` of the course to subscribe to roster changes for.',
      }),
    ),
  },
  {
    ref: 'CourseRosterChangesInfo',
    description: 'Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`.',
  },
)

export type CourseRosterChangesInfo = Static<typeof CourseRosterChangesInfoSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const MultipleChoiceQuestionSchema = Type.Object(
  { choices: Type.Optional(Type.Array(Type.String(), { description: 'Possible choices.' })) },
  {
    ref: 'MultipleChoiceQuestion',
    description: 'Additional details for multiple-choice questions.',
  },
)

export type MultipleChoiceQuestion = Static<typeof MultipleChoiceQuestionSchema>

export const CourseWorkSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({
        description:
          'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      }),
    ),
    assigneeMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSIGNEE_MODE_UNSPECIFIED'),
          Type.Literal('ALL_STUDENTS'),
          Type.Literal('INDIVIDUAL_STUDENTS'),
        ],
        {
          description:
            'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
        },
      ),
    ),
    assignment: Type.Optional(AssignmentSchema),
    associatedWithDeveloper: Type.Optional(
      Type.Boolean({
        description:
          'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
      }),
    ),
    courseId: Type.Optional(Type.String({ description: 'Identifier of the course. Read-only.' })),
    creationTime: Type.Optional(
      Type.String({ description: 'Timestamp when this course work was created. Read-only.' }),
    ),
    creatorUserId: Type.Optional(
      Type.String({
        description: 'Identifier for the user that created the coursework. Read-only.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
      }),
    ),
    dueDate: Type.Optional(DateSchema),
    dueTime: Type.Optional(TimeOfDaySchema),
    gradeCategory: Type.Optional(GradeCategorySchema),
    id: Type.Optional(
      Type.String({
        description:
          'Classroom-assigned identifier of this course work, unique per course. Read-only.',
      }),
    ),
    individualStudentsOptions: Type.Optional(IndividualStudentsOptionsSchema),
    materials: Type.Optional(
      Type.Array(MaterialSchema, {
        description: 'Additional materials. CourseWork must have no more than 20 material items.',
      }),
    ),
    maxPoints: Type.Optional(
      Type.Number({
        description:
          'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
      }),
    ),
    multipleChoiceQuestion: Type.Optional(MultipleChoiceQuestionSchema),
    scheduledTime: Type.Optional(
      Type.String({
        description: 'Optional timestamp when this course work is scheduled to be published.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('COURSE_WORK_STATE_UNSPECIFIED'),
          Type.Literal('PUBLISHED'),
          Type.Literal('DRAFT'),
          Type.Literal('DELETED'),
        ],
        {
          description: 'Status of this course work. If unspecified, the default state is `DRAFT`.',
        },
      ),
    ),
    submissionModificationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBMISSION_MODIFICATION_MODE_UNSPECIFIED'),
          Type.Literal('MODIFIABLE_UNTIL_TURNED_IN'),
          Type.Literal('MODIFIABLE'),
        ],
        {
          description:
            'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
        },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
      }),
    ),
    topicId: Type.Optional(
      Type.String({
        description:
          'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Timestamp of the most recent change to this course work. Read-only.',
      }),
    ),
    workType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COURSE_WORK_TYPE_UNSPECIFIED'),
          Type.Literal('ASSIGNMENT'),
          Type.Literal('SHORT_ANSWER_QUESTION'),
          Type.Literal('MULTIPLE_CHOICE_QUESTION'),
        ],
        {
          description:
            'Type of this course work. The type is set when the course work is created and cannot be changed.',
        },
      ),
    ),
  },
  {
    ref: 'CourseWork',
    description: 'Course work created by a teacher for students of the course.',
  },
)

export type CourseWork = Static<typeof CourseWorkSchema>

export const CourseWorkChangesInfoSchema = Type.Object(
  {
    courseId: Type.Optional(
      Type.String({
        description: 'The `course_id` of the course to subscribe to work changes for.',
      }),
    ),
  },
  {
    ref: 'CourseWorkChangesInfo',
    description: 'Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`.',
  },
)

export type CourseWorkChangesInfo = Static<typeof CourseWorkChangesInfoSchema>

export const CourseWorkMaterialSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({
        description:
          'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      }),
    ),
    assigneeMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSIGNEE_MODE_UNSPECIFIED'),
          Type.Literal('ALL_STUDENTS'),
          Type.Literal('INDIVIDUAL_STUDENTS'),
        ],
        {
          description:
            'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
        },
      ),
    ),
    courseId: Type.Optional(Type.String({ description: 'Identifier of the course. Read-only.' })),
    creationTime: Type.Optional(
      Type.String({
        description: 'Timestamp when this course work material was created. Read-only.',
      }),
    ),
    creatorUserId: Type.Optional(
      Type.String({
        description: 'Identifier for the user that created the course work material. Read-only.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
      }),
    ),
    individualStudentsOptions: Type.Optional(IndividualStudentsOptionsSchema),
    materials: Type.Optional(
      Type.Array(MaterialSchema, {
        description:
          'Additional materials. A course work material must have no more than 20 material items.',
      }),
    ),
    scheduledTime: Type.Optional(
      Type.String({
        description:
          'Optional timestamp when this course work material is scheduled to be published.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('COURSEWORK_MATERIAL_STATE_UNSPECIFIED'),
          Type.Literal('PUBLISHED'),
          Type.Literal('DRAFT'),
          Type.Literal('DELETED'),
        ],
        {
          description:
            'Status of this course work material. If unspecified, the default state is `DRAFT`.',
        },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
      }),
    ),
    topicId: Type.Optional(
      Type.String({
        description:
          'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Timestamp of the most recent change to this course work material. Read-only.',
      }),
    ),
  },
  {
    ref: 'CourseWorkMaterial',
    description: 'Course work material created by a teacher for students of the course',
  },
)

export type CourseWorkMaterial = Static<typeof CourseWorkMaterialSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FeedSchema = Type.Object(
  {
    courseRosterChangesInfo: Type.Optional(CourseRosterChangesInfoSchema),
    courseWorkChangesInfo: Type.Optional(CourseWorkChangesInfoSchema),
    feedType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEED_TYPE_UNSPECIFIED'),
          Type.Literal('DOMAIN_ROSTER_CHANGES'),
          Type.Literal('COURSE_ROSTER_CHANGES'),
          Type.Literal('COURSE_WORK_CHANGES'),
        ],
        { description: 'The type of feed.' },
      ),
    ),
  },
  {
    ref: 'Feed',
    description:
      'A class of notifications that an application can register to receive. For example: "all roster changes for a domain".',
  },
)

export type Feed = Static<typeof FeedSchema>

export const GlobalPermissionSchema = Type.Object(
  {
    permission: Type.Optional(
      Type.Union([Type.Literal('PERMISSION_UNSPECIFIED'), Type.Literal('CREATE_COURSE')], {
        description: 'Permission value.',
      }),
    ),
  },
  { ref: 'GlobalPermission', description: 'Global user permission description.' },
)

export type GlobalPermission = Static<typeof GlobalPermissionSchema>

export const GradeHistorySchema = Type.Object(
  {
    actorUserId: Type.Optional(
      Type.String({ description: 'The teacher who made the grade change.' }),
    ),
    gradeChangeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_GRADE_CHANGE_TYPE'),
          Type.Literal('DRAFT_GRADE_POINTS_EARNED_CHANGE'),
          Type.Literal('ASSIGNED_GRADE_POINTS_EARNED_CHANGE'),
          Type.Literal('MAX_POINTS_CHANGE'),
        ],
        { description: 'The type of grade change at this time in the submission grade history.' },
      ),
    ),
    gradeTimestamp: Type.Optional(
      Type.String({ description: 'When the grade of the submission was changed.' }),
    ),
    maxPoints: Type.Optional(
      Type.Number({
        description: 'The denominator of the grade at this time in the submission grade history.',
      }),
    ),
    pointsEarned: Type.Optional(
      Type.Number({
        description: 'The numerator of the grade at this time in the submission grade history.',
      }),
    ),
  },
  { ref: 'GradeHistory', description: 'The history of each grade on this submission.' },
)

export type GradeHistory = Static<typeof GradeHistorySchema>

export const NameSchema = Type.Object(
  {
    familyName: Type.Optional(Type.String({ description: "The user's last name. Read-only." })),
    fullName: Type.Optional(
      Type.String({
        description:
          "The user's full name formed by concatenating the first and last name values. Read-only.",
      }),
    ),
    givenName: Type.Optional(Type.String({ description: "The user's first name. Read-only." })),
  },
  { ref: 'Name', description: "Details of the user's name." },
)

export type Name = Static<typeof NameSchema>

export const UserProfileSchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({
        description:
          'Email address of the user. Must request `https://www.googleapis.com/auth/classroom.profile.emails` scope for this field to be populated in a response body. Read-only.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Identifier of the user. Read-only.' })),
    name: Type.Optional(NameSchema),
    permissions: Type.Optional(
      Type.Array(GlobalPermissionSchema, {
        description: 'Global permissions of the user. Read-only.',
      }),
    ),
    photoUrl: Type.Optional(
      Type.String({
        description:
          "URL of user's profile photo. Must request `https://www.googleapis.com/auth/classroom.profile.photos` scope for this field to be populated in a response body. Read-only.",
      }),
    ),
    verifiedTeacher: Type.Optional(
      Type.Boolean({
        description:
          "Represents whether a Google Workspace for Education user's domain administrator has explicitly verified them as being a teacher. This field is always false if the user is not a member of a Google Workspace for Education domain. Read-only",
      }),
    ),
  },
  { ref: 'UserProfile', description: 'Global information for a user.' },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const GuardianSchema = Type.Object(
  {
    guardianId: Type.Optional(Type.String({ description: 'Identifier for the guardian.' })),
    guardianProfile: Type.Optional(UserProfileSchema),
    invitedEmailAddress: Type.Optional(
      Type.String({
        description:
          'The email address to which the initial guardian invitation was sent. This field is only visible to domain administrators.',
      }),
    ),
    studentId: Type.Optional(
      Type.String({
        description: 'Identifier for the student to whom the guardian relationship applies.',
      }),
    ),
  },
  {
    ref: 'Guardian',
    description:
      "Association between a student and a guardian of that student. The guardian may receive information about the student's course work.",
  },
)

export type Guardian = Static<typeof GuardianSchema>

export const GuardianInvitationSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({ description: 'The time that this invitation was created. Read-only.' }),
    ),
    invitationId: Type.Optional(
      Type.String({ description: 'Unique identifier for this invitation. Read-only.' }),
    ),
    invitedEmailAddress: Type.Optional(
      Type.String({
        description:
          'Email address that the invitation was sent to. This field is only visible to domain administrators.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('GUARDIAN_INVITATION_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('COMPLETE'),
        ],
        { description: 'The state that this invitation is in.' },
      ),
    ),
    studentId: Type.Optional(
      Type.String({ description: 'ID of the student (in standard format)' }),
    ),
  },
  {
    ref: 'GuardianInvitation',
    description:
      'An invitation to become the guardian of a specified user, sent to a specified email address.',
  },
)

export type GuardianInvitation = Static<typeof GuardianInvitationSchema>

export const InvitationSchema = Type.Object(
  {
    courseId: Type.Optional(
      Type.String({ description: 'Identifier of the course to invite the user to.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Identifier assigned by Classroom. Read-only.' })),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('COURSE_ROLE_UNSPECIFIED'),
          Type.Literal('STUDENT'),
          Type.Literal('TEACHER'),
          Type.Literal('OWNER'),
        ],
        { description: 'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.' },
      ),
    ),
    userId: Type.Optional(
      Type.String({
        description:
          'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      }),
    ),
  },
  { ref: 'Invitation', description: 'An invitation to join a course.' },
)

export type Invitation = Static<typeof InvitationSchema>

export const ListAnnouncementsResponseSchema = Type.Object(
  {
    announcements: Type.Optional(
      Type.Array(AnnouncementSchema, { description: 'Announcement items that match the request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { ref: 'ListAnnouncementsResponse', description: 'Response when listing course work.' },
)

export type ListAnnouncementsResponse = Static<typeof ListAnnouncementsResponseSchema>

export const ListCourseAliasesResponseSchema = Type.Object(
  {
    aliases: Type.Optional(Type.Array(CourseAliasSchema, { description: 'The course aliases.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { ref: 'ListCourseAliasesResponse', description: 'Response when listing course aliases.' },
)

export type ListCourseAliasesResponse = Static<typeof ListCourseAliasesResponseSchema>

export const ListCourseWorkMaterialResponseSchema = Type.Object(
  {
    courseWorkMaterial: Type.Optional(
      Type.Array(CourseWorkMaterialSchema, {
        description: 'Course work material items that match the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  {
    ref: 'ListCourseWorkMaterialResponse',
    description: 'Response when listing course work material.',
  },
)

export type ListCourseWorkMaterialResponse = Static<typeof ListCourseWorkMaterialResponseSchema>

export const ListCourseWorkResponseSchema = Type.Object(
  {
    courseWork: Type.Optional(
      Type.Array(CourseWorkSchema, { description: 'Course work items that match the request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { ref: 'ListCourseWorkResponse', description: 'Response when listing course work.' },
)

export type ListCourseWorkResponse = Static<typeof ListCourseWorkResponseSchema>

export const ListCoursesResponseSchema = Type.Object(
  {
    courses: Type.Optional(
      Type.Array(CourseSchema, { description: 'Courses that match the list request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { ref: 'ListCoursesResponse', description: 'Response when listing courses.' },
)

export type ListCoursesResponse = Static<typeof ListCoursesResponseSchema>

export const ListGuardianInvitationsResponseSchema = Type.Object(
  {
    guardianInvitations: Type.Optional(
      Type.Array(GuardianInvitationSchema, {
        description: 'Guardian invitations that matched the list request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  {
    ref: 'ListGuardianInvitationsResponse',
    description: 'Response when listing guardian invitations.',
  },
)

export type ListGuardianInvitationsResponse = Static<typeof ListGuardianInvitationsResponseSchema>

export const ListGuardiansResponseSchema = Type.Object(
  {
    guardians: Type.Optional(
      Type.Array(GuardianSchema, {
        description:
          'Guardians on this page of results that met the criteria specified in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { ref: 'ListGuardiansResponse', description: 'Response when listing guardians.' },
)

export type ListGuardiansResponse = Static<typeof ListGuardiansResponseSchema>

export const ListInvitationsResponseSchema = Type.Object(
  {
    invitations: Type.Optional(
      Type.Array(InvitationSchema, { description: 'Invitations that match the list request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
  },
  { ref: 'ListInvitationsResponse', description: 'Response when listing invitations.' },
)

export type ListInvitationsResponse = Static<typeof ListInvitationsResponseSchema>

export const MultipleChoiceSubmissionSchema = Type.Object(
  { answer: Type.Optional(Type.String({ description: "Student's select choice." })) },
  { ref: 'MultipleChoiceSubmission', description: 'Student work for a multiple-choice question.' },
)

export type MultipleChoiceSubmission = Static<typeof MultipleChoiceSubmissionSchema>

export const ShortAnswerSubmissionSchema = Type.Object(
  {
    answer: Type.Optional(
      Type.String({ description: 'Student response to a short-answer question.' }),
    ),
  },
  { ref: 'ShortAnswerSubmission', description: 'Student work for a short answer question.' },
)

export type ShortAnswerSubmission = Static<typeof ShortAnswerSubmissionSchema>

export const StateHistorySchema = Type.Object(
  {
    actorUserId: Type.Optional(
      Type.String({ description: 'The teacher or student who made the change.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('TURNED_IN'),
          Type.Literal('RETURNED'),
          Type.Literal('RECLAIMED_BY_STUDENT'),
          Type.Literal('STUDENT_EDITED_AFTER_TURN_IN'),
        ],
        { description: 'The workflow pipeline stage.' },
      ),
    ),
    stateTimestamp: Type.Optional(
      Type.String({ description: 'When the submission entered this state.' }),
    ),
  },
  { ref: 'StateHistory', description: 'The history of each state this submission has been in.' },
)

export type StateHistory = Static<typeof StateHistorySchema>

export const SubmissionHistorySchema = Type.Object(
  {
    gradeHistory: Type.Optional(GradeHistorySchema),
    stateHistory: Type.Optional(StateHistorySchema),
  },
  {
    ref: 'SubmissionHistory',
    description:
      'The history of the submission. This currently includes state and grade histories.',
  },
)

export type SubmissionHistory = Static<typeof SubmissionHistorySchema>

export const StudentSubmissionSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({
        description: 'Absolute link to the submission in the Classroom web UI. Read-only.',
      }),
    ),
    assignedGrade: Type.Optional(
      Type.Number({
        description:
          'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
      }),
    ),
    assignmentSubmission: Type.Optional(AssignmentSubmissionSchema),
    associatedWithDeveloper: Type.Optional(
      Type.Boolean({
        description:
          'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
      }),
    ),
    courseId: Type.Optional(Type.String({ description: 'Identifier of the course. Read-only.' })),
    courseWorkId: Type.Optional(
      Type.String({
        description: 'Identifier for the course work this corresponds to. Read-only.',
      }),
    ),
    courseWorkType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COURSE_WORK_TYPE_UNSPECIFIED'),
          Type.Literal('ASSIGNMENT'),
          Type.Literal('SHORT_ANSWER_QUESTION'),
          Type.Literal('MULTIPLE_CHOICE_QUESTION'),
        ],
        { description: 'Type of course work this submission is for. Read-only.' },
      ),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
      }),
    ),
    draftGrade: Type.Optional(
      Type.Number({
        description:
          'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Classroom-assigned Identifier for the student submission. This is unique among submissions for the relevant course work. Read-only.',
      }),
    ),
    late: Type.Optional(
      Type.Boolean({ description: 'Whether this submission is late. Read-only.' }),
    ),
    multipleChoiceSubmission: Type.Optional(MultipleChoiceSubmissionSchema),
    shortAnswerSubmission: Type.Optional(ShortAnswerSubmissionSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBMISSION_STATE_UNSPECIFIED'),
          Type.Literal('NEW'),
          Type.Literal('CREATED'),
          Type.Literal('TURNED_IN'),
          Type.Literal('RETURNED'),
          Type.Literal('RECLAIMED_BY_STUDENT'),
        ],
        { description: 'State of this submission. Read-only.' },
      ),
    ),
    submissionHistory: Type.Optional(
      Type.Array(SubmissionHistorySchema, {
        description:
          'The history of the submission (includes state and grade histories). Read-only.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'Identifier for the student that owns this submission. Read-only.',
      }),
    ),
  },
  {
    ref: 'StudentSubmission',
    description:
      'Student submission for course work. `StudentSubmission` items are generated when a `CourseWork` item is created. Student submissions that have never been accessed (i.e. with `state` = NEW) may not have a creation time or update time.',
  },
)

export type StudentSubmission = Static<typeof StudentSubmissionSchema>

export const ListStudentSubmissionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
    studentSubmissions: Type.Optional(
      Type.Array(StudentSubmissionSchema, {
        description: 'Student work that matches the request.',
      }),
    ),
  },
  {
    ref: 'ListStudentSubmissionsResponse',
    description: 'Response when listing student submissions.',
  },
)

export type ListStudentSubmissionsResponse = Static<typeof ListStudentSubmissionsResponseSchema>

export const StudentSchema = Type.Object(
  {
    courseId: Type.Optional(Type.String({ description: 'Identifier of the course. Read-only.' })),
    profile: Type.Optional(UserProfileSchema),
    studentWorkFolder: Type.Optional(DriveFolderSchema),
    userId: Type.Optional(
      Type.String({
        description:
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      }),
    ),
  },
  { ref: 'Student', description: 'Student in a course.' },
)

export type Student = Static<typeof StudentSchema>

export const ListStudentsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
    students: Type.Optional(
      Type.Array(StudentSchema, { description: 'Students who match the list request.' }),
    ),
  },
  { ref: 'ListStudentsResponse', description: 'Response when listing students.' },
)

export type ListStudentsResponse = Static<typeof ListStudentsResponseSchema>

export const TeacherSchema = Type.Object(
  {
    courseId: Type.Optional(Type.String({ description: 'Identifier of the course. Read-only.' })),
    profile: Type.Optional(UserProfileSchema),
    userId: Type.Optional(
      Type.String({
        description:
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      }),
    ),
  },
  { ref: 'Teacher', description: 'Teacher of a course.' },
)

export type Teacher = Static<typeof TeacherSchema>

export const ListTeachersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
    teachers: Type.Optional(
      Type.Array(TeacherSchema, { description: 'Teachers who match the list request.' }),
    ),
  },
  { ref: 'ListTeachersResponse', description: 'Response when listing teachers.' },
)

export type ListTeachersResponse = Static<typeof ListTeachersResponseSchema>

export const TopicSchema = Type.Object(
  {
    courseId: Type.Optional(Type.String({ description: 'Identifier of the course. Read-only.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
      }),
    ),
    topicId: Type.Optional(
      Type.String({ description: 'Unique identifier for the topic. Read-only.' }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The time the topic was last updated by the system. Read-only.' }),
    ),
  },
  { ref: 'Topic', description: 'Topic created by a teacher for the course' },
)

export type Topic = Static<typeof TopicSchema>

export const ListTopicResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      }),
    ),
    topic: Type.Optional(
      Type.Array(TopicSchema, { description: 'Topic items that match the request.' }),
    ),
  },
  { ref: 'ListTopicResponse', description: 'Response when listing topics.' },
)

export type ListTopicResponse = Static<typeof ListTopicResponseSchema>

export const ModifyIndividualStudentsOptionsSchema = Type.Object(
  {
    addStudentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IDs of students to be added as having access to this coursework/announcement.',
      }),
    ),
    removeStudentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IDs of students to be removed from having access to this coursework/announcement.',
      }),
    ),
  },
  {
    ref: 'ModifyIndividualStudentsOptions',
    description:
      'Contains fields to add or remove students from a course work or announcement where the `assigneeMode` is set to `INDIVIDUAL_STUDENTS`.',
  },
)

export type ModifyIndividualStudentsOptions = Static<typeof ModifyIndividualStudentsOptionsSchema>

export const ModifyAnnouncementAssigneesRequestSchema = Type.Object(
  {
    assigneeMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSIGNEE_MODE_UNSPECIFIED'),
          Type.Literal('ALL_STUDENTS'),
          Type.Literal('INDIVIDUAL_STUDENTS'),
        ],
        {
          description:
            'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
        },
      ),
    ),
    modifyIndividualStudentsOptions: Type.Optional(ModifyIndividualStudentsOptionsSchema),
  },
  {
    ref: 'ModifyAnnouncementAssigneesRequest',
    description: 'Request to modify assignee mode and options of an announcement.',
  },
)

export type ModifyAnnouncementAssigneesRequest = Static<
  typeof ModifyAnnouncementAssigneesRequestSchema
>

export const ModifyAttachmentsRequestSchema = Type.Object(
  {
    addAttachments: Type.Optional(
      Type.Array(AttachmentSchema, {
        description:
          'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
      }),
    ),
  },
  {
    ref: 'ModifyAttachmentsRequest',
    description: 'Request to modify the attachments of a student submission.',
  },
)

export type ModifyAttachmentsRequest = Static<typeof ModifyAttachmentsRequestSchema>

export const ModifyCourseWorkAssigneesRequestSchema = Type.Object(
  {
    assigneeMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSIGNEE_MODE_UNSPECIFIED'),
          Type.Literal('ALL_STUDENTS'),
          Type.Literal('INDIVIDUAL_STUDENTS'),
        ],
        {
          description:
            'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
        },
      ),
    ),
    modifyIndividualStudentsOptions: Type.Optional(ModifyIndividualStudentsOptionsSchema),
  },
  {
    ref: 'ModifyCourseWorkAssigneesRequest',
    description: 'Request to modify assignee mode and options of a coursework.',
  },
)

export type ModifyCourseWorkAssigneesRequest = Static<typeof ModifyCourseWorkAssigneesRequestSchema>

export const ReclaimStudentSubmissionRequestSchema = Type.Object(
  {},
  {
    ref: 'ReclaimStudentSubmissionRequest',
    description: 'Request to reclaim a student submission.',
  },
)

export type ReclaimStudentSubmissionRequest = Static<typeof ReclaimStudentSubmissionRequestSchema>

export const RegistrationSchema = Type.Object(
  {
    cloudPubsubTopic: Type.Optional(CloudPubsubTopicSchema),
    expiryTime: Type.Optional(
      Type.String({
        description:
          'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
      }),
    ),
    feed: Type.Optional(FeedSchema),
    registrationId: Type.Optional(
      Type.String({
        description: 'A server-generated unique identifier for this `Registration`. Read-only.',
      }),
    ),
  },
  {
    ref: 'Registration',
    description:
      'An instruction to Classroom to send notifications from the `feed` to the provided destination.',
  },
)

export type Registration = Static<typeof RegistrationSchema>

export const ReturnStudentSubmissionRequestSchema = Type.Object(
  {},
  { ref: 'ReturnStudentSubmissionRequest', description: 'Request to return a student submission.' },
)

export type ReturnStudentSubmissionRequest = Static<typeof ReturnStudentSubmissionRequestSchema>

export const TurnInStudentSubmissionRequestSchema = Type.Object(
  {},
  {
    ref: 'TurnInStudentSubmissionRequest',
    description: 'Request to turn in a student submission.',
  },
)

export type TurnInStudentSubmissionRequest = Static<typeof TurnInStudentSubmissionRequestSchema>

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
        'https://www.googleapis.com/auth/classroom.announcements':
          'View and manage announcements in Google Classroom',
        'https://www.googleapis.com/auth/classroom.announcements.readonly':
          'View announcements in Google Classroom',
        'https://www.googleapis.com/auth/classroom.courses':
          'See, edit, create, and permanently delete your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.courses.readonly':
          'View your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.coursework.me':
          'See, create and edit coursework items including assignments, questions, and grades',
        'https://www.googleapis.com/auth/classroom.coursework.me.readonly':
          'View your course work and grades in Google Classroom',
        'https://www.googleapis.com/auth/classroom.coursework.students':
          'Manage course work and grades for students in the Google Classroom classes you teach and view the course work and grades for classes you administer',
        'https://www.googleapis.com/auth/classroom.coursework.students.readonly':
          'View course work and grades for students in the Google Classroom classes you teach or administer',
        'https://www.googleapis.com/auth/classroom.courseworkmaterials':
          'See, edit, and create classwork materials in Google Classroom',
        'https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly':
          'See all classwork materials for your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly':
          'View your Google Classroom guardians',
        'https://www.googleapis.com/auth/classroom.guardianlinks.students':
          'View and manage guardians for students in your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly':
          'View guardians for students in your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.profile.emails':
          'View the email addresses of people in your classes',
        'https://www.googleapis.com/auth/classroom.profile.photos':
          'View the profile photos of people in your classes',
        'https://www.googleapis.com/auth/classroom.push-notifications':
          'Receive notifications about your Google Classroom data',
        'https://www.googleapis.com/auth/classroom.rosters':
          'Manage your Google Classroom class rosters',
        'https://www.googleapis.com/auth/classroom.rosters.readonly':
          'View your Google Classroom class rosters',
        'https://www.googleapis.com/auth/classroom.student-submissions.me.readonly':
          'View your course work and grades in Google Classroom',
        'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly':
          'View course work and grades for students in the Google Classroom classes you teach or administer',
        'https://www.googleapis.com/auth/classroom.topics':
          'See, create, and edit topics in Google Classroom',
        'https://www.googleapis.com/auth/classroom.topics.readonly':
          'View topics in Google Classroom',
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
        'https://www.googleapis.com/auth/classroom.announcements':
          'View and manage announcements in Google Classroom',
        'https://www.googleapis.com/auth/classroom.announcements.readonly':
          'View announcements in Google Classroom',
        'https://www.googleapis.com/auth/classroom.courses':
          'See, edit, create, and permanently delete your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.courses.readonly':
          'View your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.coursework.me':
          'See, create and edit coursework items including assignments, questions, and grades',
        'https://www.googleapis.com/auth/classroom.coursework.me.readonly':
          'View your course work and grades in Google Classroom',
        'https://www.googleapis.com/auth/classroom.coursework.students':
          'Manage course work and grades for students in the Google Classroom classes you teach and view the course work and grades for classes you administer',
        'https://www.googleapis.com/auth/classroom.coursework.students.readonly':
          'View course work and grades for students in the Google Classroom classes you teach or administer',
        'https://www.googleapis.com/auth/classroom.courseworkmaterials':
          'See, edit, and create classwork materials in Google Classroom',
        'https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly':
          'See all classwork materials for your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly':
          'View your Google Classroom guardians',
        'https://www.googleapis.com/auth/classroom.guardianlinks.students':
          'View and manage guardians for students in your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly':
          'View guardians for students in your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.profile.emails':
          'View the email addresses of people in your classes',
        'https://www.googleapis.com/auth/classroom.profile.photos':
          'View the profile photos of people in your classes',
        'https://www.googleapis.com/auth/classroom.push-notifications':
          'Receive notifications about your Google Classroom data',
        'https://www.googleapis.com/auth/classroom.rosters':
          'Manage your Google Classroom class rosters',
        'https://www.googleapis.com/auth/classroom.rosters.readonly':
          'View your Google Classroom class rosters',
        'https://www.googleapis.com/auth/classroom.student-submissions.me.readonly':
          'View your course work and grades in Google Classroom',
        'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly':
          'View course work and grades for students in the Google Classroom classes you teach or administer',
        'https://www.googleapis.com/auth/classroom.topics':
          'See, create, and edit topics in Google Classroom',
        'https://www.googleapis.com/auth/classroom.topics.readonly':
          'View topics in Google Classroom',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
