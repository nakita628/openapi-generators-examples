import { Hono } from 'hono'
import {
  postV1beta1BeaconinfoGetforobservedHandler,
  getV1beta1BeaconsHandler,
  postV1beta1BeaconsRegisterHandler,
  getV1beta1EidparamsHandler,
  getV1beta1NamespacesHandler,
  deleteV1beta1AttachmentNameHandler,
  getV1beta1BeaconNameHandler,
  putV1beta1BeaconNameHandler,
  deleteV1beta1BeaconNameHandler,
  getV1beta1BeaconNameAttachmentsHandler,
  postV1beta1BeaconNameAttachmentsHandler,
  postV1beta1BeaconNameAttachmentsBatchDeleteHandler,
  getV1beta1BeaconNameDiagnosticsHandler,
  postV1beta1BeaconNameActivateHandler,
  postV1beta1BeaconNameDeactivateHandler,
  postV1beta1BeaconNameDecommissionHandler,
  putV1beta1NamespaceNameHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/beaconinfo:getforobserved',
    postV1beta1BeaconinfoGetforobservedHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/beacons',
    getV1beta1BeaconsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/beacons:register',
    postV1beta1BeaconsRegisterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/eidparams',
    getV1beta1EidparamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/namespaces',
    getV1beta1NamespacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:attachmentName',
    deleteV1beta1AttachmentNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:beaconName',
    getV1beta1BeaconNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:beaconName',
    putV1beta1BeaconNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:beaconName',
    deleteV1beta1BeaconNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:beaconName/attachments',
    getV1beta1BeaconNameAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:beaconName/attachments',
    postV1beta1BeaconNameAttachmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:beaconName/attachments:batchDelete',
    postV1beta1BeaconNameAttachmentsBatchDeleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:beaconName/diagnostics',
    getV1beta1BeaconNameDiagnosticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:beaconName:activate',
    postV1beta1BeaconNameActivateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:beaconName:deactivate',
    postV1beta1BeaconNameDeactivateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:beaconName:decommission',
    postV1beta1BeaconNameDecommissionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:namespaceName',
    putV1beta1NamespaceNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
