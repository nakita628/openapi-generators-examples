import { Elysia } from 'elysia'
import {
  AnnouncementSchema,
  AssignmentSchema,
  AssignmentSubmissionSchema,
  AttachmentSchema,
  CloudPubsubTopicSchema,
  CourseSchema,
  CourseAliasSchema,
  CourseMaterialSchema,
  CourseMaterialSetSchema,
  CourseRosterChangesInfoSchema,
  CourseWorkSchema,
  CourseWorkChangesInfoSchema,
  CourseWorkMaterialSchema,
  DateSchema,
  DriveFileSchema,
  DriveFolderSchema,
  EmptySchema,
  FeedSchema,
  FormSchema,
  GlobalPermissionSchema,
  GradeCategorySchema,
  GradeHistorySchema,
  GradebookSettingsSchema,
  GuardianSchema,
  GuardianInvitationSchema,
  IndividualStudentsOptionsSchema,
  InvitationSchema,
  LinkSchema,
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
  MultipleChoiceQuestionSchema,
  MultipleChoiceSubmissionSchema,
  NameSchema,
  RegistrationSchema,
  SharedDriveFileSchema,
  ShortAnswerSubmissionSchema,
  StateHistorySchema,
  StudentSchema,
  StudentSubmissionSchema,
  SubmissionHistorySchema,
  TeacherSchema,
  TimeOfDaySchema,
  TopicSchema,
  UserProfileSchema,
  YouTubeVideoSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Announcement: AnnouncementSchema,
    Assignment: AssignmentSchema,
    AssignmentSubmission: AssignmentSubmissionSchema,
    Attachment: AttachmentSchema,
    CloudPubsubTopic: CloudPubsubTopicSchema,
    Course: CourseSchema,
    CourseAlias: CourseAliasSchema,
    CourseMaterial: CourseMaterialSchema,
    CourseMaterialSet: CourseMaterialSetSchema,
    CourseRosterChangesInfo: CourseRosterChangesInfoSchema,
    CourseWork: CourseWorkSchema,
    CourseWorkChangesInfo: CourseWorkChangesInfoSchema,
    CourseWorkMaterial: CourseWorkMaterialSchema,
    Date: DateSchema,
    DriveFile: DriveFileSchema,
    DriveFolder: DriveFolderSchema,
    Empty: EmptySchema,
    Feed: FeedSchema,
    Form: FormSchema,
    GlobalPermission: GlobalPermissionSchema,
    GradeCategory: GradeCategorySchema,
    GradeHistory: GradeHistorySchema,
    GradebookSettings: GradebookSettingsSchema,
    Guardian: GuardianSchema,
    GuardianInvitation: GuardianInvitationSchema,
    IndividualStudentsOptions: IndividualStudentsOptionsSchema,
    Invitation: InvitationSchema,
    Link: LinkSchema,
    ListAnnouncementsResponse: ListAnnouncementsResponseSchema,
    ListCourseAliasesResponse: ListCourseAliasesResponseSchema,
    ListCourseWorkMaterialResponse: ListCourseWorkMaterialResponseSchema,
    ListCourseWorkResponse: ListCourseWorkResponseSchema,
    ListCoursesResponse: ListCoursesResponseSchema,
    ListGuardianInvitationsResponse: ListGuardianInvitationsResponseSchema,
    ListGuardiansResponse: ListGuardiansResponseSchema,
    ListInvitationsResponse: ListInvitationsResponseSchema,
    ListStudentSubmissionsResponse: ListStudentSubmissionsResponseSchema,
    ListStudentsResponse: ListStudentsResponseSchema,
    ListTeachersResponse: ListTeachersResponseSchema,
    ListTopicResponse: ListTopicResponseSchema,
    Material: MaterialSchema,
    MultipleChoiceQuestion: MultipleChoiceQuestionSchema,
    MultipleChoiceSubmission: MultipleChoiceSubmissionSchema,
    Name: NameSchema,
    Registration: RegistrationSchema,
    SharedDriveFile: SharedDriveFileSchema,
    ShortAnswerSubmission: ShortAnswerSubmissionSchema,
    StateHistory: StateHistorySchema,
    Student: StudentSchema,
    StudentSubmission: StudentSubmissionSchema,
    SubmissionHistory: SubmissionHistorySchema,
    Teacher: TeacherSchema,
    TimeOfDay: TimeOfDaySchema,
    Topic: TopicSchema,
    UserProfile: UserProfileSchema,
    YouTubeVideo: YouTubeVideoSchema,
  })
  .get('/v1/courses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.classroomCoursesListQuery,
    response: { 200: 'ListCoursesResponse' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a list of courses that the requesting user is permitted to view, restricted to those that match the request. Returned courses are ordered by creation time, with the most recently created coming first. This method returns the following error codes: * `PERMISSION_DENIED` for access errors. * `INVALID_ARGUMENT` if the query argument is malformed. * `NOT_FOUND` if any users specified in the query arguments do not exist.',
      operationId: 'classroom.courses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses.readonly'],
        },
      ],
    },
  })
  .post('/v1/courses', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.classroomCoursesCreateQuery,
    body: 'Course',
    response: { 200: 'Course' },
    detail: {
      tags: ['courses'],
      description:
        "Creates a course. The user specified in `ownerId` is the owner of the created course and added as a teacher. A non-admin requesting user can only create a course with themselves as the owner. Domain admins can create courses owned by any user within their domain. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create courses or for access errors. * `NOT_FOUND` if the primary teacher is not a valid user. * `FAILED_PRECONDITION` if the course owner's account is disabled or for the following request errors: * UserCannotOwnCourse * UserGroupsMembershipLimitReached * `ALREADY_EXISTS` if an alias was specified in the `id` and already exists.",
      operationId: 'classroom.courses.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/aliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesAliasesListParams,
    query: V1Model.classroomCoursesAliasesListQuery,
    response: { 200: 'ListCourseAliasesResponse' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a list of aliases for a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the course or for access errors. * `NOT_FOUND` if the course does not exist.',
      operationId: 'classroom.courses.aliases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses.readonly'],
        },
      ],
    },
  })
  .post('/v1/courses/:courseId/aliases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesAliasesCreateParams,
    query: V1Model.classroomCoursesAliasesCreateQuery,
    body: 'CourseAlias',
    response: { 200: 'CourseAlias' },
    detail: {
      tags: ['courses'],
      description:
        'Creates an alias for a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create the alias or for access errors. * `NOT_FOUND` if the course does not exist. * `ALREADY_EXISTS` if the alias already exists. * `FAILED_PRECONDITION` if the alias requested does not make sense for the requesting user or course (for example, if a user not in a domain attempts to access a domain-scoped alias).',
      operationId: 'classroom.courses.aliases.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
      ],
    },
  })
  .delete('/v1/courses/:courseId/aliases/:alias', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesAliasesDeleteParams,
    query: V1Model.classroomCoursesAliasesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['courses'],
      description:
        'Deletes an alias of a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to remove the alias or for access errors. * `NOT_FOUND` if the alias does not exist. * `FAILED_PRECONDITION` if the alias requested does not make sense for the requesting user or course (for example, if a user not in a domain attempts to delete a domain-scoped alias).',
      operationId: 'classroom.courses.aliases.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/announcements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesAnnouncementsListParams,
    query: V1Model.classroomCoursesAnnouncementsListQuery,
    response: { 200: 'ListAnnouncementsResponse' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a list of announcements that the requester is permitted to view. Course students may only view `PUBLISHED` announcements. Course teachers and domain administrators may view all announcements. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      operationId: 'classroom.courses.announcements.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.announcements'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.announcements'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.announcements.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.announcements.readonly'],
        },
      ],
    },
  })
  .post('/v1/courses/:courseId/announcements', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesAnnouncementsCreateParams,
    query: V1Model.classroomCoursesAnnouncementsCreateQuery,
    body: 'Announcement',
    response: { 200: 'Announcement' },
    detail: {
      tags: ['courses'],
      description:
        'Creates an announcement. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, create announcements in the requested course, share a Drive attachment, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist. * `FAILED_PRECONDITION` for the following request error: * AttachmentNotVisible',
      operationId: 'classroom.courses.announcements.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.announcements'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.announcements'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/announcements/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesAnnouncementsGetParams,
    query: V1Model.classroomCoursesAnnouncementsGetQuery,
    response: { 200: 'Announcement' },
    detail: {
      tags: ['courses'],
      description:
        'Returns an announcement. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or announcement, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or announcement does not exist.',
      operationId: 'classroom.courses.announcements.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.announcements'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.announcements'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.announcements.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.announcements.readonly'],
        },
      ],
    },
  })
  .delete('/v1/courses/:courseId/announcements/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesAnnouncementsDeleteParams,
    query: V1Model.classroomCoursesAnnouncementsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['courses'],
      description:
        'Deletes an announcement. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding announcement item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding announcement, if the requesting user is not permitted to delete the requested course or for access errors. * `FAILED_PRECONDITION` if the requested announcement has already been deleted. * `NOT_FOUND` if no course exists with the requested ID.',
      operationId: 'classroom.courses.announcements.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.announcements'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.announcements'],
        },
      ],
    },
  })
  .patch('/v1/courses/:courseId/announcements/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesAnnouncementsPatchParams,
    query: V1Model.classroomCoursesAnnouncementsPatchQuery,
    body: 'Announcement',
    response: { 200: 'Announcement' },
    detail: {
      tags: ['courses'],
      description:
        'Updates one or more fields of an announcement. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding announcement or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `FAILED_PRECONDITION` if the requested announcement has already been deleted. * `NOT_FOUND` if the requested course or announcement does not exist',
      operationId: 'classroom.courses.announcements.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.announcements'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.announcements'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/courseWork', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkListParams,
    query: V1Model.classroomCoursesCourseWorkListQuery,
    response: { 200: 'ListCourseWorkResponse' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a list of course work that the requester is permitted to view. Course students may only view `PUBLISHED` course work. Course teachers and domain administrators may view all course work. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      operationId: 'classroom.courses.courseWork.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students.readonly'],
        },
      ],
    },
  })
  .post('/v1/courses/:courseId/courseWork', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkCreateParams,
    query: V1Model.classroomCoursesCourseWorkCreateQuery,
    body: 'CourseWork',
    response: { 200: 'CourseWork' },
    detail: {
      tags: ['courses'],
      description:
        'Creates course work. The resulting course work (and corresponding student submissions) are associated with the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to make the request. Classroom API requests to modify course work and student submissions must be made with an OAuth client ID from the associated Developer Console project. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, create course work in the requested course, share a Drive attachment, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist. * `FAILED_PRECONDITION` for the following request error: * AttachmentNotVisible',
      operationId: 'classroom.courses.courseWork.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students'],
        },
      ],
    },
  })
  .get(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.classroomCoursesCourseWorkStudentSubmissionsListParams,
      query: V1Model.classroomCoursesCourseWorkStudentSubmissionsListQuery,
      response: { 200: 'ListStudentSubmissionsResponse' },
      detail: {
        tags: ['courses'],
        description:
          'Returns a list of student submissions that the requester is permitted to view, factoring in the OAuth scopes of the request. `-` may be specified as the `course_work_id` to include student submissions for multiple course work items. Course students may only view their own work. Course teachers and domain administrators may view all student submissions. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
        operationId: 'classroom.courses.courseWork.studentSubmissions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.student-submissions.me.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.student-submissions.me.readonly'],
          },
          {
            Oauth2: [
              'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly',
            ],
            Oauth2c: [
              'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly',
            ],
          },
        ],
      },
    },
  )
  .get(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.classroomCoursesCourseWorkStudentSubmissionsGetParams,
      query: V1Model.classroomCoursesCourseWorkStudentSubmissionsGetQuery,
      response: { 200: 'StudentSubmission' },
      detail: {
        tags: ['courses'],
        description:
          'Returns a student submission. * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, course work, or student submission or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
        operationId: 'classroom.courses.courseWork.studentSubmissions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.student-submissions.me.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.student-submissions.me.readonly'],
          },
          {
            Oauth2: [
              'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly',
            ],
            Oauth2c: [
              'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly',
            ],
          },
        ],
      },
    },
  )
  .patch(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions/:id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.classroomCoursesCourseWorkStudentSubmissionsPatchParams,
      query: V1Model.classroomCoursesCourseWorkStudentSubmissionsPatchQuery,
      body: 'StudentSubmission',
      response: { 200: 'StudentSubmission' },
      detail: {
        tags: ['courses'],
        description:
          'Updates one or more fields of a student submission. See google.classroom.v1.StudentSubmission for details of which fields may be updated and who may change them. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding course work, if the user is not permitted to make the requested modification to the student submission, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
        operationId: 'classroom.courses.courseWork.studentSubmissions.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students'],
          },
        ],
      },
    },
  )
  .get('/v1/courses/:courseId/courseWork/:courseWorkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkGetParams,
    query: V1Model.classroomCoursesCourseWorkGetQuery,
    response: { 200: 'CourseWork' },
    detail: {
      tags: ['courses'],
      description:
        'Returns course work. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or course work does not exist.',
      operationId: 'classroom.courses.courseWork.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.me.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.me.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students.readonly'],
        },
      ],
    },
  })
  .delete('/v1/courses/:courseId/courseWork/:courseWorkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkDeleteParams,
    query: V1Model.classroomCoursesCourseWorkDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['courses'],
      description:
        'Deletes a course work. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding course work, if the requesting user is not permitted to delete the requested course or for access errors. * `FAILED_PRECONDITION` if the requested course work has already been deleted. * `NOT_FOUND` if no course exists with the requested ID.',
      operationId: 'classroom.courses.courseWork.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students'],
        },
      ],
    },
  })
  .patch('/v1/courses/:courseId/courseWork/:courseWorkId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkPatchParams,
    query: V1Model.classroomCoursesCourseWorkPatchQuery,
    body: 'CourseWork',
    response: { 200: 'CourseWork' },
    detail: {
      tags: ['courses'],
      description:
        'Updates one or more fields of a course work. See google.classroom.v1.CourseWork for details of which fields may be updated and who may change them. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding course work, if the user is not permitted to make the requested modification to the student submission, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `FAILED_PRECONDITION` if the requested course work has already been deleted. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
      operationId: 'classroom.courses.courseWork.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.coursework.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.coursework.students'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/courseWorkMaterials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkMaterialsListParams,
    query: V1Model.classroomCoursesCourseWorkMaterialsListQuery,
    response: { 200: 'ListCourseWorkMaterialResponse' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a list of course work material that the requester is permitted to view. Course students may only view `PUBLISHED` course work material. Course teachers and domain administrators may view all course work material. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      operationId: 'classroom.courses.courseWorkMaterials.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly'],
        },
      ],
    },
  })
  .post('/v1/courses/:courseId/courseWorkMaterials', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkMaterialsCreateParams,
    query: V1Model.classroomCoursesCourseWorkMaterialsCreateQuery,
    body: 'CourseWorkMaterial',
    response: { 200: 'CourseWorkMaterial' },
    detail: {
      tags: ['courses'],
      description:
        'Creates a course work material. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, create course work material in the requested course, share a Drive attachment, or for access errors. * `INVALID_ARGUMENT` if the request is malformed or if more than 20 * materials are provided. * `NOT_FOUND` if the requested course does not exist. * `FAILED_PRECONDITION` for the following request error: * AttachmentNotVisible',
      operationId: 'classroom.courses.courseWorkMaterials.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/courseWorkMaterials/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkMaterialsGetParams,
    query: V1Model.classroomCoursesCourseWorkMaterialsGetQuery,
    response: { 200: 'CourseWorkMaterial' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a course work material. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work material, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or course work material does not exist.',
      operationId: 'classroom.courses.courseWorkMaterials.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly'],
        },
      ],
    },
  })
  .delete('/v1/courses/:courseId/courseWorkMaterials/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkMaterialsDeleteParams,
    query: V1Model.classroomCoursesCourseWorkMaterialsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['courses'],
      description:
        'Deletes a course work material. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work material item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding course work material, if the requesting user is not permitted to delete the requested course or for access errors. * `FAILED_PRECONDITION` if the requested course work material has already been deleted. * `NOT_FOUND` if no course exists with the requested ID.',
      operationId: 'classroom.courses.courseWorkMaterials.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
        },
      ],
    },
  })
  .patch('/v1/courses/:courseId/courseWorkMaterials/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesCourseWorkMaterialsPatchParams,
    query: V1Model.classroomCoursesCourseWorkMaterialsPatchQuery,
    body: 'CourseWorkMaterial',
    response: { 200: 'CourseWorkMaterial' },
    detail: {
      tags: ['courses'],
      description:
        'Updates one or more fields of a course work material. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `FAILED_PRECONDITION` if the requested course work material has already been deleted. * `NOT_FOUND` if the requested course or course work material does not exist',
      operationId: 'classroom.courses.courseWorkMaterials.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courseworkmaterials'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/students', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesStudentsListParams,
    query: V1Model.classroomCoursesStudentsListQuery,
    response: { 200: 'ListStudentsResponse' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a list of students of this course that the requester is permitted to view. This method returns the following error codes: * `NOT_FOUND` if the course does not exist. * `PERMISSION_DENIED` for access errors.',
      operationId: 'classroom.courses.students.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.emails'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.emails'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.photos'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.photos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
        },
      ],
    },
  })
  .post('/v1/courses/:courseId/students', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesStudentsCreateParams,
    query: V1Model.classroomCoursesStudentsCreateQuery,
    body: 'Student',
    response: { 200: 'Student' },
    detail: {
      tags: ['courses'],
      description:
        "Adds a user as a student of a course. Domain administrators are permitted to [directly add](https://developers.google.com/classroom/guides/manage-users) users within their domain as students to courses within their domain. Students are permitted to add themselves to a course using an enrollment code. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create students in this course or for access errors. * `NOT_FOUND` if the requested course ID does not exist. * `FAILED_PRECONDITION` if the requested user's account is disabled, for the following request errors: * CourseMemberLimitReached * CourseNotModifiable * UserGroupsMembershipLimitReached * InactiveCourseOwner * `ALREADY_EXISTS` if the user is already a student or teacher in the course.",
      operationId: 'classroom.courses.students.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.emails'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.emails'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.photos'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.photos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/students/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesStudentsGetParams,
    query: V1Model.classroomCoursesStudentsGetQuery,
    response: { 200: 'Student' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a student of a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to view students of this course or for access errors. * `NOT_FOUND` if no student of this course has the requested ID or if the course does not exist.',
      operationId: 'classroom.courses.students.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.emails'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.emails'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.photos'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.photos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
        },
      ],
    },
  })
  .delete('/v1/courses/:courseId/students/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesStudentsDeleteParams,
    query: V1Model.classroomCoursesStudentsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['courses'],
      description:
        'Deletes a student of a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to delete students of this course or for access errors. * `NOT_FOUND` if no student of this course has the requested ID or if the course does not exist.',
      operationId: 'classroom.courses.students.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/teachers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTeachersListParams,
    query: V1Model.classroomCoursesTeachersListQuery,
    response: { 200: 'ListTeachersResponse' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a list of teachers of this course that the requester is permitted to view. This method returns the following error codes: * `NOT_FOUND` if the course does not exist. * `PERMISSION_DENIED` for access errors.',
      operationId: 'classroom.courses.teachers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.emails'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.emails'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.photos'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.photos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
        },
      ],
    },
  })
  .post('/v1/courses/:courseId/teachers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTeachersCreateParams,
    query: V1Model.classroomCoursesTeachersCreateQuery,
    body: 'Teacher',
    response: { 200: 'Teacher' },
    detail: {
      tags: ['courses'],
      description:
        "Creates a teacher of a course. Domain administrators are permitted to [directly add](https://developers.google.com/classroom/guides/manage-users) users within their domain as teachers to courses within their domain. Non-admin users should send an Invitation instead. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create teachers in this course or for access errors. * `NOT_FOUND` if the requested course ID does not exist. * `FAILED_PRECONDITION` if the requested user's account is disabled, for the following request errors: * CourseMemberLimitReached * CourseNotModifiable * CourseTeacherLimitReached * UserGroupsMembershipLimitReached * InactiveCourseOwner * `ALREADY_EXISTS` if the user is already a teacher or student in the course.",
      operationId: 'classroom.courses.teachers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.emails'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.emails'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.photos'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.photos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/teachers/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTeachersGetParams,
    query: V1Model.classroomCoursesTeachersGetQuery,
    response: { 200: 'Teacher' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a teacher of a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to view teachers of this course or for access errors. * `NOT_FOUND` if no teacher of this course has the requested ID or if the course does not exist.',
      operationId: 'classroom.courses.teachers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.emails'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.emails'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.photos'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.photos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
        },
      ],
    },
  })
  .delete('/v1/courses/:courseId/teachers/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTeachersDeleteParams,
    query: V1Model.classroomCoursesTeachersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['courses'],
      description:
        'Removes the specified teacher from the specified course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to delete teachers of this course or for access errors. * `NOT_FOUND` if no teacher of this course has the requested ID or if the course does not exist. * `FAILED_PRECONDITION` if the requested ID belongs to the primary teacher of this course. * `FAILED_PRECONDITION` if the requested ID belongs to the owner of the course Drive folder. * `FAILED_PRECONDITION` if the course no longer has an active owner.',
      operationId: 'classroom.courses.teachers.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTopicsListParams,
    query: V1Model.classroomCoursesTopicsListQuery,
    response: { 200: 'ListTopicResponse' },
    detail: {
      tags: ['courses'],
      description:
        'Returns the list of topics that the requester is permitted to view. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      operationId: 'classroom.courses.topics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.topics'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.topics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.topics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.topics.readonly'],
        },
      ],
    },
  })
  .post('/v1/courses/:courseId/topics', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTopicsCreateParams,
    query: V1Model.classroomCoursesTopicsCreateQuery,
    body: 'Topic',
    response: { 200: 'Topic' },
    detail: {
      tags: ['courses'],
      description:
        'Creates a topic. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, create a topic in the requested course, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      operationId: 'classroom.courses.topics.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.topics'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.topics'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId/topics/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTopicsGetParams,
    query: V1Model.classroomCoursesTopicsGetQuery,
    response: { 200: 'Topic' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a topic. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or topic, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or topic does not exist.',
      operationId: 'classroom.courses.topics.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.topics'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.topics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.topics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.topics.readonly'],
        },
      ],
    },
  })
  .delete('/v1/courses/:courseId/topics/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTopicsDeleteParams,
    query: V1Model.classroomCoursesTopicsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['courses'],
      description:
        'Deletes a topic. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not allowed to delete the requested topic or for access errors. * `FAILED_PRECONDITION` if the requested topic has already been deleted. * `NOT_FOUND` if no course or topic exists with the requested ID.',
      operationId: 'classroom.courses.topics.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.topics'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.topics'],
        },
      ],
    },
  })
  .patch('/v1/courses/:courseId/topics/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesTopicsPatchParams,
    query: V1Model.classroomCoursesTopicsPatchQuery,
    body: 'Topic',
    response: { 200: 'Topic' },
    detail: {
      tags: ['courses'],
      description:
        'Updates one or more fields of a topic. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding topic or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or topic does not exist',
      operationId: 'classroom.courses.topics.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.topics'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.topics'],
        },
      ],
    },
  })
  .get('/v1/courses/:courseId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesGetParams,
    query: V1Model.classroomCoursesGetQuery,
    response: { 200: 'Course' },
    detail: {
      tags: ['courses'],
      description:
        'Returns a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `NOT_FOUND` if no course exists with the requested ID.',
      operationId: 'classroom.courses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses.readonly'],
        },
      ],
    },
  })
  .put('/v1/courses/:courseId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesUpdateParams,
    query: V1Model.classroomCoursesUpdateQuery,
    body: 'Course',
    response: { 200: 'Course' },
    detail: {
      tags: ['courses'],
      description:
        'Updates a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to modify the requested course or for access errors. * `NOT_FOUND` if no course exists with the requested ID. * `FAILED_PRECONDITION` for the following request errors: * CourseNotModifiable',
      operationId: 'classroom.courses.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
      ],
    },
  })
  .delete('/v1/courses/:courseId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesDeleteParams,
    query: V1Model.classroomCoursesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['courses'],
      description:
        'Deletes a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to delete the requested course or for access errors. * `NOT_FOUND` if no course exists with the requested ID.',
      operationId: 'classroom.courses.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
      ],
    },
  })
  .patch('/v1/courses/:courseId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomCoursesPatchParams,
    query: V1Model.classroomCoursesPatchQuery,
    body: 'Course',
    response: { 200: 'Course' },
    detail: {
      tags: ['courses'],
      description:
        'Updates one or more fields in a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to modify the requested course or for access errors. * `NOT_FOUND` if no course exists with the requested ID. * `INVALID_ARGUMENT` if invalid fields are specified in the update mask or if no update mask is supplied. * `FAILED_PRECONDITION` for the following request errors: * CourseNotModifiable * InactiveCourseOwner * IneligibleOwner',
      operationId: 'classroom.courses.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.courses'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.courses'],
        },
      ],
    },
  })
  .get('/v1/invitations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.classroomInvitationsListQuery,
    response: { 200: 'ListInvitationsResponse' },
    detail: {
      tags: ['invitations'],
      description:
        'Returns a list of invitations that the requesting user is permitted to view, restricted to those that match the list request. *Note:* At least one of `user_id` or `course_id` must be supplied. Both fields can be supplied. This method returns the following error codes: * `PERMISSION_DENIED` for access errors.',
      operationId: 'classroom.invitations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
        },
      ],
    },
  })
  .post('/v1/invitations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.classroomInvitationsCreateQuery,
    body: 'Invitation',
    response: { 200: 'Invitation' },
    detail: {
      tags: ['invitations'],
      description:
        "Creates an invitation. Only one invitation for a user and course may exist at a time. Delete and re-create an invitation to make changes. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create invitations for this course or for access errors. * `NOT_FOUND` if the course or the user does not exist. * `FAILED_PRECONDITION`: * if the requested user's account is disabled. * if the user already has this role or a role with greater permissions. * for the following request errors: * IneligibleOwner * `ALREADY_EXISTS` if an invitation for the specified user and course already exists.",
      operationId: 'classroom.invitations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
      ],
    },
  })
  .get('/v1/invitations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomInvitationsGetParams,
    query: V1Model.classroomInvitationsGetQuery,
    response: { 200: 'Invitation' },
    detail: {
      tags: ['invitations'],
      description:
        'Returns an invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to view the requested invitation or for access errors. * `NOT_FOUND` if no invitation exists with the requested ID.',
      operationId: 'classroom.invitations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
        },
      ],
    },
  })
  .delete('/v1/invitations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomInvitationsDeleteParams,
    query: V1Model.classroomInvitationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['invitations'],
      description:
        'Deletes an invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to delete the requested invitation or for access errors. * `NOT_FOUND` if no invitation exists with the requested ID.',
      operationId: 'classroom.invitations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
      ],
    },
  })
  .post('/v1/registrations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.classroomRegistrationsCreateQuery,
    body: 'Registration',
    response: { 200: 'Registration' },
    detail: {
      tags: ['registrations'],
      description:
        "Creates a `Registration`, causing Classroom to start sending notifications from the provided `feed` to the destination provided in `cloudPubSubTopic`. Returns the created `Registration`. Currently, this will be the same as the argument, but with server-assigned fields such as `expiry_time` and `id` filled in. Note that any value specified for the `expiry_time` or `id` fields will be ignored. While Classroom may validate the `cloudPubSubTopic` and return errors on a best effort basis, it is the caller's responsibility to ensure that it exists and that Classroom has permission to publish to it. This method may return the following error codes: * `PERMISSION_DENIED` if: * the authenticated user does not have permission to receive notifications from the requested field; or * the current user has not granted access to the current Cloud project with the appropriate scope for the requested feed. Note that domain-wide delegation of authority is not currently supported for this purpose. If the request has the appropriate scope, but no grant exists, a Request Errors is returned. * another access error is encountered. * `INVALID_ARGUMENT` if: * no `cloudPubsubTopic` is specified, or the specified `cloudPubsubTopic` is not valid; or * no `feed` is specified, or the specified `feed` is not valid. * `NOT_FOUND` if: * the specified `feed` cannot be located, or the requesting user does not have permission to determine whether or not it exists; or * the specified `cloudPubsubTopic` cannot be located, or Classroom has not been granted permission to publish to it.",
      operationId: 'classroom.registrations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.push-notifications'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.push-notifications'],
        },
      ],
    },
  })
  .delete('/v1/registrations/:registrationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomRegistrationsDeleteParams,
    query: V1Model.classroomRegistrationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['registrations'],
      description:
        'Deletes a `Registration`, causing Classroom to stop sending notifications for that `Registration`.',
      operationId: 'classroom.registrations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.push-notifications'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.push-notifications'],
        },
      ],
    },
  })
  .get('/v1/userProfiles/:studentId/guardianInvitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomUserProfilesGuardianInvitationsListParams,
    query: V1Model.classroomUserProfilesGuardianInvitationsListQuery,
    response: { 200: 'ListGuardianInvitationsResponse' },
    detail: {
      tags: ['userProfiles'],
      description:
        'Returns a list of guardian invitations that the requesting user is permitted to view, filtered by the parameters provided. This method returns the following error codes: * `PERMISSION_DENIED` if a `student_id` is specified, and the requesting user is not permitted to view guardian invitations for that student, if `"-"` is specified as the `student_id` and the user is not a domain administrator, if guardians are not enabled for the domain in question, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API, nor the literal string `me`). May also be returned if an invalid `page_token` or `state` is provided. * `NOT_FOUND` if a `student_id` is specified, and its format can be recognized, but Classroom has no record of that student.',
      operationId: 'classroom.userProfiles.guardianInvitations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly'],
        },
      ],
    },
  })
  .post('/v1/userProfiles/:studentId/guardianInvitations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomUserProfilesGuardianInvitationsCreateParams,
    query: V1Model.classroomUserProfilesGuardianInvitationsCreateQuery,
    body: 'GuardianInvitation',
    response: { 200: 'GuardianInvitation' },
    detail: {
      tags: ['userProfiles'],
      description:
        "Creates a guardian invitation, and sends an email to the guardian asking them to confirm that they are the student's guardian. Once the guardian accepts the invitation, their `state` will change to `COMPLETED` and they will start receiving guardian notifications. A `Guardian` resource will also be created to represent the active guardian. The request object must have the `student_id` and `invited_email_address` fields set. Failing to set these fields, or setting any other fields in the request, will result in an error. This method returns the following error codes: * `PERMISSION_DENIED` if the current user does not have permission to manage guardians, if the guardian in question has already rejected too many requests for that student, if guardians are not enabled for the domain in question, or for other access errors. * `RESOURCE_EXHAUSTED` if the student or guardian has exceeded the guardian link limit. * `INVALID_ARGUMENT` if the guardian email address is not valid (for example, if it is too long), or if the format of the student ID provided cannot be recognized (it is not an email address, nor a `user_id` from this API). This error will also be returned if read-only fields are set, or if the `state` field is set to to a value other than `PENDING`. * `NOT_FOUND` if the student ID provided is a valid student ID, but Classroom has no record of that student. * `ALREADY_EXISTS` if there is already a pending guardian invitation for the student and `invited_email_address` provided, or if the provided `invited_email_address` matches the Google account of an existing `Guardian` for this user.",
      operationId: 'classroom.userProfiles.guardianInvitations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
        },
      ],
    },
  })
  .get('/v1/userProfiles/:studentId/guardianInvitations/:invitationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomUserProfilesGuardianInvitationsGetParams,
    query: V1Model.classroomUserProfilesGuardianInvitationsGetQuery,
    response: { 200: 'GuardianInvitation' },
    detail: {
      tags: ['userProfiles'],
      description:
        'Returns a specific guardian invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to view guardian invitations for the student identified by the `student_id`, if guardians are not enabled for the domain in question, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API, nor the literal string `me`). * `NOT_FOUND` if Classroom cannot find any record of the given student or `invitation_id`. May also be returned if the student exists, but the requesting user does not have access to see that student.',
      operationId: 'classroom.userProfiles.guardianInvitations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly'],
        },
      ],
    },
  })
  .patch(
    '/v1/userProfiles/:studentId/guardianInvitations/:invitationId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.classroomUserProfilesGuardianInvitationsPatchParams,
      query: V1Model.classroomUserProfilesGuardianInvitationsPatchQuery,
      body: 'GuardianInvitation',
      response: { 200: 'GuardianInvitation' },
      detail: {
        tags: ['userProfiles'],
        description:
          'Modifies a guardian invitation. Currently, the only valid modification is to change the `state` from `PENDING` to `COMPLETE`. This has the effect of withdrawing the invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the current user does not have permission to manage guardians, if guardians are not enabled for the domain in question or for other access errors. * `FAILED_PRECONDITION` if the guardian link is not in the `PENDING` state. * `INVALID_ARGUMENT` if the format of the student ID provided cannot be recognized (it is not an email address, nor a `user_id` from this API), or if the passed `GuardianInvitation` has a `state` other than `COMPLETE`, or if it modifies fields other than `state`. * `NOT_FOUND` if the student ID provided is a valid student ID, but Classroom has no record of that student, or if the `id` field does not refer to a guardian invitation known to Classroom.',
        operationId: 'classroom.userProfiles.guardianInvitations.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
            Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
          },
        ],
      },
    },
  )
  .get('/v1/userProfiles/:studentId/guardians', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomUserProfilesGuardiansListParams,
    query: V1Model.classroomUserProfilesGuardiansListQuery,
    response: { 200: 'ListGuardiansResponse' },
    detail: {
      tags: ['userProfiles'],
      description:
        'Returns a list of guardians that the requesting user is permitted to view, restricted to those that match the request. To list guardians for any student that the requesting user may view guardians for, use the literal character `-` for the student ID. This method returns the following error codes: * `PERMISSION_DENIED` if a `student_id` is specified, and the requesting user is not permitted to view guardian information for that student, if `"-"` is specified as the `student_id` and the user is not a domain administrator, if guardians are not enabled for the domain in question, if the `invited_email_address` filter is set by a user who is not a domain administrator, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API, nor the literal string `me`). May also be returned if an invalid `page_token` is provided. * `NOT_FOUND` if a `student_id` is specified, and its format can be recognized, but Classroom has no record of that student.',
      operationId: 'classroom.userProfiles.guardians.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly'],
        },
      ],
    },
  })
  .get('/v1/userProfiles/:studentId/guardians/:guardianId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomUserProfilesGuardiansGetParams,
    query: V1Model.classroomUserProfilesGuardiansGetQuery,
    response: { 200: 'Guardian' },
    detail: {
      tags: ['userProfiles'],
      description:
        'Returns a specific guardian. This method returns the following error codes: * `PERMISSION_DENIED` if no user that matches the provided `student_id` is visible to the requesting user, if the requesting user is not permitted to view guardian information for the student identified by the `student_id`, if guardians are not enabled for the domain in question, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API, nor the literal string `me`). * `NOT_FOUND` if the requesting user is permitted to view guardians for the requested `student_id`, but no `Guardian` record exists for that student that matches the provided `guardian_id`.',
      operationId: 'classroom.userProfiles.guardians.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly'],
        },
      ],
    },
  })
  .delete('/v1/userProfiles/:studentId/guardians/:guardianId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomUserProfilesGuardiansDeleteParams,
    query: V1Model.classroomUserProfilesGuardiansDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['userProfiles'],
      description:
        'Deletes a guardian. The guardian will no longer receive guardian notifications and the guardian will no longer be accessible via the API. This method returns the following error codes: * `PERMISSION_DENIED` if no user that matches the provided `student_id` is visible to the requesting user, if the requesting user is not permitted to manage guardians for the student identified by the `student_id`, if guardians are not enabled for the domain in question, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API). * `NOT_FOUND` if the requesting user is permitted to modify guardians for the requested `student_id`, but no `Guardian` record exists for that student with the provided `guardian_id`.',
      operationId: 'classroom.userProfiles.guardians.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.guardianlinks.students'],
        },
      ],
    },
  })
  .get('/v1/userProfiles/:studentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.classroomUserProfilesGetParams,
    query: V1Model.classroomUserProfilesGetQuery,
    response: { 200: 'UserProfile' },
    detail: {
      tags: ['userProfiles'],
      description:
        'Returns a user profile. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access this user profile, if no profile exists with the requested ID, or for access errors.',
      operationId: 'classroom.userProfiles.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.emails'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.emails'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.profile.photos'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.profile.photos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/classroom.rosters.readonly'],
        },
      ],
    },
  })
