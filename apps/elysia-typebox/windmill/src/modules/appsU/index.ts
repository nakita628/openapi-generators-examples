import { Elysia } from 'elysia'
import {
  AppWithLastVersionSchema,
  EmbedTokenResponseSchema,
  GuestEntrySchema,
  PolicySchema,
} from '../../components/schemas'
import { AppsUModel } from './model'

export const appsU = new Elysia()
  .model({
    AppWithLastVersion: AppWithLastVersionSchema,
    EmbedTokenResponse: EmbedTokenResponseSchema,
    GuestEntry: GuestEntrySchema,
    Policy: PolicySchema,
  })
  .get('/apps_u/guest_entry_by_custom_path/:custom_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsUModel.getGuestEntryByCustomPathParams,
    response: { 200: 'GuestEntry' },
    detail: {
      tags: ['app'],
      summary: 'whether the app behind a custom path admits guests',
      description:
        "The custom-path counterpart of `getGuestEntry`. Unauthenticated; 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud). Returns the workspace too, since a custom URL may not carry it.",
      operationId: 'getGuestEntryByCustomPath',
    },
  })
  .get('/apps_u/public_app_by_custom_path/:custom_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsUModel.getPublicAppByCustomPathParams,
    response: { 200: AppsUModel.getPublicAppByCustomPathResponse200 },
    detail: {
      tags: ['app'],
      summary: 'get public app by custom path',
      operationId: 'getPublicAppByCustomPath',
    },
  })
  .get('/apps_u/embed_token_by_custom_path/:custom_path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsUModel.getAppEmbedTokenByCustomPathParams,
    query: AppsUModel.getAppEmbedTokenByCustomPathQuery,
    response: { 200: 'EmbedTokenResponse' },
    detail: {
      tags: ['app'],
      summary: 'get app embed token by custom path',
      operationId: 'getAppEmbedTokenByCustomPath',
    },
  })
