import { Hono } from 'hono'
import {
  getClassesHandler,
  postClassesHandler,
  postClassesEnrollEnrollmentCodeHandler,
  getClassesClassHandler,
  putClassesClassHandler,
  postClassesClassActivateHandler,
  postClassesClassArchiveHandler,
  deleteClassesClassArchiveHandler,
  getClassesClassAssignmentsHandler,
  postClassesClassAssignmentsHandler,
  postClassesClassAssignmentsAssignmentArchiveHandler,
  deleteClassesClassAssignmentsAssignmentArchiveHandler,
  postClassesClassAssignmentsAssignmentCopyHandler,
  getClassesClassAssignmentsAssignmentSubmissionsHandler,
  putClassesClassAssignmentsAssignmentSubmissionsHandler,
  getClassesClassAssignmentsAssignmentSubmissionsCsvHandler,
  getClassesClassAssignmentsAssignmentSubmissionsExcelHandler,
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler,
  putClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler,
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler,
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler,
  postClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler,
  putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler,
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler,
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryHandler,
  getClassesClassStudentsUserSubmissionsHandler,
  putClassesClassUsersUserHandler,
  deleteClassesClassUsersUserHandler,
} from '../routes'

export const classesHandler = new Hono()
  .get(
    '/classes',
    getClassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classes',
    postClassesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classes/enroll/:enrollmentCode',
    postClassesEnrollEnrollmentCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classes/:class',
    getClassesClassHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/classes/:class',
    putClassesClassHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classes/:class/activate',
    postClassesClassActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classes/:class/archive',
    postClassesClassArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/classes/:class/archive',
    deleteClassesClassArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classes/:class/assignments',
    getClassesClassAssignmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classes/:class/assignments',
    postClassesClassAssignmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classes/:class/assignments/:assignment/archive',
    postClassesClassAssignmentsAssignmentArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/classes/:class/assignments/:assignment/archive',
    deleteClassesClassAssignmentsAssignmentArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classes/:class/assignments/:assignment/copy',
    postClassesClassAssignmentsAssignmentCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions',
    getClassesClassAssignmentsAssignmentSubmissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions',
    putClassesClassAssignmentsAssignmentSubmissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/csv',
    getClassesClassAssignmentsAssignmentSubmissionsCsvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/excel',
    getClassesClassAssignmentsAssignmentSubmissionsExcelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    getClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    putClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    postClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/history',
    getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/classes/:class/students/:user/submissions',
    getClassesClassStudentsUserSubmissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/classes/:class/users/:user',
    putClassesClassUsersUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/classes/:class/users/:user',
    deleteClassesClassUsersUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
