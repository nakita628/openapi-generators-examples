import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorGenericSchema, WebAuthnJavaScriptSchema, EmptyResponseResponse } from '../components'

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

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/change-password',
    describeRoute({
      description:
        'This endpoint implements the W3C "change password URL" well-known location by\nredirecting the browser to the configured settings UI. Password managers follow\nthis redirect to take users straight to the page where they can change their\npassword.',
      operationId: 'getWellKnownChangePassword',
      responses: {
        '303': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Change Password URL',
      tags: ['frontend'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/ory/webauthn.js',
    describeRoute({
      description:
        'This endpoint provides JavaScript which is needed in order to perform WebAuthn login and registration.\n\nIf you are building a JavaScript Browser App (e.g. in ReactJS or AngularJS) you will need to load this file:\n\n```html\n<script src="https://public-kratos.example.org/.well-known/ory/webauthn.js" type="script" async />\n```\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      operationId: 'getWebAuthnJavaScript',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebAuthnJavaScriptSchema)) },
          },
          description: 'webAuthnJavaScript',
        },
      },
      summary: 'Get WebAuthn JavaScript',
      tags: ['frontend'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
