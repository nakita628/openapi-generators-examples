import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IndividualStudentsOptionsSchema = v.pipe(
  v.partial(
    v.object({
      studentIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Identifiers for the students that have access to the coursework/announcement.',
        ),
      ),
    }),
  ),
  v.description(
    'Assignee details about a coursework/announcement. This field is set if and only if `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
  ),
)

export type IndividualStudentsOptions = v.InferOutput<typeof IndividualStudentsOptionsSchema>

export const DriveFileSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('URL that can be used to access the Drive item. Read-only.'),
      ),
      id: v.pipe(v.string(), v.description('Drive API resource ID.')),
      thumbnailUrl: v.pipe(
        v.string(),
        v.description('URL of a thumbnail image of the Drive item. Read-only.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the Drive item. Read-only.')),
    }),
  ),
  v.description('Representation of a Google Drive file.'),
)

export type DriveFile = v.InferOutput<typeof DriveFileSchema>

export const SharedDriveFileSchema = v.pipe(
  v.partial(
    v.object({
      driveFile: v.pipe(DriveFileSchema, v.description('Drive file details.')),
      shareMode: v.pipe(
        v.picklist(['UNKNOWN_SHARE_MODE', 'VIEW', 'EDIT', 'STUDENT_COPY']),
        v.description('Mechanism by which students access the Drive item.'),
      ),
    }),
  ),
  v.description('Drive file that is used as material for course work.'),
)

export type SharedDriveFile = v.InferOutput<typeof SharedDriveFileSchema>

export const FormSchema = v.pipe(
  v.partial(
    v.object({
      formUrl: v.pipe(v.string(), v.description('URL of the form.')),
      responseUrl: v.pipe(
        v.string(),
        v.description(
          'URL of the form responses document. Only set if responses have been recorded and only when the requesting user is an editor of the form. Read-only.',
        ),
      ),
      thumbnailUrl: v.pipe(
        v.string(),
        v.description('URL of a thumbnail image of the Form. Read-only.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the Form. Read-only.')),
    }),
  ),
  v.description('Google Forms item.'),
)

export type Form = v.InferOutput<typeof FormSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.object({
      thumbnailUrl: v.pipe(
        v.string(),
        v.description('URL of a thumbnail image of the target URL. Read-only.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the target of the URL. Read-only.')),
      url: v.pipe(
        v.string(),
        v.description(
          'URL to link to. This must be a valid UTF-8 string containing between 1 and 2024 characters.',
        ),
      ),
    }),
  ),
  v.description('URL item.'),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const YouTubeVideoSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('URL that can be used to view the YouTube video. Read-only.'),
      ),
      id: v.pipe(v.string(), v.description('YouTube API resource ID.')),
      thumbnailUrl: v.pipe(
        v.string(),
        v.description('URL of a thumbnail image of the YouTube video. Read-only.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the YouTube video. Read-only.')),
    }),
  ),
  v.description('YouTube video item.'),
)

export type YouTubeVideo = v.InferOutput<typeof YouTubeVideoSchema>

export const MaterialSchema = v.pipe(
  v.partial(
    v.object({
      driveFile: v.pipe(SharedDriveFileSchema, v.description('Google Drive file material.')),
      form: v.pipe(FormSchema, v.description('Google Forms material.')),
      link: v.pipe(
        LinkSchema,
        v.description(
          'Link material. On creation, this is upgraded to a more appropriate type if possible, and this is reflected in the response.',
        ),
      ),
      youtubeVideo: v.pipe(YouTubeVideoSchema, v.description('YouTube video material.')),
    }),
  ),
  v.description(
    'Material attached to course work. When creating attachments, setting the `form` field is not supported.',
  ),
)

export type Material = v.InferOutput<typeof MaterialSchema>

export const AnnouncementSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description(
          'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
        ),
      ),
      assigneeMode: v.pipe(
        v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
        v.description(
          'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
        ),
      ),
      courseId: v.pipe(v.string(), v.description('Identifier of the course. Read-only.')),
      creationTime: v.pipe(
        v.string(),
        v.description('Timestamp when this announcement was created. Read-only.'),
      ),
      creatorUserId: v.pipe(
        v.string(),
        v.description('Identifier for the user that created the announcement. Read-only.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
        ),
      ),
      individualStudentsOptions: v.pipe(
        IndividualStudentsOptionsSchema,
        v.description(
          'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
        ),
      ),
      materials: v.pipe(
        v.array(MaterialSchema),
        v.description(
          'Additional materials. Announcements must have no more than 20 material items.',
        ),
      ),
      scheduledTime: v.pipe(
        v.string(),
        v.description('Optional timestamp when this announcement is scheduled to be published.'),
      ),
      state: v.pipe(
        v.picklist(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
        v.description('Status of this announcement. If unspecified, the default state is `DRAFT`.'),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Timestamp of the most recent change to this announcement. Read-only.'),
      ),
    }),
  ),
  v.description('Announcement created by a teacher for students of the course'),
)

export type Announcement = v.InferOutput<typeof AnnouncementSchema>

export const DriveFolderSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('URL that can be used to access the Drive folder. Read-only.'),
      ),
      id: v.pipe(v.string(), v.description('Drive API resource ID.')),
      title: v.pipe(v.string(), v.description('Title of the Drive folder. Read-only.')),
    }),
  ),
  v.description('Representation of a Google Drive folder.'),
)

export type DriveFolder = v.InferOutput<typeof DriveFolderSchema>

export const AssignmentSchema = v.pipe(
  v.partial(
    v.object({
      studentWorkFolder: v.pipe(
        DriveFolderSchema,
        v.description(
          'Drive folder where attachments from student submissions are placed. This is only populated for course teachers and administrators.',
        ),
      ),
    }),
  ),
  v.description('Additional details for assignments.'),
)

export type Assignment = v.InferOutput<typeof AssignmentSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      driveFile: v.pipe(DriveFileSchema, v.description('Google Drive file attachment.')),
      form: v.pipe(FormSchema, v.description('Google Forms attachment.')),
      link: v.pipe(LinkSchema, v.description('Link attachment.')),
      youTubeVideo: v.pipe(YouTubeVideoSchema, v.description('Youtube video attachment.')),
    }),
  ),
  v.description(
    'Attachment added to student assignment work. When creating attachments, setting the `form` field is not supported.',
  ),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AssignmentSubmissionSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.pipe(
        v.array(AttachmentSchema),
        v.description(
          'Attachments added by the student. Drive files that correspond to materials with a share mode of STUDENT_COPY may not exist yet if the student has not accessed the assignment in Classroom. Some attachment metadata is only populated if the requesting user has permission to access it. Identifier and alternate_link fields are always available, but others (for example, title) may not be.',
        ),
      ),
    }),
  ),
  v.description('Student work for an assignment.'),
)

export type AssignmentSubmission = v.InferOutput<typeof AssignmentSubmissionSchema>

export const CloudPubsubTopicSchema = v.pipe(
  v.partial(
    v.object({
      topicName: v.pipe(
        v.string(),
        v.description(
          'The `name` field of a Cloud Pub/Sub [Topic](https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
        ),
      ),
    }),
  ),
  v.description(
    'A reference to a Cloud Pub/Sub topic. To register for notifications, the owner of the topic must grant `classroom-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
  ),
)

export type CloudPubsubTopic = v.InferOutput<typeof CloudPubsubTopicSchema>

export const CourseMaterialSchema = v.pipe(
  v.partial(
    v.object({
      driveFile: v.pipe(DriveFileSchema, v.description('Google Drive file attachment.')),
      form: v.pipe(FormSchema, v.description('Google Forms attachment.')),
      link: v.pipe(LinkSchema, v.description('Link atatchment.')),
      youTubeVideo: v.pipe(YouTubeVideoSchema, v.description('Youtube video attachment.')),
    }),
  ),
  v.description('A material attached to a course as part of a material set.'),
)

export type CourseMaterial = v.InferOutput<typeof CourseMaterialSchema>

export const CourseMaterialSetSchema = v.pipe(
  v.partial(
    v.object({
      materials: v.pipe(
        v.array(CourseMaterialSchema),
        v.description('Materials attached to this set.'),
      ),
      title: v.pipe(v.string(), v.description('Title for this set.')),
    }),
  ),
  v.description(
    'A set of materials that appears on the "About" page of the course. These materials might include a syllabus, schedule, or other background information relating to the course as a whole.',
  ),
)

export type CourseMaterialSet = v.InferOutput<typeof CourseMaterialSetSchema>

export const GradeCategorySchema = v.pipe(
  v.partial(
    v.object({
      defaultGradeDenominator: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Default value of denominator. Only applicable when grade calculation type is TOTAL_POINTS.',
        ),
      ),
      id: v.pipe(v.string(), v.description('ID of the grade category.')),
      name: v.pipe(v.string(), v.description('Name of the grade category.')),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The weight of the category average as part of overall average. A weight of 12.34% is represented as 123400 (100% is 1,000,000). The last two digits should always be zero since we use two decimal precision. Only applicable when grade calculation type is WEIGHTED_CATEGORIES.',
        ),
      ),
    }),
  ),
  v.description(
    'Details for a grade category in a course. Coursework may have zero or one grade category, and the category may be used in computing the overall grade. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
  ),
)

export type GradeCategory = v.InferOutput<typeof GradeCategorySchema>

export const GradebookSettingsSchema = v.pipe(
  v.partial(
    v.object({
      calculationType: v.pipe(
        v.picklist(['CALCULATION_TYPE_UNSPECIFIED', 'TOTAL_POINTS', 'WEIGHTED_CATEGORIES']),
        v.description('Indicates how the overall grade is calculated.'),
      ),
      displaySetting: v.pipe(
        v.picklist([
          'DISPLAY_SETTING_UNSPECIFIED',
          'SHOW_OVERALL_GRADE',
          'HIDE_OVERALL_GRADE',
          'SHOW_TEACHERS_ONLY',
        ]),
        v.description('Indicates who can see the overall grade..'),
      ),
      gradeCategories: v.pipe(
        v.array(GradeCategorySchema),
        v.description('Grade categories that are available for coursework in the course.'),
      ),
    }),
  ),
  v.description(
    'The gradebook settings for a course. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
  ),
)

export type GradebookSettings = v.InferOutput<typeof GradebookSettingsSchema>

export const CourseSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('Absolute link to this course in the Classroom web UI. Read-only.'),
      ),
      calendarId: v.pipe(
        v.string(),
        v.description(
          'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
        ),
      ),
      courseGroupEmail: v.pipe(
        v.string(),
        v.description(
          'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
        ),
      ),
      courseMaterialSets: v.pipe(
        v.array(CourseMaterialSetSchema),
        v.description(
          'Sets of materials that appear on the "about" page of this course. Read-only.',
        ),
        v.metadata({ deprecated: true }),
      ),
      courseState: v.pipe(
        v.picklist([
          'COURSE_STATE_UNSPECIFIED',
          'ACTIVE',
          'ARCHIVED',
          'PROVISIONED',
          'DECLINED',
          'SUSPENDED',
        ]),
        v.description('State of the course. If unspecified, the default state is `PROVISIONED`.'),
      ),
      creationTime: v.pipe(
        v.string(),
        v.description(
          'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
        ),
      ),
      descriptionHeading: v.pipe(
        v.string(),
        v.description(
          'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
        ),
      ),
      enrollmentCode: v.pipe(
        v.string(),
        v.description(
          'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
        ),
      ),
      gradebookSettings: v.pipe(
        GradebookSettingsSchema,
        v.description(
          "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
        ),
      ),
      guardiansEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not guardian notifications are enabled for this course. Read-only.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
        ),
      ),
      ownerId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
        ),
      ),
      room: v.pipe(
        v.string(),
        v.description(
          'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
        ),
      ),
      section: v.pipe(
        v.string(),
        v.description(
          'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
        ),
      ),
      teacherFolder: v.pipe(
        DriveFolderSchema,
        v.description(
          'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
        ),
      ),
      teacherGroupEmail: v.pipe(
        v.string(),
        v.description(
          'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
        ),
      ),
    }),
  ),
  v.description('A Course in Classroom.'),
)

export type Course = v.InferOutput<typeof CourseSchema>

export const CourseAliasSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.string(),
        v.description(
          'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
        ),
      ),
    }),
  ),
  v.description(
    "Alternative identifier for a course. An alias uniquely identifies a course. It must be unique within one of the following scopes: * domain: A domain-scoped alias is visible to all users within the alias creator's domain and can be created only by a domain admin. A domain-scoped alias is often used when a course has an identifier external to Classroom. * project: A project-scoped alias is visible to any request from an application using the Developer Console project ID that created the alias and can be created by any project. A project-scoped alias is often used when an application has alternative identifiers. A random value can also be used to avoid duplicate courses in the event of transmission failures, as retrying a request will return `ALREADY_EXISTS` if a previous one has succeeded.",
  ),
)

export type CourseAlias = v.InferOutput<typeof CourseAliasSchema>

export const CourseRosterChangesInfoSchema = v.pipe(
  v.partial(
    v.object({
      courseId: v.pipe(
        v.string(),
        v.description('The `course_id` of the course to subscribe to roster changes for.'),
      ),
    }),
  ),
  v.description('Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`.'),
)

export type CourseRosterChangesInfo = v.InferOutput<typeof CourseRosterChangesInfoSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const TimeOfDaySchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minutes of hour of day. Must be from 0 to 59.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  ),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const MultipleChoiceQuestionSchema = v.pipe(
  v.partial(v.object({ choices: v.pipe(v.array(v.string()), v.description('Possible choices.')) })),
  v.description('Additional details for multiple-choice questions.'),
)

export type MultipleChoiceQuestion = v.InferOutput<typeof MultipleChoiceQuestionSchema>

export const CourseWorkSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description(
          'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
        ),
      ),
      assigneeMode: v.pipe(
        v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
        v.description(
          'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
        ),
      ),
      assignment: v.pipe(
        AssignmentSchema,
        v.description(
          'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
        ),
      ),
      associatedWithDeveloper: v.pipe(
        v.boolean(),
        v.description(
          'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
        ),
      ),
      courseId: v.pipe(v.string(), v.description('Identifier of the course. Read-only.')),
      creationTime: v.pipe(
        v.string(),
        v.description('Timestamp when this course work was created. Read-only.'),
      ),
      creatorUserId: v.pipe(
        v.string(),
        v.description('Identifier for the user that created the coursework. Read-only.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
        ),
      ),
      dueDate: v.pipe(
        DateSchema,
        v.description(
          'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
        ),
      ),
      dueTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
        ),
      ),
      gradeCategory: v.pipe(
        GradeCategorySchema,
        v.description(
          "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Classroom-assigned identifier of this course work, unique per course. Read-only.',
        ),
      ),
      individualStudentsOptions: v.pipe(
        IndividualStudentsOptionsSchema,
        v.description(
          'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
        ),
      ),
      materials: v.pipe(
        v.array(MaterialSchema),
        v.description('Additional materials. CourseWork must have no more than 20 material items.'),
      ),
      maxPoints: v.pipe(
        v.number(),
        v.description(
          'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
        ),
      ),
      multipleChoiceQuestion: v.pipe(
        MultipleChoiceQuestionSchema,
        v.description(
          'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
        ),
      ),
      scheduledTime: v.pipe(
        v.string(),
        v.description('Optional timestamp when this course work is scheduled to be published.'),
      ),
      state: v.pipe(
        v.picklist(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
        v.description('Status of this course work. If unspecified, the default state is `DRAFT`.'),
      ),
      submissionModificationMode: v.pipe(
        v.picklist([
          'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
          'MODIFIABLE_UNTIL_TURNED_IN',
          'MODIFIABLE',
        ]),
        v.description(
          'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
        ),
      ),
      topicId: v.pipe(
        v.string(),
        v.description(
          'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Timestamp of the most recent change to this course work. Read-only.'),
      ),
      workType: v.pipe(
        v.picklist([
          'COURSE_WORK_TYPE_UNSPECIFIED',
          'ASSIGNMENT',
          'SHORT_ANSWER_QUESTION',
          'MULTIPLE_CHOICE_QUESTION',
        ]),
        v.description(
          'Type of this course work. The type is set when the course work is created and cannot be changed.',
        ),
      ),
    }),
  ),
  v.description('Course work created by a teacher for students of the course.'),
)

export type CourseWork = v.InferOutput<typeof CourseWorkSchema>

export const CourseWorkChangesInfoSchema = v.pipe(
  v.partial(
    v.object({
      courseId: v.pipe(
        v.string(),
        v.description('The `course_id` of the course to subscribe to work changes for.'),
      ),
    }),
  ),
  v.description('Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`.'),
)

export type CourseWorkChangesInfo = v.InferOutput<typeof CourseWorkChangesInfoSchema>

export const CourseWorkMaterialSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description(
          'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
        ),
      ),
      assigneeMode: v.pipe(
        v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
        v.description(
          'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
        ),
      ),
      courseId: v.pipe(v.string(), v.description('Identifier of the course. Read-only.')),
      creationTime: v.pipe(
        v.string(),
        v.description('Timestamp when this course work material was created. Read-only.'),
      ),
      creatorUserId: v.pipe(
        v.string(),
        v.description('Identifier for the user that created the course work material. Read-only.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
        ),
      ),
      individualStudentsOptions: v.pipe(
        IndividualStudentsOptionsSchema,
        v.description(
          'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
        ),
      ),
      materials: v.pipe(
        v.array(MaterialSchema),
        v.description(
          'Additional materials. A course work material must have no more than 20 material items.',
        ),
      ),
      scheduledTime: v.pipe(
        v.string(),
        v.description(
          'Optional timestamp when this course work material is scheduled to be published.',
        ),
      ),
      state: v.pipe(
        v.picklist(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
        v.description(
          'Status of this course work material. If unspecified, the default state is `DRAFT`.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
        ),
      ),
      topicId: v.pipe(
        v.string(),
        v.description(
          'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Timestamp of the most recent change to this course work material. Read-only.',
        ),
      ),
    }),
  ),
  v.description('Course work material created by a teacher for students of the course'),
)

export type CourseWorkMaterial = v.InferOutput<typeof CourseWorkMaterialSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FeedSchema = v.pipe(
  v.partial(
    v.object({
      courseRosterChangesInfo: v.pipe(
        CourseRosterChangesInfoSchema,
        v.description(
          'Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`. This field must be specified if `feed_type` is `COURSE_ROSTER_CHANGES`.',
        ),
      ),
      courseWorkChangesInfo: v.pipe(
        CourseWorkChangesInfoSchema,
        v.description(
          'Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`. This field must be specified if `feed_type` is `COURSE_WORK_CHANGES`.',
        ),
      ),
      feedType: v.pipe(
        v.picklist([
          'FEED_TYPE_UNSPECIFIED',
          'DOMAIN_ROSTER_CHANGES',
          'COURSE_ROSTER_CHANGES',
          'COURSE_WORK_CHANGES',
        ]),
        v.description('The type of feed.'),
      ),
    }),
  ),
  v.description(
    'A class of notifications that an application can register to receive. For example: "all roster changes for a domain".',
  ),
)

export type Feed = v.InferOutput<typeof FeedSchema>

export const GlobalPermissionSchema = v.pipe(
  v.partial(
    v.object({
      permission: v.pipe(
        v.picklist(['PERMISSION_UNSPECIFIED', 'CREATE_COURSE']),
        v.description('Permission value.'),
      ),
    }),
  ),
  v.description('Global user permission description.'),
)

export type GlobalPermission = v.InferOutput<typeof GlobalPermissionSchema>

export const GradeHistorySchema = v.pipe(
  v.partial(
    v.object({
      actorUserId: v.pipe(v.string(), v.description('The teacher who made the grade change.')),
      gradeChangeType: v.pipe(
        v.picklist([
          'UNKNOWN_GRADE_CHANGE_TYPE',
          'DRAFT_GRADE_POINTS_EARNED_CHANGE',
          'ASSIGNED_GRADE_POINTS_EARNED_CHANGE',
          'MAX_POINTS_CHANGE',
        ]),
        v.description('The type of grade change at this time in the submission grade history.'),
      ),
      gradeTimestamp: v.pipe(
        v.string(),
        v.description('When the grade of the submission was changed.'),
      ),
      maxPoints: v.pipe(
        v.number(),
        v.description('The denominator of the grade at this time in the submission grade history.'),
      ),
      pointsEarned: v.pipe(
        v.number(),
        v.description('The numerator of the grade at this time in the submission grade history.'),
      ),
    }),
  ),
  v.description('The history of each grade on this submission.'),
)

export type GradeHistory = v.InferOutput<typeof GradeHistorySchema>

export const NameSchema = v.pipe(
  v.partial(
    v.object({
      familyName: v.pipe(v.string(), v.description("The user's last name. Read-only.")),
      fullName: v.pipe(
        v.string(),
        v.description(
          "The user's full name formed by concatenating the first and last name values. Read-only.",
        ),
      ),
      givenName: v.pipe(v.string(), v.description("The user's first name. Read-only.")),
    }),
  ),
  v.description("Details of the user's name."),
)

export type Name = v.InferOutput<typeof NameSchema>

export const UserProfileSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(
        v.string(),
        v.description(
          'Email address of the user. Must request `https://www.googleapis.com/auth/classroom.profile.emails` scope for this field to be populated in a response body. Read-only.',
        ),
      ),
      id: v.pipe(v.string(), v.description('Identifier of the user. Read-only.')),
      name: v.pipe(NameSchema, v.description('Name of the user. Read-only.')),
      permissions: v.pipe(
        v.array(GlobalPermissionSchema),
        v.description('Global permissions of the user. Read-only.'),
      ),
      photoUrl: v.pipe(
        v.string(),
        v.description(
          "URL of user's profile photo. Must request `https://www.googleapis.com/auth/classroom.profile.photos` scope for this field to be populated in a response body. Read-only.",
        ),
      ),
      verifiedTeacher: v.pipe(
        v.boolean(),
        v.description(
          "Represents whether a Google Workspace for Education user's domain administrator has explicitly verified them as being a teacher. This field is always false if the user is not a member of a Google Workspace for Education domain. Read-only",
        ),
      ),
    }),
  ),
  v.description('Global information for a user.'),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const GuardianSchema = v.pipe(
  v.partial(
    v.object({
      guardianId: v.pipe(v.string(), v.description('Identifier for the guardian.')),
      guardianProfile: v.pipe(UserProfileSchema, v.description('User profile for the guardian.')),
      invitedEmailAddress: v.pipe(
        v.string(),
        v.description(
          'The email address to which the initial guardian invitation was sent. This field is only visible to domain administrators.',
        ),
      ),
      studentId: v.pipe(
        v.string(),
        v.description('Identifier for the student to whom the guardian relationship applies.'),
      ),
    }),
  ),
  v.description(
    "Association between a student and a guardian of that student. The guardian may receive information about the student's course work.",
  ),
)

export type Guardian = v.InferOutput<typeof GuardianSchema>

export const GuardianInvitationSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.pipe(
        v.string(),
        v.description('The time that this invitation was created. Read-only.'),
      ),
      invitationId: v.pipe(
        v.string(),
        v.description('Unique identifier for this invitation. Read-only.'),
      ),
      invitedEmailAddress: v.pipe(
        v.string(),
        v.description(
          'Email address that the invitation was sent to. This field is only visible to domain administrators.',
        ),
      ),
      state: v.pipe(
        v.picklist(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE']),
        v.description('The state that this invitation is in.'),
      ),
      studentId: v.pipe(v.string(), v.description('ID of the student (in standard format)')),
    }),
  ),
  v.description(
    'An invitation to become the guardian of a specified user, sent to a specified email address.',
  ),
)

export type GuardianInvitation = v.InferOutput<typeof GuardianInvitationSchema>

export const InvitationSchema = v.pipe(
  v.partial(
    v.object({
      courseId: v.pipe(
        v.string(),
        v.description('Identifier of the course to invite the user to.'),
      ),
      id: v.pipe(v.string(), v.description('Identifier assigned by Classroom. Read-only.')),
      role: v.pipe(
        v.picklist(['COURSE_ROLE_UNSPECIFIED', 'STUDENT', 'TEACHER', 'OWNER']),
        v.description('Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.'),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
        ),
      ),
    }),
  ),
  v.description('An invitation to join a course.'),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const ListAnnouncementsResponseSchema = v.pipe(
  v.partial(
    v.object({
      announcements: v.pipe(
        v.array(AnnouncementSchema),
        v.description('Announcement items that match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response when listing course work.'),
)

export type ListAnnouncementsResponse = v.InferOutput<typeof ListAnnouncementsResponseSchema>

export const ListCourseAliasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      aliases: v.pipe(v.array(CourseAliasSchema), v.description('The course aliases.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response when listing course aliases.'),
)

export type ListCourseAliasesResponse = v.InferOutput<typeof ListCourseAliasesResponseSchema>

export const ListCourseWorkMaterialResponseSchema = v.pipe(
  v.partial(
    v.object({
      courseWorkMaterial: v.pipe(
        v.array(CourseWorkMaterialSchema),
        v.description('Course work material items that match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response when listing course work material.'),
)

export type ListCourseWorkMaterialResponse = v.InferOutput<
  typeof ListCourseWorkMaterialResponseSchema
>

export const ListCourseWorkResponseSchema = v.pipe(
  v.partial(
    v.object({
      courseWork: v.pipe(
        v.array(CourseWorkSchema),
        v.description('Course work items that match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response when listing course work.'),
)

export type ListCourseWorkResponse = v.InferOutput<typeof ListCourseWorkResponseSchema>

export const ListCoursesResponseSchema = v.pipe(
  v.partial(
    v.object({
      courses: v.pipe(v.array(CourseSchema), v.description('Courses that match the list request.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response when listing courses.'),
)

export type ListCoursesResponse = v.InferOutput<typeof ListCoursesResponseSchema>

export const ListGuardianInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      guardianInvitations: v.pipe(
        v.array(GuardianInvitationSchema),
        v.description('Guardian invitations that matched the list request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response when listing guardian invitations.'),
)

export type ListGuardianInvitationsResponse = v.InferOutput<
  typeof ListGuardianInvitationsResponseSchema
>

export const ListGuardiansResponseSchema = v.pipe(
  v.partial(
    v.object({
      guardians: v.pipe(
        v.array(GuardianSchema),
        v.description(
          'Guardians on this page of results that met the criteria specified in the request.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response when listing guardians.'),
)

export type ListGuardiansResponse = v.InferOutput<typeof ListGuardiansResponseSchema>

export const ListInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      invitations: v.pipe(
        v.array(InvitationSchema),
        v.description('Invitations that match the list request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
    }),
  ),
  v.description('Response when listing invitations.'),
)

export type ListInvitationsResponse = v.InferOutput<typeof ListInvitationsResponseSchema>

export const MultipleChoiceSubmissionSchema = v.pipe(
  v.partial(v.object({ answer: v.pipe(v.string(), v.description("Student's select choice.")) })),
  v.description('Student work for a multiple-choice question.'),
)

export type MultipleChoiceSubmission = v.InferOutput<typeof MultipleChoiceSubmissionSchema>

export const ShortAnswerSubmissionSchema = v.pipe(
  v.partial(
    v.object({
      answer: v.pipe(v.string(), v.description('Student response to a short-answer question.')),
    }),
  ),
  v.description('Student work for a short answer question.'),
)

export type ShortAnswerSubmission = v.InferOutput<typeof ShortAnswerSubmissionSchema>

export const StateHistorySchema = v.pipe(
  v.partial(
    v.object({
      actorUserId: v.pipe(v.string(), v.description('The teacher or student who made the change.')),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'CREATED',
          'TURNED_IN',
          'RETURNED',
          'RECLAIMED_BY_STUDENT',
          'STUDENT_EDITED_AFTER_TURN_IN',
        ]),
        v.description('The workflow pipeline stage.'),
      ),
      stateTimestamp: v.pipe(v.string(), v.description('When the submission entered this state.')),
    }),
  ),
  v.description('The history of each state this submission has been in.'),
)

export type StateHistory = v.InferOutput<typeof StateHistorySchema>

export const SubmissionHistorySchema = v.pipe(
  v.partial(
    v.object({
      gradeHistory: v.pipe(
        GradeHistorySchema,
        v.description('The grade history information of the submission, if present.'),
      ),
      stateHistory: v.pipe(
        StateHistorySchema,
        v.description('The state history information of the submission, if present.'),
      ),
    }),
  ),
  v.description(
    'The history of the submission. This currently includes state and grade histories.',
  ),
)

export type SubmissionHistory = v.InferOutput<typeof SubmissionHistorySchema>

export const StudentSubmissionSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('Absolute link to the submission in the Classroom web UI. Read-only.'),
      ),
      assignedGrade: v.pipe(
        v.number(),
        v.description(
          'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
        ),
      ),
      assignmentSubmission: v.pipe(
        AssignmentSubmissionSchema,
        v.description(
          'Submission content when course_work_type is ASSIGNMENT. Students can modify this content using ModifyAttachments.',
        ),
      ),
      associatedWithDeveloper: v.pipe(
        v.boolean(),
        v.description(
          'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
        ),
      ),
      courseId: v.pipe(v.string(), v.description('Identifier of the course. Read-only.')),
      courseWorkId: v.pipe(
        v.string(),
        v.description('Identifier for the course work this corresponds to. Read-only.'),
      ),
      courseWorkType: v.pipe(
        v.picklist([
          'COURSE_WORK_TYPE_UNSPECIFIED',
          'ASSIGNMENT',
          'SHORT_ANSWER_QUESTION',
          'MULTIPLE_CHOICE_QUESTION',
        ]),
        v.description('Type of course work this submission is for. Read-only.'),
      ),
      creationTime: v.pipe(
        v.string(),
        v.description(
          'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
        ),
      ),
      draftGrade: v.pipe(
        v.number(),
        v.description(
          'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Classroom-assigned Identifier for the student submission. This is unique among submissions for the relevant course work. Read-only.',
        ),
      ),
      late: v.pipe(v.boolean(), v.description('Whether this submission is late. Read-only.')),
      multipleChoiceSubmission: v.pipe(
        MultipleChoiceSubmissionSchema,
        v.description('Submission content when course_work_type is MULTIPLE_CHOICE_QUESTION.'),
      ),
      shortAnswerSubmission: v.pipe(
        ShortAnswerSubmissionSchema,
        v.description('Submission content when course_work_type is SHORT_ANSWER_QUESTION.'),
      ),
      state: v.pipe(
        v.picklist([
          'SUBMISSION_STATE_UNSPECIFIED',
          'NEW',
          'CREATED',
          'TURNED_IN',
          'RETURNED',
          'RECLAIMED_BY_STUDENT',
        ]),
        v.description('State of this submission. Read-only.'),
      ),
      submissionHistory: v.pipe(
        v.array(SubmissionHistorySchema),
        v.description(
          'The history of the submission (includes state and grade histories). Read-only.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.description('Identifier for the student that owns this submission. Read-only.'),
      ),
    }),
  ),
  v.description(
    'Student submission for course work. `StudentSubmission` items are generated when a `CourseWork` item is created. Student submissions that have never been accessed (i.e. with `state` = NEW) may not have a creation time or update time.',
  ),
)

export type StudentSubmission = v.InferOutput<typeof StudentSubmissionSchema>

export const ListStudentSubmissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
      studentSubmissions: v.pipe(
        v.array(StudentSubmissionSchema),
        v.description('Student work that matches the request.'),
      ),
    }),
  ),
  v.description('Response when listing student submissions.'),
)

export type ListStudentSubmissionsResponse = v.InferOutput<
  typeof ListStudentSubmissionsResponseSchema
>

export const StudentSchema = v.pipe(
  v.partial(
    v.object({
      courseId: v.pipe(v.string(), v.description('Identifier of the course. Read-only.')),
      profile: v.pipe(
        UserProfileSchema,
        v.description('Global user information for the student. Read-only.'),
      ),
      studentWorkFolder: v.pipe(
        DriveFolderSchema,
        v.description(
          "Information about a Drive Folder for this student's work in this course. Only visible to the student and domain administrators. Read-only.",
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
        ),
      ),
    }),
  ),
  v.description('Student in a course.'),
)

export type Student = v.InferOutput<typeof StudentSchema>

export const ListStudentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
      students: v.pipe(
        v.array(StudentSchema),
        v.description('Students who match the list request.'),
      ),
    }),
  ),
  v.description('Response when listing students.'),
)

export type ListStudentsResponse = v.InferOutput<typeof ListStudentsResponseSchema>

export const TeacherSchema = v.pipe(
  v.partial(
    v.object({
      courseId: v.pipe(v.string(), v.description('Identifier of the course. Read-only.')),
      profile: v.pipe(
        UserProfileSchema,
        v.description('Global user information for the teacher. Read-only.'),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
        ),
      ),
    }),
  ),
  v.description('Teacher of a course.'),
)

export type Teacher = v.InferOutput<typeof TeacherSchema>

export const ListTeachersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
      teachers: v.pipe(
        v.array(TeacherSchema),
        v.description('Teachers who match the list request.'),
      ),
    }),
  ),
  v.description('Response when listing teachers.'),
)

export type ListTeachersResponse = v.InferOutput<typeof ListTeachersResponseSchema>

export const TopicSchema = v.pipe(
  v.partial(
    v.object({
      courseId: v.pipe(v.string(), v.description('Identifier of the course. Read-only.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
        ),
      ),
      topicId: v.pipe(v.string(), v.description('Unique identifier for the topic. Read-only.')),
      updateTime: v.pipe(
        v.string(),
        v.description('The time the topic was last updated by the system. Read-only.'),
      ),
    }),
  ),
  v.description('Topic created by a teacher for the course'),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const ListTopicResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token identifying the next page of results to return. If empty, no further results are available.',
        ),
      ),
      topic: v.pipe(v.array(TopicSchema), v.description('Topic items that match the request.')),
    }),
  ),
  v.description('Response when listing topics.'),
)

export type ListTopicResponse = v.InferOutput<typeof ListTopicResponseSchema>

export const ModifyIndividualStudentsOptionsSchema = v.pipe(
  v.partial(
    v.object({
      addStudentIds: v.pipe(
        v.array(v.string()),
        v.description(
          'IDs of students to be added as having access to this coursework/announcement.',
        ),
      ),
      removeStudentIds: v.pipe(
        v.array(v.string()),
        v.description(
          'IDs of students to be removed from having access to this coursework/announcement.',
        ),
      ),
    }),
  ),
  v.description(
    'Contains fields to add or remove students from a course work or announcement where the `assigneeMode` is set to `INDIVIDUAL_STUDENTS`.',
  ),
)

export type ModifyIndividualStudentsOptions = v.InferOutput<
  typeof ModifyIndividualStudentsOptionsSchema
>

export const ModifyAnnouncementAssigneesRequestSchema = v.pipe(
  v.partial(
    v.object({
      assigneeMode: v.pipe(
        v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
        v.description(
          'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
        ),
      ),
      modifyIndividualStudentsOptions: v.pipe(
        ModifyIndividualStudentsOptionsSchema,
        v.description(
          'Set which students can view or cannot view the announcement. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
        ),
      ),
    }),
  ),
  v.description('Request to modify assignee mode and options of an announcement.'),
)

export type ModifyAnnouncementAssigneesRequest = v.InferOutput<
  typeof ModifyAnnouncementAssigneesRequestSchema
>

export const ModifyAttachmentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      addAttachments: v.pipe(
        v.array(AttachmentSchema),
        v.description(
          'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
        ),
      ),
    }),
  ),
  v.description('Request to modify the attachments of a student submission.'),
)

export type ModifyAttachmentsRequest = v.InferOutput<typeof ModifyAttachmentsRequestSchema>

export const ModifyCourseWorkAssigneesRequestSchema = v.pipe(
  v.partial(
    v.object({
      assigneeMode: v.pipe(
        v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
        v.description(
          'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
        ),
      ),
      modifyIndividualStudentsOptions: v.pipe(
        ModifyIndividualStudentsOptionsSchema,
        v.description(
          'Set which students are assigned or not assigned to the coursework. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
        ),
      ),
    }),
  ),
  v.description('Request to modify assignee mode and options of a coursework.'),
)

export type ModifyCourseWorkAssigneesRequest = v.InferOutput<
  typeof ModifyCourseWorkAssigneesRequestSchema
>

export const ReclaimStudentSubmissionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to reclaim a student submission.'),
)

export type ReclaimStudentSubmissionRequest = v.InferOutput<
  typeof ReclaimStudentSubmissionRequestSchema
>

export const RegistrationSchema = v.pipe(
  v.partial(
    v.object({
      cloudPubsubTopic: v.pipe(
        CloudPubsubTopicSchema,
        v.description('The Cloud Pub/Sub topic that notifications are to be sent to.'),
      ),
      expiryTime: v.pipe(
        v.string(),
        v.description(
          'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
        ),
      ),
      feed: v.pipe(
        FeedSchema,
        v.description(
          'Specification for the class of notifications that Classroom should deliver to the destination.',
        ),
      ),
      registrationId: v.pipe(
        v.string(),
        v.description('A server-generated unique identifier for this `Registration`. Read-only.'),
      ),
    }),
  ),
  v.description(
    'An instruction to Classroom to send notifications from the `feed` to the provided destination.',
  ),
)

export type Registration = v.InferOutput<typeof RegistrationSchema>

export const ReturnStudentSubmissionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to return a student submission.'),
)

export type ReturnStudentSubmissionRequest = v.InferOutput<
  typeof ReturnStudentSubmissionRequestSchema
>

export const TurnInStudentSubmissionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to turn in a student submission.'),
)

export type TurnInStudentSubmissionRequest = v.InferOutput<
  typeof TurnInStudentSubmissionRequestSchema
>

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
      courseStates: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'COURSE_STATE_UNSPECIFIED',
            'ACTIVE',
            'ARCHIVED',
            'PROVISIONED',
            'DECLINED',
            'SUSPENDED',
          ]),
        ),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      studentId: v.string(),
      teacherId: v.string(),
    }),
  ),
  response: ListCoursesResponseSchema,
})

export const postV1CoursesHandler = defineHandler({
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
  json: CourseSchema,
  response: CourseSchema,
})

export const getV1CoursesCourseIdAliasesHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCourseAliasesResponseSchema,
})

export const postV1CoursesCourseIdAliasesHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
  json: CourseAliasSchema,
  response: CourseAliasSchema,
})

export const deleteV1CoursesCourseIdAliasesAliasHandler = defineHandler({
  param: v.object({ courseId: v.string(), alias: v.string() }),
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
  response: EmptySchema,
})

export const getV1CoursesCourseIdAnnouncementsHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
      announcementStates: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
      ),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAnnouncementsResponseSchema,
})

export const postV1CoursesCourseIdAnnouncementsHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
  json: AnnouncementSchema,
  response: AnnouncementSchema,
})

export const getV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  response: AnnouncementSchema,
})

export const deleteV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  response: EmptySchema,
})

export const patchV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: AnnouncementSchema,
  response: AnnouncementSchema,
})

export const postV1CoursesCourseIdAnnouncementsIdModifyAssigneesHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  json: ModifyAnnouncementAssigneesRequestSchema,
  response: AnnouncementSchema,
})

export const getV1CoursesCourseIdCourseWorkHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
      courseWorkStates: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
      ),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCourseWorkResponseSchema,
})

export const postV1CoursesCourseIdCourseWorkHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
  json: CourseWorkSchema,
  response: CourseWorkSchema,
})

export const getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsHandler = defineHandler({
  param: v.object({ courseId: v.string(), courseWorkId: v.string() }),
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
      late: v.picklist(['LATE_VALUES_UNSPECIFIED', 'LATE_ONLY', 'NOT_LATE_ONLY']),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      states: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'SUBMISSION_STATE_UNSPECIFIED',
            'NEW',
            'CREATED',
            'TURNED_IN',
            'RETURNED',
            'RECLAIMED_BY_STUDENT',
          ]),
        ),
      ),
      userId: v.string(),
    }),
  ),
  response: ListStudentSubmissionsResponseSchema,
})

export const getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), courseWorkId: v.string(), id: v.string() }),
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
  response: StudentSubmissionSchema,
})

export const patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler =
  defineHandler({
    param: v.object({ courseId: v.string(), courseWorkId: v.string(), id: v.string() }),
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
        updateMask: v.string(),
      }),
    ),
    json: StudentSubmissionSchema,
    response: StudentSubmissionSchema,
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachmentsHandler =
  defineHandler({
    param: v.object({ courseId: v.string(), courseWorkId: v.string(), id: v.string() }),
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
    json: ModifyAttachmentsRequestSchema,
    response: StudentSubmissionSchema,
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaimHandler =
  defineHandler({
    param: v.object({ courseId: v.string(), courseWorkId: v.string(), id: v.string() }),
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
    json: ReclaimStudentSubmissionRequestSchema,
    response: EmptySchema,
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturnHandler =
  defineHandler({
    param: v.object({ courseId: v.string(), courseWorkId: v.string(), id: v.string() }),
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
    json: ReturnStudentSubmissionRequestSchema,
    response: EmptySchema,
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnInHandler =
  defineHandler({
    param: v.object({ courseId: v.string(), courseWorkId: v.string(), id: v.string() }),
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
    json: TurnInStudentSubmissionRequestSchema,
    response: EmptySchema,
  })

export const getV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  response: CourseWorkSchema,
})

export const deleteV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  response: EmptySchema,
})

export const patchV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: CourseWorkSchema,
  response: CourseWorkSchema,
})

export const postV1CoursesCourseIdCourseWorkIdModifyAssigneesHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  json: ModifyCourseWorkAssigneesRequestSchema,
  response: CourseWorkSchema,
})

export const getV1CoursesCourseIdCourseWorkMaterialsHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
      courseWorkMaterialStates: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
        ),
      ),
      materialDriveId: v.string(),
      materialLink: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCourseWorkMaterialResponseSchema,
})

export const postV1CoursesCourseIdCourseWorkMaterialsHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
  json: CourseWorkMaterialSchema,
  response: CourseWorkMaterialSchema,
})

export const getV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  response: CourseWorkMaterialSchema,
})

export const deleteV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  response: EmptySchema,
})

export const patchV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: CourseWorkMaterialSchema,
  response: CourseWorkMaterialSchema,
})

export const getV1CoursesCourseIdStudentsHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListStudentsResponseSchema,
})

export const postV1CoursesCourseIdStudentsHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
      enrollmentCode: v.string(),
    }),
  ),
  json: StudentSchema,
  response: StudentSchema,
})

export const getV1CoursesCourseIdStudentsUserIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), userId: v.string() }),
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
  response: StudentSchema,
})

export const deleteV1CoursesCourseIdStudentsUserIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), userId: v.string() }),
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
  response: EmptySchema,
})

export const getV1CoursesCourseIdTeachersHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTeachersResponseSchema,
})

export const postV1CoursesCourseIdTeachersHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
  json: TeacherSchema,
  response: TeacherSchema,
})

export const getV1CoursesCourseIdTeachersUserIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), userId: v.string() }),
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
  response: TeacherSchema,
})

export const deleteV1CoursesCourseIdTeachersUserIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), userId: v.string() }),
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
  response: EmptySchema,
})

export const getV1CoursesCourseIdTopicsHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTopicResponseSchema,
})

export const postV1CoursesCourseIdTopicsHandler = defineHandler({
  param: v.object({ courseId: v.string() }),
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
  json: TopicSchema,
  response: TopicSchema,
})

export const getV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  response: TopicSchema,
})

export const deleteV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
  response: EmptySchema,
})

export const patchV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: v.object({ courseId: v.string(), id: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: TopicSchema,
  response: TopicSchema,
})

export const getV1CoursesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: CourseSchema,
})

export const putV1CoursesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  json: CourseSchema,
  response: CourseSchema,
})

export const deleteV1CoursesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: EmptySchema,
})

export const patchV1CoursesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: CourseSchema,
  response: CourseSchema,
})

export const getV1InvitationsHandler = defineHandler({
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
      courseId: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      userId: v.string(),
    }),
  ),
  response: ListInvitationsResponseSchema,
})

export const postV1InvitationsHandler = defineHandler({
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
  json: InvitationSchema,
  response: InvitationSchema,
})

export const getV1InvitationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: InvitationSchema,
})

export const deleteV1InvitationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: EmptySchema,
})

export const postV1InvitationsIdAcceptHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: EmptySchema,
})

export const postV1RegistrationsHandler = defineHandler({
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
  json: RegistrationSchema,
  response: RegistrationSchema,
})

export const deleteV1RegistrationsRegistrationIdHandler = defineHandler({
  param: v.object({ registrationId: v.string() }),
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
  response: EmptySchema,
})

export const getV1UserProfilesStudentIdGuardianInvitationsHandler = defineHandler({
  param: v.object({ studentId: v.string() }),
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
      invitedEmailAddress: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      states: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE'])),
      ),
    }),
  ),
  response: ListGuardianInvitationsResponseSchema,
})

export const postV1UserProfilesStudentIdGuardianInvitationsHandler = defineHandler({
  param: v.object({ studentId: v.string() }),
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
  json: GuardianInvitationSchema,
  response: GuardianInvitationSchema,
})

export const getV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler = defineHandler({
  param: v.object({ studentId: v.string(), invitationId: v.string() }),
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
  response: GuardianInvitationSchema,
})

export const patchV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler = defineHandler({
  param: v.object({ studentId: v.string(), invitationId: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: GuardianInvitationSchema,
  response: GuardianInvitationSchema,
})

export const getV1UserProfilesStudentIdGuardiansHandler = defineHandler({
  param: v.object({ studentId: v.string() }),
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
      invitedEmailAddress: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListGuardiansResponseSchema,
})

export const getV1UserProfilesStudentIdGuardiansGuardianIdHandler = defineHandler({
  param: v.object({ studentId: v.string(), guardianId: v.string() }),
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
  response: GuardianSchema,
})

export const deleteV1UserProfilesStudentIdGuardiansGuardianIdHandler = defineHandler({
  param: v.object({ studentId: v.string(), guardianId: v.string() }),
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
  response: EmptySchema,
})

export const getV1UserProfilesUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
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
  response: UserProfileSchema,
})
