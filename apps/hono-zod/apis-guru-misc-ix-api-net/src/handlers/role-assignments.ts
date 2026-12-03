import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RoleAssignmentRequestSchema } from '../components'

export const roleAssignmentsHandler = new Hono()
  .get(
    '/role-assignments',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        contact: z.string().exactOptional(),
        role: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/role-assignments', sValidator('json', RoleAssignmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/role-assignments/:assignment_id',
    sValidator('param', z.object({ assignment_id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/role-assignments/:assignment_id',
    sValidator('param', z.object({ assignment_id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
