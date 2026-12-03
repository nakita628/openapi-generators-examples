import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TokenAdminRelianceSchema,
  TokenIntrospectionSchema,
  ScopeDomainSchema,
} from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/list/scopes',
    describeRoute({
      summary: 'list of available scopes',
      operationId: 'ListAvailableScopes',
      tags: ['token'],
      responses: {
        '200': {
          description: 'list of available scopes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScopeDomainSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/introspect',
    describeRoute({
      summary: 'describe the token presenting the request',
      description:
        'Reports what the bearer credential of this request is: its row (label, expiry, bound\nworkspace, scopes, carried admin rights), the identity it acts as in `workspace`, and\nwhether the route layer would admit it on `method` `path`. Only the presented token is\never described. Every token may call it, whatever its scopes.\n',
      operationId: 'introspectToken',
      tags: ['token'],
      responses: {
        '200': {
          description: 'what the token is and may do',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenIntrospectionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          method: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/admin_reliance',
    describeRoute({
      summary: "what a token would lose without its owner's workspace admin rights",
      description:
        "For each workspace the caller administers among `workspace_ids` (every one when\nomitted), what a token with these scopes reaches only through the caller's admin\nrole: folders they are not a member of, other users' items not shared with them,\nresources the runnables the scopes name reference, and admin-only\nactions the scopes allow. Workspaces with nothing to report are left out. Refused to\na credential that is scoped or withholds admin rights.\n",
      operationId: 'getTokenAdminReliance',
      tags: ['token'],
      responses: {
        '200': {
          description: 'what each workspace would lose',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TokenAdminRelianceSchema))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
          read_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
