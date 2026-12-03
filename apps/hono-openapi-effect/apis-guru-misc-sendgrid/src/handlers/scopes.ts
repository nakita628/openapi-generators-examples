import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    scopes: Schema.Array(Schema.String)
                      .check(Schema.isUnique())
                      .annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        field: Schema.optionalKey(
                          Schema.NullOr(Schema.Unknown).annotate({
                            description:
                              "This empty field is returned instead of the list of scopes if the user making the call doesn't have the authorization required.",
                          }),
                        ),
                        message: Schema.String.annotate({
                          description: 'Explains why the scopes cannot be returned.',
                        }),
                      }),
                    ).annotate({
                      description:
                        "This 401 response indicates that the user making the call doesn't have the authorization to view the list of scopes.",
                    }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      email: Schema.optionalKey(
                        Schema.String.annotate({ description: "Teammate's email" }),
                      ),
                      first_name: Schema.optionalKey(
                        Schema.String.annotate({ description: "Teammate's first name" }),
                      ),
                      id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({ description: 'Request ID' }),
                      ),
                      last_name: Schema.optionalKey(
                        Schema.String.annotate({ description: "Teammate's last name" }),
                      ),
                      scope_group_name: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Name of group of scopes associated to page teammate is requesting access to',
                        }),
                      ),
                      username: Schema.optionalKey(
                        Schema.String.annotate({ description: "Teammate's username" }),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ request_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    scope_group_name: Schema.optionalKey(
                      Schema.String.annotate({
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ request_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
