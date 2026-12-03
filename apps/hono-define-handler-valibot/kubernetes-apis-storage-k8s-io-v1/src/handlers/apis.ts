import { Hono } from 'hono'
import {
  getApisStorageK8sIoV1IndexHandler,
  getApisStorageK8sIoV1CsidriversHandler,
  postApisStorageK8sIoV1CsidriversHandler,
  deleteApisStorageK8sIoV1CsidriversHandler,
  getApisStorageK8sIoV1CsidriversNameHandler,
  putApisStorageK8sIoV1CsidriversNameHandler,
  deleteApisStorageK8sIoV1CsidriversNameHandler,
  patchApisStorageK8sIoV1CsidriversNameHandler,
  getApisStorageK8sIoV1CsinodesHandler,
  postApisStorageK8sIoV1CsinodesHandler,
  deleteApisStorageK8sIoV1CsinodesHandler,
  getApisStorageK8sIoV1CsinodesNameHandler,
  putApisStorageK8sIoV1CsinodesNameHandler,
  deleteApisStorageK8sIoV1CsinodesNameHandler,
  patchApisStorageK8sIoV1CsinodesNameHandler,
  getApisStorageK8sIoV1CsinodesNameStatusHandler,
  putApisStorageK8sIoV1CsinodesNameStatusHandler,
  patchApisStorageK8sIoV1CsinodesNameStatusHandler,
  getApisStorageK8sIoV1CsistoragecapacitiesHandler,
  getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler,
  postApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler,
  deleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler,
  getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler,
  putApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler,
  deleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler,
  patchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler,
  getApisStorageK8sIoV1StorageclassesHandler,
  postApisStorageK8sIoV1StorageclassesHandler,
  deleteApisStorageK8sIoV1StorageclassesHandler,
  getApisStorageK8sIoV1StorageclassesNameHandler,
  putApisStorageK8sIoV1StorageclassesNameHandler,
  deleteApisStorageK8sIoV1StorageclassesNameHandler,
  patchApisStorageK8sIoV1StorageclassesNameHandler,
  getApisStorageK8sIoV1VolumeattachmentsHandler,
  postApisStorageK8sIoV1VolumeattachmentsHandler,
  deleteApisStorageK8sIoV1VolumeattachmentsHandler,
  getApisStorageK8sIoV1VolumeattachmentsNameHandler,
  putApisStorageK8sIoV1VolumeattachmentsNameHandler,
  deleteApisStorageK8sIoV1VolumeattachmentsNameHandler,
  patchApisStorageK8sIoV1VolumeattachmentsNameHandler,
  getApisStorageK8sIoV1VolumeattachmentsNameStatusHandler,
  putApisStorageK8sIoV1VolumeattachmentsNameStatusHandler,
  patchApisStorageK8sIoV1VolumeattachmentsNameStatusHandler,
  getApisStorageK8sIoV1VolumeattributesclassesHandler,
  postApisStorageK8sIoV1VolumeattributesclassesHandler,
  deleteApisStorageK8sIoV1VolumeattributesclassesHandler,
  getApisStorageK8sIoV1VolumeattributesclassesNameHandler,
  putApisStorageK8sIoV1VolumeattributesclassesNameHandler,
  deleteApisStorageK8sIoV1VolumeattributesclassesNameHandler,
  patchApisStorageK8sIoV1VolumeattributesclassesNameHandler,
  getApisStorageK8sIoV1WatchCsidriversHandler,
  getApisStorageK8sIoV1WatchCsidriversNameHandler,
  getApisStorageK8sIoV1WatchCsinodesHandler,
  getApisStorageK8sIoV1WatchCsinodesNameHandler,
  getApisStorageK8sIoV1WatchCsistoragecapacitiesHandler,
  getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesHandler,
  getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameHandler,
  getApisStorageK8sIoV1WatchStorageclassesHandler,
  getApisStorageK8sIoV1WatchStorageclassesNameHandler,
  getApisStorageK8sIoV1WatchVolumeattachmentsHandler,
  getApisStorageK8sIoV1WatchVolumeattachmentsNameHandler,
  getApisStorageK8sIoV1WatchVolumeattributesclassesHandler,
  getApisStorageK8sIoV1WatchVolumeattributesclassesNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/storage.k8s.io/v1/',
    getApisStorageK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/csidrivers',
    getApisStorageK8sIoV1CsidriversHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/storage.k8s.io/v1/csidrivers',
    postApisStorageK8sIoV1CsidriversHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/csidrivers',
    deleteApisStorageK8sIoV1CsidriversHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/csidrivers/:name',
    getApisStorageK8sIoV1CsidriversNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/storage.k8s.io/v1/csidrivers/:name',
    putApisStorageK8sIoV1CsidriversNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/csidrivers/:name',
    deleteApisStorageK8sIoV1CsidriversNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/storage.k8s.io/v1/csidrivers/:name',
    patchApisStorageK8sIoV1CsidriversNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/csinodes',
    getApisStorageK8sIoV1CsinodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/storage.k8s.io/v1/csinodes',
    postApisStorageK8sIoV1CsinodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/csinodes',
    deleteApisStorageK8sIoV1CsinodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/csinodes/:name',
    getApisStorageK8sIoV1CsinodesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/storage.k8s.io/v1/csinodes/:name',
    putApisStorageK8sIoV1CsinodesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/csinodes/:name',
    deleteApisStorageK8sIoV1CsinodesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/storage.k8s.io/v1/csinodes/:name',
    patchApisStorageK8sIoV1CsinodesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/csinodes/:name/status',
    getApisStorageK8sIoV1CsinodesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/storage.k8s.io/v1/csinodes/:name/status',
    putApisStorageK8sIoV1CsinodesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/storage.k8s.io/v1/csinodes/:name/status',
    patchApisStorageK8sIoV1CsinodesNameStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/csistoragecapacities',
    getApisStorageK8sIoV1CsistoragecapacitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities',
    getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities',
    postApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities',
    deleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities/:name',
    getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities/:name',
    putApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities/:name',
    deleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities/:name',
    patchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/storage.k8s.io/v1/storageclasses',
    getApisStorageK8sIoV1StorageclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/storage.k8s.io/v1/storageclasses',
    postApisStorageK8sIoV1StorageclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/storageclasses',
    deleteApisStorageK8sIoV1StorageclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/storageclasses/:name',
    getApisStorageK8sIoV1StorageclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/storage.k8s.io/v1/storageclasses/:name',
    putApisStorageK8sIoV1StorageclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/storageclasses/:name',
    deleteApisStorageK8sIoV1StorageclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/storage.k8s.io/v1/storageclasses/:name',
    patchApisStorageK8sIoV1StorageclassesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/volumeattachments',
    getApisStorageK8sIoV1VolumeattachmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/storage.k8s.io/v1/volumeattachments',
    postApisStorageK8sIoV1VolumeattachmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/volumeattachments',
    deleteApisStorageK8sIoV1VolumeattachmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/volumeattachments/:name',
    getApisStorageK8sIoV1VolumeattachmentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/storage.k8s.io/v1/volumeattachments/:name',
    putApisStorageK8sIoV1VolumeattachmentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/volumeattachments/:name',
    deleteApisStorageK8sIoV1VolumeattachmentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/storage.k8s.io/v1/volumeattachments/:name',
    patchApisStorageK8sIoV1VolumeattachmentsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/volumeattachments/:name/status',
    getApisStorageK8sIoV1VolumeattachmentsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/storage.k8s.io/v1/volumeattachments/:name/status',
    putApisStorageK8sIoV1VolumeattachmentsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/storage.k8s.io/v1/volumeattachments/:name/status',
    patchApisStorageK8sIoV1VolumeattachmentsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/storage.k8s.io/v1/volumeattributesclasses',
    getApisStorageK8sIoV1VolumeattributesclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/storage.k8s.io/v1/volumeattributesclasses',
    postApisStorageK8sIoV1VolumeattributesclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/volumeattributesclasses',
    deleteApisStorageK8sIoV1VolumeattributesclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/volumeattributesclasses/:name',
    getApisStorageK8sIoV1VolumeattributesclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/storage.k8s.io/v1/volumeattributesclasses/:name',
    putApisStorageK8sIoV1VolumeattributesclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/storage.k8s.io/v1/volumeattributesclasses/:name',
    deleteApisStorageK8sIoV1VolumeattributesclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/storage.k8s.io/v1/volumeattributesclasses/:name',
    patchApisStorageK8sIoV1VolumeattributesclassesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/csidrivers',
    getApisStorageK8sIoV1WatchCsidriversHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/csidrivers/:name',
    getApisStorageK8sIoV1WatchCsidriversNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/csinodes',
    getApisStorageK8sIoV1WatchCsinodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/csinodes/:name',
    getApisStorageK8sIoV1WatchCsinodesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/csistoragecapacities',
    getApisStorageK8sIoV1WatchCsistoragecapacitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/namespaces/:namespace/csistoragecapacities',
    getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/namespaces/:namespace/csistoragecapacities/:name',
    getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/storageclasses',
    getApisStorageK8sIoV1WatchStorageclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/storageclasses/:name',
    getApisStorageK8sIoV1WatchStorageclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/volumeattachments',
    getApisStorageK8sIoV1WatchVolumeattachmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/volumeattachments/:name',
    getApisStorageK8sIoV1WatchVolumeattachmentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/volumeattributesclasses',
    getApisStorageK8sIoV1WatchVolumeattributesclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/volumeattributesclasses/:name',
    getApisStorageK8sIoV1WatchVolumeattributesclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
