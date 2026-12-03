import { Hono } from 'hono'
import {
  getOverlayAssignmentRulesHandler,
  postOverlayAssignmentRulesHandler,
  getOverlayAssignmentRulesIdHandler,
  deleteOverlayAssignmentRulesIdHandler,
  patchOverlayAssignmentRulesIdHandler,
} from '../routes'

export const overlayAssignmentRulesHandler = new Hono()
  .get(
    '/overlay_assignment_rules',
    getOverlayAssignmentRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/overlay_assignment_rules',
    postOverlayAssignmentRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/overlay_assignment_rules/:id',
    getOverlayAssignmentRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/overlay_assignment_rules/:id',
    deleteOverlayAssignmentRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/overlay_assignment_rules/:id',
    patchOverlayAssignmentRulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
