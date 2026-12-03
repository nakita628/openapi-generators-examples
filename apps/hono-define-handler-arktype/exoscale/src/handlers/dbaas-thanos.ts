import { Hono } from 'hono'
import {
  putDbaasThanosNameMaintenanceStartHandler,
  getDbaasThanosServiceNameUserUsernamePasswordRevealHandler,
  getDbaasThanosNameHandler,
  putDbaasThanosNameHandler,
  postDbaasThanosNameHandler,
  deleteDbaasThanosNameHandler,
} from '../routes'

export const dbaasThanosHandler = new Hono()
  .put(
    '/dbaas-thanos/:name/maintenance/start',
    putDbaasThanosNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-thanos/:service-name/user/:username/password/reveal',
    getDbaasThanosServiceNameUserUsernamePasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-thanos/:name',
    getDbaasThanosNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-thanos/:name',
    putDbaasThanosNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-thanos/:name',
    postDbaasThanosNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-thanos/:name',
    deleteDbaasThanosNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
