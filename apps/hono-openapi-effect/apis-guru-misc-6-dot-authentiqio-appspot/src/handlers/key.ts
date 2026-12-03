import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, ErrorResponseResponse } from '../components'

export const keyHandler = new Hono()
  .post(
    '/key',
    describeRoute({
      description:
        'Register a new ID `JWT(sub, devtoken)`\n\nv5: `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_register',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    secret: Schema.optionalKey(
                      Schema.String.annotate({ description: 'revoke key' }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ description: 'registered' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully registered',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Key already registered `duplicate-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'post'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/key',
    describeRoute({
      description:
        'Revoke an Authentiq ID using email & phone.\n\nIf called with `email` and `phone` only, a verification code \nwill be sent by email. Do a second call adding `code` to \ncomplete the revocation.\n',
      operationId: 'key_revoke_nosecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({ description: 'pending or done' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully deleted',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication error `auth-error`',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unknown key `unknown-key`',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Confirm with code sent `confirm-first`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'delete'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          phone: Schema.String,
          code: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/key/:PK',
    describeRoute({
      description: 'Get public details of an Authentiq ID.\n',
      operationId: 'key_retrieve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    since: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    status: Schema.optionalKey(Schema.String),
                    sub: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'base64safe encoded public signing key',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully retrieved',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unknown key `unknown-key`',
        },
        '410': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Key is revoked (gone). `revoked-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'get'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/key/:PK',
    describeRoute({
      description:
        'Update Authentiq ID by replacing the object.\n\nv4: `JWT(sub,email,phone)` to bind email/phone hash; \n\nv5: POST issuer-signed email & phone scopes\nand PUT to update registration `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_bind',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({ description: 'confirmed' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully updated',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unknown key `unknown-key`',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Already bound to another key `duplicate-hash`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'put'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/key/:PK',
    describeRoute({
      description:
        'update properties of an Authentiq ID.\n(not operational in v4; use PUT for now)\n\nv5: POST issuer-signed email & phone scopes in\na self-signed JWT\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({ description: 'confirmed' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully updated',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unknown key `unknown-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'post'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/key/:PK',
    describeRoute({
      description: 'Revoke an Identity (Key) with a revocation secret',
      operationId: 'key_revoke',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(Schema.String.annotate({ description: 'done' })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Key not found / wrong code `auth-error`',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unknown key `unknown-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'delete'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/key/:PK',
    describeRoute({
      description: 'HEAD info on Authentiq ID\n',
      responses: {
        '200': { description: 'Key exists' },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unknown key `unknown-key`',
        },
        '410': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Key is revoked `revoked-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'head'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
