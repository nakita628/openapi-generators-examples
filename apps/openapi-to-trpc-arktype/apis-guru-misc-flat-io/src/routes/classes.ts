import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssignmentSchema,
  AssignmentSubmissionCommentSchema,
  AssignmentSubmissionHistorySchema,
  AssignmentSubmissionSchema,
  AssignmentTypeSchema,
  ClassAttachmentCreationSchema,
  ClassCreationSchema,
  ClassDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const classesRouter = t.router({
  getClasses: t.procedure
    .input(type({ 'state?': "'active' | 'inactive' | 'archived'" }))
    .output(type(ClassDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClasses: t.procedure
    .input(ClassCreationSchema)
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesEnrollEnrollmentCode: t.procedure
    .input(type({ enrollmentCode: 'string' }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClass: t.procedure
    .input(type({ class: 'string' }))
    .output(ClassDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClass: t.procedure
    .input(
      type({
        class: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the class'),
        'section?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The section of the class'),
      }),
    )
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassActivate: t.procedure
    .input(type({ class: 'string' }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassArchive: t.procedure
    .input(type({ class: 'string' }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassArchive: t.procedure
    .input(type({ class: 'string' }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignments: t.procedure
    .input(type({ class: 'string' }))
    .output(type(AssignmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignments: t.procedure
    .input(
      type({
        class: 'string',
        'assignedStudents?': type('string[]').describe(
          'Identifiers for the students that have access to the assignment',
        ),
        'assigneeMode?': type("'everyone' | 'selected'").describe(
          'Possible modes of assigning assignments',
        ),
        'attachments?': type(ClassAttachmentCreationSchema).array(),
        'cover?': type('string | null').describe('The URL of the cover to display'),
        'coverFile?': type('string | null').describe('The id of the cover to display'),
        'description?': type('string').describe('Description and content of the assignment'),
        'dueDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
          ),
        'googleClassroom?': type({
          'topicId?': type('string | null').describe(
            'Identifier of the topic where the assignment is created',
          ),
        }).describe('Google Classroom options for this assignment'),
        'maxPoints?': type('number >= 0 & number <= 100 | null').describe(
          'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
        ),
        'microsoftGraph?': type({
          'categories?': type('string[] | null').describe(
            'List of categories this assignment belongs to',
          ),
        }).describe('Microsoft Graph options for this assignment'),
        'nbPlaybackAuthorized?': type('number | null').describe(
          'The number of playback authorized on the scores of the assignment.',
        ),
        'scheduledDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
          ),
        'state?': type("'draft' | 'active'").describe('State of the assignment'),
        'title?': type('string').describe('Title of the assignment'),
        'toolset?': type('string | null').describe('The id of the associated toolset'),
        'type?': AssignmentTypeSchema,
      }),
    )
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentArchive: t.procedure
    .input(type({ class: 'string', assignment: 'string' }))
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentArchive: t.procedure
    .input(type({ class: 'string', assignment: 'string' }))
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentCopy: t.procedure
    .input(
      type({
        class: 'string',
        assignment: 'string',
        'classroom?': type('string').describe(
          'The destination classroom where the assignment will be copied',
        ),
        'scheduledDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
        ),
      }),
    )
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissions: t.procedure
    .input(type({ class: 'string', assignment: 'string' }))
    .output(type(AssignmentSubmissionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissions: t.procedure
    .input(
      type({
        class: 'string',
        assignment: 'string',
        'attachments?': type(ClassAttachmentCreationSchema).array(),
        'comments?': type({
          'total?': type('number').describe('The total number of comments added to the submission'),
          'unread?': type('number').describe('The number of unread comments for the current user'),
        }),
        'draftGrade?': type('number >= 0 & number <= 100 | null').describe(
          'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        ),
        'grade?': type('number >= 0 & number <= 100 | null').describe(
          'Optional grade. If unset, no grade was set.',
        ),
        'return?': type('boolean').describe('If `true`, the submission will be marked as done'),
        'submit?': type('boolean').describe('If `true`, the submission will be marked as done'),
      }),
    )
    .output(AssignmentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsCsv: t.procedure
    .input(type({ class: 'string', assignment: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsExcel: t.procedure
    .input(type({ class: 'string', assignment: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(type({ class: 'string', assignment: 'string', submission: 'string' }))
    .output(AssignmentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(
      type({
        class: 'string',
        assignment: 'string',
        submission: 'string',
        'attachments?': type(ClassAttachmentCreationSchema).array(),
        'comments?': type({
          'total?': type('number').describe('The total number of comments added to the submission'),
          'unread?': type('number').describe('The number of unread comments for the current user'),
        }),
        'draftGrade?': type('number >= 0 & number <= 100 | null').describe(
          'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        ),
        'grade?': type('number >= 0 & number <= 100 | null').describe(
          'Optional grade. If unset, no grade was set.',
        ),
        'return?': type('boolean').describe('If `true`, the submission will be marked as done'),
        'submit?': type('boolean').describe('If `true`, the submission will be marked as done'),
      }),
    )
    .output(AssignmentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(type({ class: 'string', assignment: 'string', submission: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: t.procedure
    .input(type({ class: 'string', assignment: 'string', submission: 'string' }))
    .output(type(AssignmentSubmissionCommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: t.procedure
    .input(
      type({
        class: 'string',
        assignment: 'string',
        submission: 'string',
        comment: type('string').describe('The comment text'),
      }),
    )
    .output(AssignmentSubmissionCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: t.procedure
    .input(type({ class: 'string', assignment: 'string', submission: 'string', comment: 'string' }))
    .output(AssignmentSubmissionCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: t.procedure
    .input(type({ class: 'string', assignment: 'string', submission: 'string', comment: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory: t.procedure
    .input(type({ class: 'string', assignment: 'string', submission: 'string' }))
    .output(type(AssignmentSubmissionHistorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassStudentsUserSubmissions: t.procedure
    .input(type({ class: 'string', user: 'string' }))
    .output(type(AssignmentSubmissionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassUsersUser: t.procedure
    .input(type({ class: 'string', user: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassUsersUser: t.procedure
    .input(type({ class: 'string', user: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
