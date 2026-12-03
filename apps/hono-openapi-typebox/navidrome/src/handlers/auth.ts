import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GrantListSchema,
  LogoutResponseSchema,
  CredentialsRequestSchema,
  GrantCreatedSchema,
  PasswordChangeRequestSchema,
  InternalErrorResponse,
  UnauthorizedResponse,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
  PayloadTooLargeResponse,
  TooManyRequestsResponse,
  ConflictResponse,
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

export const authHandler = new Hono()
  .get(
    '/auth/grants',
    describeRoute({
      operationId: 'listGrants',
      tags: ['auth'],
      summary: 'List my grants',
      description:
        "The caller's grants, most recently used first. Grants idle long enough to have expired are not listed.",
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A page of grants.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 2000,
                () => 'must be <= 2000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/grants/:id',
    describeRoute({
      operationId: 'revokeGrant',
      tags: ['auth'],
      summary: 'Revoke one of my grants',
      description:
        "Revokes the grant; requests with its secret fail from then on. Another user's grant id answers 404.",
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'Revoked.' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 64 }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    describeRoute({
      operationId: 'logout',
      tags: ['auth'],
      summary: 'Log out',
      description:
        'Revokes the grant that made this request. Needs no scope, so any grant can end itself.',
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Logged out.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LogoutResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login',
    describeRoute({
      operationId: 'login',
      tags: ['auth'],
      summary: 'Log in with a password',
      description:
        'Checks the username and password and returns a new grant. Unknown user and wrong password fail the same way.',
      security: [],
      responses: {
        '200': {
          description: 'The new grant.',
          headers: { 'Cache-Control': { $ref: '#/components/headers/CacheControlNoStore' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantCreatedSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(CredentialsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/setup',
    describeRoute({
      operationId: 'setupFirstAdmin',
      tags: ['auth'],
      summary: 'Create the first admin',
      description:
        'Creates the first administrator while `setupRequired` is true and returns a grant for it. Answers 409 `setup_complete` once any user exists. A server with no setup step always answers 409.',
      security: [],
      responses: {
        '201': {
          description: 'The admin was created.',
          headers: { 'Cache-Control': { $ref: '#/components/headers/CacheControlNoStore' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantCreatedSchema)) },
          },
        },
        '400': BadRequestResponse,
        '409': ConflictResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(CredentialsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password',
    describeRoute({
      operationId: 'changePassword',
      tags: ['auth'],
      summary: 'Change my password',
      description:
        "Changes the caller's password. By default every other grant of the user is revoked; the calling grant survives. On Navidrome the change also ends the user's sessions on its other APIs, regardless of `revokeOtherGrants`, which only covers API v1 grants. Answers 409 `password_managed_externally` when the password is not stored by this server.",
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'Password changed.' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(PasswordChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
