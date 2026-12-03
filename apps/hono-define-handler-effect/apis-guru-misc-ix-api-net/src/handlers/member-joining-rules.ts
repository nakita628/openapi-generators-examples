import { Hono } from 'hono'
import {
  getMemberJoiningRulesHandler,
  postMemberJoiningRulesHandler,
  getMemberJoiningRulesIdHandler,
  putMemberJoiningRulesIdHandler,
  deleteMemberJoiningRulesIdHandler,
  patchMemberJoiningRulesIdHandler,
} from '../routes'

export const memberJoiningRulesHandler = new Hono()
  .get(
    '/member-joining-rules',
    getMemberJoiningRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/member-joining-rules',
    postMemberJoiningRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/member-joining-rules/:id',
    getMemberJoiningRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/member-joining-rules/:id',
    putMemberJoiningRulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/member-joining-rules/:id',
    deleteMemberJoiningRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/member-joining-rules/:id',
    patchMemberJoiningRulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
