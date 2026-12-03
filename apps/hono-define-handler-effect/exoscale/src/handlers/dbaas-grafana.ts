import { Hono } from 'hono'
import {
  putDbaasGrafanaNameMaintenanceStartHandler,
  getDbaasGrafanaServiceNameUserUsernamePasswordRevealHandler,
  putDbaasGrafanaServiceNameUserUsernamePasswordResetHandler,
  getDbaasGrafanaNameHandler,
  putDbaasGrafanaNameHandler,
  postDbaasGrafanaNameHandler,
  deleteDbaasGrafanaNameHandler,
} from '../routes'

export const dbaasGrafanaHandler = new Hono()
  .put(
    '/dbaas-grafana/:name/maintenance/start',
    putDbaasGrafanaNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-grafana/:service-name/user/:username/password/reveal',
    getDbaasGrafanaServiceNameUserUsernamePasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-grafana/:service-name/user/:username/password/reset',
    putDbaasGrafanaServiceNameUserUsernamePasswordResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-grafana/:name',
    getDbaasGrafanaNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-grafana/:name',
    putDbaasGrafanaNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-grafana/:name',
    postDbaasGrafanaNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-grafana/:name',
    deleteDbaasGrafanaNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
