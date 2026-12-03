import { Hono } from 'hono'
import {
  postGraphDatasourcesGetHandler,
  postGraphHandler,
  postGraphMembersHandler,
  postGraphRemovalHandler,
  postGraphMembersRemovalHandler,
  postGraphMembersGetHandler,
  postGraphDatasourcesListHandler,
  postGraphMembersListHandler,
  postGraphMemberMonitoringstateHandler,
  postGraphDatasourcesUpdateHandler,
} from '../routes'

export const graphHandler = new Hono()
  .post(
    '/graph/datasources/get',
    postGraphDatasourcesGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph',
    postGraphHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph/members',
    postGraphMembersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph/removal',
    postGraphRemovalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph/members/removal',
    postGraphMembersRemovalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph/members/get',
    postGraphMembersGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph/datasources/list',
    postGraphDatasourcesListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph/members/list',
    postGraphMembersListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph/member/monitoringstate',
    postGraphMemberMonitoringstateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/graph/datasources/update',
    postGraphDatasourcesUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
