import { Elysia, t } from 'elysia'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .get('/oauth/authorize', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OauthModel.AuthorizeApplicationQuery,
    body: OauthModel.AuthorizeApplicationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Authentication - OAuth'],
      summary: 'Authorize Application',
      description:
        "Construct then redirect to this URL. The Trakt website will request permissions for your app, which the user needs to approve. If the user isn't signed into Trakt, it will ask them to do so. Send `signup=true` if you prefer the account sign up page to be the default.\n\n**Note:** You should use the normal **https://trakt.tv** hostname when creating this URL and not the API URL.",
      operationId: 'Authorize Application',
    },
  })
  .post('/oauth/device/code', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.GenerateNewDeviceCodesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Authentication - Devices'],
      summary: 'Generate new device codes',
      description:
        'Generate new codes to start the device authentication process. The `device_code` and `interval` will be used later to poll for the `access_token`. The `user_code` and `verification_url` should be presented to the user as mentioned in the flow steps above.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |',
      operationId: 'Generate new device codes',
    },
  })
  .post('/oauth/device/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.PollForTheAccessTokenBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Authentication - Devices'],
      summary: 'Poll for the access_token',
      description:
        'Use the `device_code` and poll at the `interval` (in seconds) to check if the user has authorized you app. Use `expires_in` to stop polling after that many seconds, and gracefully instruct the user to restart the process. **It is important to poll at the correct interval and also stop polling when expired.**\n\nWhen you receive a `200` success response, save the `access_token` so your app can authenticate the user in methods that require it. The `access_token` is valid for 3 months. Save and use the `refresh_token` to get a new `access_token` without asking the user to re-authenticate. Check below for all the error codes that you should handle.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `code` <span style="color:red;">*</a> | string | `device_code` from the initial method. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |\n\n####  Status Codes\n\nThis method will send various HTTP status codes that you should handle accordingly.\n\n| Code | Description |\n|---|---|\n| `200` | Success - *save the `access_token`*\n| `400` | Pending - *waiting for the user to authorize your app*\n| `404` | Not Found - *invalid `device_code`*\n| `409` | Already Used - *user already approved this code*\n| `410` | Expired - *the tokens have expired, restart the process*\n| `418` | Denied - *user explicitly denied this code*\n| `429` | Slow Down - *your app is polling too quickly*',
      operationId: 'Poll for the access_token',
    },
  })
  .post('/oauth/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.RevokeAnAccessTokenBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Authentication - OAuth'],
      summary: 'Revoke an access_token',
      description:
        'An `access_token` can be revoked when a user signs out of their Trakt account in your app. This is not required, but might improve the user experience so the user doesn\'t have an unused app connection hanging around.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `token` <span style="color:red;">*</a> | string | A valid OAuth `access_token`. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |',
      operationId: 'Revoke an access_token',
    },
  })
  .post('/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.ExchangeRefreshTokenForAccessTokenBody,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Authentication - OAuth'],
      summary: 'Exchange refresh_token for access_token',
      description:
        'Use the `refresh_token` to get a new `access_token` without asking the user to re-authenticate. The `access_token` is valid for 3 months before it needs to be refreshed again.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `refresh_token` <span style="color:red;">*</a> | string | Saved from the initial token method. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `redirect_uri` <span style="color:red;">*</a> | string | URI specified in your app settings. |\n| `grant_type` <span style="color:red;">* </a> | string | `refresh_token` |',
      operationId: 'Exchange refresh_token for access_token',
    },
  })
