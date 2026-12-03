import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OverlayAssignmentRuleCreateSchema, OverlayAssignmentRuleUpdateSchema } from '../components'

export const overlayAssignmentRulesHandler = new Hono()
  .get('/overlay_assignment_rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/overlay_assignment_rules',
    tbValidator('json', OverlayAssignmentRuleCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/overlay_assignment_rules/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^\\d+$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/overlay_assignment_rules/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^\\d+$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/overlay_assignment_rules/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator('json', OverlayAssignmentRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
