import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserSchema,
  _400Response,
  _402Response,
  _403Response,
  _404Response,
  _500Response,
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

export const usersHandler = new Hono()
  .get(
    '/users/:userId',
    describeRoute({
      summary: 'Get a user',
      description: 'Retrieve details about the specified user.\n\nOAuth Scope: `users:read`.\n',
      operationId: 'getUser',
      tags: ['Users'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/role',
    describeRoute({
      summary: 'Update user role',
      description:
        "Update the role for the specified user.\n\nLearn more about [user roles](/docs/reference/user-roles).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot update their own user's role.\n",
      operationId: 'updateUserRole',
      tags: ['Users'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '402': _402Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          role: Type.Optional(
            Type.Union(
              [
                Type.Literal('owner'),
                Type.Literal('member'),
                Type.Literal('admin'),
                Type.Literal('it-admin'),
                Type.Literal('network-admin'),
                Type.Literal('billing-admin'),
                Type.Literal('auditor'),
              ],
              {
                description:
                  'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
                examples: ['member'],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/approve',
    describeRoute({
      summary: 'Approve a user',
      description:
        "Approve a pending user's access to the tailnet.\nThis is a no-op if user approval has not been enabled for the tailnet, or if the user is already approved.\n\nUser approval can be managed using the [tailnet settings endpoints](#tag/tailnetsettings).\n\nLearn more about [user approval](/docs/features/access-control/user-approval) and [enabling user approval for your network](/docs/features/access-control/user-approval#enable-user-approval-for-your-network).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot approve their own user.\n",
      operationId: 'approveUser',
      tags: ['Users'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '402': _402Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/suspend',
    describeRoute({
      summary: 'Suspend a user',
      description:
        'Suspends a user from their tailnet. Learn more about [suspending users](/docs/features/sharing/how-to/remove-team-members#suspending-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot suspend their own user.\n',
      operationId: 'suspendUser',
      tags: ['Users'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/restore',
    describeRoute({
      summary: 'Restore a user',
      description:
        "Restores a suspended user's access to their tailnet. Learn more about [restoring users](/docs/features/sharing/how-to/remove-team-members#restoring-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot restore their own user.\n",
      operationId: 'restoreUser',
      tags: ['Users'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/delete',
    describeRoute({
      summary: 'Delete a user',
      description:
        'Delete a user from their tailnet. Learn more about [deleting users](/docs/features/sharing/how-to/remove-team-members#deleting-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot delete their own user.\n',
      operationId: 'deleteUser',
      tags: ['Users'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
