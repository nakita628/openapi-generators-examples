import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AdminWithAppSchema, ErrorSchema, IntercomVersionSchema } from '../components'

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

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    summary: 'Identify an admin',
    tags: ['Admins'],
    operationId: 'identifyAdmin',
    description:
      'You can view the currently authorised admin along with the embedded app object (a "workspace" in legacy terminology).\n\n> 🚧 Single Sign On\n>\n> If you are building a custom "Log in with Intercom" flow for your site, and you call the `/me` endpoint to identify the logged-in user, you should not accept any sign-ins from users with unverified email addresses as it poses a potential impersonation security risk.\n\nRequires the `read_single_admin` or `read_admins` OAuth scope.\n',
    responses: {
      '200': {
        description: 'Successful response',
        content: {
          'application/json': {
            examples: {
              'Successful response': {
                value: {
                  type: 'admin',
                  id: '991267459',
                  email: 'admin1@email.com',
                  name: 'Ciaran1 Lee',
                  email_verified: true,
                  app: {
                    type: 'app',
                    id_code: 'this_is_an_id1_that_should_be_at_least_40',
                    name: 'MyApp 1',
                    created_at: 1734537243,
                    secure: false,
                    identity_verification: false,
                    timezone: 'America/Los_Angeles',
                    region: 'US',
                  },
                  avatar: {
                    type: 'avatar',
                    image_url:
                      'https://static.intercomassets.com/assets/default-avatars/admins/128.png',
                  },
                  has_inbox_seat: true,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(AdminWithAppSchema)),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            examples: {
              Unauthorized: {
                value: {
                  type: 'error.list',
                  request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                  errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                },
              },
              'Token lacks required scope': {
                value: {
                  type: 'error.list',
                  request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                  errors: [
                    { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                  ],
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
          },
        },
      },
      '404': {
        description: 'Admin not found',
        content: {
          'application/json': {
            examples: {
              'Admin not found': {
                value: {
                  type: 'error.list',
                  request_id: 'b154eb7d-2ef7-4df5-afb2-4bee6c21039b',
                  errors: [{ code: 'admin_not_found', message: 'Admin not found' }],
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
