import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiKeyNameIdSchema,
  ApiKeyNameIdScopesSchema,
  TraitApiKeysErrors400Response,
  TraitApiKeysErrors403Response,
  TraitApiKeysErrors404Response,
  TraitGlobalErrors401Response,
  TraitGlobalErrors403Response,
  TraitGlobalErrors404Response,
  TraitGlobalErrors500Response,
} from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve all API Keys that belong to the authenticated user.**\n\nA successful response from this API will include all available API keys' names and IDs.\n\nFor security reasons, there is not a way to retrieve the key itself after it's created. If you lose your API key, you must create a new one. Only the \"Create API keys\" endpoint will return a key to you and only at the time of creation.\n\nAn `api_key_id` can be used to update or delete the key, as well as retrieve the key's details, such as its scopes.",
      operationId: 'GET_api_keys',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      { api_key_id: 'some-apikey-id', name: 'API Key Name' },
                      { api_key_id: 'another-apikey-id', name: 'API Key Name 2' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Array(ApiKeyNameIdSchema)) }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all API Keys belonging to the authenticated user',
      tags: ['API Keys'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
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
  .post(
    '/api_keys',
    describeRoute({
      description:
        '**This endpoint allows you to create a new API Key for the user.**\n\nTo create your initial SendGrid API Key, you should [use the SendGrid App](https://app.sendgrid.com/settings/api_keys). Once you have created a first key with scopes to manage additional API keys, you can use this API for all other key management.\n\n> There is a limit of 100 API Keys on your account.\n\nA JSON request body containing a `name` property is required when making requests to this endpoint. If the number of maximum keys, 100, is reached, a `403` status will be returned.\n\nThough the `name` field is required, it does not need to be unique. A unique API key ID will be generated for each key you create and returned in the response body.\n\nIt is not necessary to pass a `scopes` field to the API when creating a key, but you should be aware that omitting the `scopes` field from your request will create a key with "Full Access" permissions by default.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes. An API key\'s scopes can be updated after creation using the "Update API keys" endpoint.',
      operationId: 'create-api-keys',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    api_key: 'SG.xxxxxxxx.yyyyyyyy',
                    api_key_id: 'xxxxxxxx',
                    name: 'My API Key',
                    scopes: ['mail.send', 'alerts.create', 'alerts.read'],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api_key: Schema.optionalKey(Schema.String),
                    api_key_id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    scopes: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': TraitApiKeysErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitApiKeysErrors403Response,
        '404': TraitApiKeysErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Create API keys',
      tags: ['API Keys'],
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name you will use to describe this API Key.',
          }),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The individual permissions that you are giving to this API Key.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:api_key_id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a single API key using an `api_key_id`.**\n\nThe endpoint will return a key\'s name, ID, and scopes. If the API Key ID does not, exist a `404` status will be returned.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes. An API key\'s scopes can be updated after creation using the "Update API keys" endpoint.',
      operationId: 'GET_api_keys-api_key_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      { api_key_id: 'some-apikey-id', name: 'API Key Name' },
                      { api_key_id: 'another-apikey-id', name: 'API Key Name 2' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(Schema.Array(ApiKeyNameIdScopesSchema)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': TraitApiKeysErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitApiKeysErrors403Response,
        '404': TraitApiKeysErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve an existing API Key',
      tags: ['API Keys'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String }))),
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
  .put(
    '/api_keys/:api_key_id',
    describeRoute({
      description:
        "**This endpoint allows you to update the name and scopes of a given API key.**\n\nYou must pass this endpoint a JSON request body with a `name` field and a `scopes` array containing at least one scope. The `name` and `scopes` fields will be used to update the key associated with the `api_key_id` in the request URL.\n\nIf you need to update a key's scopes only, pass the `name` field with the key's existing name; the `name` will not be modified. If you need to update a key's name only, use the \"Update API key name\" endpoint.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes.",
      operationId: 'PUT_api_keys-api_key_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA',
                    name: 'Profiles Key',
                    scopes: ['user.profile.read', 'user.profile.update'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ApiKeyNameIdScopesSchema)),
            },
          },
          description: '',
        },
        '400': TraitApiKeysErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update API key name and scopes',
      tags: ['API Keys'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String }))),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        }).annotate({
          jsonSchemaExamples: [
            { name: 'Profiles key', scopes: ['user.profile.read', 'user.profile.update'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:api_key_id',
    describeRoute({
      description:
        '**This endpoint allows you to revoke an existing API Key using an `api_key_id`**\n\nAuthentications using a revoked API Key will fail after after some small propogation delay. If the API Key ID does not exist, a `404` status will be returned.',
      operationId: 'DELETE_api_keys-api_key_id',
      responses: {
        '204': { description: '' },
        '400': TraitApiKeysErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Delete API keys',
      tags: ['API Keys'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String }))),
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
  .patch(
    '/api_keys/:api_key_id',
    describeRoute({
      description:
        '**This endpoint allows you to update the name of an existing API Key.**\n\nYou must pass this endpoint a JSON request body with a `name` property, which will be used to rename the key associated with the `api_key_id` passed in the URL.',
      operationId: 'PATCH_api_keys-api_key_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA', name: 'A New Hope' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ApiKeyNameIdSchema)),
            },
          },
          description: '',
        },
        '400': TraitApiKeysErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update API key name',
      tags: ['API Keys'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String }))),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The new name of the API Key.' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'A New Hope' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
