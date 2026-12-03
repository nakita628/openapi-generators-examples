import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RoleAssignmentRequestSchema } from '../components'

export const roleAssignmentsHandler = new Hono()
  .get(
    '/role-assignments',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        contact: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/role-assignments', tbValidator('json', RoleAssignmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/role-assignments/:assignment_id',
    tbValidator('param', Type.Object({ assignment_id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/role-assignments/:assignment_id',
    tbValidator('param', Type.Object({ assignment_id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
