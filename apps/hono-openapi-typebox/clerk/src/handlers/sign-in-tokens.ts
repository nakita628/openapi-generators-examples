import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  SignInTokenResponse,
} from '../components'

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

export const signInTokensHandler = new Hono()
  .post(
    '/sign_in_tokens',
    describeRoute({
      summary: 'Create sign-in token',
      description:
        'Creates a new sign-in token and associates it with the given user.\nBy default, sign-in tokens expire in 30 days.\nYou can optionally supply a different duration in seconds using the `expires_in_seconds` property.',
      operationId: 'CreateSignInToken',
      tags: ['Sign-in Tokens'],
      responses: {
        '200': SignInTokenResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_id: Type.String({
            description: 'The ID of the user that can use the newly created sign in token',
          }),
          org_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the organization to activate when the user signs in.\nOrganizations must be enabled for the instance, and the user must be a member of the organization.',
              }),
              Type.Null(),
            ]),
          ),
          expires_in_seconds: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 1,
                description:
                  'Optional parameter to specify the life duration of the sign in token in seconds.\nBy default, the duration is 30 days, or 10 minutes when `second_factor_verification` is set.',
              }),
              Type.Null(),
            ]),
          ),
          second_factor_verification: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('fresh'), Type.Literal('stale')], {
                description:
                  "Optional parameter that lets a user with a second factor enabled complete the sign in without being prompted for it.\nWhen omitted, redeeming the token completes only the first factor, and the user must still complete their second factor.\n`fresh`: the second factor is treated as verified at sign in. The session token's `fva` claim reports a second factor age of 0.\n`stale`: the second factor is treated as unverified. The session token's `fva` claim reports the maximum second factor age of 99999, so any reverification that requires a second factor prompts the user to complete one.\nHas no effect for users without a second factor enabled.\nA token created with this parameter signs in a user with a second factor enabled without prompting for it, so `expires_in_seconds` defaults to 10 minutes. We recommend keeping it short.",
              }),
              Type.Null(),
            ]),
          ),
          honor_lockout: Type.Optional(
            Type.Boolean({
              description:
                'When `true`, creating the token is rejected with a `user_locked` error if the user is locked, and so is redeeming it. A token rejected on redemption stays pending and can be redeemed once the user is unlocked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.',
              default: false,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_in_tokens/:sign_in_token_id/revoke',
    describeRoute({
      operationId: 'RevokeSignInToken',
      summary: 'Revoke the given sign-in token',
      description: 'Revokes a pending sign-in token',
      tags: ['Sign-in Tokens'],
      responses: {
        '200': SignInTokenResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sign_in_token_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
