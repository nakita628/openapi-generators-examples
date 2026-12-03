import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  scopes: v.pipe(
                    v.pipe(
                      v.array(v.string()),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description('The list of scopes for which this user has access.'),
                  ),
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
                v.object({
                  errors: v.pipe(
                    v.array(
                      v.object({
                        field: v.optional(
                          v.pipe(
                            v.nullable(v.any()),
                            v.description(
                              "This empty field is returned instead of the list of scopes if the user making the call doesn't have the authorization required.",
                            ),
                          ),
                        ),
                        message: v.pipe(
                          v.string(),
                          v.description('Explains why the scopes cannot be returned.'),
                        ),
                      }),
                    ),
                    v.description(
                      "This 401 response indicates that the user making the call doesn't have the authorization to view the list of scopes.",
                    ),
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
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.array(
                  v.partial(
                    v.object({
                      email: v.pipe(v.string(), v.description("Teammate's email")),
                      first_name: v.pipe(v.string(), v.description("Teammate's first name")),
                      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Request ID')),
                      last_name: v.pipe(v.string(), v.description("Teammate's last name")),
                      scope_group_name: v.pipe(
                        v.string(),
                        v.description(
                          'Name of group of scopes associated to page teammate is requesting access to',
                        ),
                      ),
                      username: v.pipe(v.string(), v.description("Teammate's username")),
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
    validator('param', v.object({ request_id: v.string() })),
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
                v.partial(
                  v.object({
                    scope_group_name: v.pipe(
                      v.string(),
                      v.description('name of feature teammate will be given access to'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
    validator('param', v.object({ request_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
