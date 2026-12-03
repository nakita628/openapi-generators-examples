import { Hono } from 'hono'
import {
  getV1beta1AvailableProjectsHandler,
  getV1beta1ProjectsHandler,
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  postV1beta1NameRemoveHandler,
  postV1beta1NameUndeleteHandler,
  getV1beta1ParentAndroidAppsHandler,
  postV1beta1ParentAndroidAppsHandler,
  getV1beta1ParentAvailableLocationsHandler,
  postV1beta1ParentDefaultLocationFinalizeHandler,
  getV1beta1ParentIosAppsHandler,
  postV1beta1ParentIosAppsHandler,
  getV1beta1ParentShaHandler,
  postV1beta1ParentShaHandler,
  getV1beta1ParentWebAppsHandler,
  postV1beta1ParentWebAppsHandler,
  postV1beta1ParentAddGoogleAnalyticsHandler,
  postV1beta1ParentRemoveAnalyticsHandler,
  getV1beta1ParentSearchAppsHandler,
  postV1beta1ProjectAddFirebaseHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/availableProjects',
    getV1beta1AvailableProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/projects',
    getV1beta1ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:remove',
    postV1beta1NameRemoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:undelete',
    postV1beta1NameUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/androidApps',
    getV1beta1ParentAndroidAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/androidApps',
    postV1beta1ParentAndroidAppsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/availableLocations',
    getV1beta1ParentAvailableLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/defaultLocation:finalize',
    postV1beta1ParentDefaultLocationFinalizeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/iosApps',
    getV1beta1ParentIosAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/iosApps',
    postV1beta1ParentIosAppsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/sha',
    getV1beta1ParentShaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/sha',
    postV1beta1ParentShaHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/webApps',
    getV1beta1ParentWebAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/webApps',
    postV1beta1ParentWebAppsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent:addGoogleAnalytics',
    postV1beta1ParentAddGoogleAnalyticsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent:removeAnalytics',
    postV1beta1ParentRemoveAnalyticsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent:searchApps',
    getV1beta1ParentSearchAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:project:addFirebase',
    postV1beta1ProjectAddFirebaseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
