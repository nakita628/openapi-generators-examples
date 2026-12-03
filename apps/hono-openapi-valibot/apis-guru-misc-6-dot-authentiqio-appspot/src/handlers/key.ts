import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    secret: v.pipe(v.string(), v.description('revoke key')),
                    status: v.pipe(v.string(), v.description('registered')),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully registered',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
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
                v.partial(
                  v.object({ status: v.pipe(v.string(), v.description('pending or done')) }),
                ),
              ),
            },
          },
          description: 'Successfully deleted',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication error `auth-error`',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unknown key `unknown-key`',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Confirm with code sent `confirm-first`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'delete'],
    }),
    validator(
      'query',
      v.object({ email: v.string(), phone: v.string(), code: v.optional(v.string()) }),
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
                v.partial(
                  v.object({
                    since: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    status: v.string(),
                    sub: v.pipe(v.string(), v.description('base64safe encoded public signing key')),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully retrieved',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unknown key `unknown-key`',
        },
        '410': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Key is revoked (gone). `revoked-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'get'],
    }),
    validator('param', v.object({ PK: v.string() })),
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
                v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })),
              ),
            },
          },
          description: 'Successfully updated',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unknown key `unknown-key`',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Already bound to another key `duplicate-hash`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'put'],
    }),
    validator('param', v.object({ PK: v.string() })),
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
                v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })),
              ),
            },
          },
          description: 'Successfully updated',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unknown key `unknown-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'post'],
    }),
    validator('param', v.object({ PK: v.string() })),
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
                v.partial(v.object({ status: v.pipe(v.string(), v.description('done')) })),
              ),
            },
          },
          description: 'Successful response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Key not found / wrong code `auth-error`',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unknown key `unknown-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'delete'],
    }),
    validator('param', v.object({ PK: v.string() })),
    validator('query', v.object({ secret: v.string() })),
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
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Unknown key `unknown-key`',
        },
        '410': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'Key is revoked `revoked-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'head'],
    }),
    validator('param', v.object({ PK: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
