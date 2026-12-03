import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('archived')], {
            default: 'active',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/classes', tbValidator('json', ClassCreationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/classes/enroll/:enrollmentCode',
    tbValidator('param', Type.Object({ enrollmentCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classes/:class', tbValidator('param', Type.Object({ class: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/classes/:class',
    tbValidator('param', Type.Object({ class: Type.String() })),
    tbValidator('json', ClassUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/activate',
    tbValidator('param', Type.Object({ class: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/archive',
    tbValidator('param', Type.Object({ class: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/archive',
    tbValidator('param', Type.Object({ class: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments',
    tbValidator('param', Type.Object({ class: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments',
    tbValidator('param', Type.Object({ class: Type.String() })),
    tbValidator('json', AssignmentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/archive',
    tbValidator('param', Type.Object({ class: Type.String(), assignment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/archive',
    tbValidator('param', Type.Object({ class: Type.String(), assignment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/copy',
    tbValidator('param', Type.Object({ class: Type.String(), assignment: Type.String() })),
    tbValidator('json', AssignmentCopySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions',
    tbValidator('param', Type.Object({ class: Type.String(), assignment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions',
    tbValidator('param', Type.Object({ class: Type.String(), assignment: Type.String() })),
    tbValidator('json', AssignmentSubmissionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/csv',
    tbValidator('param', Type.Object({ class: Type.String(), assignment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/excel',
    tbValidator('param', Type.Object({ class: Type.String(), assignment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    tbValidator(
      'param',
      Type.Object({ class: Type.String(), assignment: Type.String(), submission: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    tbValidator(
      'param',
      Type.Object({ class: Type.String(), assignment: Type.String(), submission: Type.String() }),
    ),
    tbValidator('json', AssignmentSubmissionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    tbValidator(
      'param',
      Type.Object({ class: Type.String(), assignment: Type.String(), submission: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    tbValidator(
      'param',
      Type.Object({ class: Type.String(), assignment: Type.String(), submission: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    tbValidator(
      'param',
      Type.Object({ class: Type.String(), assignment: Type.String(), submission: Type.String() }),
    ),
    tbValidator('json', AssignmentSubmissionCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    tbValidator(
      'param',
      Type.Object({
        class: Type.String(),
        assignment: Type.String(),
        submission: Type.String(),
        comment: Type.String(),
      }),
    ),
    tbValidator('json', AssignmentSubmissionCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    tbValidator(
      'param',
      Type.Object({
        class: Type.String(),
        assignment: Type.String(),
        submission: Type.String(),
        comment: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/history',
    tbValidator(
      'param',
      Type.Object({ class: Type.String(), assignment: Type.String(), submission: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/students/:user/submissions',
    tbValidator('param', Type.Object({ class: Type.String(), user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/users/:user',
    tbValidator('param', Type.Object({ class: Type.String(), user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/users/:user',
    tbValidator('param', Type.Object({ class: Type.String(), user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
