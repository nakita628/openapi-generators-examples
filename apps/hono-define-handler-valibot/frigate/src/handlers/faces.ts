import { Hono } from 'hono'
import {
  getFacesHandler,
  postFacesReprocessHandler,
  postFacesTrainNameClassifyHandler,
  postFacesNameCreateHandler,
  postFacesNameRegisterHandler,
  postFacesRecognizeHandler,
  postFacesNameReclassifyHandler,
  postFacesNameDeleteHandler,
  putFacesOldNameRenameHandler,
} from '../routes'

export const facesHandler = new Hono()
  .get(
    '/faces',
    getFacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faces/reprocess',
    postFacesReprocessHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faces/train/:name/classify',
    postFacesTrainNameClassifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faces/:name/create',
    postFacesNameCreateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faces/:name/register',
    postFacesNameRegisterHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faces/recognize',
    postFacesRecognizeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faces/:name/reclassify',
    postFacesNameReclassifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faces/:name/delete',
    postFacesNameDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/faces/:old_name/rename',
    putFacesOldNameRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
