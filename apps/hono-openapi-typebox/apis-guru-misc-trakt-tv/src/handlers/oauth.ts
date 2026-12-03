import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    describeRoute({
      description:
        "Construct then redirect to this URL. The Trakt website will request permissions for your app, which the user needs to approve. If the user isn't signed into Trakt, it will ask them to do so. Send `signup=true` if you prefer the account sign up page to be the default.\n\n**Note:** You should use the normal **https://trakt.tv** hostname when creating this URL and not the API URL.",
      operationId: 'Authorize Application',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Authorize Application',
      tags: ['Authentication - OAuth'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          response_type: Type.String(),
          client_id: Type.String(),
          redirect_uri: Type.String(),
          state: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/code',
    describeRoute({
      description:
        'Generate new codes to start the device authentication process. The `device_code` and `interval` will be used later to poll for the `access_token`. The `user_code` and `verification_url` should be presented to the user as mentioned in the flow steps above.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |',
      operationId: 'Generate new device codes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    device_code: 'd9c126a7706328d808914cfd1e40274b6e009f684b1aca271b9b3f90b3630d64',
                    expires_in: 600,
                    interval: 5,
                    user_code: '5055CC52',
                    verification_url: 'https://trakt.tv/activate',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Generate new device codes',
      tags: ['Authentication - Devices'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { client_id: Type.Optional(Type.String()) },
          {
            examples: [
              { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/token',
    describeRoute({
      description:
        'Use the `device_code` and poll at the `interval` (in seconds) to check if the user has authorized you app. Use `expires_in` to stop polling after that many seconds, and gracefully instruct the user to restart the process. **It is important to poll at the correct interval and also stop polling when expired.**\n\nWhen you receive a `200` success response, save the `access_token` so your app can authenticate the user in methods that require it. The `access_token` is valid for 3 months. Save and use the `refresh_token` to get a new `access_token` without asking the user to re-authenticate. Check below for all the error codes that you should handle.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `code` <span style="color:red;">*</a> | string | `device_code` from the initial method. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |\n\n####  Status Codes\n\nThis method will send various HTTP status codes that you should handle accordingly.\n\n| Code | Description |\n|---|---|\n| `200` | Success - *save the `access_token`*\n| `400` | Pending - *waiting for the user to authorize your app*\n| `404` | Not Found - *invalid `device_code`*\n| `409` | Already Used - *user already approved this code*\n| `410` | Expired - *the tokens have expired, restart the process*\n| `418` | Denied - *user explicitly denied this code*\n| `429` | Slow Down - *your app is polling too quickly*',
      operationId: 'Poll for the access_token',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    access_token:
                      'dbaf9757982a9e738f05d249b7b5b4a266b3a139049317c4909f2f263572c781',
                    created_at: 1487889741,
                    expires_in: 7200,
                    refresh_token:
                      '76ba4c5c75c96f6087f58a4de10be6c00b29ea1ddc3b2022ee2016d1363e3a7c',
                    scope: 'public',
                    token_type: 'bearer',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Poll for the access_token',
      tags: ['Authentication - Devices'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            client_id: Type.Optional(Type.String()),
            client_secret: Type.Optional(Type.String()),
            code: Type.Optional(Type.String()),
          },
          {
            examples: [
              {
                client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
                client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
                code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    describeRoute({
      description:
        'An `access_token` can be revoked when a user signs out of their Trakt account in your app. This is not required, but might improve the user experience so the user doesn\'t have an unused app connection hanging around.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `token` <span style="color:red;">*</a> | string | A valid OAuth `access_token`. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |',
      operationId: 'Revoke an access_token',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: {} } } } },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Revoke an access_token',
      tags: ['Authentication - OAuth'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            client_id: Type.Optional(Type.String()),
            client_secret: Type.Optional(Type.String()),
            token: Type.Optional(Type.String()),
          },
          {
            examples: [
              {
                client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
                client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
                token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    describeRoute({
      description:
        'Use the `refresh_token` to get a new `access_token` without asking the user to re-authenticate. The `access_token` is valid for 3 months before it needs to be refreshed again.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `refresh_token` <span style="color:red;">*</a> | string | Saved from the initial token method. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `redirect_uri` <span style="color:red;">*</a> | string | URI specified in your app settings. |\n| `grant_type` <span style="color:red;">* </a> | string | `refresh_token` |',
      operationId: 'Exchange refresh_token for access_token',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    access_token:
                      'dbaf9757982a9e738f05d249b7b5b4a266b3a139049317c4909f2f263572c781',
                    created_at: 1487889741,
                    expires_in: 7200,
                    refresh_token:
                      '76ba4c5c75c96f6087f58a4de10be6c00b29ea1ddc3b2022ee2016d1363e3a7c',
                    scope: 'public',
                    token_type: 'bearer',
                  },
                },
              },
            },
          },
          description: "If the `refresh_token` is valid, you'll get the `access_token` back.",
          headers: {},
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error: 'invalid_grant',
                    error_description:
                      'The provided authorization grant is invalid, expired, revoked, does not match the redirection URI used in the authorization request, or was issued to another client.',
                  },
                },
              },
            },
          },
          description: "If the `refresh_token` is invalid, you'll get a `401` error.",
          headers: {},
        },
      },
      summary: 'Exchange refresh_token for access_token',
      tags: ['Authentication - OAuth'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            client_id: Type.Optional(Type.String()),
            client_secret: Type.Optional(Type.String()),
            grant_type: Type.Optional(Type.String()),
            redirect_uri: Type.Optional(Type.String()),
            refresh_token: Type.Optional(Type.String()),
          },
          {
            examples: [
              {
                client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
                client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
                grant_type: 'refresh_token',
                redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
                refresh_token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
