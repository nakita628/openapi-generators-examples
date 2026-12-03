import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TraitGlobalErrors403Response,
  TraitGlobalErrors404Response,
  TraitGlobalErrors500Response,
} from '../components'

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
                type({
                  scopes: type('string[]')
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                    .describe('The list of scopes for which this user has access.'),
                }),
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
                type({
                  errors: type(
                    type({
                      'field?': type('unknown | null').describe(
                        "This empty field is returned instead of the list of scopes if the user making the call doesn't have the authorization required.",
                      ),
                      message: type('string').describe(
                        'Explains why the scopes cannot be returned.',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      "This 401 response indicates that the user making the call doesn't have the authorization to view the list of scopes.",
                    ),
                }),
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
    validator('header', type({ 'on-behalf-of?': 'string' })),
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
                type(
                  type({
                    'email?': type('string').describe("Teammate's email"),
                    'first_name?': type('string').describe("Teammate's first name"),
                    'id?': type('number.integer').describe('Request ID'),
                    'last_name?': type('string').describe("Teammate's last name"),
                    'scope_group_name?': type('string').describe(
                      'Name of group of scopes associated to page teammate is requesting access to',
                    ),
                    'username?': type('string').describe("Teammate's username"),
                  }),
                ).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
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
    validator('param', type({ request_id: 'string' })),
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
                type({
                  'scope_group_name?': type('string').describe(
                    'name of feature teammate will be given access to',
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '401': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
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
    validator('param', type({ request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
