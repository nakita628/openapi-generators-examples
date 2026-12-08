import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia()
  .patch('/:authenticator/:service_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.enableAuthenticatorParams,
    headers: RootModel.enableAuthenticatorHeaders,
    body: RootModel.enableAuthenticatorBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['authentication'],
      summary: 'Enables or disables authenticator defined without service_id.',
      description:
        'Allows you to either enable or disable a given authenticator that does not have service_id (For example: authn-gcp).\n\nWhen you enable or disable an authenticator via this\nendpoint, the status of the authenticator is stored\nin the Conjur database. The enablement status of the authenticator\nservice may be overridden by setting the `CONJUR_AUTHENTICATORS`\nenvironment variable on the Conjur server; in the case where this\nenvironment variable is set, the database record of whether the\nauthenticator service is enabled will be ignored.\n\n**This endpoint is part of an early implementation of support for enabling Conjur\nauthenticators via the API, and is currently available at the Community\n(or early alpha) level. This endpoint is still subject to breaking\nchanges in the future.**\n',
      operationId: 'enableAuthenticator',
    },
  })
  .patch('/:authenticator/:service_id/:account', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.enableAuthenticatorInstanceParams,
    headers: RootModel.enableAuthenticatorInstanceHeaders,
    body: RootModel.enableAuthenticatorInstanceBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['authentication'],
      summary: 'Enables or disables authenticator service instances.',
      description:
        'Allows you to either enable or disable a given authenticator\nservice instance.\n\nWhen you enable or disable an authenticator service instance via this\nendpoint, the status of the authenticator service instance is stored\nin the Conjur database. The enablement status of the authenticator\nservice instance may be overridden by setting the `CONJUR_AUTHENTICATORS`\nenvironment variable on the Conjur server; in the case where this\nenvironment variable is set, the database record of whether the\nauthenticator service instance is enabled will be ignored.\n\n**This endpoint is part of an early implementation of support for enabling Conjur\nauthenticators via the API, and is currently available at the Community\n(or early alpha) level. This endpoint is still subject to breaking\nchanges in the future.**\n',
      operationId: 'enableAuthenticatorInstance',
      security: [{ conjurAuth: [] }],
    },
  })
