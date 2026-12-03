import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TraitGlobalErrors403Response,
  TraitGlobalErrors404Response,
  TraitGlobalErrors500Response,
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

export const scopesHandler = new Hono()
  .get(
    '/scopes',
    describeRoute({
      description:
        '**This endpoint returns a list of all scopes that this user has access to.**\n\nAPI Keys are used to authenticate with [SendGrid\'s v3 API](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization).\n\nAPI Keys may be assigned certain permissions, or scopes, that limit which API endpoints they are able to access.\n\nThis endpoint returns all the scopes assigned to the key you use to authenticate with it. To retrieve the scopes assigned to another key, you can pass an API key ID to the "Retrieve an existing API key" endpoint.\n\nFor a more detailed explanation of how you can use API Key permissions, please visit our [API Keys documentation](https://sendgrid.com/docs/ui/account-and-settings/api-keys/).',
      operationId: 'GET_scopes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { scopes: ['mail.send', 'alerts.create', 'alerts.read'] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    scopes: Type.Array(Type.String(), {
                      uniqueItems: true,
                      description: 'The list of scopes for which this user has access.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        field: Type.Optional(
                          Type.Union([
                            Type.Any({
                              description:
                                "This empty field is returned instead of the list of scopes if the user making the call doesn't have the authorization required.",
                            }),
                            Type.Null(),
                          ]),
                        ),
                        message: Type.String({
                          description: 'Explains why the scopes cannot be returned.',
                        }),
                      }),
                      {
                        description:
                          "This 401 response indicates that the user making the call doesn't have the authorization to view the list of scopes.",
                      },
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a list of scopes for which this user has access.',
      tags: ['API Key Permissions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scopes/requests',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve a list of all recent access requests.**\n\nThe Response Header's `link` parameter will include pagination info.",
      operationId: 'GET_v3-scopes-requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      email: 'teammate1@example.com',
                      first_name: 'Teammate',
                      id: 1,
                      last_name: 'One',
                      scope_group_name: 'Mail Settings',
                      username: 'teammate1',
                    },
                    {
                      email: 'teammate2@example.com',
                      first_name: 'Teammate',
                      id: 2,
                      last_name: 'Two',
                      scope_group_name: 'Stats',
                      username: 'teammate2',
                    },
                  ],
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(Type.String({ description: "Teammate's email" })),
                      first_name: Type.Optional(
                        Type.String({ description: "Teammate's first name" }),
                      ),
                      id: Type.Optional(Type.Integer({ description: 'Request ID' })),
                      last_name: Type.Optional(
                        Type.String({ description: "Teammate's last name" }),
                      ),
                      scope_group_name: Type.Optional(
                        Type.String({
                          description:
                            'Name of group of scopes associated to page teammate is requesting access to',
                        }),
                      ),
                      username: Type.Optional(Type.String({ description: "Teammate's username" })),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve access requests',
      tags: ['Teammates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/scopes/requests/:request_id',
    describeRoute({
      description:
        "**This endpoint allows you to deny an attempt to access your account.**\n\n**Note:** Only teammate admins may delete a teammate's access request.",
      operationId: 'DELETE_v3-scopes-requests-request_id',
      responses: {
        '204': { description: '' },
        '401': { description: '' },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: 'request_id', message: 'Cannot find request' }] },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Deny access request',
      tags: ['Teammates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ request_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scopes/requests/:request_id/approve',
    describeRoute({
      description:
        '**This endpoint allows you to approve an access attempt.**\n\n**Note:** Only teammate admins may approve another teammate’s access request.',
      operationId: 'PATCH_v3-scopes-requests-approve-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { scope_group_name: 'Stats' } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    scope_group_name: Type.Optional(
                      Type.String({
                        description: 'name of feature teammate will be given access to',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Approve access request',
      tags: ['Teammates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ request_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
