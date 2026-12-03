import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BodyRecognizeFaceFacesRecognizePostSchema,
  BodyRegisterFaceFacesNameRegisterPostSchema,
  DeleteFaceImagesBodySchema,
  RenameFaceBodySchema,
} from '../components'

export const facesHandler = new Hono()
  .get('/faces', (c) => { throw new Error('Not implemented') })
  .post(
    '/faces/reprocess',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/train/:name/classify',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/create',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/register',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(BodyRegisterFaceFacesNameRegisterPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/recognize',
    sValidator('form', Schema.toStandardSchemaV1(BodyRecognizeFaceFacesRecognizePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/reclassify',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/delete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeleteFaceImagesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/faces/:old_name/rename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ old_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RenameFaceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
