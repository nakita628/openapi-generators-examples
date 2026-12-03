import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BodyRecognizeFaceFacesRecognizePostSchema,
  BodyRegisterFaceFacesNameRegisterPostSchema,
  DeleteFaceImagesBodySchema,
  RenameFaceBodySchema,
} from '../components'

export const facesHandler = new Hono()
  .get('/faces', (c) => { throw new Error('Not implemented') })
  .post('/faces/reprocess', sValidator('json', type('unknown')), (c) => { throw new Error('Not implemented') })
  .post(
    '/faces/train/:name/classify',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/faces/:name/create', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/faces/:name/register',
    sValidator('param', type({ name: 'string' })),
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
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/delete',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', DeleteFaceImagesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/faces/:old_name/rename',
    sValidator('param', type({ old_name: 'string' })),
    sValidator('json', RenameFaceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
