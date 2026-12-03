import { Hono } from 'hono'
import {
  postAdhocprofilesV1AdHocProfileServiceDiffHandler,
  postAdhocprofilesV1AdHocProfileServiceGetHandler,
  postAdhocprofilesV1AdHocProfileServiceListHandler,
  postAdhocprofilesV1AdHocProfileServiceUploadHandler,
} from '../routes'

export const adhocprofilesV1AdHocProfileServiceHandler = new Hono()
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Diff',
    postAdhocprofilesV1AdHocProfileServiceDiffHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Get',
    postAdhocprofilesV1AdHocProfileServiceGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/List',
    postAdhocprofilesV1AdHocProfileServiceListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Upload',
    postAdhocprofilesV1AdHocProfileServiceUploadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
