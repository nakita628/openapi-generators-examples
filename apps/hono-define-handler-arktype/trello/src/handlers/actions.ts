import { Hono } from 'hono'
import {
  getActionsIdHandler,
  putActionsIdHandler,
  deleteActionsIdHandler,
  getActionsIdFieldHandler,
  getActionsIdBoardHandler,
  getActionsIdCardHandler,
  getActionsIdListHandler,
  getActionsIdMemberHandler,
  getActionsIdMemberCreatorHandler,
  getActionsIdOrganizationHandler,
  putActionsIdTextHandler,
  getActionsIdActionReactionsHandler,
  postActionsIdActionReactionsHandler,
  getActionsIdActionReactionsIdHandler,
  deleteActionsIdActionReactionsIdHandler,
  getActionsIdActionReactionsSummaryHandler,
} from '../routes'

export const actionsHandler = new Hono()
  .get(
    '/actions/:id',
    getActionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/actions/:id',
    putActionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actions/:id',
    deleteActionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:id/:field',
    getActionsIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:id/board',
    getActionsIdBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:id/card',
    getActionsIdCardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:id/list',
    getActionsIdListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:id/member',
    getActionsIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:id/memberCreator',
    getActionsIdMemberCreatorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:id/organization',
    getActionsIdOrganizationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/actions/:id/text',
    putActionsIdTextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/reactions',
    getActionsIdActionReactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/actions/:idAction/reactions',
    postActionsIdActionReactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/reactions/:id',
    getActionsIdActionReactionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actions/:idAction/reactions/:id',
    deleteActionsIdActionReactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/reactionsSummary',
    getActionsIdActionReactionsSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
