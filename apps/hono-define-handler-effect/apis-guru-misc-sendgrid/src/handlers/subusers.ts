import { Hono } from 'hono'
import {
  getSubusersHandler,
  postSubusersHandler,
  getSubusersReputationsHandler,
  getSubusersStatsHandler,
  getSubusersStatsMonthlyHandler,
  getSubusersStatsSumsHandler,
  deleteSubusersSubuserNameHandler,
  patchSubusersSubuserNameHandler,
  putSubusersSubuserNameIpsHandler,
  getSubusersSubuserNameMonitorHandler,
  putSubusersSubuserNameMonitorHandler,
  postSubusersSubuserNameMonitorHandler,
  deleteSubusersSubuserNameMonitorHandler,
  getSubusersSubuserNameStatsMonthlyHandler,
} from '../routes'

export const subusersHandler = new Hono()
  .get(
    '/subusers',
    getSubusersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subusers',
    postSubusersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subusers/reputations',
    getSubusersReputationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subusers/stats',
    getSubusersStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subusers/stats/monthly',
    getSubusersStatsMonthlyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subusers/stats/sums',
    getSubusersStatsSumsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subusers/:subuser_name',
    deleteSubusersSubuserNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subusers/:subuser_name',
    patchSubusersSubuserNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subusers/:subuser_name/ips',
    putSubusersSubuserNameIpsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subusers/:subuser_name/monitor',
    getSubusersSubuserNameMonitorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subusers/:subuser_name/monitor',
    putSubusersSubuserNameMonitorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subusers/:subuser_name/monitor',
    postSubusersSubuserNameMonitorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subusers/:subuser_name/monitor',
    deleteSubusersSubuserNameMonitorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subusers/:subuser_name/stats/monthly',
    getSubusersSubuserNameStatsMonthlyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
