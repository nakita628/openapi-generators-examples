import { Elysia, t } from 'elysia'
import {
  ErrorGenericSchema,
  GenericErrorSchema,
  WebAuthnJavaScriptSchema,
} from '../../components/schemas'
import { WellKnownModel } from './model'

export const wellKnown = new Elysia()
  .model({
    ErrorGeneric: ErrorGenericSchema,
    GenericError: GenericErrorSchema,
    WebAuthnJavaScript: WebAuthnJavaScriptSchema,
  })
  .get('/.well-known/change-password', () => { throw new Error('Not implemented') }, {
    response: { 303: t.Void(), default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Change Password URL',
      description:
        'This endpoint implements the W3C "change password URL" well-known location by\nredirecting the browser to the configured settings UI. Password managers follow\nthis redirect to take users straight to the page where they can change their\npassword.',
      operationId: 'getWellKnownChangePassword',
    },
  })
  .get('/.well-known/ory/webauthn.js', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebAuthnJavaScript' },
    detail: {
      tags: ['frontend'],
      summary: 'Get WebAuthn JavaScript',
      description:
        'This endpoint provides JavaScript which is needed in order to perform WebAuthn login and registration.\n\nIf you are building a JavaScript Browser App (e.g. in ReactJS or AngularJS) you will need to load this file:\n\n```html\n<script src="https://public-kratos.example.org/.well-known/ory/webauthn.js" type="script" async />\n```\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      operationId: 'getWebAuthnJavaScript',
    },
  })
