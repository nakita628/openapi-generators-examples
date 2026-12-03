import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BodyRecognizeFaceFacesRecognizePostSchema,
  BodyRegisterFaceFacesNameRegisterPostSchema,
  DeleteFaceImagesBodySchema,
  RenameFaceBodySchema,
} from '../components'

export const facesHandler = new Hono()
  .get('/faces', (c) => { throw new Error('Not implemented') })
  .post('/faces/reprocess', sValidator('json', v.any()), (c) => { throw new Error('Not implemented') })
  .post(
    '/faces/train/:name/classify',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/faces/:name/create', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/faces/:name/register',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('form', BodyRegisterFaceFacesNameRegisterPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/recognize',
    sValidator('form', BodyRecognizeFaceFacesRecognizePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/reclassify',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/delete',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', DeleteFaceImagesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/faces/:old_name/rename',
    sValidator('param', v.object({ old_name: v.string() })),
    sValidator('json', RenameFaceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
