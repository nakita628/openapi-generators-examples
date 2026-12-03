import { Hono } from 'hono'
import {
  getActionsIdActionHandler,
  putActionsIdActionHandler,
  deleteActionsIdActionHandler,
  getActionsIdActionBoardHandler,
  getActionsIdActionBoardFieldHandler,
  getActionsIdActionCardHandler,
  getActionsIdActionCardFieldHandler,
  getActionsIdActionDisplayHandler,
  getActionsIdActionEntitiesHandler,
  getActionsIdActionListHandler,
  getActionsIdActionListFieldHandler,
  getActionsIdActionMemberHandler,
  getActionsIdActionMemberFieldHandler,
  getActionsIdActionMemberCreatorHandler,
  getActionsIdActionMemberCreatorFieldHandler,
  getActionsIdActionOrganizationHandler,
  getActionsIdActionOrganizationFieldHandler,
  putActionsIdActionTextHandler,
  getActionsIdActionFieldHandler,
} from '../routes'

export const actionsHandler = new Hono()
  .get(
    '/actions/:idAction',
    getActionsIdActionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/actions/:idAction',
    putActionsIdActionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actions/:idAction',
    deleteActionsIdActionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/board',
    getActionsIdActionBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/board/:field',
    getActionsIdActionBoardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/card',
    getActionsIdActionCardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/card/:field',
    getActionsIdActionCardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/display',
    getActionsIdActionDisplayHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/entities',
    getActionsIdActionEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/list',
    getActionsIdActionListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/list/:field',
    getActionsIdActionListFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/member',
    getActionsIdActionMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/member/:field',
    getActionsIdActionMemberFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/memberCreator',
    getActionsIdActionMemberCreatorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/memberCreator/:field',
    getActionsIdActionMemberCreatorFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/organization',
    getActionsIdActionOrganizationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/organization/:field',
    getActionsIdActionOrganizationFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/actions/:idAction/text',
    putActionsIdActionTextHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions/:idAction/:field',
    getActionsIdActionFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
