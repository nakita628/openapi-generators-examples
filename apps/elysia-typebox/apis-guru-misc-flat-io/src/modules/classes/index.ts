import { Elysia, t } from 'elysia'
import {
  AssignmentSchema,
  AssignmentCopySchema,
  AssignmentCreationSchema,
  AssignmentSubmissionSchema,
  AssignmentSubmissionCommentSchema,
  AssignmentSubmissionCommentCreationSchema,
  AssignmentSubmissionHistorySchema,
  AssignmentSubmissionStateSchema,
  AssignmentSubmissionUpdateSchema,
  AssignmentTypeSchema,
  ClassAttachmentCreationSchema,
  ClassCreationSchema,
  ClassDetailsSchema,
  ClassStateSchema,
  ClassUpdateSchema,
  FlatErrorResponseSchema,
  GoogleClassroomCourseworkSchema,
  GoogleClassroomSubmissionSchema,
  GroupDetailsSchema,
  GroupTypeSchema,
  MediaAttachmentSchema,
  MediaScoreSharingModeSchema,
  MicrosoftGraphAssignmentSchema,
  MicrosoftGraphSubmissionSchema,
} from '../../components/schemas'
import { ClassesModel } from './model'

export const classes = new Elysia()
  .model({
    Assignment: AssignmentSchema,
    AssignmentCopy: AssignmentCopySchema,
    AssignmentCreation: AssignmentCreationSchema,
    AssignmentSubmission: AssignmentSubmissionSchema,
    AssignmentSubmissionComment: AssignmentSubmissionCommentSchema,
    AssignmentSubmissionCommentCreation: AssignmentSubmissionCommentCreationSchema,
    AssignmentSubmissionHistory: AssignmentSubmissionHistorySchema,
    AssignmentSubmissionState: AssignmentSubmissionStateSchema,
    AssignmentSubmissionUpdate: AssignmentSubmissionUpdateSchema,
    AssignmentType: AssignmentTypeSchema,
    ClassAttachmentCreation: ClassAttachmentCreationSchema,
    ClassCreation: ClassCreationSchema,
    ClassDetails: ClassDetailsSchema,
    ClassState: ClassStateSchema,
    ClassUpdate: ClassUpdateSchema,
    FlatErrorResponse: FlatErrorResponseSchema,
    GoogleClassroomCoursework: GoogleClassroomCourseworkSchema,
    GoogleClassroomSubmission: GoogleClassroomSubmissionSchema,
    GroupDetails: GroupDetailsSchema,
    GroupType: GroupTypeSchema,
    MediaAttachment: MediaAttachmentSchema,
    MediaScoreSharingMode: MediaScoreSharingModeSchema,
    MicrosoftGraphAssignment: MicrosoftGraphAssignmentSchema,
    MicrosoftGraphSubmission: MicrosoftGraphSubmissionSchema,
  })
  .get('/classes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClassesModel.listClassesQuery,
    response: { 200: ClassesModel.listClassesResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'List the classes available for the current user',
      operationId: 'listClasses',
      security: [{ OAuth2: ['edu.classes', 'edu.classes.readonly'] }],
    },
  })
  .post('/classes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClassCreation',
    response: { 200: 'ClassDetails', 402: 'FlatErrorResponse', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Create a new class',
      description:
        'Classrooms on Flat allow you to create activities with assignments and post content to a specific group.\n\nWhen creating a class, Flat automatically creates two groups: one for the teachers of the course, one for the students. The creator of this class is automatically added to the teachers group.\n\nIf the classsroom is synchronized with another application like Google Classroom, some of the meta information will automatically be updated.\n\nYou can add users to this class using `PUT /classes/{class}/users/{user}`, they will automatically added to the group based on their role on Flat. Users can also enroll themselves to this class using `POST /classes/enroll/{enrollmentCode}` and the `enrollmentCode` returned in the `ClassDetails` response.\n',
      operationId: 'createClass',
      security: [{ OAuth2: ['edu.classes'] }],
    },
  })
  .post('/classes/enroll/:enrollmentCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.enrollClassParams,
    response: { 200: 'ClassDetails', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Join a class',
      description:
        'Use this method to join a class using an enrollment code given one of the teacher of this class. This code is also available in the `ClassDetails` returned to the teachers when creating the class or listing / fetching a specific class.\n\nFlat will automatically add the user to the corresponding class group based on this role in the organization.\n',
      operationId: 'enrollClass',
      security: [{ OAuth2: ['edu.classes'] }],
    },
  })
  .get('/classes/:class', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.getClassParams,
    response: { 200: 'ClassDetails', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Get the details of a single class',
      operationId: 'getClass',
      security: [{ OAuth2: ['edu.classes', 'edu.classes.readonly'] }],
    },
  })
  .put('/classes/:class', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.updateClassParams,
    body: 'ClassUpdate',
    response: { 200: 'ClassDetails', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Update the class',
      description: 'Update the meta information of the class\n',
      operationId: 'updateClass',
      security: [{ OAuth2: ['edu.classes'] }],
    },
  })
  .post('/classes/:class/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.activateClassParams,
    response: { 200: 'ClassDetails', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Activate the class',
      description:
        'Mark the class as `active`. This is mainly used for classes synchronized from Clever that are initially with an `inactive` state and hidden in the UI.\n',
      operationId: 'activateClass',
      security: [{ OAuth2: ['edu.classes'] }],
    },
  })
  .post('/classes/:class/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.archiveClassParams,
    response: { 200: 'ClassDetails', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Archive the class',
      description:
        'Mark the class as `archived`. When this course is synchronized with another app, like Google Classroom, this state will be automatically be updated.\n',
      operationId: 'archiveClass',
      security: [{ OAuth2: ['edu.classes'] }],
    },
  })
  .delete('/classes/:class/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.unarchiveClassParams,
    response: { 200: 'ClassDetails', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Unarchive the class',
      description:
        'Mark the class as `active`. When this course is synchronized with another app, like Google Classroom, this state will be automatically be updated.\n',
      operationId: 'unarchiveClass',
      security: [{ OAuth2: ['edu.classes'] }],
    },
  })
  .get('/classes/:class/assignments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.listAssignmentsParams,
    response: { 200: ClassesModel.listAssignmentsResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Assignments listing',
      operationId: 'listAssignments',
      security: [
        {
          OAuth2: [
            'edu.classes',
            'edu.classes.readonly',
            'edu.assignments',
            'edu.assignments.readonly',
          ],
        },
      ],
    },
  })
  .post('/classes/:class/assignments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.createAssignmentParams,
    body: 'AssignmentCreation',
    response: { 200: 'Assignment', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Assignment creation',
      description:
        'Use this method as a teacher to create and post a new assignment to a class.\n\nIf the class is synchronized with Google Classroom, the assignment will be automatically posted to your Classroom course.\n',
      operationId: 'createAssignment',
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
    },
  })
  .post('/classes/:class/assignments/:assignment/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.archiveAssignmentParams,
    response: { 200: 'Assignment', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Archive the assignment',
      description: 'Archive the assignment\n',
      operationId: 'archiveAssignment',
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
    },
  })
  .delete('/classes/:class/assignments/:assignment/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.unarchiveAssignmentParams,
    response: { 200: 'Assignment', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Unarchive the assignment.',
      description: 'Mark the assignment as `active`.\n',
      operationId: 'unarchiveAssignment',
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
    },
  })
  .post('/classes/:class/assignments/:assignment/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.copyAssignmentParams,
    body: 'AssignmentCopy',
    response: { 200: 'Assignment', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Copy an assignment',
      description:
        'Copy an assignment to a specified class.\n\nIf the original assignment has a due date in the past, this new assingment will be created without a due date.\n\nIf the new class is synchronized with an external app (e.g. Google Classroom), the copied assignment will also be posted on the external app.\n',
      operationId: 'copyAssignment',
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
    },
  })
  .get('/classes/:class/assignments/:assignment/submissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.getSubmissionsParams,
    response: { 200: ClassesModel.getSubmissionsResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: "List the students' submissions",
      operationId: 'getSubmissions',
      security: [
        {
          OAuth2: [
            'edu.classes',
            'edu.classes.readonly',
            'edu.assignments',
            'edu.assignments.readonly',
          ],
        },
      ],
    },
  })
  .put('/classes/:class/assignments/:assignment/submissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.createSubmissionParams,
    body: 'AssignmentSubmissionUpdate',
    response: { 200: 'AssignmentSubmission', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Create or edit a submission',
      description:
        'Use this method as a student to create, update and submit a submission related to an assignment.\nStudents can only set `attachments` and `submit`.\nTeachers can use `PUT /classes/{class}/assignments/{assignment}/submissions/{submission}` to update a submission by id.\n',
      operationId: 'createSubmission',
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
    },
  })
  .get('/classes/:class/assignments/:assignment/submissions/csv', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.exportSubmissionsReviewsAsCsvParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['Class'],
      summary: 'CSV Grades exports',
      description: 'Export list of submissions grades to a CSV file',
      operationId: 'exportSubmissionsReviewsAsCsv',
      security: [
        {
          OAuth2: [
            'edu.classes',
            'edu.classes.readonly',
            'edu.assignments',
            'edu.assignments.readonly',
          ],
        },
      ],
    },
  })
  .get('/classes/:class/assignments/:assignment/submissions/excel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.exportSubmissionsReviewsAsExcelParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['Class'],
      summary: 'Excel Grades exports',
      description: 'Export list of submissions grades to an Excel file',
      operationId: 'exportSubmissionsReviewsAsExcel',
      security: [
        {
          OAuth2: [
            'edu.classes',
            'edu.classes.readonly',
            'edu.assignments',
            'edu.assignments.readonly',
          ],
        },
      ],
    },
  })
  .get('/classes/:class/assignments/:assignment/submissions/:submission', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.getSubmissionParams,
    response: { 200: 'AssignmentSubmission', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Get a student submission',
      operationId: 'getSubmission',
      security: [
        {
          OAuth2: [
            'edu.classes',
            'edu.classes.readonly',
            'edu.assignments',
            'edu.assignments.readonly',
          ],
        },
      ],
    },
  })
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ClassesModel.editSubmissionParams,
      body: 'AssignmentSubmissionUpdate',
      response: { 200: 'AssignmentSubmission', default: 'FlatErrorResponse' },
      detail: {
        tags: ['Class'],
        summary: 'Edit a submission',
        description:
          'Use this method as a teacher to update the different submission and give feedback.\nTeachers can only set `return`, `draftGrade` and `grade`\n',
        operationId: 'editSubmission',
        security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
      },
    },
  )
  .delete('/classes/:class/assignments/:assignment/submissions/:submission', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.deleteSubmissionParams,
    response: { 204: t.Void(), default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Delete a submission',
      description:
        'Use this method as a teacher to delete a submission and allow student to start over the assignment\n',
      operationId: 'deleteSubmission',
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
    },
  })
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ClassesModel.getSubmissionCommentsParams,
      response: {
        200: ClassesModel.getSubmissionCommentsResponse200,
        403: 'FlatErrorResponse',
        404: 'FlatErrorResponse',
        default: 'FlatErrorResponse',
      },
      detail: {
        tags: ['Class'],
        summary: 'List the feedback comments of a submission',
        operationId: 'getSubmissionComments',
        security: [{ OAuth2: ['edu.assignments', 'edu.assignments.readonly'] }],
      },
    },
  )
  .post(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ClassesModel.postSubmissionCommentParams,
      body: 'AssignmentSubmissionCommentCreation',
      response: {
        200: 'AssignmentSubmissionComment',
        403: 'FlatErrorResponse',
        404: 'FlatErrorResponse',
        default: 'FlatErrorResponse',
      },
      detail: {
        tags: ['Class'],
        summary: 'Add a feedback comment to a submission',
        operationId: 'postSubmissionComment',
        security: [{ OAuth2: ['edu.assignments'] }],
      },
    },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ClassesModel.updateSubmissionCommentParams,
      body: 'AssignmentSubmissionCommentCreation',
      response: {
        200: 'AssignmentSubmissionComment',
        403: 'FlatErrorResponse',
        404: 'FlatErrorResponse',
        default: 'FlatErrorResponse',
      },
      detail: {
        tags: ['Class'],
        summary: 'Update a feedback comment to a submission',
        operationId: 'updateSubmissionComment',
        security: [{ OAuth2: ['edu.assignments'] }],
      },
    },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ClassesModel.deleteSubmissionCommentParams,
      response: { 204: t.Void(), default: 'FlatErrorResponse' },
      detail: {
        tags: ['Class'],
        summary: 'Delete a feedback comment to a submission',
        operationId: 'deleteSubmissionComment',
        security: [{ OAuth2: ['edu.assignments'] }],
      },
    },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/history',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ClassesModel.getSubmissionHistoryParams,
      response: {
        200: ClassesModel.getSubmissionHistoryResponse200,
        403: 'FlatErrorResponse',
        404: 'FlatErrorResponse',
        default: 'FlatErrorResponse',
      },
      detail: {
        tags: ['Class'],
        summary: 'Get the history of the submission',
        description:
          'For teachers only. Returns a detailed history of the submission. This currently includes state and grade histories.\n',
        operationId: 'getSubmissionHistory',
        security: [{ OAuth2: ['edu.assignments', 'edu.assignments.readonly'] }],
      },
    },
  )
  .get('/classes/:class/students/:user/submissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.listClassStudentSubmissionsParams,
    response: {
      200: ClassesModel.listClassStudentSubmissionsResponse200,
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Class'],
      summary: 'List the submissions for a student',
      description:
        'Use this method as a teacher to list all the assignment submissions sent by a student of the class\n',
      operationId: 'listClassStudentSubmissions',
      security: [
        {
          OAuth2: [
            'edu.classes',
            'edu.classes.readonly',
            'edu.assignments',
            'edu.assignments.readonly',
          ],
        },
      ],
    },
  })
  .put('/classes/:class/users/:user', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.addClassUserParams,
    response: { 204: t.Void(), default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Add a user to the class',
      description:
        'This method can be used by a teacher of the class to enroll another Flat user into the class.\n\nOnly users that are part of your Organization can be enrolled in a class of this same Organization.\n\nWhen enrolling a user in the class, Flat will automatically add this user to the corresponding Class group, based on this role in the Organization.\n',
      operationId: 'addClassUser',
      security: [{ OAuth2: ['edu.classes'] }],
    },
  })
  .delete('/classes/:class/users/:user', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassesModel.deleteClassUserParams,
    response: { 204: t.Void(), default: 'FlatErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Remove a user from the class',
      description:
        'This method can be used by a teacher to remove a user from the class, or by a student to leave the classroom.\n\nWarning: Removing a user from the class will remove the associated resources, including the submissions and feedback related to these submissions.\n',
      operationId: 'deleteClassUser',
      security: [{ OAuth2: ['edu.classes'] }],
    },
  })
