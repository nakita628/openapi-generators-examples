import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RoleAssignmentRequestSchema } from '../components'

export const roleAssignmentsHandler = new Hono()
  .get(
    '/role-assignments',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'contact?': 'string',
        'role?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/role-assignments', sValidator('json', RoleAssignmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/role-assignments/:assignment_id',
    sValidator('param', type({ assignment_id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/role-assignments/:assignment_id',
    sValidator('param', type({ assignment_id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
