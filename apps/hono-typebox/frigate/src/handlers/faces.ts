import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  BodyRecognizeFaceFacesRecognizePostSchema,
  BodyRegisterFaceFacesNameRegisterPostSchema,
  DeleteFaceImagesBodySchema,
  RenameFaceBodySchema,
} from '../components'

export const facesHandler = new Hono()
  .get('/faces', (c) => { throw new Error('Not implemented') })
  .post('/faces/reprocess', tbValidator('json', Type.Any()), (c) => { throw new Error('Not implemented') })
  .post(
    '/faces/train/:name/classify',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/create',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/register',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('form', BodyRegisterFaceFacesNameRegisterPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/recognize',
    tbValidator('form', BodyRecognizeFaceFacesRecognizePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/reclassify',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/delete',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', DeleteFaceImagesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/faces/:old_name/rename',
    tbValidator('param', Type.Object({ old_name: Type.String() })),
    tbValidator('json', RenameFaceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
