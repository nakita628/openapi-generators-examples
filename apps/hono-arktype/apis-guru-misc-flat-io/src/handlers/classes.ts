import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AssignmentCopySchema,
  AssignmentCreationSchema,
  AssignmentSubmissionCommentCreationSchema,
  AssignmentSubmissionUpdateSchema,
  ClassCreationSchema,
  ClassUpdateSchema,
} from '../components'

export const classesHandler = new Hono()
  .get(
    '/classes',
    sValidator('query', type({ 'state?': "'active' | 'inactive' | 'archived'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/classes', sValidator('json', ClassCreationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/classes/enroll/:enrollmentCode',
    sValidator('param', type({ enrollmentCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classes/:class', sValidator('param', type({ class: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/classes/:class',
    sValidator('param', type({ class: 'string' })),
    sValidator('json', ClassUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/classes/:class/activate', sValidator('param', type({ class: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/classes/:class/archive', sValidator('param', type({ class: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/classes/:class/archive', sValidator('param', type({ class: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/classes/:class/assignments', sValidator('param', type({ class: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/classes/:class/assignments',
    sValidator('param', type({ class: 'string' })),
    sValidator('json', AssignmentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/archive',
    sValidator('param', type({ class: 'string', assignment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/archive',
    sValidator('param', type({ class: 'string', assignment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/copy',
    sValidator('param', type({ class: 'string', assignment: 'string' })),
    sValidator('json', AssignmentCopySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions',
    sValidator('param', type({ class: 'string', assignment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions',
    sValidator('param', type({ class: 'string', assignment: 'string' })),
    sValidator('json', AssignmentSubmissionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/csv',
    sValidator('param', type({ class: 'string', assignment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/excel',
    sValidator('param', type({ class: 'string', assignment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator('param', type({ class: 'string', assignment: 'string', submission: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator('param', type({ class: 'string', assignment: 'string', submission: 'string' })),
    sValidator('json', AssignmentSubmissionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator('param', type({ class: 'string', assignment: 'string', submission: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    sValidator('param', type({ class: 'string', assignment: 'string', submission: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    sValidator('param', type({ class: 'string', assignment: 'string', submission: 'string' })),
    sValidator('json', AssignmentSubmissionCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    sValidator(
      'param',
      type({ class: 'string', assignment: 'string', submission: 'string', comment: 'string' }),
    ),
    sValidator('json', AssignmentSubmissionCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    sValidator(
      'param',
      type({ class: 'string', assignment: 'string', submission: 'string', comment: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/history',
    sValidator('param', type({ class: 'string', assignment: 'string', submission: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/students/:user/submissions',
    sValidator('param', type({ class: 'string', user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/users/:user',
    sValidator('param', type({ class: 'string', user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/users/:user',
    sValidator('param', type({ class: 'string', user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
