import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AssignmentSchema,
  AssignmentCopySchema,
  AssignmentCreationSchema,
  AssignmentSubmissionSchema,
  AssignmentSubmissionCommentSchema,
  AssignmentSubmissionCommentCreationSchema,
  AssignmentSubmissionHistorySchema,
  AssignmentSubmissionUpdateSchema,
  ClassCreationSchema,
  ClassDetailsSchema,
  ClassUpdateSchema,
  FlatErrorResponseSchema,
} from '../components'

export const classesHandler = new Hono()
  .get(
    '/classes',
    describeRoute({
      operationId: 'listClasses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ClassDetailsSchema))),
            },
          },
          description: 'The list of classes',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.classes.readonly'] }],
      summary: 'List the classes available for the current user',
      tags: ['Class'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['active', 'inactive', 'archived']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('active')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes',
    describeRoute({
      description:
        'Classrooms on Flat allow you to create activities with assignments and post content to a specific group.\n\nWhen creating a class, Flat automatically creates two groups: one for the teachers of the course, one for the students. The creator of this class is automatically added to the teachers group.\n\nIf the classsroom is synchronized with another application like Google Classroom, some of the meta information will automatically be updated.\n\nYou can add users to this class using `PUT /classes/{class}/users/{user}`, they will automatically added to the group based on their role on Flat. Users can also enroll themselves to this class using `POST /classes/enroll/{enrollmentCode}` and the `enrollmentCode` returned in the `ClassDetails` response.\n',
      operationId: 'createClass',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClassDetailsSchema)) },
          },
          description: 'The new class details',
        },
        '402': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Account overquota',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes'] }],
      summary: 'Create a new class',
      tags: ['Class'],
    }),
    validator('json', Schema.toStandardSchemaV1(ClassCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/enroll/:enrollmentCode',
    describeRoute({
      description:
        'Use this method to join a class using an enrollment code given one of the teacher of this class. This code is also available in the `ClassDetails` returned to the teachers when creating the class or listing / fetching a specific class.\n\nFlat will automatically add the user to the corresponding class group based on this role in the organization.\n',
      operationId: 'enrollClass',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClassDetailsSchema)) },
          },
          description: 'The new class details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes'] }],
      summary: 'Join a class',
      tags: ['Class'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ enrollmentCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class',
    describeRoute({
      operationId: 'getClass',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClassDetailsSchema)) },
          },
          description: 'The new class details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.classes.readonly'] }],
      summary: 'Get the details of a single class',
      tags: ['Class'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class',
    describeRoute({
      description: 'Update the meta information of the class\n',
      operationId: 'updateClass',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClassDetailsSchema)) },
          },
          description: 'The new class details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes'] }],
      summary: 'Update the class',
      tags: ['Class'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ClassUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/activate',
    describeRoute({
      description:
        'Mark the class as `active`. This is mainly used for classes synchronized from Clever that are initially with an `inactive` state and hidden in the UI.\n',
      operationId: 'activateClass',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClassDetailsSchema)) },
          },
          description: 'The class details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes'] }],
      summary: 'Activate the class',
      tags: ['Class'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/archive',
    describeRoute({
      description:
        'Mark the class as `archived`. When this course is synchronized with another app, like Google Classroom, this state will be automatically be updated.\n',
      operationId: 'archiveClass',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClassDetailsSchema)) },
          },
          description: 'The class details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes'] }],
      summary: 'Archive the class',
      tags: ['Class'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/archive',
    describeRoute({
      description:
        'Mark the class as `active`. When this course is synchronized with another app, like Google Classroom, this state will be automatically be updated.\n',
      operationId: 'unarchiveClass',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClassDetailsSchema)) },
          },
          description: 'The class details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes'] }],
      summary: 'Unarchive the class',
      tags: ['Class'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments',
    describeRoute({
      operationId: 'listAssignments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssignmentSchema))),
            },
          },
          description: 'List of assignments for the class',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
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
      summary: 'Assignments listing',
      tags: ['Class'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments',
    describeRoute({
      description:
        'Use this method as a teacher to create and post a new assignment to a class.\n\nIf the class is synchronized with Google Classroom, the assignment will be automatically posted to your Classroom course.\n',
      operationId: 'createAssignment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssignmentSchema)) },
          },
          description: 'The assignment has been created',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
      summary: 'Assignment creation',
      tags: ['Class'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AssignmentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/archive',
    describeRoute({
      description: 'Archive the assignment\n',
      operationId: 'archiveAssignment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssignmentSchema)) },
          },
          description: 'The assignment details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
      summary: 'Archive the assignment',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/archive',
    describeRoute({
      description: 'Mark the assignment as `active`.\n',
      operationId: 'unarchiveAssignment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssignmentSchema)) },
          },
          description: 'The assignment details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
      summary: 'Unarchive the assignment.',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/copy',
    describeRoute({
      description:
        'Copy an assignment to a specified class.\n\nIf the original assignment has a due date in the past, this new assingment will be created without a due date.\n\nIf the new class is synchronized with an external app (e.g. Google Classroom), the copied assignment will also be posted on the external app.\n',
      operationId: 'copyAssignment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssignmentSchema)) },
          },
          description: 'The new created assingment',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
      summary: 'Copy an assignment',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(AssignmentCopySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions',
    describeRoute({
      operationId: 'getSubmissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionSchema))),
            },
          },
          description: 'The submissions',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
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
      summary: "List the students' submissions",
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions',
    describeRoute({
      description:
        'Use this method as a student to create, update and submit a submission related to an assignment.\nStudents can only set `attachments` and `submit`.\nTeachers can use `PUT /classes/{class}/assignments/{assignment}/submissions/{submission}` to update a submission by id.\n',
      operationId: 'createSubmission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssignmentSubmissionSchema)),
            },
          },
          description: 'The submission',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
      summary: 'Create or edit a submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(AssignmentSubmissionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/csv',
    describeRoute({
      description: 'Export list of submissions grades to a CSV file',
      operationId: 'exportSubmissionsReviewsAsCsv',
      responses: {
        '200': {
          content: {
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'List of submissions',
        },
        default: {
          content: {
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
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
      summary: 'CSV Grades exports',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/excel',
    describeRoute({
      description: 'Export list of submissions grades to an Excel file',
      operationId: 'exportSubmissionsReviewsAsExcel',
      responses: {
        '200': {
          content: {
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'List of submissions',
        },
        default: {
          content: {
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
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
      summary: 'Excel Grades exports',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    describeRoute({
      operationId: 'getSubmission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssignmentSubmissionSchema)),
            },
          },
          description: 'A submission',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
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
      summary: 'Get a student submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    describeRoute({
      description:
        'Use this method as a teacher to update the different submission and give feedback.\nTeachers can only set `return`, `draftGrade` and `grade`\n',
      operationId: 'editSubmission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssignmentSubmissionSchema)),
            },
          },
          description: 'The submission',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
      summary: 'Edit a submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssignmentSubmissionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    describeRoute({
      description:
        'Use this method as a teacher to delete a submission and allow student to start over the assignment\n',
      operationId: 'deleteSubmission',
      responses: {
        '204': { description: 'The submission has been deleted' },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes', 'edu.assignments'] }],
      summary: 'Delete a submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    describeRoute({
      operationId: 'getSubmissionComments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionCommentSchema)),
              ),
            },
          },
          description: 'The comments of the score',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this submission',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Submission not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.assignments', 'edu.assignments.readonly'] }],
      summary: 'List the feedback comments of a submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    describeRoute({
      operationId: 'postSubmissionComment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssignmentSubmissionCommentSchema)),
            },
          },
          description: 'The comment',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this submission',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Submission not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.assignments'] }],
      summary: 'Add a feedback comment to a submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssignmentSubmissionCommentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    describeRoute({
      operationId: 'updateSubmissionComment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssignmentSubmissionCommentSchema)),
            },
          },
          description: 'The comment',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this submission',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Submission not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.assignments'] }],
      summary: 'Update a feedback comment to a submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
          comment: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssignmentSubmissionCommentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    describeRoute({
      operationId: 'deleteSubmissionComment',
      responses: {
        '204': { description: 'The comment has been deleted' },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.assignments'] }],
      summary: 'Delete a feedback comment to a submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
          comment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/history',
    describeRoute({
      description:
        'For teachers only. Returns a detailed history of the submission. This currently includes state and grade histories.\n',
      operationId: 'getSubmissionHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionHistorySchema)),
              ),
            },
          },
          description: 'The history of the submission',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this submission',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Submission not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.assignments', 'edu.assignments.readonly'] }],
      summary: 'Get the history of the submission',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/students/:user/submissions',
    describeRoute({
      description:
        'Use this method as a teacher to list all the assignment submissions sent by a student of the class\n',
      operationId: 'listClassStudentSubmissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionSchema))),
            },
          },
          description: 'The list of submissions',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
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
      summary: 'List the submissions for a student',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/users/:user',
    describeRoute({
      description:
        'This method can be used by a teacher of the class to enroll another Flat user into the class.\n\nOnly users that are part of your Organization can be enrolled in a class of this same Organization.\n\nWhen enrolling a user in the class, Flat will automatically add this user to the corresponding Class group, based on this role in the Organization.\n',
      operationId: 'addClassUser',
      responses: {
        '204': { description: 'The user has been added to the class' },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes'] }],
      summary: 'Add a user to the class',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/users/:user',
    describeRoute({
      description:
        'This method can be used by a teacher to remove a user from the class, or by a student to leave the classroom.\n\nWarning: Removing a user from the class will remove the associated resources, including the submissions and feedback related to these submissions.\n',
      operationId: 'deleteClassUser',
      responses: {
        '204': { description: 'The user has been removed from the class' },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.classes'] }],
      summary: 'Remove a user from the class',
      tags: ['Class'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
