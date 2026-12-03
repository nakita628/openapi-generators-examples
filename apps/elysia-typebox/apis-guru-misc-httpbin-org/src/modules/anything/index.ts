import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .get('/anything', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'getAnything',
    },
  })
  .put('/anything', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'putAnything',
    },
  })
  .post('/anything', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'postAnything',
    },
  })
  .delete('/anything', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'deleteAnything',
    },
  })
  .patch('/anything', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'patchAnything',
    },
  })
  .get('/anything/:anything', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.getAnythingByAnythingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'getAnythingByAnything',
    },
  })
  .put('/anything/:anything', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.putAnythingByAnythingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'putAnythingByAnything',
    },
  })
  .post('/anything/:anything', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.postAnythingByAnythingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'postAnythingByAnything',
    },
  })
  .delete('/anything/:anything', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.deleteAnythingByAnythingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'deleteAnythingByAnything',
    },
  })
  .patch('/anything/:anything', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.patchAnythingByAnythingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      operationId: 'patchAnythingByAnything',
    },
  })
