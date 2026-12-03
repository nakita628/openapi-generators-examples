import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IndividualStudentsOptionsSchema = type({
  'studentIds?': type('string[]').describe(
    'Identifiers for the students that have access to the coursework/announcement.',
  ),
}).describe(
  'Assignee details about a coursework/announcement. This field is set if and only if `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
)

export type IndividualStudentsOptions = typeof IndividualStudentsOptionsSchema.infer

export const DriveFileSchema = type({
  'alternateLink?': type('string').describe(
    'URL that can be used to access the Drive item. Read-only.',
  ),
  'id?': type('string').describe('Drive API resource ID.'),
  'thumbnailUrl?': type('string').describe(
    'URL of a thumbnail image of the Drive item. Read-only.',
  ),
  'title?': type('string').describe('Title of the Drive item. Read-only.'),
}).describe('Representation of a Google Drive file.')

export type DriveFile = typeof DriveFileSchema.infer

export const SharedDriveFileSchema = type({
  'driveFile?': DriveFileSchema.describe('Drive file details.'),
  'shareMode?': type("'UNKNOWN_SHARE_MODE' | 'VIEW' | 'EDIT' | 'STUDENT_COPY'").describe(
    'Mechanism by which students access the Drive item.',
  ),
}).describe('Drive file that is used as material for course work.')

export type SharedDriveFile = typeof SharedDriveFileSchema.infer

export const FormSchema = type({
  'formUrl?': type('string').describe('URL of the form.'),
  'responseUrl?': type('string').describe(
    'URL of the form responses document. Only set if responses have been recorded and only when the requesting user is an editor of the form. Read-only.',
  ),
  'thumbnailUrl?': type('string').describe('URL of a thumbnail image of the Form. Read-only.'),
  'title?': type('string').describe('Title of the Form. Read-only.'),
}).describe('Google Forms item.')

export type Form = typeof FormSchema.infer

export const LinkSchema = type({
  'thumbnailUrl?': type('string').describe(
    'URL of a thumbnail image of the target URL. Read-only.',
  ),
  'title?': type('string').describe('Title of the target of the URL. Read-only.'),
  'url?': type('string').describe(
    'URL to link to. This must be a valid UTF-8 string containing between 1 and 2024 characters.',
  ),
}).describe('URL item.')

export type Link = typeof LinkSchema.infer

export const YouTubeVideoSchema = type({
  'alternateLink?': type('string').describe(
    'URL that can be used to view the YouTube video. Read-only.',
  ),
  'id?': type('string').describe('YouTube API resource ID.'),
  'thumbnailUrl?': type('string').describe(
    'URL of a thumbnail image of the YouTube video. Read-only.',
  ),
  'title?': type('string').describe('Title of the YouTube video. Read-only.'),
}).describe('YouTube video item.')

export type YouTubeVideo = typeof YouTubeVideoSchema.infer

export const MaterialSchema = type({
  'driveFile?': SharedDriveFileSchema.describe('Google Drive file material.'),
  'form?': FormSchema.describe('Google Forms material.'),
  'link?': LinkSchema.describe(
    'Link material. On creation, this is upgraded to a more appropriate type if possible, and this is reflected in the response.',
  ),
  'youtubeVideo?': YouTubeVideoSchema.describe('YouTube video material.'),
}).describe(
  'Material attached to course work. When creating attachments, setting the `form` field is not supported.',
)

export type Material = typeof MaterialSchema.infer

export const AnnouncementSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
  ),
  'assigneeMode?': type(
    "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
  ).describe(
    'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
  ),
  'courseId?': type('string').describe('Identifier of the course. Read-only.'),
  'creationTime?': type('string').describe(
    'Timestamp when this announcement was created. Read-only.',
  ),
  'creatorUserId?': type('string').describe(
    'Identifier for the user that created the announcement. Read-only.',
  ),
  'id?': type('string').describe(
    'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
  ),
  'individualStudentsOptions?': IndividualStudentsOptionsSchema.describe(
    'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
  ),
  'materials?': type(MaterialSchema)
    .array()
    .describe('Additional materials. Announcements must have no more than 20 material items.'),
  'scheduledTime?': type('string').describe(
    'Optional timestamp when this announcement is scheduled to be published.',
  ),
  'state?': type("'ANNOUNCEMENT_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'").describe(
    'Status of this announcement. If unspecified, the default state is `DRAFT`.',
  ),
  'text?': type('string').describe(
    'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
  ),
  'updateTime?': type('string').describe(
    'Timestamp of the most recent change to this announcement. Read-only.',
  ),
}).describe('Announcement created by a teacher for students of the course')

export type Announcement = typeof AnnouncementSchema.infer

export const DriveFolderSchema = type({
  'alternateLink?': type('string').describe(
    'URL that can be used to access the Drive folder. Read-only.',
  ),
  'id?': type('string').describe('Drive API resource ID.'),
  'title?': type('string').describe('Title of the Drive folder. Read-only.'),
}).describe('Representation of a Google Drive folder.')

export type DriveFolder = typeof DriveFolderSchema.infer

export const AssignmentSchema = type({
  'studentWorkFolder?': DriveFolderSchema.describe(
    'Drive folder where attachments from student submissions are placed. This is only populated for course teachers and administrators.',
  ),
}).describe('Additional details for assignments.')

export type Assignment = typeof AssignmentSchema.infer

export const AttachmentSchema = type({
  'driveFile?': DriveFileSchema.describe('Google Drive file attachment.'),
  'form?': FormSchema.describe('Google Forms attachment.'),
  'link?': LinkSchema.describe('Link attachment.'),
  'youTubeVideo?': YouTubeVideoSchema.describe('Youtube video attachment.'),
}).describe(
  'Attachment added to student assignment work. When creating attachments, setting the `form` field is not supported.',
)

export type Attachment = typeof AttachmentSchema.infer

export const AssignmentSubmissionSchema = type({
  'attachments?': type(AttachmentSchema)
    .array()
    .describe(
      'Attachments added by the student. Drive files that correspond to materials with a share mode of STUDENT_COPY may not exist yet if the student has not accessed the assignment in Classroom. Some attachment metadata is only populated if the requesting user has permission to access it. Identifier and alternate_link fields are always available, but others (for example, title) may not be.',
    ),
}).describe('Student work for an assignment.')

export type AssignmentSubmission = typeof AssignmentSubmissionSchema.infer

export const CloudPubsubTopicSchema = type({
  'topicName?': type('string').describe(
    'The `name` field of a Cloud Pub/Sub [Topic](https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
  ),
}).describe(
  'A reference to a Cloud Pub/Sub topic. To register for notifications, the owner of the topic must grant `classroom-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
)

export type CloudPubsubTopic = typeof CloudPubsubTopicSchema.infer

export const CourseMaterialSchema = type({
  'driveFile?': DriveFileSchema.describe('Google Drive file attachment.'),
  'form?': FormSchema.describe('Google Forms attachment.'),
  'link?': LinkSchema.describe('Link atatchment.'),
  'youTubeVideo?': YouTubeVideoSchema.describe('Youtube video attachment.'),
}).describe('A material attached to a course as part of a material set.')

export type CourseMaterial = typeof CourseMaterialSchema.infer

export const CourseMaterialSetSchema = type({
  'materials?': type(CourseMaterialSchema).array().describe('Materials attached to this set.'),
  'title?': type('string').describe('Title for this set.'),
}).describe(
  'A set of materials that appears on the "About" page of the course. These materials might include a syllabus, schedule, or other background information relating to the course as a whole.',
)

export type CourseMaterialSet = typeof CourseMaterialSetSchema.infer

export const GradeCategorySchema = type({
  'defaultGradeDenominator?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Default value of denominator. Only applicable when grade calculation type is TOTAL_POINTS.',
  ),
  'id?': type('string').describe('ID of the grade category.'),
  'name?': type('string').describe('Name of the grade category.'),
  'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The weight of the category average as part of overall average. A weight of 12.34% is represented as 123400 (100% is 1,000,000). The last two digits should always be zero since we use two decimal precision. Only applicable when grade calculation type is WEIGHTED_CATEGORIES.',
  ),
}).describe(
  'Details for a grade category in a course. Coursework may have zero or one grade category, and the category may be used in computing the overall grade. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
)

export type GradeCategory = typeof GradeCategorySchema.infer

export const GradebookSettingsSchema = type({
  'calculationType?': type(
    "'CALCULATION_TYPE_UNSPECIFIED' | 'TOTAL_POINTS' | 'WEIGHTED_CATEGORIES'",
  ).describe('Indicates how the overall grade is calculated.'),
  'displaySetting?': type(
    "'DISPLAY_SETTING_UNSPECIFIED' | 'SHOW_OVERALL_GRADE' | 'HIDE_OVERALL_GRADE' | 'SHOW_TEACHERS_ONLY'",
  ).describe('Indicates who can see the overall grade..'),
  'gradeCategories?': type(GradeCategorySchema)
    .array()
    .describe('Grade categories that are available for coursework in the course.'),
}).describe(
  'The gradebook settings for a course. See the [help center article](https://support.google.com/edu/classroom/answer/9184995) for details.',
)

export type GradebookSettings = typeof GradebookSettingsSchema.infer

export const CourseSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to this course in the Classroom web UI. Read-only.',
  ),
  'calendarId?': type('string').describe(
    'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
  ),
  'courseGroupEmail?': type('string').describe(
    'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
  ),
  'courseMaterialSets?': type(CourseMaterialSetSchema)
    .array()
    .describe('Sets of materials that appear on the "about" page of this course. Read-only.'),
  'courseState?': type(
    "'COURSE_STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED' | 'PROVISIONED' | 'DECLINED' | 'SUSPENDED'",
  ).describe('State of the course. If unspecified, the default state is `PROVISIONED`.'),
  'creationTime?': type('string').describe(
    'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
  ),
  'description?': type('string').describe(
    'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
  ),
  'descriptionHeading?': type('string').describe(
    'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
  ),
  'enrollmentCode?': type('string').describe(
    'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
  ),
  'gradebookSettings?': GradebookSettingsSchema.describe(
    "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
  ),
  'guardiansEnabled?': type('boolean').describe(
    'Whether or not guardian notifications are enabled for this course. Read-only.',
  ),
  'id?': type('string').describe(
    'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
  ),
  'name?': type('string').describe(
    'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
  ),
  'ownerId?': type('string').describe(
    'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
  ),
  'room?': type('string').describe(
    'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
  ),
  'section?': type('string').describe(
    'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
  ),
  'teacherFolder?': DriveFolderSchema.describe(
    'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
  ),
  'teacherGroupEmail?': type('string').describe(
    'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
  ),
  'updateTime?': type('string').describe(
    'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
  ),
}).describe('A Course in Classroom.')

export type Course = typeof CourseSchema.infer

export const CourseAliasSchema = type({
  'alias?': type('string').describe(
    'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
  ),
}).describe(
  "Alternative identifier for a course. An alias uniquely identifies a course. It must be unique within one of the following scopes: * domain: A domain-scoped alias is visible to all users within the alias creator's domain and can be created only by a domain admin. A domain-scoped alias is often used when a course has an identifier external to Classroom. * project: A project-scoped alias is visible to any request from an application using the Developer Console project ID that created the alias and can be created by any project. A project-scoped alias is often used when an application has alternative identifiers. A random value can also be used to avoid duplicate courses in the event of transmission failures, as retrying a request will return `ALREADY_EXISTS` if a previous one has succeeded.",
)

export type CourseAlias = typeof CourseAliasSchema.infer

export const CourseRosterChangesInfoSchema = type({
  'courseId?': type('string').describe(
    'The `course_id` of the course to subscribe to roster changes for.',
  ),
}).describe('Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`.')

export type CourseRosterChangesInfo = typeof CourseRosterChangesInfoSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const MultipleChoiceQuestionSchema = type({
  'choices?': type('string[]').describe('Possible choices.'),
}).describe('Additional details for multiple-choice questions.')

export type MultipleChoiceQuestion = typeof MultipleChoiceQuestionSchema.infer

export const CourseWorkSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
  ),
  'assigneeMode?': type(
    "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
  ).describe(
    'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
  ),
  'assignment?': AssignmentSchema.describe(
    'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
  ),
  'associatedWithDeveloper?': type('boolean').describe(
    'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
  ),
  'courseId?': type('string').describe('Identifier of the course. Read-only.'),
  'creationTime?': type('string').describe(
    'Timestamp when this course work was created. Read-only.',
  ),
  'creatorUserId?': type('string').describe(
    'Identifier for the user that created the coursework. Read-only.',
  ),
  'description?': type('string').describe(
    'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
  ),
  'dueDate?': DateSchema.describe(
    'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
  ),
  'dueTime?': TimeOfDaySchema.describe(
    'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
  ),
  'gradeCategory?': GradeCategorySchema.describe(
    "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
  ),
  'id?': type('string').describe(
    'Classroom-assigned identifier of this course work, unique per course. Read-only.',
  ),
  'individualStudentsOptions?': IndividualStudentsOptionsSchema.describe(
    'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
  ),
  'materials?': type(MaterialSchema)
    .array()
    .describe('Additional materials. CourseWork must have no more than 20 material items.'),
  'maxPoints?': type('number').describe(
    'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
  ),
  'multipleChoiceQuestion?': MultipleChoiceQuestionSchema.describe(
    'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
  ),
  'scheduledTime?': type('string').describe(
    'Optional timestamp when this course work is scheduled to be published.',
  ),
  'state?': type("'COURSE_WORK_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'").describe(
    'Status of this course work. If unspecified, the default state is `DRAFT`.',
  ),
  'submissionModificationMode?': type(
    "'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED' | 'MODIFIABLE_UNTIL_TURNED_IN' | 'MODIFIABLE'",
  ).describe(
    'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
  ),
  'title?': type('string').describe(
    'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
  ),
  'topicId?': type('string').describe(
    'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
  ),
  'updateTime?': type('string').describe(
    'Timestamp of the most recent change to this course work. Read-only.',
  ),
  'workType?': type(
    "'COURSE_WORK_TYPE_UNSPECIFIED' | 'ASSIGNMENT' | 'SHORT_ANSWER_QUESTION' | 'MULTIPLE_CHOICE_QUESTION'",
  ).describe(
    'Type of this course work. The type is set when the course work is created and cannot be changed.',
  ),
}).describe('Course work created by a teacher for students of the course.')

export type CourseWork = typeof CourseWorkSchema.infer

export const CourseWorkChangesInfoSchema = type({
  'courseId?': type('string').describe(
    'The `course_id` of the course to subscribe to work changes for.',
  ),
}).describe('Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`.')

export type CourseWorkChangesInfo = typeof CourseWorkChangesInfoSchema.infer

export const CourseWorkMaterialSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
  ),
  'assigneeMode?': type(
    "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
  ).describe(
    'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
  ),
  'courseId?': type('string').describe('Identifier of the course. Read-only.'),
  'creationTime?': type('string').describe(
    'Timestamp when this course work material was created. Read-only.',
  ),
  'creatorUserId?': type('string').describe(
    'Identifier for the user that created the course work material. Read-only.',
  ),
  'description?': type('string').describe(
    'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
  ),
  'id?': type('string').describe(
    'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
  ),
  'individualStudentsOptions?': IndividualStudentsOptionsSchema.describe(
    'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
  ),
  'materials?': type(MaterialSchema)
    .array()
    .describe(
      'Additional materials. A course work material must have no more than 20 material items.',
    ),
  'scheduledTime?': type('string').describe(
    'Optional timestamp when this course work material is scheduled to be published.',
  ),
  'state?': type(
    "'COURSEWORK_MATERIAL_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'",
  ).describe('Status of this course work material. If unspecified, the default state is `DRAFT`.'),
  'title?': type('string').describe(
    'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
  ),
  'topicId?': type('string').describe(
    'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
  ),
  'updateTime?': type('string').describe(
    'Timestamp of the most recent change to this course work material. Read-only.',
  ),
}).describe('Course work material created by a teacher for students of the course')

export type CourseWorkMaterial = typeof CourseWorkMaterialSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FeedSchema = type({
  'courseRosterChangesInfo?': CourseRosterChangesInfoSchema.describe(
    'Information about a `Feed` with a `feed_type` of `COURSE_ROSTER_CHANGES`. This field must be specified if `feed_type` is `COURSE_ROSTER_CHANGES`.',
  ),
  'courseWorkChangesInfo?': CourseWorkChangesInfoSchema.describe(
    'Information about a `Feed` with a `feed_type` of `COURSE_WORK_CHANGES`. This field must be specified if `feed_type` is `COURSE_WORK_CHANGES`.',
  ),
  'feedType?': type(
    "'FEED_TYPE_UNSPECIFIED' | 'DOMAIN_ROSTER_CHANGES' | 'COURSE_ROSTER_CHANGES' | 'COURSE_WORK_CHANGES'",
  ).describe('The type of feed.'),
}).describe(
  'A class of notifications that an application can register to receive. For example: "all roster changes for a domain".',
)

export type Feed = typeof FeedSchema.infer

export const GlobalPermissionSchema = type({
  'permission?': type("'PERMISSION_UNSPECIFIED' | 'CREATE_COURSE'").describe('Permission value.'),
}).describe('Global user permission description.')

export type GlobalPermission = typeof GlobalPermissionSchema.infer

export const GradeHistorySchema = type({
  'actorUserId?': type('string').describe('The teacher who made the grade change.'),
  'gradeChangeType?': type(
    "'UNKNOWN_GRADE_CHANGE_TYPE' | 'DRAFT_GRADE_POINTS_EARNED_CHANGE' | 'ASSIGNED_GRADE_POINTS_EARNED_CHANGE' | 'MAX_POINTS_CHANGE'",
  ).describe('The type of grade change at this time in the submission grade history.'),
  'gradeTimestamp?': type('string').describe('When the grade of the submission was changed.'),
  'maxPoints?': type('number').describe(
    'The denominator of the grade at this time in the submission grade history.',
  ),
  'pointsEarned?': type('number').describe(
    'The numerator of the grade at this time in the submission grade history.',
  ),
}).describe('The history of each grade on this submission.')

export type GradeHistory = typeof GradeHistorySchema.infer

export const NameSchema = type({
  'familyName?': type('string').describe("The user's last name. Read-only."),
  'fullName?': type('string').describe(
    "The user's full name formed by concatenating the first and last name values. Read-only.",
  ),
  'givenName?': type('string').describe("The user's first name. Read-only."),
}).describe("Details of the user's name.")

export type Name = typeof NameSchema.infer

export const UserProfileSchema = type({
  'emailAddress?': type('string').describe(
    'Email address of the user. Must request `https://www.googleapis.com/auth/classroom.profile.emails` scope for this field to be populated in a response body. Read-only.',
  ),
  'id?': type('string').describe('Identifier of the user. Read-only.'),
  'name?': NameSchema.describe('Name of the user. Read-only.'),
  'permissions?': type(GlobalPermissionSchema)
    .array()
    .describe('Global permissions of the user. Read-only.'),
  'photoUrl?': type('string').describe(
    "URL of user's profile photo. Must request `https://www.googleapis.com/auth/classroom.profile.photos` scope for this field to be populated in a response body. Read-only.",
  ),
  'verifiedTeacher?': type('boolean').describe(
    "Represents whether a Google Workspace for Education user's domain administrator has explicitly verified them as being a teacher. This field is always false if the user is not a member of a Google Workspace for Education domain. Read-only",
  ),
}).describe('Global information for a user.')

export type UserProfile = typeof UserProfileSchema.infer

export const GuardianSchema = type({
  'guardianId?': type('string').describe('Identifier for the guardian.'),
  'guardianProfile?': UserProfileSchema.describe('User profile for the guardian.'),
  'invitedEmailAddress?': type('string').describe(
    'The email address to which the initial guardian invitation was sent. This field is only visible to domain administrators.',
  ),
  'studentId?': type('string').describe(
    'Identifier for the student to whom the guardian relationship applies.',
  ),
}).describe(
  "Association between a student and a guardian of that student. The guardian may receive information about the student's course work.",
)

export type Guardian = typeof GuardianSchema.infer

export const GuardianInvitationSchema = type({
  'creationTime?': type('string').describe('The time that this invitation was created. Read-only.'),
  'invitationId?': type('string').describe('Unique identifier for this invitation. Read-only.'),
  'invitedEmailAddress?': type('string').describe(
    'Email address that the invitation was sent to. This field is only visible to domain administrators.',
  ),
  'state?': type("'GUARDIAN_INVITATION_STATE_UNSPECIFIED' | 'PENDING' | 'COMPLETE'").describe(
    'The state that this invitation is in.',
  ),
  'studentId?': type('string').describe('ID of the student (in standard format)'),
}).describe(
  'An invitation to become the guardian of a specified user, sent to a specified email address.',
)

export type GuardianInvitation = typeof GuardianInvitationSchema.infer

export const InvitationSchema = type({
  'courseId?': type('string').describe('Identifier of the course to invite the user to.'),
  'id?': type('string').describe('Identifier assigned by Classroom. Read-only.'),
  'role?': type("'COURSE_ROLE_UNSPECIFIED' | 'STUDENT' | 'TEACHER' | 'OWNER'").describe(
    'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.',
  ),
  'userId?': type('string').describe(
    'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
  ),
}).describe('An invitation to join a course.')

export type Invitation = typeof InvitationSchema.infer

export const ListAnnouncementsResponseSchema = type({
  'announcements?': type(AnnouncementSchema)
    .array()
    .describe('Announcement items that match the request.'),
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
}).describe('Response when listing course work.')

export type ListAnnouncementsResponse = typeof ListAnnouncementsResponseSchema.infer

export const ListCourseAliasesResponseSchema = type({
  'aliases?': type(CourseAliasSchema).array().describe('The course aliases.'),
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
}).describe('Response when listing course aliases.')

export type ListCourseAliasesResponse = typeof ListCourseAliasesResponseSchema.infer

export const ListCourseWorkMaterialResponseSchema = type({
  'courseWorkMaterial?': type(CourseWorkMaterialSchema)
    .array()
    .describe('Course work material items that match the request.'),
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
}).describe('Response when listing course work material.')

export type ListCourseWorkMaterialResponse = typeof ListCourseWorkMaterialResponseSchema.infer

export const ListCourseWorkResponseSchema = type({
  'courseWork?': type(CourseWorkSchema)
    .array()
    .describe('Course work items that match the request.'),
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
}).describe('Response when listing course work.')

export type ListCourseWorkResponse = typeof ListCourseWorkResponseSchema.infer

export const ListCoursesResponseSchema = type({
  'courses?': type(CourseSchema).array().describe('Courses that match the list request.'),
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
}).describe('Response when listing courses.')

export type ListCoursesResponse = typeof ListCoursesResponseSchema.infer

export const ListGuardianInvitationsResponseSchema = type({
  'guardianInvitations?': type(GuardianInvitationSchema)
    .array()
    .describe('Guardian invitations that matched the list request.'),
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
}).describe('Response when listing guardian invitations.')

export type ListGuardianInvitationsResponse = typeof ListGuardianInvitationsResponseSchema.infer

export const ListGuardiansResponseSchema = type({
  'guardians?': type(GuardianSchema)
    .array()
    .describe('Guardians on this page of results that met the criteria specified in the request.'),
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
}).describe('Response when listing guardians.')

export type ListGuardiansResponse = typeof ListGuardiansResponseSchema.infer

export const ListInvitationsResponseSchema = type({
  'invitations?': type(InvitationSchema)
    .array()
    .describe('Invitations that match the list request.'),
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
}).describe('Response when listing invitations.')

export type ListInvitationsResponse = typeof ListInvitationsResponseSchema.infer

export const MultipleChoiceSubmissionSchema = type({
  'answer?': type('string').describe("Student's select choice."),
}).describe('Student work for a multiple-choice question.')

export type MultipleChoiceSubmission = typeof MultipleChoiceSubmissionSchema.infer

export const ShortAnswerSubmissionSchema = type({
  'answer?': type('string').describe('Student response to a short-answer question.'),
}).describe('Student work for a short answer question.')

export type ShortAnswerSubmission = typeof ShortAnswerSubmissionSchema.infer

export const StateHistorySchema = type({
  'actorUserId?': type('string').describe('The teacher or student who made the change.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATED' | 'TURNED_IN' | 'RETURNED' | 'RECLAIMED_BY_STUDENT' | 'STUDENT_EDITED_AFTER_TURN_IN'",
  ).describe('The workflow pipeline stage.'),
  'stateTimestamp?': type('string').describe('When the submission entered this state.'),
}).describe('The history of each state this submission has been in.')

export type StateHistory = typeof StateHistorySchema.infer

export const SubmissionHistorySchema = type({
  'gradeHistory?': GradeHistorySchema.describe(
    'The grade history information of the submission, if present.',
  ),
  'stateHistory?': StateHistorySchema.describe(
    'The state history information of the submission, if present.',
  ),
}).describe('The history of the submission. This currently includes state and grade histories.')

export type SubmissionHistory = typeof SubmissionHistorySchema.infer

export const StudentSubmissionSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to the submission in the Classroom web UI. Read-only.',
  ),
  'assignedGrade?': type('number').describe(
    'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
  ),
  'assignmentSubmission?': AssignmentSubmissionSchema.describe(
    'Submission content when course_work_type is ASSIGNMENT. Students can modify this content using ModifyAttachments.',
  ),
  'associatedWithDeveloper?': type('boolean').describe(
    'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
  ),
  'courseId?': type('string').describe('Identifier of the course. Read-only.'),
  'courseWorkId?': type('string').describe(
    'Identifier for the course work this corresponds to. Read-only.',
  ),
  'courseWorkType?': type(
    "'COURSE_WORK_TYPE_UNSPECIFIED' | 'ASSIGNMENT' | 'SHORT_ANSWER_QUESTION' | 'MULTIPLE_CHOICE_QUESTION'",
  ).describe('Type of course work this submission is for. Read-only.'),
  'creationTime?': type('string').describe(
    'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
  ),
  'draftGrade?': type('number').describe(
    'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
  ),
  'id?': type('string').describe(
    'Classroom-assigned Identifier for the student submission. This is unique among submissions for the relevant course work. Read-only.',
  ),
  'late?': type('boolean').describe('Whether this submission is late. Read-only.'),
  'multipleChoiceSubmission?': MultipleChoiceSubmissionSchema.describe(
    'Submission content when course_work_type is MULTIPLE_CHOICE_QUESTION.',
  ),
  'shortAnswerSubmission?': ShortAnswerSubmissionSchema.describe(
    'Submission content when course_work_type is SHORT_ANSWER_QUESTION.',
  ),
  'state?': type(
    "'SUBMISSION_STATE_UNSPECIFIED' | 'NEW' | 'CREATED' | 'TURNED_IN' | 'RETURNED' | 'RECLAIMED_BY_STUDENT'",
  ).describe('State of this submission. Read-only.'),
  'submissionHistory?': type(SubmissionHistorySchema)
    .array()
    .describe('The history of the submission (includes state and grade histories). Read-only.'),
  'updateTime?': type('string').describe(
    'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
  ),
  'userId?': type('string').describe(
    'Identifier for the student that owns this submission. Read-only.',
  ),
}).describe(
  'Student submission for course work. `StudentSubmission` items are generated when a `CourseWork` item is created. Student submissions that have never been accessed (i.e. with `state` = NEW) may not have a creation time or update time.',
)

export type StudentSubmission = typeof StudentSubmissionSchema.infer

export const ListStudentSubmissionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
  'studentSubmissions?': type(StudentSubmissionSchema)
    .array()
    .describe('Student work that matches the request.'),
}).describe('Response when listing student submissions.')

export type ListStudentSubmissionsResponse = typeof ListStudentSubmissionsResponseSchema.infer

export const StudentSchema = type({
  'courseId?': type('string').describe('Identifier of the course. Read-only.'),
  'profile?': UserProfileSchema.describe('Global user information for the student. Read-only.'),
  'studentWorkFolder?': DriveFolderSchema.describe(
    "Information about a Drive Folder for this student's work in this course. Only visible to the student and domain administrators. Read-only.",
  ),
  'userId?': type('string').describe(
    'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
  ),
}).describe('Student in a course.')

export type Student = typeof StudentSchema.infer

export const ListStudentsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
  'students?': type(StudentSchema).array().describe('Students who match the list request.'),
}).describe('Response when listing students.')

export type ListStudentsResponse = typeof ListStudentsResponseSchema.infer

export const TeacherSchema = type({
  'courseId?': type('string').describe('Identifier of the course. Read-only.'),
  'profile?': UserProfileSchema.describe('Global user information for the teacher. Read-only.'),
  'userId?': type('string').describe(
    'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
  ),
}).describe('Teacher of a course.')

export type Teacher = typeof TeacherSchema.infer

export const ListTeachersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
  'teachers?': type(TeacherSchema).array().describe('Teachers who match the list request.'),
}).describe('Response when listing teachers.')

export type ListTeachersResponse = typeof ListTeachersResponseSchema.infer

export const TopicSchema = type({
  'courseId?': type('string').describe('Identifier of the course. Read-only.'),
  'name?': type('string').describe(
    'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
  ),
  'topicId?': type('string').describe('Unique identifier for the topic. Read-only.'),
  'updateTime?': type('string').describe(
    'The time the topic was last updated by the system. Read-only.',
  ),
}).describe('Topic created by a teacher for the course')

export type Topic = typeof TopicSchema.infer

export const ListTopicResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token identifying the next page of results to return. If empty, no further results are available.',
  ),
  'topic?': type(TopicSchema).array().describe('Topic items that match the request.'),
}).describe('Response when listing topics.')

export type ListTopicResponse = typeof ListTopicResponseSchema.infer

export const ModifyIndividualStudentsOptionsSchema = type({
  'addStudentIds?': type('string[]').describe(
    'IDs of students to be added as having access to this coursework/announcement.',
  ),
  'removeStudentIds?': type('string[]').describe(
    'IDs of students to be removed from having access to this coursework/announcement.',
  ),
}).describe(
  'Contains fields to add or remove students from a course work or announcement where the `assigneeMode` is set to `INDIVIDUAL_STUDENTS`.',
)

export type ModifyIndividualStudentsOptions = typeof ModifyIndividualStudentsOptionsSchema.infer

export const ModifyAnnouncementAssigneesRequestSchema = type({
  'assigneeMode?': type(
    "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
  ).describe(
    'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
  ),
  'modifyIndividualStudentsOptions?': ModifyIndividualStudentsOptionsSchema.describe(
    'Set which students can view or cannot view the announcement. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
  ),
}).describe('Request to modify assignee mode and options of an announcement.')

export type ModifyAnnouncementAssigneesRequest =
  typeof ModifyAnnouncementAssigneesRequestSchema.infer

export const ModifyAttachmentsRequestSchema = type({
  'addAttachments?': type(AttachmentSchema)
    .array()
    .describe(
      'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
    ),
}).describe('Request to modify the attachments of a student submission.')

export type ModifyAttachmentsRequest = typeof ModifyAttachmentsRequestSchema.infer

export const ModifyCourseWorkAssigneesRequestSchema = type({
  'assigneeMode?': type(
    "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
  ).describe(
    'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
  ),
  'modifyIndividualStudentsOptions?': ModifyIndividualStudentsOptionsSchema.describe(
    'Set which students are assigned or not assigned to the coursework. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
  ),
}).describe('Request to modify assignee mode and options of a coursework.')

export type ModifyCourseWorkAssigneesRequest = typeof ModifyCourseWorkAssigneesRequestSchema.infer

export const ReclaimStudentSubmissionRequestSchema = type({}).describe(
  'Request to reclaim a student submission.',
)

export type ReclaimStudentSubmissionRequest = typeof ReclaimStudentSubmissionRequestSchema.infer

export const RegistrationSchema = type({
  'cloudPubsubTopic?': CloudPubsubTopicSchema.describe(
    'The Cloud Pub/Sub topic that notifications are to be sent to.',
  ),
  'expiryTime?': type('string').describe(
    'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
  ),
  'feed?': FeedSchema.describe(
    'Specification for the class of notifications that Classroom should deliver to the destination.',
  ),
  'registrationId?': type('string').describe(
    'A server-generated unique identifier for this `Registration`. Read-only.',
  ),
}).describe(
  'An instruction to Classroom to send notifications from the `feed` to the provided destination.',
)

export type Registration = typeof RegistrationSchema.infer

export const ReturnStudentSubmissionRequestSchema = type({}).describe(
  'Request to return a student submission.',
)

export type ReturnStudentSubmissionRequest = typeof ReturnStudentSubmissionRequestSchema.infer

export const TurnInStudentSubmissionRequestSchema = type({}).describe(
  'Request to turn in a student submission.',
)

export type TurnInStudentSubmissionRequest = typeof TurnInStudentSubmissionRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'courseStates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'COURSE_STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED' | 'PROVISIONED' | 'DECLINED' | 'SUSPENDED'",
        ).array(),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'studentId?': 'string',
      'teacherId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCoursesResponseSchema['~standard'] },
})

export const postV1CoursesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CourseSchema['~standard'] },
  response: { '~standard': CourseSchema['~standard'] },
})

export const getV1CoursesCourseIdAliasesHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCourseAliasesResponseSchema['~standard'] },
})

export const postV1CoursesCourseIdAliasesHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CourseAliasSchema['~standard'] },
  response: { '~standard': CourseAliasSchema['~standard'] },
})

export const deleteV1CoursesCourseIdAliasesAliasHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', alias: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1CoursesCourseIdAnnouncementsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'announcementStates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ANNOUNCEMENT_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'").array(),
      ),
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAnnouncementsResponseSchema['~standard'] },
})

export const postV1CoursesCourseIdAnnouncementsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnnouncementSchema['~standard'] },
  response: { '~standard': AnnouncementSchema['~standard'] },
})

export const getV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AnnouncementSchema['~standard'] },
})

export const deleteV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1CoursesCourseIdAnnouncementsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnnouncementSchema['~standard'] },
  response: { '~standard': AnnouncementSchema['~standard'] },
})

export const postV1CoursesCourseIdAnnouncementsIdModifyAssigneesHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ModifyAnnouncementAssigneesRequestSchema['~standard'] },
  response: { '~standard': AnnouncementSchema['~standard'] },
})

export const getV1CoursesCourseIdCourseWorkHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'courseWorkStates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'COURSE_WORK_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'").array(),
      ),
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCourseWorkResponseSchema['~standard'] },
})

export const postV1CoursesCourseIdCourseWorkHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CourseWorkSchema['~standard'] },
  response: { '~standard': CourseWorkSchema['~standard'] },
})

export const getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', courseWorkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'late?': "'LATE_VALUES_UNSPECIFIED' | 'LATE_ONLY' | 'NOT_LATE_ONLY'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'SUBMISSION_STATE_UNSPECIFIED' | 'NEW' | 'CREATED' | 'TURNED_IN' | 'RETURNED' | 'RECLAIMED_BY_STUDENT'",
        ).array(),
      ),
      'userId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListStudentSubmissionsResponseSchema['~standard'] },
})

export const getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler = defineHandler({
  param: {
    '~standard': type({ courseId: 'string', courseWorkId: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': StudentSubmissionSchema['~standard'] },
})

export const patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ courseId: 'string', courseWorkId: 'string', id: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'updateMask?': 'string',
      })['~standard'],
    },
    json: { '~standard': StudentSubmissionSchema['~standard'] },
    response: { '~standard': StudentSubmissionSchema['~standard'] },
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachmentsHandler =
  defineHandler({
    param: {
      '~standard': type({ courseId: 'string', courseWorkId: 'string', id: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': ModifyAttachmentsRequestSchema['~standard'] },
    response: { '~standard': StudentSubmissionSchema['~standard'] },
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaimHandler =
  defineHandler({
    param: {
      '~standard': type({ courseId: 'string', courseWorkId: 'string', id: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': ReclaimStudentSubmissionRequestSchema['~standard'] },
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturnHandler =
  defineHandler({
    param: {
      '~standard': type({ courseId: 'string', courseWorkId: 'string', id: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': ReturnStudentSubmissionRequestSchema['~standard'] },
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnInHandler =
  defineHandler({
    param: {
      '~standard': type({ courseId: 'string', courseWorkId: 'string', id: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': TurnInStudentSubmissionRequestSchema['~standard'] },
    response: { '~standard': EmptySchema['~standard'] },
  })

export const getV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CourseWorkSchema['~standard'] },
})

export const deleteV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1CoursesCourseIdCourseWorkIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': CourseWorkSchema['~standard'] },
  response: { '~standard': CourseWorkSchema['~standard'] },
})

export const postV1CoursesCourseIdCourseWorkIdModifyAssigneesHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ModifyCourseWorkAssigneesRequestSchema['~standard'] },
  response: { '~standard': CourseWorkSchema['~standard'] },
})

export const getV1CoursesCourseIdCourseWorkMaterialsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'courseWorkMaterialStates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'COURSEWORK_MATERIAL_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'").array(),
      ),
      'materialDriveId?': 'string',
      'materialLink?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCourseWorkMaterialResponseSchema['~standard'] },
})

export const postV1CoursesCourseIdCourseWorkMaterialsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CourseWorkMaterialSchema['~standard'] },
  response: { '~standard': CourseWorkMaterialSchema['~standard'] },
})

export const getV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CourseWorkMaterialSchema['~standard'] },
})

export const deleteV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1CoursesCourseIdCourseWorkMaterialsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': CourseWorkMaterialSchema['~standard'] },
  response: { '~standard': CourseWorkMaterialSchema['~standard'] },
})

export const getV1CoursesCourseIdStudentsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListStudentsResponseSchema['~standard'] },
})

export const postV1CoursesCourseIdStudentsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'enrollmentCode?': 'string',
    })['~standard'],
  },
  json: { '~standard': StudentSchema['~standard'] },
  response: { '~standard': StudentSchema['~standard'] },
})

export const getV1CoursesCourseIdStudentsUserIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': StudentSchema['~standard'] },
})

export const deleteV1CoursesCourseIdStudentsUserIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1CoursesCourseIdTeachersHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTeachersResponseSchema['~standard'] },
})

export const postV1CoursesCourseIdTeachersHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TeacherSchema['~standard'] },
  response: { '~standard': TeacherSchema['~standard'] },
})

export const getV1CoursesCourseIdTeachersUserIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeacherSchema['~standard'] },
})

export const deleteV1CoursesCourseIdTeachersUserIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1CoursesCourseIdTopicsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTopicResponseSchema['~standard'] },
})

export const postV1CoursesCourseIdTopicsHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TopicSchema['~standard'] },
  response: { '~standard': TopicSchema['~standard'] },
})

export const getV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TopicSchema['~standard'] },
})

export const deleteV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1CoursesCourseIdTopicsIdHandler = defineHandler({
  param: { '~standard': type({ courseId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': TopicSchema['~standard'] },
  response: { '~standard': TopicSchema['~standard'] },
})

export const getV1CoursesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CourseSchema['~standard'] },
})

export const putV1CoursesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CourseSchema['~standard'] },
  response: { '~standard': CourseSchema['~standard'] },
})

export const deleteV1CoursesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1CoursesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': CourseSchema['~standard'] },
  response: { '~standard': CourseSchema['~standard'] },
})

export const getV1InvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'courseId?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'userId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInvitationsResponseSchema['~standard'] },
})

export const postV1InvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InvitationSchema['~standard'] },
  response: { '~standard': InvitationSchema['~standard'] },
})

export const getV1InvitationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': InvitationSchema['~standard'] },
})

export const deleteV1InvitationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1InvitationsIdAcceptHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1RegistrationsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegistrationSchema['~standard'] },
  response: { '~standard': RegistrationSchema['~standard'] },
})

export const deleteV1RegistrationsRegistrationIdHandler = defineHandler({
  param: { '~standard': type({ registrationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1UserProfilesStudentIdGuardianInvitationsHandler = defineHandler({
  param: { '~standard': type({ studentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'invitedEmailAddress?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'GUARDIAN_INVITATION_STATE_UNSPECIFIED' | 'PENDING' | 'COMPLETE'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ListGuardianInvitationsResponseSchema['~standard'] },
})

export const postV1UserProfilesStudentIdGuardianInvitationsHandler = defineHandler({
  param: { '~standard': type({ studentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GuardianInvitationSchema['~standard'] },
  response: { '~standard': GuardianInvitationSchema['~standard'] },
})

export const getV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler = defineHandler({
  param: { '~standard': type({ studentId: 'string', invitationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GuardianInvitationSchema['~standard'] },
})

export const patchV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler = defineHandler({
  param: { '~standard': type({ studentId: 'string', invitationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GuardianInvitationSchema['~standard'] },
  response: { '~standard': GuardianInvitationSchema['~standard'] },
})

export const getV1UserProfilesStudentIdGuardiansHandler = defineHandler({
  param: { '~standard': type({ studentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'invitedEmailAddress?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGuardiansResponseSchema['~standard'] },
})

export const getV1UserProfilesStudentIdGuardiansGuardianIdHandler = defineHandler({
  param: { '~standard': type({ studentId: 'string', guardianId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GuardianSchema['~standard'] },
})

export const deleteV1UserProfilesStudentIdGuardiansGuardianIdHandler = defineHandler({
  param: { '~standard': type({ studentId: 'string', guardianId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1UserProfilesUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserProfileSchema['~standard'] },
})
