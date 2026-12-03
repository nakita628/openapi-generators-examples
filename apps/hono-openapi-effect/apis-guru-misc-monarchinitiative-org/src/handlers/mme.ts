import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MmeSchema } from '../components'

export const mmeHandler = new Hono()
  .post(
    '/mme/disease',
    describeRoute({
      operationId: 'post_disease_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to diseases based on their phenotypes',
      tags: ['mme'],
    }),
    validator('json', Schema.toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mme/fly',
    describeRoute({
      operationId: 'post_fly_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to fruit fly genes based on similar phenotypes',
      tags: ['mme'],
    }),
    validator('json', Schema.toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mme/mouse',
    describeRoute({
      operationId: 'post_mouse_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to mouse genes based on similar phenotypes',
      tags: ['mme'],
    }),
    validator('json', Schema.toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mme/nematode',
    describeRoute({
      operationId: 'post_nematode_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to nematode genes based on similar phenotypes',
      tags: ['mme'],
    }),
    validator('json', Schema.toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mme/zebrafish',
    describeRoute({
      operationId: 'post_zebrafish_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to zebrafish genes based on similar phenotypes',
      tags: ['mme'],
    }),
    validator('json', Schema.toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
