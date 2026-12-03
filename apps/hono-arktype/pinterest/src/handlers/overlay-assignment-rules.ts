import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OverlayAssignmentRuleCreateSchema, OverlayAssignmentRuleUpdateSchema } from '../components'

export const overlayAssignmentRulesHandler = new Hono()
  .get('/overlay_assignment_rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/overlay_assignment_rules',
    sValidator('json', OverlayAssignmentRuleCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/overlay_assignment_rules/:id',
    sValidator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/overlay_assignment_rules/:id',
    sValidator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/overlay_assignment_rules/:id',
    sValidator('param', type({ id: type('string').and(/^\d+$/) })),
    sValidator('json', OverlayAssignmentRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
