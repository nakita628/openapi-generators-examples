import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const IndividualStudentsOptionsSchema = Schema.Struct({
  studentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Identifiers for the students that have access to the coursework/announcement.',
    }),
  ),
}).annotate({
  description:
    'Assignee details about a coursework/announcement. This field is set if and only if `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
})

export type IndividualStudentsOptions = Schema.Schema.Type<typeof IndividualStudentsOptionsSchema>

export const DriveFileSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL that can be used to access the Drive item. Read-only.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Drive API resource ID.' })),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of a thumbnail image of the Drive item. Read-only.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the Drive item. Read-only.' }),
  ),
}).annotate({ description: 'Representation of a Google Drive file.' })

export type DriveFile = Schema.Schema.Type<typeof DriveFileSchema>

export const SharedDriveFileSchema = Schema.Struct({
  driveFile: Schema.optionalKey(DriveFileSchema.annotate({ description: 'Drive file details.' })),
  shareMode: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_SHARE_MODE', 'VIEW', 'EDIT', 'STUDENT_COPY']).annotate({
      description: 'Mechanism by which students access the Drive item.',
    }),
  ),
}).annotate({ description: 'Drive file that is used as material for course work.' })

export type SharedDriveFile = Schema.Schema.Type<typeof SharedDriveFileSchema>

export const FormSchema = Schema.Struct({
  formUrl: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the form.' })),
  responseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of the form responses document. Only set if responses have been recorded and only when the requesting user is an editor of the form. Read-only.',
    }),
  ),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of a thumbnail image of the Form. Read-only.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the Form. Read-only.' }),
  ),
}).annotate({ description: 'Google Forms item.' })

export type Form = Schema.Schema.Type<typeof FormSchema>

export const LinkSchema = Schema.Struct({
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of a thumbnail image of the target URL. Read-only.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the target of the URL. Read-only.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to link to. This must be a valid UTF-8 string containing between 1 and 2024 characters.',
    }),
  ),
}).annotate({ description: 'URL item.' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const YouTubeVideoSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL that can be used to view the YouTube video. Read-only.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'YouTube API resource ID.' })),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of a thumbnail image of the YouTube video. Read-only.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the YouTube video. Read-only.' }),
  ),
}).annotate({ description: 'YouTube video item.' })

export type YouTubeVideo = Schema.Schema.Type<typeof YouTubeVideoSchema>

export const MaterialSchema = Schema.Struct({
  driveFile: Schema.optionalKey(
    SharedDriveFileSchema.annotate({ description: 'Google Drive file material.' }),
  ),
  form: Schema.optionalKey(FormSchema.annotate({ description: 'Google Forms material.' })),
  link: Schema.optionalKey(
    LinkSchema.annotate({
      description:
        'Link material. On creation, this is upgraded to a more appropriate type if possible, and this is reflected in the response.',
    }),
  ),
  youtubeVideo: Schema.optionalKey(
    YouTubeVideoSchema.annotate({ description: 'YouTube video material.' }),
  ),
}).annotate({
  description:
    'Material attached to course work. When creating attachments, setting the `form` field is not supported.',
})

export type Material = Schema.Schema.Type<typeof MaterialSchema>

export const AnnouncementSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
    }),
  ),
  assigneeMode: Schema.optionalKey(
    Schema.Literals(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']).annotate({
      description:
        'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
    }),
  ),
  courseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the course. Read-only.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when this announcement was created. Read-only.',
    }),
  ),
  creatorUserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the user that created the announcement. Read-only.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
    }),
  ),
  individualStudentsOptions: Schema.optionalKey(
    IndividualStudentsOptionsSchema.annotate({
      description:
        'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
    }),
  ),
  materials: Schema.optionalKey(
    Schema.Array(MaterialSchema).annotate({
      description: 'Additional materials. Announcements must have no more than 20 material items.',
    }),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional timestamp when this announcement is scheduled to be published.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']).annotate({
      description: 'Status of this announcement. If unspecified, the default state is `DRAFT`.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the most recent change to this announcement. Read-only.',
    }),
  ),
}).annotate({ description: 'Announcement created by a teacher for students of the course' })

export type Announcement = Schema.Schema.Type<typeof AnnouncementSchema>

export const DriveFolderSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL that can be used to access the Drive folder. Read-only.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Drive API resource ID.' })),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the Drive folder. Read-only.' }),
  ),
}).annotate({ description: 'Representation of a Google Drive folder.' })

export type DriveFolder = Schema.Schema.Type<typeof DriveFolderSchema>

export const AssignmentSchema = Schema.Struct({
  studentWorkFolder: Schema.optionalKey(
    DriveFolderSchema.annotate({
      description:
        'Drive folder where attachments from student submissions are placed. This is only populated for course teachers and administrators.',
    }),
  ),
}).annotate({ description: 'Additional details for assignments.' })

export type Assignment = Schema.Schema.Type<typeof AssignmentSchema>

export const AttachmentSchema = Schema.Struct({
  driveFile: Schema.optionalKey(
    DriveFileSchema.annotate({ description: 'Google Drive file attachment.' }),
  ),
  form: Schema.optionalKey(FormSchema.annotate({ description: 'Google Forms attachment.' })),
  link: Schema.optionalKey(LinkSchema.annotate({ description: 'Link attachment.' })),
  youTubeVideo: Schema.optionalKey(
    YouTubeVideoSchema.annotate({ description: 'Youtube video attachment.' }),
  ),
}).annotate({
  description:
    'Attachment added to student assignment work. When creating attachments, setting the `form` field is not supported.',
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const AssignmentSubmissionSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description:
        'Attachments added by the student. Drive files that correspond to materials with a share mode of STUDENT_COPY may not exist yet if the student has not accessed the assignment in Classroom. Some attachment metadata is only populated if the requesting user has permission to access it. Identifier and alternate_link fields are always available, but others (for example, title) may not be.',
    }),
  ),
}).annotate({ description: 'Student work for an assignment.' })

export type AssignmentSubmission = Schema.Schema.Type<typeof AssignmentSubmissionSchema>

export const CloudPubsubTopicSchema = Schema.Struct({
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `name` field of a Cloud Pub/Sub [Topic](https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
    }),
  ),
}).annotate({
  description:
    'A reference to a Cloud Pub/Sub topic. To register for notifications, the owner of the topic must grant `classroom-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
})

export type CloudPubsubTopic = Schema.Schema.Type<typeof CloudPubsubTopicSchema>

export const CourseMaterialSchema = Schema.Struct({
  driveFile: Schema.optionalKey(
    DriveFileSchema.annotate({ description: 'Google Drive file attachment.' }),
  ),
  form: Schema.optionalKey(FormSchema.annotate({ description: 'Google Forms attachment.' })),
  link: Schema.optionalKey(LinkSchema.annotate({ description: 'Link atatchment.' })),
  youTubeVideo: Schema.optionalKey(
    YouTubeVideoSchema.annotate({ description: 'Youtube video attachment.' }),
  ),
}).annotate({ description: 'A material attached to a course as part of a material set.' })

export type CourseMaterial = Schema.Schema.Type<typeof CourseMaterialSchema>

export const CourseMaterialSetSchema = Schema.Struct({
  materials: Schema.optionalKey(
    Schema.Array(CourseMaterialSchema).annotate({ description: 'Materials attached to this set.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for this set.' })),
}).annotate({
  description:
    'A set of materials that appears on the "About" page of the course. These materials might include a syllabus, schedule, or other background information relating to the course as a whole.',
})

export type CourseMaterialSet = Schema.Schema.Type<typeof CourseMaterialSetSchema>

export const GradeCategorySchema = Schema.Struct({
  defaultGradeDenominator: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Default value of denominator. Only applicable when grade calculation type is TOTAL_POINTS.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the grade category.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the grade category.' })),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The weight of the category average as part of overall average. A weight of 12.34% is represented as 123400 (100% is 1,000,000). The last two digits should always be zero since we use two decimal precision. Only applicable when grade calculation type is WEIGHTED_CATEGORIES.',
    }),
  ),
}).annotate({
  description:
    'Details for a grade category in a course. Coursework may have zero or one grade category, and the category may be used in computing the overall grade. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
})

export type GradeCategory = Schema.Schema.Type<typeof GradeCategorySchema>

export const GradebookSettingsSchema = Schema.Struct({
  calculationType: Schema.optionalKey(
    Schema.Literals([
      'CALCULATION_TYPE_UNSPECIFIED',
      'TOTAL_POINTS',
      'WEIGHTED_CATEGORIES',
    ]).annotate({ description: 'Indicates how the overall grade is calculated.' }),
  ),
  displaySetting: Schema.optionalKey(
    Schema.Literals([
      'DISPLAY_SETTING_UNSPECIFIED',
      'SHOW_OVERALL_GRADE',
      'HIDE_OVERALL_GRADE',
      'SHOW_TEACHERS_ONLY',
    ]).annotate({ description: 'Indicates who can see the overall grade..' }),
  ),
  gradeCategories: Schema.optionalKey(
    Schema.Array(GradeCategorySchema).annotate({
      description: 'Grade categories that are available for coursework in the course.',
    }),
  ),
}).annotate({
  description:
    'The gradebook settings for a course. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
})

export type GradebookSettings = Schema.Schema.Type<typeof GradebookSettingsSchema>

export const CourseSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute link to this course in the Classroom web UI. Read-only.',
    }),
  ),
  calendarId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
    }),
  ),
  courseGroupEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
    }),
  ),
  courseMaterialSets: Schema.optionalKey(
    Schema.Array(CourseMaterialSetSchema).annotate({
      description: 'Sets of materials that appear on the "about" page of this course. Read-only.',
      jsonSchemaDeprecated: true,
    }),
  ),
  courseState: Schema.optionalKey(
    Schema.Literals([
      'COURSE_STATE_UNSPECIFIED',
      'ACTIVE',
      'ARCHIVED',
      'PROVISIONED',
      'DECLINED',
      'SUSPENDED',
    ]).annotate({
      description: 'State of the course. If unspecified, the default state is `PROVISIONED`.',
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
    }),
  ),
  descriptionHeading: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
    }),
  ),
  enrollmentCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
    }),
  ),
  gradebookSettings: Schema.optionalKey(
    GradebookSettingsSchema.annotate({
      description:
        "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
    }),
  ),
  guardiansEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not guardian notifications are enabled for this course. Read-only.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
    }),
  ),
  ownerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
    }),
  ),
  room: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
    }),
  ),
  section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
    }),
  ),
  teacherFolder: Schema.optionalKey(
    DriveFolderSchema.annotate({
      description:
        'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
    }),
  ),
  teacherGroupEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
    }),
  ),
}).annotate({ description: 'A Course in Classroom.' })

export type Course = Schema.Schema.Type<typeof CourseSchema>

export const CourseAliasSchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
    }),
  ),
}).annotate({
  description:
    "Alternative identifier for a course. An alias uniquely identifies a course. It must be unique within one of the following scopes: * domain: A domain-scoped alias is visible to all users within the alias creator's domain and can be created only by a domain admin. A domain-scoped alias is often used when a course has an identifier external to Classroom. * project: A project-scoped alias is visible to any request from an application using the Developer Console project ID that created the alias and can be created by any project. A project-scoped alias is often used when an application has alternative identifiers. A random value can also be used to avoid duplicate courses in the event of transmission failures, as retrying a request will return `ALREADY_EXISTS` if a previous one has succeeded.",
})

export type CourseAlias = Schema.Schema.Type<typeof CourseAliasSchema>

export const CourseRosterChangesInfoSchema = Schema.Struct({
  courseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `course_id` of the course to subscribe to roster changes for.',
    }),
  ),
}).annotate({
  description: 'Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`.',
})

export type CourseRosterChangesInfo = Schema.Schema.Type<typeof CourseRosterChangesInfoSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const MultipleChoiceQuestionSchema = Schema.Struct({
  choices: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Possible choices.' }),
  ),
}).annotate({ description: 'Additional details for multiple-choice questions.' })

export type MultipleChoiceQuestion = Schema.Schema.Type<typeof MultipleChoiceQuestionSchema>

export const CourseWorkSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
    }),
  ),
  assigneeMode: Schema.optionalKey(
    Schema.Literals(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']).annotate({
      description:
        'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
    }),
  ),
  assignment: Schema.optionalKey(
    AssignmentSchema.annotate({
      description:
        'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
    }),
  ),
  associatedWithDeveloper: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
    }),
  ),
  courseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the course. Read-only.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when this course work was created. Read-only.',
    }),
  ),
  creatorUserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the user that created the coursework. Read-only.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
    }),
  ),
  dueDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
    }),
  ),
  dueTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
    }),
  ),
  gradeCategory: Schema.optionalKey(
    GradeCategorySchema.annotate({
      description:
        "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Classroom-assigned identifier of this course work, unique per course. Read-only.',
    }),
  ),
  individualStudentsOptions: Schema.optionalKey(
    IndividualStudentsOptionsSchema.annotate({
      description:
        'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
    }),
  ),
  materials: Schema.optionalKey(
    Schema.Array(MaterialSchema).annotate({
      description: 'Additional materials. CourseWork must have no more than 20 material items.',
    }),
  ),
  maxPoints: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
    }),
  ),
  multipleChoiceQuestion: Schema.optionalKey(
    MultipleChoiceQuestionSchema.annotate({
      description:
        'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
    }),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional timestamp when this course work is scheduled to be published.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']).annotate({
      description: 'Status of this course work. If unspecified, the default state is `DRAFT`.',
    }),
  ),
  submissionModificationMode: Schema.optionalKey(
    Schema.Literals([
      'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
      'MODIFIABLE_UNTIL_TURNED_IN',
      'MODIFIABLE',
    ]).annotate({
      description:
        'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
    }),
  ),
  topicId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the most recent change to this course work. Read-only.',
    }),
  ),
  workType: Schema.optionalKey(
    Schema.Literals([
      'COURSE_WORK_TYPE_UNSPECIFIED',
      'ASSIGNMENT',
      'SHORT_ANSWER_QUESTION',
      'MULTIPLE_CHOICE_QUESTION',
    ]).annotate({
      description:
        'Type of this course work. The type is set when the course work is created and cannot be changed.',
    }),
  ),
}).annotate({ description: 'Course work created by a teacher for students of the course.' })

export type CourseWork = Schema.Schema.Type<typeof CourseWorkSchema>

export const CourseWorkChangesInfoSchema = Schema.Struct({
  courseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `course_id` of the course to subscribe to work changes for.',
    }),
  ),
}).annotate({
  description: 'Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`.',
})

export type CourseWorkChangesInfo = Schema.Schema.Type<typeof CourseWorkChangesInfoSchema>

export const CourseWorkMaterialSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
    }),
  ),
  assigneeMode: Schema.optionalKey(
    Schema.Literals(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']).annotate({
      description:
        'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
    }),
  ),
  courseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the course. Read-only.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when this course work material was created. Read-only.',
    }),
  ),
  creatorUserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the user that created the course work material. Read-only.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
    }),
  ),
  individualStudentsOptions: Schema.optionalKey(
    IndividualStudentsOptionsSchema.annotate({
      description:
        'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
    }),
  ),
  materials: Schema.optionalKey(
    Schema.Array(MaterialSchema).annotate({
      description:
        'Additional materials. A course work material must have no more than 20 material items.',
    }),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional timestamp when this course work material is scheduled to be published.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'COURSEWORK_MATERIAL_STATE_UNSPECIFIED',
      'PUBLISHED',
      'DRAFT',
      'DELETED',
    ]).annotate({
      description:
        'Status of this course work material. If unspecified, the default state is `DRAFT`.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
    }),
  ),
  topicId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the most recent change to this course work material. Read-only.',
    }),
  ),
}).annotate({ description: 'Course work material created by a teacher for students of the course' })

export type CourseWorkMaterial = Schema.Schema.Type<typeof CourseWorkMaterialSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FeedSchema = Schema.Struct({
  courseRosterChangesInfo: Schema.optionalKey(
    CourseRosterChangesInfoSchema.annotate({
      description:
        'Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`. This field must be specified if `feed_type` is `COURSE_ROSTER_CHANGES`.',
    }),
  ),
  courseWorkChangesInfo: Schema.optionalKey(
    CourseWorkChangesInfoSchema.annotate({
      description:
        'Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`. This field must be specified if `feed_type` is `COURSE_WORK_CHANGES`.',
    }),
  ),
  feedType: Schema.optionalKey(
    Schema.Literals([
      'FEED_TYPE_UNSPECIFIED',
      'DOMAIN_ROSTER_CHANGES',
      'COURSE_ROSTER_CHANGES',
      'COURSE_WORK_CHANGES',
    ]).annotate({ description: 'The type of feed.' }),
  ),
}).annotate({
  description:
    'A class of notifications that an application can register to receive. For example: "all roster changes for a domain".',
})

export type Feed = Schema.Schema.Type<typeof FeedSchema>

export const GlobalPermissionSchema = Schema.Struct({
  permission: Schema.optionalKey(
    Schema.Literals(['PERMISSION_UNSPECIFIED', 'CREATE_COURSE']).annotate({
      description: 'Permission value.',
    }),
  ),
}).annotate({ description: 'Global user permission description.' })

export type GlobalPermission = Schema.Schema.Type<typeof GlobalPermissionSchema>

export const GradeHistorySchema = Schema.Struct({
  actorUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The teacher who made the grade change.' }),
  ),
  gradeChangeType: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN_GRADE_CHANGE_TYPE',
      'DRAFT_GRADE_POINTS_EARNED_CHANGE',
      'ASSIGNED_GRADE_POINTS_EARNED_CHANGE',
      'MAX_POINTS_CHANGE',
    ]).annotate({
      description: 'The type of grade change at this time in the submission grade history.',
    }),
  ),
  gradeTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the grade of the submission was changed.' }),
  ),
  maxPoints: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The denominator of the grade at this time in the submission grade history.',
    }),
  ),
  pointsEarned: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The numerator of the grade at this time in the submission grade history.',
    }),
  ),
}).annotate({ description: 'The history of each grade on this submission.' })

export type GradeHistory = Schema.Schema.Type<typeof GradeHistorySchema>

export const NameSchema = Schema.Struct({
  familyName: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's last name. Read-only." }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's full name formed by concatenating the first and last name values. Read-only.",
    }),
  ),
  givenName: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's first name. Read-only." }),
  ),
}).annotate({ description: "Details of the user's name." })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const UserProfileSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address of the user. Must request `https://www.googleapis.com/auth/classroom.profile.emails` scope for this field to be populated in a response body. Read-only.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the user. Read-only.' }),
  ),
  name: Schema.optionalKey(NameSchema.annotate({ description: 'Name of the user. Read-only.' })),
  permissions: Schema.optionalKey(
    Schema.Array(GlobalPermissionSchema).annotate({
      description: 'Global permissions of the user. Read-only.',
    }),
  ),
  photoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL of user's profile photo. Must request `https://www.googleapis.com/auth/classroom.profile.photos` scope for this field to be populated in a response body. Read-only.",
    }),
  ),
  verifiedTeacher: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Represents whether a Google Workspace for Education user's domain administrator has explicitly verified them as being a teacher. This field is always false if the user is not a member of a Google Workspace for Education domain. Read-only",
    }),
  ),
}).annotate({ description: 'Global information for a user.' })

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const GuardianSchema = Schema.Struct({
  guardianId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier for the guardian.' }),
  ),
  guardianProfile: Schema.optionalKey(
    UserProfileSchema.annotate({ description: 'User profile for the guardian.' }),
  ),
  invitedEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address to which the initial guardian invitation was sent. This field is only visible to domain administrators.',
    }),
  ),
  studentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the student to whom the guardian relationship applies.',
    }),
  ),
}).annotate({
  description:
    "Association between a student and a guardian of that student. The guardian may receive information about the student's course work.",
})

export type Guardian = Schema.Schema.Type<typeof GuardianSchema>

export const GuardianInvitationSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time that this invitation was created. Read-only.',
    }),
  ),
  invitationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for this invitation. Read-only.' }),
  ),
  invitedEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address that the invitation was sent to. This field is only visible to domain administrators.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE']).annotate({
      description: 'The state that this invitation is in.',
    }),
  ),
  studentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the student (in standard format)' }),
  ),
}).annotate({
  description:
    'An invitation to become the guardian of a specified user, sent to a specified email address.',
})

export type GuardianInvitation = Schema.Schema.Type<typeof GuardianInvitationSchema>

export const InvitationSchema = Schema.Struct({
  courseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the course to invite the user to.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier assigned by Classroom. Read-only.' }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['COURSE_ROLE_UNSPECIFIED', 'STUDENT', 'TEACHER', 'OWNER']).annotate({
      description: 'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
    }),
  ),
}).annotate({ description: 'An invitation to join a course.' })

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const ListAnnouncementsResponseSchema = Schema.Struct({
  announcements: Schema.optionalKey(
    Schema.Array(AnnouncementSchema).annotate({
      description: 'Announcement items that match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
}).annotate({ description: 'Response when listing course work.' })

export type ListAnnouncementsResponse = Schema.Schema.Type<typeof ListAnnouncementsResponseSchema>

export const ListCourseAliasesResponseSchema = Schema.Struct({
  aliases: Schema.optionalKey(
    Schema.Array(CourseAliasSchema).annotate({ description: 'The course aliases.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
}).annotate({ description: 'Response when listing course aliases.' })

export type ListCourseAliasesResponse = Schema.Schema.Type<typeof ListCourseAliasesResponseSchema>

export const ListCourseWorkMaterialResponseSchema = Schema.Struct({
  courseWorkMaterial: Schema.optionalKey(
    Schema.Array(CourseWorkMaterialSchema).annotate({
      description: 'Course work material items that match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
}).annotate({ description: 'Response when listing course work material.' })

export type ListCourseWorkMaterialResponse = Schema.Schema.Type<
  typeof ListCourseWorkMaterialResponseSchema
>

export const ListCourseWorkResponseSchema = Schema.Struct({
  courseWork: Schema.optionalKey(
    Schema.Array(CourseWorkSchema).annotate({
      description: 'Course work items that match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
}).annotate({ description: 'Response when listing course work.' })

export type ListCourseWorkResponse = Schema.Schema.Type<typeof ListCourseWorkResponseSchema>

export const ListCoursesResponseSchema = Schema.Struct({
  courses: Schema.optionalKey(
    Schema.Array(CourseSchema).annotate({ description: 'Courses that match the list request.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
}).annotate({ description: 'Response when listing courses.' })

export type ListCoursesResponse = Schema.Schema.Type<typeof ListCoursesResponseSchema>

export const ListGuardianInvitationsResponseSchema = Schema.Struct({
  guardianInvitations: Schema.optionalKey(
    Schema.Array(GuardianInvitationSchema).annotate({
      description: 'Guardian invitations that matched the list request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
}).annotate({ description: 'Response when listing guardian invitations.' })

export type ListGuardianInvitationsResponse = Schema.Schema.Type<
  typeof ListGuardianInvitationsResponseSchema
>

export const ListGuardiansResponseSchema = Schema.Struct({
  guardians: Schema.optionalKey(
    Schema.Array(GuardianSchema).annotate({
      description:
        'Guardians on this page of results that met the criteria specified in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
}).annotate({ description: 'Response when listing guardians.' })

export type ListGuardiansResponse = Schema.Schema.Type<typeof ListGuardiansResponseSchema>

export const ListInvitationsResponseSchema = Schema.Struct({
  invitations: Schema.optionalKey(
    Schema.Array(InvitationSchema).annotate({
      description: 'Invitations that match the list request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
}).annotate({ description: 'Response when listing invitations.' })

export type ListInvitationsResponse = Schema.Schema.Type<typeof ListInvitationsResponseSchema>

export const MultipleChoiceSubmissionSchema = Schema.Struct({
  answer: Schema.optionalKey(Schema.String.annotate({ description: "Student's select choice." })),
}).annotate({ description: 'Student work for a multiple-choice question.' })

export type MultipleChoiceSubmission = Schema.Schema.Type<typeof MultipleChoiceSubmissionSchema>

export const ShortAnswerSubmissionSchema = Schema.Struct({
  answer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Student response to a short-answer question.' }),
  ),
}).annotate({ description: 'Student work for a short answer question.' })

export type ShortAnswerSubmission = Schema.Schema.Type<typeof ShortAnswerSubmissionSchema>

export const StateHistorySchema = Schema.Struct({
  actorUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The teacher or student who made the change.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATED',
      'TURNED_IN',
      'RETURNED',
      'RECLAIMED_BY_STUDENT',
      'STUDENT_EDITED_AFTER_TURN_IN',
    ]).annotate({ description: 'The workflow pipeline stage.' }),
  ),
  stateTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the submission entered this state.' }),
  ),
}).annotate({ description: 'The history of each state this submission has been in.' })

export type StateHistory = Schema.Schema.Type<typeof StateHistorySchema>

export const SubmissionHistorySchema = Schema.Struct({
  gradeHistory: Schema.optionalKey(
    GradeHistorySchema.annotate({
      description: 'The grade history information of the submission, if present.',
    }),
  ),
  stateHistory: Schema.optionalKey(
    StateHistorySchema.annotate({
      description: 'The state history information of the submission, if present.',
    }),
  ),
}).annotate({
  description: 'The history of the submission. This currently includes state and grade histories.',
})

export type SubmissionHistory = Schema.Schema.Type<typeof SubmissionHistorySchema>

export const StudentSubmissionSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute link to the submission in the Classroom web UI. Read-only.',
    }),
  ),
  assignedGrade: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
    }),
  ),
  assignmentSubmission: Schema.optionalKey(
    AssignmentSubmissionSchema.annotate({
      description:
        'Submission content when course_work_type is ASSIGNMENT. Students can modify this content using ModifyAttachments.',
    }),
  ),
  associatedWithDeveloper: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
    }),
  ),
  courseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the course. Read-only.' }),
  ),
  courseWorkId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the course work this corresponds to. Read-only.',
    }),
  ),
  courseWorkType: Schema.optionalKey(
    Schema.Literals([
      'COURSE_WORK_TYPE_UNSPECIFIED',
      'ASSIGNMENT',
      'SHORT_ANSWER_QUESTION',
      'MULTIPLE_CHOICE_QUESTION',
    ]).annotate({ description: 'Type of course work this submission is for. Read-only.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
    }),
  ),
  draftGrade: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Classroom-assigned Identifier for the student submission. This is unique among submissions for the relevant course work. Read-only.',
    }),
  ),
  late: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this submission is late. Read-only.' }),
  ),
  multipleChoiceSubmission: Schema.optionalKey(
    MultipleChoiceSubmissionSchema.annotate({
      description: 'Submission content when course_work_type is MULTIPLE_CHOICE_QUESTION.',
    }),
  ),
  shortAnswerSubmission: Schema.optionalKey(
    ShortAnswerSubmissionSchema.annotate({
      description: 'Submission content when course_work_type is SHORT_ANSWER_QUESTION.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'SUBMISSION_STATE_UNSPECIFIED',
      'NEW',
      'CREATED',
      'TURNED_IN',
      'RETURNED',
      'RECLAIMED_BY_STUDENT',
    ]).annotate({ description: 'State of this submission. Read-only.' }),
  ),
  submissionHistory: Schema.optionalKey(
    Schema.Array(SubmissionHistorySchema).annotate({
      description: 'The history of the submission (includes state and grade histories). Read-only.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the student that owns this submission. Read-only.',
    }),
  ),
}).annotate({
  description:
    'Student submission for course work. `StudentSubmission` items are generated when a `CourseWork` item is created. Student submissions that have never been accessed (i.e. with `state` = NEW) may not have a creation time or update time.',
})

export type StudentSubmission = Schema.Schema.Type<typeof StudentSubmissionSchema>

export const ListStudentSubmissionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
  studentSubmissions: Schema.optionalKey(
    Schema.Array(StudentSubmissionSchema).annotate({
      description: 'Student work that matches the request.',
    }),
  ),
}).annotate({ description: 'Response when listing student submissions.' })

export type ListStudentSubmissionsResponse = Schema.Schema.Type<
  typeof ListStudentSubmissionsResponseSchema
>

export const StudentSchema = Schema.Struct({
  courseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the course. Read-only.' }),
  ),
  profile: Schema.optionalKey(
    UserProfileSchema.annotate({
      description: 'Global user information for the student. Read-only.',
    }),
  ),
  studentWorkFolder: Schema.optionalKey(
    DriveFolderSchema.annotate({
      description:
        "Information about a Drive Folder for this student's work in this course. Only visible to the student and domain administrators. Read-only.",
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
    }),
  ),
}).annotate({ description: 'Student in a course.' })

export type Student = Schema.Schema.Type<typeof StudentSchema>

export const ListStudentsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
  students: Schema.optionalKey(
    Schema.Array(StudentSchema).annotate({ description: 'Students who match the list request.' }),
  ),
}).annotate({ description: 'Response when listing students.' })

export type ListStudentsResponse = Schema.Schema.Type<typeof ListStudentsResponseSchema>

export const TeacherSchema = Schema.Struct({
  courseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the course. Read-only.' }),
  ),
  profile: Schema.optionalKey(
    UserProfileSchema.annotate({
      description: 'Global user information for the teacher. Read-only.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
    }),
  ),
}).annotate({ description: 'Teacher of a course.' })

export type Teacher = Schema.Schema.Type<typeof TeacherSchema>

export const ListTeachersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
  teachers: Schema.optionalKey(
    Schema.Array(TeacherSchema).annotate({ description: 'Teachers who match the list request.' }),
  ),
}).annotate({ description: 'Response when listing teachers.' })

export type ListTeachersResponse = Schema.Schema.Type<typeof ListTeachersResponseSchema>

export const TopicSchema = Schema.Struct({
  courseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the course. Read-only.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
    }),
  ),
  topicId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the topic. Read-only.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the topic was last updated by the system. Read-only.',
    }),
  ),
}).annotate({ description: 'Topic created by a teacher for the course' })

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const ListTopicResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token identifying the next page of results to return. If empty, no further results are available.',
    }),
  ),
  topic: Schema.optionalKey(
    Schema.Array(TopicSchema).annotate({ description: 'Topic items that match the request.' }),
  ),
}).annotate({ description: 'Response when listing topics.' })

export type ListTopicResponse = Schema.Schema.Type<typeof ListTopicResponseSchema>

export const ModifyIndividualStudentsOptionsSchema = Schema.Struct({
  addStudentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of students to be added as having access to this coursework/announcement.',
    }),
  ),
  removeStudentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'IDs of students to be removed from having access to this coursework/announcement.',
    }),
  ),
}).annotate({
  description:
    'Contains fields to add or remove students from a course work or announcement where the `assigneeMode` is set to `INDIVIDUAL_STUDENTS`.',
})

export type ModifyIndividualStudentsOptions = Schema.Schema.Type<
  typeof ModifyIndividualStudentsOptionsSchema
>

export const ModifyAnnouncementAssigneesRequestSchema = Schema.Struct({
  assigneeMode: Schema.optionalKey(
    Schema.Literals(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']).annotate({
      description:
        'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
    }),
  ),
  modifyIndividualStudentsOptions: Schema.optionalKey(
    ModifyIndividualStudentsOptionsSchema.annotate({
      description:
        'Set which students can view or cannot view the announcement. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
    }),
  ),
}).annotate({ description: 'Request to modify assignee mode and options of an announcement.' })

export type ModifyAnnouncementAssigneesRequest = Schema.Schema.Type<
  typeof ModifyAnnouncementAssigneesRequestSchema
>

export const ModifyAttachmentsRequestSchema = Schema.Struct({
  addAttachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description:
        'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
    }),
  ),
}).annotate({ description: 'Request to modify the attachments of a student submission.' })

export type ModifyAttachmentsRequest = Schema.Schema.Type<typeof ModifyAttachmentsRequestSchema>

export const ModifyCourseWorkAssigneesRequestSchema = Schema.Struct({
  assigneeMode: Schema.optionalKey(
    Schema.Literals(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']).annotate({
      description:
        'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
    }),
  ),
  modifyIndividualStudentsOptions: Schema.optionalKey(
    ModifyIndividualStudentsOptionsSchema.annotate({
      description:
        'Set which students are assigned or not assigned to the coursework. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
    }),
  ),
}).annotate({ description: 'Request to modify assignee mode and options of a coursework.' })

export type ModifyCourseWorkAssigneesRequest = Schema.Schema.Type<
  typeof ModifyCourseWorkAssigneesRequestSchema
>

export const ReclaimStudentSubmissionRequestSchema = Schema.Struct({}).annotate({
  description: 'Request to reclaim a student submission.',
})

export type ReclaimStudentSubmissionRequest = Schema.Schema.Type<
  typeof ReclaimStudentSubmissionRequestSchema
>

export const RegistrationSchema = Schema.Struct({
  cloudPubsubTopic: Schema.optionalKey(
    CloudPubsubTopicSchema.annotate({
      description: 'The Cloud Pub/Sub topic that notifications are to be sent to.',
    }),
  ),
  expiryTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
    }),
  ),
  feed: Schema.optionalKey(
    FeedSchema.annotate({
      description:
        'Specification for the class of notifications that Classroom should deliver to the destination.',
    }),
  ),
  registrationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A server-generated unique identifier for this `Registration`. Read-only.',
    }),
  ),
}).annotate({
  description:
    'An instruction to Classroom to send notifications from the `feed` to the provided destination.',
})

export type Registration = Schema.Schema.Type<typeof RegistrationSchema>

export const ReturnStudentSubmissionRequestSchema = Schema.Struct({}).annotate({
  description: 'Request to return a student submission.',
})

export type ReturnStudentSubmissionRequest = Schema.Schema.Type<
  typeof ReturnStudentSubmissionRequestSchema
>

export const TurnInStudentSubmissionRequestSchema = Schema.Struct({}).annotate({
  description: 'Request to turn in a student submission.',
})

export type TurnInStudentSubmissionRequest = Schema.Schema.Type<
  typeof TurnInStudentSubmissionRequestSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const getV1CoursesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      courseStates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'COURSE_STATE_UNSPECIFIED',
                'ACTIVE',
                'ARCHIVED',
                'PROVISIONED',
                'DECLINED',
                'SUSPENDED',
              ]),
            ),
          ),
        ),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      studentId: Schema.optionalKey(Schema.String),
      teacherId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCoursesResponseSchema),
})

export const postV1CoursesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CourseSchema),
  response: Schema.toStandardSchemaV1(CourseSchema),
})

export const getV1CoursesCourseIdAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCourseAliasesResponseSchema),
})

export const postV1CoursesCourseIdAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CourseAliasSchema),
  response: Schema.toStandardSchemaV1(CourseAliasSchema),
})

export const deleteV1CoursesCourseIdAliasesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ courseId: Schema.String, alias: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1CoursesCourseIdAnnouncementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      announcementStates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            ),
          ),
        ),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAnnouncementsResponseSchema),
})

export const postV1CoursesCourseIdAnnouncementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnouncementSchema),
  response: Schema.toStandardSchemaV1(AnnouncementSchema),
})

export const getV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnnouncementSchema),
})

export const deleteV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnouncementSchema),
  response: Schema.toStandardSchemaV1(AnnouncementSchema),
})

export const postV1CoursesCourseIdAnnouncementsIdModifyAssigneesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModifyAnnouncementAssigneesRequestSchema),
  response: Schema.toStandardSchemaV1(AnnouncementSchema),
})

export const getV1CoursesCourseIdCourseWorkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      courseWorkStates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            ),
          ),
        ),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCourseWorkResponseSchema),
})

export const postV1CoursesCourseIdCourseWorkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CourseWorkSchema),
  response: Schema.toStandardSchemaV1(CourseWorkSchema),
})

export const getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ courseId: Schema.String, courseWorkId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      late: Schema.optionalKey(
        Schema.Literals(['LATE_VALUES_UNSPECIFIED', 'LATE_ONLY', 'NOT_LATE_ONLY']),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      states: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'SUBMISSION_STATE_UNSPECIFIED',
                'NEW',
                'CREATED',
                'TURNED_IN',
                'RETURNED',
                'RECLAIMED_BY_STUDENT',
              ]),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListStudentSubmissionsResponseSchema),
})

export const getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ courseId: Schema.String, courseWorkId: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(StudentSubmissionSchema),
})

export const patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ courseId: Schema.String, courseWorkId: Schema.String, id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        updateMask: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(StudentSubmissionSchema),
    response: Schema.toStandardSchemaV1(StudentSubmissionSchema),
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ courseId: Schema.String, courseWorkId: Schema.String, id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ModifyAttachmentsRequestSchema),
    response: Schema.toStandardSchemaV1(StudentSubmissionSchema),
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaimHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ courseId: Schema.String, courseWorkId: Schema.String, id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ReclaimStudentSubmissionRequestSchema),
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturnHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ courseId: Schema.String, courseWorkId: Schema.String, id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ReturnStudentSubmissionRequestSchema),
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnInHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ courseId: Schema.String, courseWorkId: Schema.String, id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(TurnInStudentSubmissionRequestSchema),
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const getV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CourseWorkSchema),
})

export const deleteV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CourseWorkSchema),
  response: Schema.toStandardSchemaV1(CourseWorkSchema),
})

export const postV1CoursesCourseIdCourseWorkIdModifyAssigneesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModifyCourseWorkAssigneesRequestSchema),
  response: Schema.toStandardSchemaV1(CourseWorkSchema),
})

export const getV1CoursesCourseIdCourseWorkMaterialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      courseWorkMaterialStates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'COURSEWORK_MATERIAL_STATE_UNSPECIFIED',
                'PUBLISHED',
                'DRAFT',
                'DELETED',
              ]),
            ),
          ),
        ),
      ),
      materialDriveId: Schema.optionalKey(Schema.String),
      materialLink: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCourseWorkMaterialResponseSchema),
})

export const postV1CoursesCourseIdCourseWorkMaterialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CourseWorkMaterialSchema),
  response: Schema.toStandardSchemaV1(CourseWorkMaterialSchema),
})

export const getV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CourseWorkMaterialSchema),
})

export const deleteV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CourseWorkMaterialSchema),
  response: Schema.toStandardSchemaV1(CourseWorkMaterialSchema),
})

export const getV1CoursesCourseIdStudentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListStudentsResponseSchema),
})

export const postV1CoursesCourseIdStudentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      enrollmentCode: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StudentSchema),
  response: Schema.toStandardSchemaV1(StudentSchema),
})

export const getV1CoursesCourseIdStudentsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ courseId: Schema.String, userId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(StudentSchema),
})

export const deleteV1CoursesCourseIdStudentsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ courseId: Schema.String, userId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1CoursesCourseIdTeachersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTeachersResponseSchema),
})

export const postV1CoursesCourseIdTeachersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TeacherSchema),
  response: Schema.toStandardSchemaV1(TeacherSchema),
})

export const getV1CoursesCourseIdTeachersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ courseId: Schema.String, userId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeacherSchema),
})

export const deleteV1CoursesCourseIdTeachersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ courseId: Schema.String, userId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1CoursesCourseIdTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTopicResponseSchema),
})

export const postV1CoursesCourseIdTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TopicSchema),
  response: Schema.toStandardSchemaV1(TopicSchema),
})

export const getV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TopicSchema),
})

export const deleteV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ courseId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TopicSchema),
  response: Schema.toStandardSchemaV1(TopicSchema),
})

export const getV1CoursesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CourseSchema),
})

export const putV1CoursesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CourseSchema),
  response: Schema.toStandardSchemaV1(CourseSchema),
})

export const deleteV1CoursesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1CoursesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CourseSchema),
  response: Schema.toStandardSchemaV1(CourseSchema),
})

export const getV1InvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      courseId: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      userId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInvitationsResponseSchema),
})

export const postV1InvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvitationSchema),
  response: Schema.toStandardSchemaV1(InvitationSchema),
})

export const getV1InvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvitationSchema),
})

export const deleteV1InvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1InvitationsIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1RegistrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegistrationSchema),
  response: Schema.toStandardSchemaV1(RegistrationSchema),
})

export const deleteV1RegistrationsRegistrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1UserProfilesStudentIdGuardianInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ studentId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      invitedEmailAddress: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      states: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE']),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGuardianInvitationsResponseSchema),
})

export const postV1UserProfilesStudentIdGuardianInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ studentId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GuardianInvitationSchema),
  response: Schema.toStandardSchemaV1(GuardianInvitationSchema),
})

export const getV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ studentId: Schema.String, invitationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GuardianInvitationSchema),
})

export const patchV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ studentId: Schema.String, invitationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GuardianInvitationSchema),
  response: Schema.toStandardSchemaV1(GuardianInvitationSchema),
})

export const getV1UserProfilesStudentIdGuardiansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ studentId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      invitedEmailAddress: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGuardiansResponseSchema),
})

export const getV1UserProfilesStudentIdGuardiansGuardianIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ studentId: Schema.String, guardianId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GuardianSchema),
})

export const deleteV1UserProfilesStudentIdGuardiansGuardianIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ studentId: Schema.String, guardianId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1UserProfilesUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserProfileSchema),
})
