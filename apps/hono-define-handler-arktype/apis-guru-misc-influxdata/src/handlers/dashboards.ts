import { Hono } from 'hono'
import {
  getDashboardsHandler,
  postDashboardsHandler,
  getDashboardsDashboardIDHandler,
  deleteDashboardsDashboardIDHandler,
  patchDashboardsDashboardIDHandler,
  putDashboardsDashboardIDCellsHandler,
  postDashboardsDashboardIDCellsHandler,
  deleteDashboardsDashboardIDCellsCellIDHandler,
  patchDashboardsDashboardIDCellsCellIDHandler,
  getDashboardsDashboardIDCellsCellIDViewHandler,
  patchDashboardsDashboardIDCellsCellIDViewHandler,
  getDashboardsDashboardIDLabelsHandler,
  postDashboardsDashboardIDLabelsHandler,
  deleteDashboardsDashboardIDLabelsLabelIDHandler,
  getDashboardsDashboardIDMembersHandler,
  postDashboardsDashboardIDMembersHandler,
  deleteDashboardsDashboardIDMembersUserIDHandler,
  getDashboardsDashboardIDOwnersHandler,
  postDashboardsDashboardIDOwnersHandler,
  deleteDashboardsDashboardIDOwnersUserIDHandler,
} from '../routes'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    getDashboardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboards',
    postDashboardsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboards/:dashboardID',
    getDashboardsDashboardIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboards/:dashboardID',
    deleteDashboardsDashboardIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dashboards/:dashboardID',
    patchDashboardsDashboardIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dashboards/:dashboardID/cells',
    putDashboardsDashboardIDCellsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboards/:dashboardID/cells',
    postDashboardsDashboardIDCellsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboards/:dashboardID/cells/:cellID',
    deleteDashboardsDashboardIDCellsCellIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID',
    patchDashboardsDashboardIDCellsCellIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboards/:dashboardID/cells/:cellID/view',
    getDashboardsDashboardIDCellsCellIDViewHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID/view',
    patchDashboardsDashboardIDCellsCellIDViewHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboards/:dashboardID/labels',
    getDashboardsDashboardIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboards/:dashboardID/labels',
    postDashboardsDashboardIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboards/:dashboardID/labels/:labelID',
    deleteDashboardsDashboardIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboards/:dashboardID/members',
    getDashboardsDashboardIDMembersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboards/:dashboardID/members',
    postDashboardsDashboardIDMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboards/:dashboardID/members/:userID',
    deleteDashboardsDashboardIDMembersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboards/:dashboardID/owners',
    getDashboardsDashboardIDOwnersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboards/:dashboardID/owners',
    postDashboardsDashboardIDOwnersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboards/:dashboardID/owners/:userID',
    deleteDashboardsDashboardIDOwnersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
