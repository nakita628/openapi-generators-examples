import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        state: z.enum(['active', 'inactive', 'archived']).default('active').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/classes', sValidator('json', ClassCreationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/classes/enroll/:enrollmentCode',
    sValidator('param', z.object({ enrollmentCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classes/:class', sValidator('param', z.object({ class: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/classes/:class',
    sValidator('param', z.object({ class: z.string() })),
    sValidator('json', ClassUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/classes/:class/activate', sValidator('param', z.object({ class: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/classes/:class/archive', sValidator('param', z.object({ class: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/classes/:class/archive',
    sValidator('param', z.object({ class: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments',
    sValidator('param', z.object({ class: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments',
    sValidator('param', z.object({ class: z.string() })),
    sValidator('json', AssignmentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/archive',
    sValidator('param', z.object({ class: z.string(), assignment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/archive',
    sValidator('param', z.object({ class: z.string(), assignment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/copy',
    sValidator('param', z.object({ class: z.string(), assignment: z.string() })),
    sValidator('json', AssignmentCopySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions',
    sValidator('param', z.object({ class: z.string(), assignment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions',
    sValidator('param', z.object({ class: z.string(), assignment: z.string() })),
    sValidator('json', AssignmentSubmissionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/csv',
    sValidator('param', z.object({ class: z.string(), assignment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/excel',
    sValidator('param', z.object({ class: z.string(), assignment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    ),
    sValidator('json', AssignmentSubmissionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    sValidator(
      'param',
      z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    sValidator(
      'param',
      z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    ),
    sValidator('json', AssignmentSubmissionCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    sValidator(
      'param',
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        comment: z.string(),
      }),
    ),
    sValidator('json', AssignmentSubmissionCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    sValidator(
      'param',
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        comment: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/history',
    sValidator(
      'param',
      z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/students/:user/submissions',
    sValidator('param', z.object({ class: z.string(), user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/users/:user',
    sValidator('param', z.object({ class: z.string(), user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/users/:user',
    sValidator('param', z.object({ class: z.string(), user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
