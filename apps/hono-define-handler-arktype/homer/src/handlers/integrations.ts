import { Hono } from 'hono'
import {
  getIntegrationsGrafanaStatusHandler,
  getIntegrationsGrafanaFoldersHandler,
  getIntegrationsGrafanaDashboardsUidHandler,
} from '../routes'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/grafana/status',
    getIntegrationsGrafanaStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/grafana/folders',
    getIntegrationsGrafanaFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/grafana/dashboards/:uid',
    getIntegrationsGrafanaDashboardsUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
