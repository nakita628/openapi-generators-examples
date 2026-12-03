import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'query',
      v.object({ state: v.optional(v.picklist(['active', 'inactive', 'archived']), 'active') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/classes', sValidator('json', ClassCreationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/classes/enroll/:enrollmentCode',
    sValidator('param', v.object({ enrollmentCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classes/:class', sValidator('param', v.object({ class: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/classes/:class',
    sValidator('param', v.object({ class: v.string() })),
    sValidator('json', ClassUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/classes/:class/activate', sValidator('param', v.object({ class: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/classes/:class/archive', sValidator('param', v.object({ class: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/classes/:class/archive',
    sValidator('param', v.object({ class: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments',
    sValidator('param', v.object({ class: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments',
    sValidator('param', v.object({ class: v.string() })),
    sValidator('json', AssignmentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/archive',
    sValidator('param', v.object({ class: v.string(), assignment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/archive',
    sValidator('param', v.object({ class: v.string(), assignment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/copy',
    sValidator('param', v.object({ class: v.string(), assignment: v.string() })),
    sValidator('json', AssignmentCopySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions',
    sValidator('param', v.object({ class: v.string(), assignment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions',
    sValidator('param', v.object({ class: v.string(), assignment: v.string() })),
    sValidator('json', AssignmentSubmissionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/csv',
    sValidator('param', v.object({ class: v.string(), assignment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/excel',
    sValidator('param', v.object({ class: v.string(), assignment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    ),
    sValidator('json', AssignmentSubmissionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    sValidator(
      'param',
      v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    sValidator(
      'param',
      v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    ),
    sValidator('json', AssignmentSubmissionCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    sValidator(
      'param',
      v.object({
        class: v.string(),
        assignment: v.string(),
        submission: v.string(),
        comment: v.string(),
      }),
    ),
    sValidator('json', AssignmentSubmissionCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    sValidator(
      'param',
      v.object({
        class: v.string(),
        assignment: v.string(),
        submission: v.string(),
        comment: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/history',
    sValidator(
      'param',
      v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/students/:user/submissions',
    sValidator('param', v.object({ class: v.string(), user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/users/:user',
    sValidator('param', v.object({ class: v.string(), user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/users/:user',
    sValidator('param', v.object({ class: v.string(), user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
