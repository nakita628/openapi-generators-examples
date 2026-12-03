import { Elysia, t } from 'elysia'
import {
  AccessTokenSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  OAuth2ErrorSchema,
  ResourceSchema,
  ResourceScopeSchema,
} from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    OAuth2Error: OAuth2ErrorSchema,
    Resource: ResourceSchema,
    ResourceScope: ResourceScopeSchema,
  })
  .post('/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.post_oauth2_tokenBody,
    response: { 200: 'AccessToken', 400: 'OAuth2Error', default: 'OAuth2Error' },
    detail: {
      tags: ['Authorization'],
      summary: 'Request access token',
      description:
        'Request an Access Token using either a client-side obtained OAuth 2.0\nauthorization code or a server-side JWT assertion.\n\nAn Access Token is a string that enables Box to verify that a\nrequest belongs to an authorized session. In the normal order of\noperations you will begin by requesting authentication from the\n[authorize](https://developer.box.com/reference/get-authorize) endpoint and Box will send you an\nauthorization code.\n\nYou will then send this code to this endpoint to exchange it for\nan Access Token. The returned Access Token can then be used to to make\nBox API calls.',
      operationId: 'post_oauth2_token',
    },
  })
  .post('/oauth2/token#refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.postOauth2TokenRefreshBody,
    response: { 200: 'AccessToken', 400: 'OAuth2Error', default: 'OAuth2Error' },
    detail: {
      tags: ['Authorization'],
      summary: 'Refresh access token',
      description: 'Refresh an Access Token using its client ID, secret, and refresh token.',
      operationId: 'post_oauth2_token#refresh',
    },
  })
  .post('/oauth2/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.post_oauth2_revokeBody,
    response: { 200: t.Void(), 400: 'OAuth2Error', default: 'OAuth2Error' },
    detail: {
      tags: ['Authorization'],
      summary: 'Revoke access token',
      description:
        'Revoke an active Access Token, effectively logging a user out\nthat has been previously authenticated.',
      operationId: 'post_oauth2_revoke',
    },
  })
