import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BodyRecognizeFaceFacesRecognizePostSchema,
  BodyRegisterFaceFacesNameRegisterPostSchema,
  DeleteFaceImagesBodySchema,
  RenameFaceBodySchema,
} from '../components'

export const facesHandler = new Hono()
  .get('/faces', (c) => { throw new Error('Not implemented') })
  .post('/faces/reprocess', sValidator('json', z.any()), (c) => { throw new Error('Not implemented') })
  .post(
    '/faces/train/:name/classify',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/faces/:name/create', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/faces/:name/register',
    sValidator('param', z.object({ name: z.string() })),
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
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/delete',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', DeleteFaceImagesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/faces/:old_name/rename',
    sValidator('param', z.object({ old_name: z.string() })),
    sValidator('json', RenameFaceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
