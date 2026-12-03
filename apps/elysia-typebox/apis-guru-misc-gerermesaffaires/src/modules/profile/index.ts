import { Elysia, t } from 'elysia'
import { ProfileModel } from './model'

export const profile = new Elysia()
  .get('/profile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProfileModel.getProfileQuery,
    response: { 200: ProfileModel.getProfileResponse200 },
    detail: {
      tags: [],
      description: 'Returns status of member',
      operationId: 'getProfile',
      security: [{ gma_auth: ['owner'] }],
    },
  })
  .post('/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProfileModel.postProfileBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'create infos of profile',
      operationId: 'postProfile',
      security: [{ gma_auth: ['owner'] }],
    },
  })
  .patch('/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProfileModel.patchProfileBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify infos of profile',
      operationId: 'patchProfile',
      security: [{ gma_auth: ['owner'] }],
    },
  })
  .patch('/profile/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProfileModel.patchProfileEmailBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify email of profile',
      operationId: 'patchProfileEmail',
      security: [{ gma_auth: ['owner'] }],
    },
  })
  .get('/profile/id-file', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProfileModel.getProfileIdFileQuery,
    response: { 200: ProfileModel.getProfileIdFileResponse200 },
    detail: { tags: [], description: 'Returns status of member', operationId: 'getProfileIdFile' },
  })
  .patch('/profile/mobile', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProfileModel.patchProfileMobileBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify mobile of profile',
      operationId: 'patchProfileMobile',
      security: [{ gma_auth: ['owner'] }],
    },
  })
