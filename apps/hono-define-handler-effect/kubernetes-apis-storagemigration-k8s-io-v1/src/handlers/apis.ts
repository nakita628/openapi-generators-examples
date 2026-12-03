import { Hono } from 'hono'
import {
  getApisStoragemigrationK8sIoV1IndexHandler,
  getApisStoragemigrationK8sIoV1StorageversionmigrationsHandler,
  postApisStoragemigrationK8sIoV1StorageversionmigrationsHandler,
  deleteApisStoragemigrationK8sIoV1StorageversionmigrationsHandler,
  getApisStoragemigrationK8sIoV1StorageversionmigrationsNameHandler,
  putApisStoragemigrationK8sIoV1StorageversionmigrationsNameHandler,
  deleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameHandler,
  patchApisStoragemigrationK8sIoV1StorageversionmigrationsNameHandler,
  getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusHandler,
  putApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusHandler,
  patchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusHandler,
  getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsHandler,
  getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/storagemigration.k8s.io/v1/',
    getApisStoragemigrationK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    getApisStoragemigrationK8sIoV1StorageversionmigrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    postApisStoragemigrationK8sIoV1StorageversionmigrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    deleteApisStoragemigrationK8sIoV1StorageversionmigrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    getApisStoragemigrationK8sIoV1StorageversionmigrationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    putApisStoragemigrationK8sIoV1StorageversionmigrationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    deleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    patchApisStoragemigrationK8sIoV1StorageversionmigrationsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    putApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    patchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations',
    getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/:name',
    getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
