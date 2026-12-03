import { Hono } from 'hono'
import {
  postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoHandler,
  postDebuginfoV1alpha1DebuginfoServiceListDebuginfoHandler,
  postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadHandler,
  postDebuginfoV1alpha1DebuginfoServiceUploadFinishedHandler,
} from '../routes'

export const debuginfoV1alpha1DebuginfoServiceHandler = new Hono()
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo',
    postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo',
    postDebuginfoV1alpha1DebuginfoServiceListDebuginfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload',
    postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/UploadFinished',
    postDebuginfoV1alpha1DebuginfoServiceUploadFinishedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
