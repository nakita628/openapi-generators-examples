import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RoleAssignmentRequestSchema } from '../components'

export const roleAssignmentsHandler = new Hono()
  .get(
    '/role-assignments',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          contact: v.string(),
          role: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/role-assignments', sValidator('json', RoleAssignmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/role-assignments/:assignment_id',
    sValidator('param', v.object({ assignment_id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/role-assignments/:assignment_id',
    sValidator('param', v.object({ assignment_id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
