import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserInviteSchema, _404Response, _500Response } from '../components'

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

export const userInvitesHandler = new Hono()
  .get(
    '/user-invites/:userInviteId',
    describeRoute({
      summary: 'Get a user invite',
      description: 'Retrieve a specific user invite.\n',
      operationId: 'getUserInvite',
      tags: ['UserInvites'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserInviteSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userInviteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user-invites/:userInviteId',
    describeRoute({
      summary: 'Delete a user invite',
      description:
        'Deletes a specific user invite.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      operationId: 'deleteUserInvite',
      tags: ['UserInvites'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userInviteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-invites/:userInviteId/resend',
    describeRoute({
      summary: 'Resend a user invite',
      description:
        'Resend a user invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating user invites for a tailnet](#tag/userinvites/post/tailnet/{tailnet}/user-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
      operationId: 'resendUserInvite',
      tags: ['UserInvites'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userInviteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
