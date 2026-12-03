import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IndividualStudentsOptionsSchema = z
  .object({
    studentIds: z
      .array(z.string())
      .meta({
        description:
          'Identifiers for the students that have access to the coursework/announcement.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Assignee details about a coursework/announcement. This field is set if and only if `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
  })

export type IndividualStudentsOptions = z.infer<typeof IndividualStudentsOptionsSchema>

export const DriveFileSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'URL that can be used to access the Drive item. Read-only.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Drive API resource ID.' }).exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({ description: 'URL of a thumbnail image of the Drive item. Read-only.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the Drive item. Read-only.' }).exactOptional(),
  })
  .meta({ description: 'Representation of a Google Drive file.' })

export type DriveFile = z.infer<typeof DriveFileSchema>

export const SharedDriveFileSchema = z
  .object({
    driveFile: DriveFileSchema.meta({ description: 'Drive file details.' }).exactOptional(),
    shareMode: z
      .enum(['UNKNOWN_SHARE_MODE', 'VIEW', 'EDIT', 'STUDENT_COPY'])
      .meta({ description: 'Mechanism by which students access the Drive item.' })
      .exactOptional(),
  })
  .meta({ description: 'Drive file that is used as material for course work.' })

export type SharedDriveFile = z.infer<typeof SharedDriveFileSchema>

export const FormSchema = z
  .object({
    formUrl: z.string().meta({ description: 'URL of the form.' }).exactOptional(),
    responseUrl: z
      .string()
      .meta({
        description:
          'URL of the form responses document. Only set if responses have been recorded and only when the requesting user is an editor of the form. Read-only.',
      })
      .exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({ description: 'URL of a thumbnail image of the Form. Read-only.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the Form. Read-only.' }).exactOptional(),
  })
  .meta({ description: 'Google Forms item.' })

export type Form = z.infer<typeof FormSchema>

export const LinkSchema = z
  .object({
    thumbnailUrl: z
      .string()
      .meta({ description: 'URL of a thumbnail image of the target URL. Read-only.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title of the target of the URL. Read-only.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'URL to link to. This must be a valid UTF-8 string containing between 1 and 2024 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'URL item.' })

export type Link = z.infer<typeof LinkSchema>

export const YouTubeVideoSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'URL that can be used to view the YouTube video. Read-only.' })
      .exactOptional(),
    id: z.string().meta({ description: 'YouTube API resource ID.' }).exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({ description: 'URL of a thumbnail image of the YouTube video. Read-only.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title of the YouTube video. Read-only.' })
      .exactOptional(),
  })
  .meta({ description: 'YouTube video item.' })

export type YouTubeVideo = z.infer<typeof YouTubeVideoSchema>

export const MaterialSchema = z
  .object({
    driveFile: SharedDriveFileSchema.meta({
      description: 'Google Drive file material.',
    }).exactOptional(),
    form: FormSchema.meta({ description: 'Google Forms material.' }).exactOptional(),
    link: LinkSchema.meta({
      description:
        'Link material. On creation, this is upgraded to a more appropriate type if possible, and this is reflected in the response.',
    }).exactOptional(),
    youtubeVideo: YouTubeVideoSchema.meta({
      description: 'YouTube video material.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Material attached to course work. When creating attachments, setting the `form` field is not supported.',
  })

export type Material = z.infer<typeof MaterialSchema>

export const AnnouncementSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({
        description:
          'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      })
      .exactOptional(),
    assigneeMode: z
      .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
      .meta({
        description:
          'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
      })
      .exactOptional(),
    courseId: z
      .string()
      .meta({ description: 'Identifier of the course. Read-only.' })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({ description: 'Timestamp when this announcement was created. Read-only.' })
      .exactOptional(),
    creatorUserId: z
      .string()
      .meta({ description: 'Identifier for the user that created the announcement. Read-only.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
      })
      .exactOptional(),
    individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
      description:
        'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
    }).exactOptional(),
    materials: z
      .array(MaterialSchema)
      .meta({
        description:
          'Additional materials. Announcements must have no more than 20 material items.',
      })
      .exactOptional(),
    scheduledTime: z
      .string()
      .meta({
        description: 'Optional timestamp when this announcement is scheduled to be published.',
      })
      .exactOptional(),
    state: z
      .enum(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
      .meta({
        description: 'Status of this announcement. If unspecified, the default state is `DRAFT`.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Timestamp of the most recent change to this announcement. Read-only.' })
      .exactOptional(),
  })
  .meta({ description: 'Announcement created by a teacher for students of the course' })

export type Announcement = z.infer<typeof AnnouncementSchema>

export const DriveFolderSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'URL that can be used to access the Drive folder. Read-only.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Drive API resource ID.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title of the Drive folder. Read-only.' })
      .exactOptional(),
  })
  .meta({ description: 'Representation of a Google Drive folder.' })

export type DriveFolder = z.infer<typeof DriveFolderSchema>

export const AssignmentSchema = z
  .object({
    studentWorkFolder: DriveFolderSchema.meta({
      description:
        'Drive folder where attachments from student submissions are placed. This is only populated for course teachers and administrators.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional details for assignments.' })

export type Assignment = z.infer<typeof AssignmentSchema>

export const AttachmentSchema = z
  .object({
    driveFile: DriveFileSchema.meta({
      description: 'Google Drive file attachment.',
    }).exactOptional(),
    form: FormSchema.meta({ description: 'Google Forms attachment.' }).exactOptional(),
    link: LinkSchema.meta({ description: 'Link attachment.' }).exactOptional(),
    youTubeVideo: YouTubeVideoSchema.meta({
      description: 'Youtube video attachment.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Attachment added to student assignment work. When creating attachments, setting the `form` field is not supported.',
  })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AssignmentSubmissionSchema = z
  .object({
    attachments: z
      .array(AttachmentSchema)
      .meta({
        description:
          'Attachments added by the student. Drive files that correspond to materials with a share mode of STUDENT_COPY may not exist yet if the student has not accessed the assignment in Classroom. Some attachment metadata is only populated if the requesting user has permission to access it. Identifier and alternate_link fields are always available, but others (for example, title) may not be.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Student work for an assignment.' })

export type AssignmentSubmission = z.infer<typeof AssignmentSubmissionSchema>

export const CloudPubsubTopicSchema = z
  .object({
    topicName: z
      .string()
      .meta({
        description:
          'The `name` field of a Cloud Pub/Sub [Topic](https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A reference to a Cloud Pub/Sub topic. To register for notifications, the owner of the topic must grant `classroom-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
  })

export type CloudPubsubTopic = z.infer<typeof CloudPubsubTopicSchema>

export const CourseMaterialSchema = z
  .object({
    driveFile: DriveFileSchema.meta({
      description: 'Google Drive file attachment.',
    }).exactOptional(),
    form: FormSchema.meta({ description: 'Google Forms attachment.' }).exactOptional(),
    link: LinkSchema.meta({ description: 'Link atatchment.' }).exactOptional(),
    youTubeVideo: YouTubeVideoSchema.meta({
      description: 'Youtube video attachment.',
    }).exactOptional(),
  })
  .meta({ description: 'A material attached to a course as part of a material set.' })

export type CourseMaterial = z.infer<typeof CourseMaterialSchema>

export const CourseMaterialSetSchema = z
  .object({
    materials: z
      .array(CourseMaterialSchema)
      .meta({ description: 'Materials attached to this set.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title for this set.' }).exactOptional(),
  })
  .meta({
    description:
      'A set of materials that appears on the "About" page of the course. These materials might include a syllabus, schedule, or other background information relating to the course as a whole.',
  })

export type CourseMaterialSet = z.infer<typeof CourseMaterialSetSchema>

export const GradeCategorySchema = z
  .object({
    defaultGradeDenominator: z
      .int32()
      .meta({
        description:
          'Default value of denominator. Only applicable when grade calculation type is TOTAL_POINTS.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of the grade category.' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the grade category.' }).exactOptional(),
    weight: z
      .int32()
      .meta({
        description:
          'The weight of the category average as part of overall average. A weight of 12.34% is represented as 123400 (100% is 1,000,000). The last two digits should always be zero since we use two decimal precision. Only applicable when grade calculation type is WEIGHTED_CATEGORIES.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details for a grade category in a course. Coursework may have zero or one grade category, and the category may be used in computing the overall grade. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
  })

export type GradeCategory = z.infer<typeof GradeCategorySchema>

export const GradebookSettingsSchema = z
  .object({
    calculationType: z
      .enum(['CALCULATION_TYPE_UNSPECIFIED', 'TOTAL_POINTS', 'WEIGHTED_CATEGORIES'])
      .meta({ description: 'Indicates how the overall grade is calculated.' })
      .exactOptional(),
    displaySetting: z
      .enum([
        'DISPLAY_SETTING_UNSPECIFIED',
        'SHOW_OVERALL_GRADE',
        'HIDE_OVERALL_GRADE',
        'SHOW_TEACHERS_ONLY',
      ])
      .meta({ description: 'Indicates who can see the overall grade..' })
      .exactOptional(),
    gradeCategories: z
      .array(GradeCategorySchema)
      .meta({ description: 'Grade categories that are available for coursework in the course.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The gradebook settings for a course. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
  })

export type GradebookSettings = z.infer<typeof GradebookSettingsSchema>

export const CourseSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'Absolute link to this course in the Classroom web UI. Read-only.' })
      .exactOptional(),
    calendarId: z
      .string()
      .meta({
        description:
          'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
      })
      .exactOptional(),
    courseGroupEmail: z
      .string()
      .meta({
        description:
          'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
      })
      .exactOptional(),
    courseMaterialSets: z
      .array(CourseMaterialSetSchema)
      .meta({
        description: 'Sets of materials that appear on the "about" page of this course. Read-only.',
        deprecated: true,
      })
      .exactOptional(),
    courseState: z
      .enum([
        'COURSE_STATE_UNSPECIFIED',
        'ACTIVE',
        'ARCHIVED',
        'PROVISIONED',
        'DECLINED',
        'SUSPENDED',
      ])
      .meta({
        description: 'State of the course. If unspecified, the default state is `PROVISIONED`.',
      })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
      })
      .exactOptional(),
    descriptionHeading: z
      .string()
      .meta({
        description:
          'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
      })
      .exactOptional(),
    enrollmentCode: z
      .string()
      .meta({
        description:
          'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
      })
      .exactOptional(),
    gradebookSettings: GradebookSettingsSchema.meta({
      description:
        "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
    }).exactOptional(),
    guardiansEnabled: z
      .boolean()
      .meta({
        description:
          'Whether or not guardian notifications are enabled for this course. Read-only.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
      })
      .exactOptional(),
    ownerId: z
      .string()
      .meta({
        description:
          'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
      })
      .exactOptional(),
    room: z
      .string()
      .meta({
        description:
          'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
      })
      .exactOptional(),
    section: z
      .string()
      .meta({
        description:
          'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
      })
      .exactOptional(),
    teacherFolder: DriveFolderSchema.meta({
      description:
        'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
    }).exactOptional(),
    teacherGroupEmail: z
      .string()
      .meta({
        description:
          'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Course in Classroom.' })

export type Course = z.infer<typeof CourseSchema>

export const CourseAliasSchema = z
  .object({
    alias: z
      .string()
      .meta({
        description:
          'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Alternative identifier for a course. An alias uniquely identifies a course. It must be unique within one of the following scopes: * domain: A domain-scoped alias is visible to all users within the alias creator's domain and can be created only by a domain admin. A domain-scoped alias is often used when a course has an identifier external to Classroom. * project: A project-scoped alias is visible to any request from an application using the Developer Console project ID that created the alias and can be created by any project. A project-scoped alias is often used when an application has alternative identifiers. A random value can also be used to avoid duplicate courses in the event of transmission failures, as retrying a request will return `ALREADY_EXISTS` if a previous one has succeeded.",
  })

export type CourseAlias = z.infer<typeof CourseAliasSchema>

export const CourseRosterChangesInfoSchema = z
  .object({
    courseId: z
      .string()
      .meta({ description: 'The `course_id` of the course to subscribe to roster changes for.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`.',
  })

export type CourseRosterChangesInfo = z.infer<typeof CourseRosterChangesInfoSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const TimeOfDaySchema = z
  .object({
    hours: z
      .int32()
      .meta({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'Minutes of hour of day. Must be from 0 to 59.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({ description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.' })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  })

export type TimeOfDay = z.infer<typeof TimeOfDaySchema>

export const MultipleChoiceQuestionSchema = z
  .object({
    choices: z.array(z.string()).meta({ description: 'Possible choices.' }).exactOptional(),
  })
  .meta({ description: 'Additional details for multiple-choice questions.' })

export type MultipleChoiceQuestion = z.infer<typeof MultipleChoiceQuestionSchema>

export const CourseWorkSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({
        description:
          'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      })
      .exactOptional(),
    assigneeMode: z
      .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
      .meta({
        description:
          'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
      })
      .exactOptional(),
    assignment: AssignmentSchema.meta({
      description:
        'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
    }).exactOptional(),
    associatedWithDeveloper: z
      .boolean()
      .meta({
        description:
          'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
      })
      .exactOptional(),
    courseId: z
      .string()
      .meta({ description: 'Identifier of the course. Read-only.' })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({ description: 'Timestamp when this course work was created. Read-only.' })
      .exactOptional(),
    creatorUserId: z
      .string()
      .meta({ description: 'Identifier for the user that created the coursework. Read-only.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
      })
      .exactOptional(),
    dueDate: DateSchema.meta({
      description:
        'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
    }).exactOptional(),
    dueTime: TimeOfDaySchema.meta({
      description:
        'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
    }).exactOptional(),
    gradeCategory: GradeCategorySchema.meta({
      description:
        "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Classroom-assigned identifier of this course work, unique per course. Read-only.',
      })
      .exactOptional(),
    individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
      description:
        'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
    }).exactOptional(),
    materials: z
      .array(MaterialSchema)
      .meta({
        description: 'Additional materials. CourseWork must have no more than 20 material items.',
      })
      .exactOptional(),
    maxPoints: z
      .number()
      .meta({
        description:
          'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
      })
      .exactOptional(),
    multipleChoiceQuestion: MultipleChoiceQuestionSchema.meta({
      description:
        'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
    }).exactOptional(),
    scheduledTime: z
      .string()
      .meta({
        description: 'Optional timestamp when this course work is scheduled to be published.',
      })
      .exactOptional(),
    state: z
      .enum(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
      .meta({
        description: 'Status of this course work. If unspecified, the default state is `DRAFT`.',
      })
      .exactOptional(),
    submissionModificationMode: z
      .enum([
        'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
        'MODIFIABLE_UNTIL_TURNED_IN',
        'MODIFIABLE',
      ])
      .meta({
        description:
          'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
      })
      .exactOptional(),
    topicId: z
      .string()
      .meta({
        description:
          'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Timestamp of the most recent change to this course work. Read-only.' })
      .exactOptional(),
    workType: z
      .enum([
        'COURSE_WORK_TYPE_UNSPECIFIED',
        'ASSIGNMENT',
        'SHORT_ANSWER_QUESTION',
        'MULTIPLE_CHOICE_QUESTION',
      ])
      .meta({
        description:
          'Type of this course work. The type is set when the course work is created and cannot be changed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Course work created by a teacher for students of the course.' })

export type CourseWork = z.infer<typeof CourseWorkSchema>

export const CourseWorkChangesInfoSchema = z
  .object({
    courseId: z
      .string()
      .meta({ description: 'The `course_id` of the course to subscribe to work changes for.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`.' })

export type CourseWorkChangesInfo = z.infer<typeof CourseWorkChangesInfoSchema>

export const CourseWorkMaterialSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({
        description:
          'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
      })
      .exactOptional(),
    assigneeMode: z
      .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
      .meta({
        description:
          'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
      })
      .exactOptional(),
    courseId: z
      .string()
      .meta({ description: 'Identifier of the course. Read-only.' })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({ description: 'Timestamp when this course work material was created. Read-only.' })
      .exactOptional(),
    creatorUserId: z
      .string()
      .meta({
        description: 'Identifier for the user that created the course work material. Read-only.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
      })
      .exactOptional(),
    individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
      description:
        'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
    }).exactOptional(),
    materials: z
      .array(MaterialSchema)
      .meta({
        description:
          'Additional materials. A course work material must have no more than 20 material items.',
      })
      .exactOptional(),
    scheduledTime: z
      .string()
      .meta({
        description:
          'Optional timestamp when this course work material is scheduled to be published.',
      })
      .exactOptional(),
    state: z
      .enum(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
      .meta({
        description:
          'Status of this course work material. If unspecified, the default state is `DRAFT`.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
      })
      .exactOptional(),
    topicId: z
      .string()
      .meta({
        description:
          'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Timestamp of the most recent change to this course work material. Read-only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Course work material created by a teacher for students of the course' })

export type CourseWorkMaterial = z.infer<typeof CourseWorkMaterialSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FeedSchema = z
  .object({
    courseRosterChangesInfo: CourseRosterChangesInfoSchema.meta({
      description:
        'Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`. This field must be specified if `feed_type` is `COURSE_ROSTER_CHANGES`.',
    }).exactOptional(),
    courseWorkChangesInfo: CourseWorkChangesInfoSchema.meta({
      description:
        'Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`. This field must be specified if `feed_type` is `COURSE_WORK_CHANGES`.',
    }).exactOptional(),
    feedType: z
      .enum([
        'FEED_TYPE_UNSPECIFIED',
        'DOMAIN_ROSTER_CHANGES',
        'COURSE_ROSTER_CHANGES',
        'COURSE_WORK_CHANGES',
      ])
      .meta({ description: 'The type of feed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A class of notifications that an application can register to receive. For example: "all roster changes for a domain".',
  })

export type Feed = z.infer<typeof FeedSchema>

export const GlobalPermissionSchema = z
  .object({
    permission: z
      .enum(['PERMISSION_UNSPECIFIED', 'CREATE_COURSE'])
      .meta({ description: 'Permission value.' })
      .exactOptional(),
  })
  .meta({ description: 'Global user permission description.' })

export type GlobalPermission = z.infer<typeof GlobalPermissionSchema>

export const GradeHistorySchema = z
  .object({
    actorUserId: z
      .string()
      .meta({ description: 'The teacher who made the grade change.' })
      .exactOptional(),
    gradeChangeType: z
      .enum([
        'UNKNOWN_GRADE_CHANGE_TYPE',
        'DRAFT_GRADE_POINTS_EARNED_CHANGE',
        'ASSIGNED_GRADE_POINTS_EARNED_CHANGE',
        'MAX_POINTS_CHANGE',
      ])
      .meta({
        description: 'The type of grade change at this time in the submission grade history.',
      })
      .exactOptional(),
    gradeTimestamp: z
      .string()
      .meta({ description: 'When the grade of the submission was changed.' })
      .exactOptional(),
    maxPoints: z
      .number()
      .meta({
        description: 'The denominator of the grade at this time in the submission grade history.',
      })
      .exactOptional(),
    pointsEarned: z
      .number()
      .meta({
        description: 'The numerator of the grade at this time in the submission grade history.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The history of each grade on this submission.' })

export type GradeHistory = z.infer<typeof GradeHistorySchema>

export const NameSchema = z
  .object({
    familyName: z
      .string()
      .meta({ description: "The user's last name. Read-only." })
      .exactOptional(),
    fullName: z
      .string()
      .meta({
        description:
          "The user's full name formed by concatenating the first and last name values. Read-only.",
      })
      .exactOptional(),
    givenName: z
      .string()
      .meta({ description: "The user's first name. Read-only." })
      .exactOptional(),
  })
  .meta({ description: "Details of the user's name." })

export type Name = z.infer<typeof NameSchema>

export const UserProfileSchema = z
  .object({
    emailAddress: z
      .string()
      .meta({
        description:
          'Email address of the user. Must request `https://www.googleapis.com/auth/classroom.profile.emails` scope for this field to be populated in a response body. Read-only.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Identifier of the user. Read-only.' }).exactOptional(),
    name: NameSchema.meta({ description: 'Name of the user. Read-only.' }).exactOptional(),
    permissions: z
      .array(GlobalPermissionSchema)
      .meta({ description: 'Global permissions of the user. Read-only.' })
      .exactOptional(),
    photoUrl: z
      .string()
      .meta({
        description:
          "URL of user's profile photo. Must request `https://www.googleapis.com/auth/classroom.profile.photos` scope for this field to be populated in a response body. Read-only.",
      })
      .exactOptional(),
    verifiedTeacher: z
      .boolean()
      .meta({
        description:
          "Represents whether a Google Workspace for Education user's domain administrator has explicitly verified them as being a teacher. This field is always false if the user is not a member of a Google Workspace for Education domain. Read-only",
      })
      .exactOptional(),
  })
  .meta({ description: 'Global information for a user.' })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const GuardianSchema = z
  .object({
    guardianId: z.string().meta({ description: 'Identifier for the guardian.' }).exactOptional(),
    guardianProfile: UserProfileSchema.meta({
      description: 'User profile for the guardian.',
    }).exactOptional(),
    invitedEmailAddress: z
      .string()
      .meta({
        description:
          'The email address to which the initial guardian invitation was sent. This field is only visible to domain administrators.',
      })
      .exactOptional(),
    studentId: z
      .string()
      .meta({
        description: 'Identifier for the student to whom the guardian relationship applies.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Association between a student and a guardian of that student. The guardian may receive information about the student's course work.",
  })

export type Guardian = z.infer<typeof GuardianSchema>

export const GuardianInvitationSchema = z
  .object({
    creationTime: z
      .string()
      .meta({ description: 'The time that this invitation was created. Read-only.' })
      .exactOptional(),
    invitationId: z
      .string()
      .meta({ description: 'Unique identifier for this invitation. Read-only.' })
      .exactOptional(),
    invitedEmailAddress: z
      .string()
      .meta({
        description:
          'Email address that the invitation was sent to. This field is only visible to domain administrators.',
      })
      .exactOptional(),
    state: z
      .enum(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE'])
      .meta({ description: 'The state that this invitation is in.' })
      .exactOptional(),
    studentId: z
      .string()
      .meta({ description: 'ID of the student (in standard format)' })
      .exactOptional(),
  })
  .meta({
    description:
      'An invitation to become the guardian of a specified user, sent to a specified email address.',
  })

export type GuardianInvitation = z.infer<typeof GuardianInvitationSchema>

export const InvitationSchema = z
  .object({
    courseId: z
      .string()
      .meta({ description: 'Identifier of the course to invite the user to.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifier assigned by Classroom. Read-only.' })
      .exactOptional(),
    role: z
      .enum(['COURSE_ROLE_UNSPECIFIED', 'STUDENT', 'TEACHER', 'OWNER'])
      .meta({
        description: 'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      })
      .exactOptional(),
  })
  .meta({ description: 'An invitation to join a course.' })

export type Invitation = z.infer<typeof InvitationSchema>

export const ListAnnouncementsResponseSchema = z
  .object({
    announcements: z
      .array(AnnouncementSchema)
      .meta({ description: 'Announcement items that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing course work.' })

export type ListAnnouncementsResponse = z.infer<typeof ListAnnouncementsResponseSchema>

export const ListCourseAliasesResponseSchema = z
  .object({
    aliases: z
      .array(CourseAliasSchema)
      .meta({ description: 'The course aliases.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing course aliases.' })

export type ListCourseAliasesResponse = z.infer<typeof ListCourseAliasesResponseSchema>

export const ListCourseWorkMaterialResponseSchema = z
  .object({
    courseWorkMaterial: z
      .array(CourseWorkMaterialSchema)
      .meta({ description: 'Course work material items that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing course work material.' })

export type ListCourseWorkMaterialResponse = z.infer<typeof ListCourseWorkMaterialResponseSchema>

export const ListCourseWorkResponseSchema = z
  .object({
    courseWork: z
      .array(CourseWorkSchema)
      .meta({ description: 'Course work items that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing course work.' })

export type ListCourseWorkResponse = z.infer<typeof ListCourseWorkResponseSchema>

export const ListCoursesResponseSchema = z
  .object({
    courses: z
      .array(CourseSchema)
      .meta({ description: 'Courses that match the list request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing courses.' })

export type ListCoursesResponse = z.infer<typeof ListCoursesResponseSchema>

export const ListGuardianInvitationsResponseSchema = z
  .object({
    guardianInvitations: z
      .array(GuardianInvitationSchema)
      .meta({ description: 'Guardian invitations that matched the list request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing guardian invitations.' })

export type ListGuardianInvitationsResponse = z.infer<typeof ListGuardianInvitationsResponseSchema>

export const ListGuardiansResponseSchema = z
  .object({
    guardians: z
      .array(GuardianSchema)
      .meta({
        description:
          'Guardians on this page of results that met the criteria specified in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing guardians.' })

export type ListGuardiansResponse = z.infer<typeof ListGuardiansResponseSchema>

export const ListInvitationsResponseSchema = z
  .object({
    invitations: z
      .array(InvitationSchema)
      .meta({ description: 'Invitations that match the list request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing invitations.' })

export type ListInvitationsResponse = z.infer<typeof ListInvitationsResponseSchema>

export const MultipleChoiceSubmissionSchema = z
  .object({ answer: z.string().meta({ description: "Student's select choice." }).exactOptional() })
  .meta({ description: 'Student work for a multiple-choice question.' })

export type MultipleChoiceSubmission = z.infer<typeof MultipleChoiceSubmissionSchema>

export const ShortAnswerSubmissionSchema = z
  .object({
    answer: z
      .string()
      .meta({ description: 'Student response to a short-answer question.' })
      .exactOptional(),
  })
  .meta({ description: 'Student work for a short answer question.' })

export type ShortAnswerSubmission = z.infer<typeof ShortAnswerSubmissionSchema>

export const StateHistorySchema = z
  .object({
    actorUserId: z
      .string()
      .meta({ description: 'The teacher or student who made the change.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATED',
        'TURNED_IN',
        'RETURNED',
        'RECLAIMED_BY_STUDENT',
        'STUDENT_EDITED_AFTER_TURN_IN',
      ])
      .meta({ description: 'The workflow pipeline stage.' })
      .exactOptional(),
    stateTimestamp: z
      .string()
      .meta({ description: 'When the submission entered this state.' })
      .exactOptional(),
  })
  .meta({ description: 'The history of each state this submission has been in.' })

export type StateHistory = z.infer<typeof StateHistorySchema>

export const SubmissionHistorySchema = z
  .object({
    gradeHistory: GradeHistorySchema.meta({
      description: 'The grade history information of the submission, if present.',
    }).exactOptional(),
    stateHistory: StateHistorySchema.meta({
      description: 'The state history information of the submission, if present.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The history of the submission. This currently includes state and grade histories.',
  })

export type SubmissionHistory = z.infer<typeof SubmissionHistorySchema>

export const StudentSubmissionSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'Absolute link to the submission in the Classroom web UI. Read-only.' })
      .exactOptional(),
    assignedGrade: z
      .number()
      .meta({
        description:
          'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
      })
      .exactOptional(),
    assignmentSubmission: AssignmentSubmissionSchema.meta({
      description:
        'Submission content when course_work_type is ASSIGNMENT. Students can modify this content using ModifyAttachments.',
    }).exactOptional(),
    associatedWithDeveloper: z
      .boolean()
      .meta({
        description:
          'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
      })
      .exactOptional(),
    courseId: z
      .string()
      .meta({ description: 'Identifier of the course. Read-only.' })
      .exactOptional(),
    courseWorkId: z
      .string()
      .meta({ description: 'Identifier for the course work this corresponds to. Read-only.' })
      .exactOptional(),
    courseWorkType: z
      .enum([
        'COURSE_WORK_TYPE_UNSPECIFIED',
        'ASSIGNMENT',
        'SHORT_ANSWER_QUESTION',
        'MULTIPLE_CHOICE_QUESTION',
      ])
      .meta({ description: 'Type of course work this submission is for. Read-only.' })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
      })
      .exactOptional(),
    draftGrade: z
      .number()
      .meta({
        description:
          'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Classroom-assigned Identifier for the student submission. This is unique among submissions for the relevant course work. Read-only.',
      })
      .exactOptional(),
    late: z
      .boolean()
      .meta({ description: 'Whether this submission is late. Read-only.' })
      .exactOptional(),
    multipleChoiceSubmission: MultipleChoiceSubmissionSchema.meta({
      description: 'Submission content when course_work_type is MULTIPLE_CHOICE_QUESTION.',
    }).exactOptional(),
    shortAnswerSubmission: ShortAnswerSubmissionSchema.meta({
      description: 'Submission content when course_work_type is SHORT_ANSWER_QUESTION.',
    }).exactOptional(),
    state: z
      .enum([
        'SUBMISSION_STATE_UNSPECIFIED',
        'NEW',
        'CREATED',
        'TURNED_IN',
        'RETURNED',
        'RECLAIMED_BY_STUDENT',
      ])
      .meta({ description: 'State of this submission. Read-only.' })
      .exactOptional(),
    submissionHistory: z
      .array(SubmissionHistorySchema)
      .meta({
        description:
          'The history of the submission (includes state and grade histories). Read-only.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'Identifier for the student that owns this submission. Read-only.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Student submission for course work. `StudentSubmission` items are generated when a `CourseWork` item is created. Student submissions that have never been accessed (i.e. with `state` = NEW) may not have a creation time or update time.',
  })

export type StudentSubmission = z.infer<typeof StudentSubmissionSchema>

export const ListStudentSubmissionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
    studentSubmissions: z
      .array(StudentSubmissionSchema)
      .meta({ description: 'Student work that matches the request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing student submissions.' })

export type ListStudentSubmissionsResponse = z.infer<typeof ListStudentSubmissionsResponseSchema>

export const StudentSchema = z
  .object({
    courseId: z
      .string()
      .meta({ description: 'Identifier of the course. Read-only.' })
      .exactOptional(),
    profile: UserProfileSchema.meta({
      description: 'Global user information for the student. Read-only.',
    }).exactOptional(),
    studentWorkFolder: DriveFolderSchema.meta({
      description:
        "Information about a Drive Folder for this student's work in this course. Only visible to the student and domain administrators. Read-only.",
    }).exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      })
      .exactOptional(),
  })
  .meta({ description: 'Student in a course.' })

export type Student = z.infer<typeof StudentSchema>

export const ListStudentsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
    students: z
      .array(StudentSchema)
      .meta({ description: 'Students who match the list request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing students.' })

export type ListStudentsResponse = z.infer<typeof ListStudentsResponseSchema>

export const TeacherSchema = z
  .object({
    courseId: z
      .string()
      .meta({ description: 'Identifier of the course. Read-only.' })
      .exactOptional(),
    profile: UserProfileSchema.meta({
      description: 'Global user information for the teacher. Read-only.',
    }).exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
      })
      .exactOptional(),
  })
  .meta({ description: 'Teacher of a course.' })

export type Teacher = z.infer<typeof TeacherSchema>

export const ListTeachersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
    teachers: z
      .array(TeacherSchema)
      .meta({ description: 'Teachers who match the list request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing teachers.' })

export type ListTeachersResponse = z.infer<typeof ListTeachersResponseSchema>

export const TopicSchema = z
  .object({
    courseId: z
      .string()
      .meta({ description: 'Identifier of the course. Read-only.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
      })
      .exactOptional(),
    topicId: z
      .string()
      .meta({ description: 'Unique identifier for the topic. Read-only.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time the topic was last updated by the system. Read-only.' })
      .exactOptional(),
  })
  .meta({ description: 'Topic created by a teacher for the course' })

export type Topic = z.infer<typeof TopicSchema>

export const ListTopicResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token identifying the next page of results to return. If empty, no further results are available.',
      })
      .exactOptional(),
    topic: z
      .array(TopicSchema)
      .meta({ description: 'Topic items that match the request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response when listing topics.' })

export type ListTopicResponse = z.infer<typeof ListTopicResponseSchema>

export const ModifyIndividualStudentsOptionsSchema = z
  .object({
    addStudentIds: z
      .array(z.string())
      .meta({
        description:
          'IDs of students to be added as having access to this coursework/announcement.',
      })
      .exactOptional(),
    removeStudentIds: z
      .array(z.string())
      .meta({
        description:
          'IDs of students to be removed from having access to this coursework/announcement.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains fields to add or remove students from a course work or announcement where the `assigneeMode` is set to `INDIVIDUAL_STUDENTS`.',
  })

export type ModifyIndividualStudentsOptions = z.infer<typeof ModifyIndividualStudentsOptionsSchema>

export const ModifyAnnouncementAssigneesRequestSchema = z
  .object({
    assigneeMode: z
      .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
      .meta({
        description:
          'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
      })
      .exactOptional(),
    modifyIndividualStudentsOptions: ModifyIndividualStudentsOptionsSchema.meta({
      description:
        'Set which students can view or cannot view the announcement. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to modify assignee mode and options of an announcement.' })

export type ModifyAnnouncementAssigneesRequest = z.infer<
  typeof ModifyAnnouncementAssigneesRequestSchema
>

export const ModifyAttachmentsRequestSchema = z
  .object({
    addAttachments: z
      .array(AttachmentSchema)
      .meta({
        description:
          'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to modify the attachments of a student submission.' })

export type ModifyAttachmentsRequest = z.infer<typeof ModifyAttachmentsRequestSchema>

export const ModifyCourseWorkAssigneesRequestSchema = z
  .object({
    assigneeMode: z
      .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
      .meta({
        description:
          'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
      })
      .exactOptional(),
    modifyIndividualStudentsOptions: ModifyIndividualStudentsOptionsSchema.meta({
      description:
        'Set which students are assigned or not assigned to the coursework. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to modify assignee mode and options of a coursework.' })

export type ModifyCourseWorkAssigneesRequest = z.infer<
  typeof ModifyCourseWorkAssigneesRequestSchema
>

export const ReclaimStudentSubmissionRequestSchema = z
  .object({})
  .meta({ description: 'Request to reclaim a student submission.' })

export type ReclaimStudentSubmissionRequest = z.infer<typeof ReclaimStudentSubmissionRequestSchema>

export const RegistrationSchema = z
  .object({
    cloudPubsubTopic: CloudPubsubTopicSchema.meta({
      description: 'The Cloud Pub/Sub topic that notifications are to be sent to.',
    }).exactOptional(),
    expiryTime: z
      .string()
      .meta({
        description:
          'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
      })
      .exactOptional(),
    feed: FeedSchema.meta({
      description:
        'Specification for the class of notifications that Classroom should deliver to the destination.',
    }).exactOptional(),
    registrationId: z
      .string()
      .meta({
        description: 'A server-generated unique identifier for this `Registration`. Read-only.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An instruction to Classroom to send notifications from the `feed` to the provided destination.',
  })

export type Registration = z.infer<typeof RegistrationSchema>

export const ReturnStudentSubmissionRequestSchema = z
  .object({})
  .meta({ description: 'Request to return a student submission.' })

export type ReturnStudentSubmissionRequest = z.infer<typeof ReturnStudentSubmissionRequestSchema>

export const TurnInStudentSubmissionRequestSchema = z
  .object({})
  .meta({ description: 'Request to turn in a student submission.' })

export type TurnInStudentSubmissionRequest = z.infer<typeof TurnInStudentSubmissionRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    courseStates: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'COURSE_STATE_UNSPECIFIED',
            'ACTIVE',
            'ARCHIVED',
            'PROVISIONED',
            'DECLINED',
            'SUSPENDED',
          ]),
        ),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    studentId: z.string().exactOptional(),
    teacherId: z.string().exactOptional(),
  }),
  response: ListCoursesResponseSchema,
})

export const postV1CoursesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CourseSchema,
  response: CourseSchema,
})

export const getV1CoursesCourseIdAliasesHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCourseAliasesResponseSchema,
})

export const postV1CoursesCourseIdAliasesHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CourseAliasSchema,
  response: CourseAliasSchema,
})

export const deleteV1CoursesCourseIdAliasesAliasHandler = defineHandler({
  param: z.object({ courseId: z.string(), alias: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1CoursesCourseIdAnnouncementsHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    announcementStates: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAnnouncementsResponseSchema,
})

export const postV1CoursesCourseIdAnnouncementsHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AnnouncementSchema,
  response: AnnouncementSchema,
})

export const getV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AnnouncementSchema,
})

export const deleteV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: AnnouncementSchema,
  response: AnnouncementSchema,
})

export const postV1CoursesCourseIdAnnouncementsIdModifyAssigneesHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ModifyAnnouncementAssigneesRequestSchema,
  response: AnnouncementSchema,
})

export const getV1CoursesCourseIdCourseWorkHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    courseWorkStates: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCourseWorkResponseSchema,
})

export const postV1CoursesCourseIdCourseWorkHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CourseWorkSchema,
  response: CourseWorkSchema,
})

export const getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsHandler = defineHandler({
  param: z.object({ courseId: z.string(), courseWorkId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    late: z.enum(['LATE_VALUES_UNSPECIFIED', 'LATE_ONLY', 'NOT_LATE_ONLY']).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'SUBMISSION_STATE_UNSPECIFIED',
            'NEW',
            'CREATED',
            'TURNED_IN',
            'RETURNED',
            'RECLAIMED_BY_STUDENT',
          ]),
        ),
      )
      .exactOptional(),
    userId: z.string().exactOptional(),
  }),
  response: ListStudentSubmissionsResponseSchema,
})

export const getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), courseWorkId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: StudentSubmissionSchema,
})

export const patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler =
  defineHandler({
    param: z.object({ courseId: z.string(), courseWorkId: z.string(), id: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
    }),
    json: StudentSubmissionSchema,
    response: StudentSubmissionSchema,
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachmentsHandler =
  defineHandler({
    param: z.object({ courseId: z.string(), courseWorkId: z.string(), id: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: ModifyAttachmentsRequestSchema,
    response: StudentSubmissionSchema,
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaimHandler =
  defineHandler({
    param: z.object({ courseId: z.string(), courseWorkId: z.string(), id: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: ReclaimStudentSubmissionRequestSchema,
    response: EmptySchema,
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturnHandler =
  defineHandler({
    param: z.object({ courseId: z.string(), courseWorkId: z.string(), id: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: ReturnStudentSubmissionRequestSchema,
    response: EmptySchema,
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnInHandler =
  defineHandler({
    param: z.object({ courseId: z.string(), courseWorkId: z.string(), id: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: TurnInStudentSubmissionRequestSchema,
    response: EmptySchema,
  })

export const getV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CourseWorkSchema,
})

export const deleteV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: CourseWorkSchema,
  response: CourseWorkSchema,
})

export const postV1CoursesCourseIdCourseWorkIdModifyAssigneesHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ModifyCourseWorkAssigneesRequestSchema,
  response: CourseWorkSchema,
})

export const getV1CoursesCourseIdCourseWorkMaterialsHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    courseWorkMaterialStates: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
      )
      .exactOptional(),
    materialDriveId: z.string().exactOptional(),
    materialLink: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCourseWorkMaterialResponseSchema,
})

export const postV1CoursesCourseIdCourseWorkMaterialsHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CourseWorkMaterialSchema,
  response: CourseWorkMaterialSchema,
})

export const getV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CourseWorkMaterialSchema,
})

export const deleteV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: CourseWorkMaterialSchema,
  response: CourseWorkMaterialSchema,
})

export const getV1CoursesCourseIdStudentsHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListStudentsResponseSchema,
})

export const postV1CoursesCourseIdStudentsHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    enrollmentCode: z.string().exactOptional(),
  }),
  json: StudentSchema,
  response: StudentSchema,
})

export const getV1CoursesCourseIdStudentsUserIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: StudentSchema,
})

export const deleteV1CoursesCourseIdStudentsUserIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1CoursesCourseIdTeachersHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTeachersResponseSchema,
})

export const postV1CoursesCourseIdTeachersHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TeacherSchema,
  response: TeacherSchema,
})

export const getV1CoursesCourseIdTeachersUserIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TeacherSchema,
})

export const deleteV1CoursesCourseIdTeachersUserIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1CoursesCourseIdTopicsHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTopicResponseSchema,
})

export const postV1CoursesCourseIdTopicsHandler = defineHandler({
  param: z.object({ courseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TopicSchema,
  response: TopicSchema,
})

export const getV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TopicSchema,
})

export const deleteV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: z.object({ courseId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: TopicSchema,
  response: TopicSchema,
})

export const getV1CoursesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CourseSchema,
})

export const putV1CoursesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CourseSchema,
  response: CourseSchema,
})

export const deleteV1CoursesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1CoursesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: CourseSchema,
  response: CourseSchema,
})

export const getV1InvitationsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    courseId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  }),
  response: ListInvitationsResponseSchema,
})

export const postV1InvitationsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InvitationSchema,
  response: InvitationSchema,
})

export const getV1InvitationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: InvitationSchema,
})

export const deleteV1InvitationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1InvitationsIdAcceptHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1RegistrationsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RegistrationSchema,
  response: RegistrationSchema,
})

export const deleteV1RegistrationsRegistrationIdHandler = defineHandler({
  param: z.object({ registrationId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1UserProfilesStudentIdGuardianInvitationsHandler = defineHandler({
  param: z.object({ studentId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    invitedEmailAddress: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE'])),
      )
      .exactOptional(),
  }),
  response: ListGuardianInvitationsResponseSchema,
})

export const postV1UserProfilesStudentIdGuardianInvitationsHandler = defineHandler({
  param: z.object({ studentId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GuardianInvitationSchema,
  response: GuardianInvitationSchema,
})

export const getV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler = defineHandler({
  param: z.object({ studentId: z.string(), invitationId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GuardianInvitationSchema,
})

export const patchV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler = defineHandler({
  param: z.object({ studentId: z.string(), invitationId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GuardianInvitationSchema,
  response: GuardianInvitationSchema,
})

export const getV1UserProfilesStudentIdGuardiansHandler = defineHandler({
  param: z.object({ studentId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    invitedEmailAddress: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListGuardiansResponseSchema,
})

export const getV1UserProfilesStudentIdGuardiansGuardianIdHandler = defineHandler({
  param: z.object({ studentId: z.string(), guardianId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GuardianSchema,
})

export const deleteV1UserProfilesStudentIdGuardiansGuardianIdHandler = defineHandler({
  param: z.object({ studentId: z.string(), guardianId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1UserProfilesUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: UserProfileSchema,
})
