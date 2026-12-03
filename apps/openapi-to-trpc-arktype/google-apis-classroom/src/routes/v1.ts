import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnnouncementSchema,
  AssignmentSchema,
  AssignmentSubmissionSchema,
  AttachmentSchema,
  CloudPubsubTopicSchema,
  CourseAliasSchema,
  CourseMaterialSetSchema,
  CourseSchema,
  CourseWorkMaterialSchema,
  CourseWorkSchema,
  DateSchema,
  DriveFolderSchema,
  EmptySchema,
  FeedSchema,
  GradeCategorySchema,
  GradebookSettingsSchema,
  GuardianInvitationSchema,
  GuardianSchema,
  IndividualStudentsOptionsSchema,
  InvitationSchema,
  ListAnnouncementsResponseSchema,
  ListCourseAliasesResponseSchema,
  ListCourseWorkMaterialResponseSchema,
  ListCourseWorkResponseSchema,
  ListCoursesResponseSchema,
  ListGuardianInvitationsResponseSchema,
  ListGuardiansResponseSchema,
  ListInvitationsResponseSchema,
  ListStudentSubmissionsResponseSchema,
  ListStudentsResponseSchema,
  ListTeachersResponseSchema,
  ListTopicResponseSchema,
  MaterialSchema,
  ModifyIndividualStudentsOptionsSchema,
  MultipleChoiceQuestionSchema,
  MultipleChoiceSubmissionSchema,
  RegistrationSchema,
  ShortAnswerSubmissionSchema,
  StudentSchema,
  StudentSubmissionSchema,
  SubmissionHistorySchema,
  TeacherSchema,
  TimeOfDaySchema,
  TopicSchema,
  UserProfileSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Courses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'courseStates?': type(
          "'COURSE_STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED' | 'PROVISIONED' | 'DECLINED' | 'SUSPENDED'",
        ).array(),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'studentId?': 'string',
        'teacherId?': 'string',
      }),
    )
    .output(ListCoursesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Courses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      }),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAliases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCourseAliasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAliases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'alias?': type('string').describe(
          'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
        ),
      }),
    )
    .output(CourseAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdAliasesAlias: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        alias: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAnnouncements: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'announcementStates?': type(
          "'ANNOUNCEMENT_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'",
        ).array(),
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAnnouncementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAnnouncements: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'alternateLink?': type('string').describe(
          'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
        ),
        'assigneeMode?': type(
          "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
        ).describe(
          'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
        ),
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
          .describe(
            'Additional materials. Announcements must have no more than 20 material items.',
          ),
        'scheduledTime?': type('string').describe(
          'Optional timestamp when this announcement is scheduled to be published.',
        ),
        'state?': type(
          "'ANNOUNCEMENT_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'",
        ).describe('Status of this announcement. If unspecified, the default state is `DRAFT`.'),
        'text?': type('string').describe(
          'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
        ),
        'updateTime?': type('string').describe(
          'Timestamp of the most recent change to this announcement. Read-only.',
        ),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
      }),
    )
    .output(AnnouncementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
        'updateMask?': 'string',
        'alternateLink?': type('string').describe(
          'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
        ),
        'assigneeMode?': type(
          "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
        ).describe(
          'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
        ),
        'creationTime?': type('string').describe(
          'Timestamp when this announcement was created. Read-only.',
        ),
        'creatorUserId?': type('string').describe(
          'Identifier for the user that created the announcement. Read-only.',
        ),
        'individualStudentsOptions?': IndividualStudentsOptionsSchema.describe(
          'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
        ),
        'materials?': type(MaterialSchema)
          .array()
          .describe(
            'Additional materials. Announcements must have no more than 20 material items.',
          ),
        'scheduledTime?': type('string').describe(
          'Optional timestamp when this announcement is scheduled to be published.',
        ),
        'state?': type(
          "'ANNOUNCEMENT_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'",
        ).describe('Status of this announcement. If unspecified, the default state is `DRAFT`.'),
        'text?': type('string').describe(
          'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
        ),
        'updateTime?': type('string').describe(
          'Timestamp of the most recent change to this announcement. Read-only.',
        ),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAnnouncementsIdModifyAssignees: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
        'assigneeMode?': type(
          "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
        ).describe(
          'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
        ),
        'modifyIndividualStudentsOptions?': ModifyIndividualStudentsOptionsSchema.describe(
          'Set which students can view or cannot view the announcement. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
        ),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWork: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'courseWorkStates?': type(
          "'COURSE_WORK_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'",
        ).array(),
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCourseWorkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWork: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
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
        'state?': type(
          "'COURSE_WORK_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'",
        ).describe('Status of this course work. If unspecified, the default state is `DRAFT`.'),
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
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        courseWorkId: 'string',
        'late?': "'LATE_VALUES_UNSPECIFIED' | 'LATE_ONLY' | 'NOT_LATE_ONLY'",
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'states?': type(
          "'SUBMISSION_STATE_UNSPECIFIED' | 'NEW' | 'CREATED' | 'TURNED_IN' | 'RETURNED' | 'RECLAIMED_BY_STUDENT'",
        ).array(),
        'userId?': 'string',
      }),
    )
    .output(ListStudentSubmissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        courseWorkId: 'string',
        id: 'string',
      }),
    )
    .output(StudentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        courseWorkId: 'string',
        id: 'string',
        'updateMask?': 'string',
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
        'courseWorkType?': type(
          "'COURSE_WORK_TYPE_UNSPECIFIED' | 'ASSIGNMENT' | 'SHORT_ANSWER_QUESTION' | 'MULTIPLE_CHOICE_QUESTION'",
        ).describe('Type of course work this submission is for. Read-only.'),
        'creationTime?': type('string').describe(
          'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
        ),
        'draftGrade?': type('number').describe(
          'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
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
          .describe(
            'The history of the submission (includes state and grade histories). Read-only.',
          ),
        'updateTime?': type('string').describe(
          'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
        ),
        'userId?': type('string').describe(
          'Identifier for the student that owns this submission. Read-only.',
        ),
      }),
    )
    .output(StudentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        courseWorkId: 'string',
        id: 'string',
        'addAttachments?': type(AttachmentSchema)
          .array()
          .describe(
            'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
          ),
      }),
    )
    .output(StudentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaim: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        courseWorkId: 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturn: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        courseWorkId: 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnIn: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        courseWorkId: 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
      }),
    )
    .output(CourseWorkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
        'updateMask?': 'string',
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
        'state?': type(
          "'COURSE_WORK_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'",
        ).describe('Status of this course work. If unspecified, the default state is `DRAFT`.'),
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
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkIdModifyAssignees: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
        'assigneeMode?': type(
          "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
        ).describe(
          'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
        ),
        'modifyIndividualStudentsOptions?': ModifyIndividualStudentsOptionsSchema.describe(
          'Set which students are assigned or not assigned to the coursework. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
        ),
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkMaterials: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'courseWorkMaterialStates?': type(
          "'COURSEWORK_MATERIAL_STATE_UNSPECIFIED' | 'PUBLISHED' | 'DRAFT' | 'DELETED'",
        ).array(),
        'materialDriveId?': 'string',
        'materialLink?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCourseWorkMaterialResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkMaterials: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'alternateLink?': type('string').describe(
          'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
        ),
        'assigneeMode?': type(
          "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
        ).describe(
          'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
        ),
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
        ).describe(
          'Status of this course work material. If unspecified, the default state is `DRAFT`.',
        ),
        'title?': type('string').describe(
          'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
        ),
        'topicId?': type('string').describe(
          'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
        ),
        'updateTime?': type('string').describe(
          'Timestamp of the most recent change to this course work material. Read-only.',
        ),
      }),
    )
    .output(CourseWorkMaterialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
      }),
    )
    .output(CourseWorkMaterialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
        'updateMask?': 'string',
        'alternateLink?': type('string').describe(
          'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
        ),
        'assigneeMode?': type(
          "'ASSIGNEE_MODE_UNSPECIFIED' | 'ALL_STUDENTS' | 'INDIVIDUAL_STUDENTS'",
        ).describe(
          'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
        ),
        'creationTime?': type('string').describe(
          'Timestamp when this course work material was created. Read-only.',
        ),
        'creatorUserId?': type('string').describe(
          'Identifier for the user that created the course work material. Read-only.',
        ),
        'description?': type('string').describe(
          'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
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
        ).describe(
          'Status of this course work material. If unspecified, the default state is `DRAFT`.',
        ),
        'title?': type('string').describe(
          'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
        ),
        'topicId?': type('string').describe(
          'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
        ),
        'updateTime?': type('string').describe(
          'Timestamp of the most recent change to this course work material. Read-only.',
        ),
      }),
    )
    .output(CourseWorkMaterialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdStudents: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListStudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdStudents: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'enrollmentCode?': 'string',
        'profile?': UserProfileSchema.describe(
          'Global user information for the student. Read-only.',
        ),
        'studentWorkFolder?': DriveFolderSchema.describe(
          "Information about a Drive Folder for this student's work in this course. Only visible to the student and domain administrators. Read-only.",
        ),
        'userId?': type('string').describe(
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
        ),
      }),
    )
    .output(StudentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdStudentsUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        userId: 'string',
      }),
    )
    .output(StudentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdStudentsUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        userId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTeachers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListTeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdTeachers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'profile?': UserProfileSchema.describe(
          'Global user information for the teacher. Read-only.',
        ),
        'userId?': type('string').describe(
          'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
        ),
      }),
    )
    .output(TeacherSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTeachersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        userId: 'string',
      }),
    )
    .output(TeacherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdTeachersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        userId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTopics: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListTopicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdTopics: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        'name?': type('string').describe(
          'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
        ),
        'topicId?': type('string').describe('Unique identifier for the topic. Read-only.'),
        'updateTime?': type('string').describe(
          'The time the topic was last updated by the system. Read-only.',
        ),
      }),
    )
    .output(TopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTopicsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
      }),
    )
    .output(TopicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdTopicsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdTopicsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        courseId: 'string',
        id: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
        ),
        'topicId?': type('string').describe('Unique identifier for the topic. Read-only.'),
        'updateTime?': type('string').describe(
          'The time the topic was last updated by the system. Read-only.',
        ),
      }),
    )
    .output(TopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .output(CourseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CoursesId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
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
      }),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'updateMask?': 'string',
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
      }),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invitations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'courseId?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'userId?': 'string',
      }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invitations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'courseId?': type('string').describe('Identifier of the course to invite the user to.'),
        'id?': type('string').describe('Identifier assigned by Classroom. Read-only.'),
        'role?': type("'COURSE_ROLE_UNSPECIFIED' | 'STUDENT' | 'TEACHER' | 'OWNER'").describe(
          'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.',
        ),
        'userId?': type('string').describe(
          'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
        ),
      }),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvitationsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .output(InvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InvitationsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvitationsIdAccept: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Registrations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      }),
    )
    .output(RegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistrationsRegistrationId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        registrationId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardianInvitations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        studentId: 'string',
        'invitedEmailAddress?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'states?': type("'GUARDIAN_INVITATION_STATE_UNSPECIFIED' | 'PENDING' | 'COMPLETE'").array(),
      }),
    )
    .output(ListGuardianInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserProfilesStudentIdGuardianInvitations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        studentId: 'string',
        'creationTime?': type('string').describe(
          'The time that this invitation was created. Read-only.',
        ),
        'invitationId?': type('string').describe(
          'Unique identifier for this invitation. Read-only.',
        ),
        'invitedEmailAddress?': type('string').describe(
          'Email address that the invitation was sent to. This field is only visible to domain administrators.',
        ),
        'state?': type("'GUARDIAN_INVITATION_STATE_UNSPECIFIED' | 'PENDING' | 'COMPLETE'").describe(
          'The state that this invitation is in.',
        ),
      }),
    )
    .output(GuardianInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardianInvitationsInvitationId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        studentId: 'string',
        invitationId: 'string',
      }),
    )
    .output(GuardianInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UserProfilesStudentIdGuardianInvitationsInvitationId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        studentId: 'string',
        invitationId: 'string',
        'updateMask?': 'string',
        'creationTime?': type('string').describe(
          'The time that this invitation was created. Read-only.',
        ),
        'invitedEmailAddress?': type('string').describe(
          'Email address that the invitation was sent to. This field is only visible to domain administrators.',
        ),
        'state?': type("'GUARDIAN_INVITATION_STATE_UNSPECIFIED' | 'PENDING' | 'COMPLETE'").describe(
          'The state that this invitation is in.',
        ),
      }),
    )
    .output(GuardianInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardians: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        studentId: 'string',
        'invitedEmailAddress?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListGuardiansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardiansGuardianId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        studentId: 'string',
        guardianId: 'string',
      }),
    )
    .output(GuardianSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserProfilesStudentIdGuardiansGuardianId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        studentId: 'string',
        guardianId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
