import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OverlayAssignmentRuleCreateSchema, OverlayAssignmentRuleUpdateSchema } from '../components'

export const overlayAssignmentRulesHandler = new Hono()
  .get('/overlay_assignment_rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/overlay_assignment_rules',
    sValidator('json', Schema.toStandardSchemaV1(OverlayAssignmentRuleCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/overlay_assignment_rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/overlay_assignment_rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/overlay_assignment_rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OverlayAssignmentRuleUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
