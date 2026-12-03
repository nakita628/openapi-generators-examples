import { Elysia, t } from 'elysia'
import { MmeSchema } from '../../components/schemas'
import { MmeModel } from './model'

export const mme = new Elysia()
  .model({ Mme: MmeSchema })
  .post('/mme/disease', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Mme',
    response: { 200: t.Void() },
    detail: {
      tags: ['mme'],
      summary: 'Match a patient to diseases based on their phenotypes',
      operationId: 'post_disease_mme',
    },
  })
  .post('/mme/fly', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Mme',
    response: { 200: t.Void() },
    detail: {
      tags: ['mme'],
      summary: 'Match a patient to fruit fly genes based on similar phenotypes',
      operationId: 'post_fly_mme',
    },
  })
  .post('/mme/mouse', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Mme',
    response: { 200: t.Void() },
    detail: {
      tags: ['mme'],
      summary: 'Match a patient to mouse genes based on similar phenotypes',
      operationId: 'post_mouse_mme',
    },
  })
  .post('/mme/nematode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Mme',
    response: { 200: t.Void() },
    detail: {
      tags: ['mme'],
      summary: 'Match a patient to nematode genes based on similar phenotypes',
      operationId: 'post_nematode_mme',
    },
  })
  .post('/mme/zebrafish', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Mme',
    response: { 200: t.Void() },
    detail: {
      tags: ['mme'],
      summary: 'Match a patient to zebrafish genes based on similar phenotypes',
      operationId: 'post_zebrafish_mme',
    },
  })
