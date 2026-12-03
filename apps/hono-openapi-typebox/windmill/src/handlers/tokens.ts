import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TokenAdminRelianceSchema,
  TokenIntrospectionSchema,
  ScopeDomainSchema,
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
              schema: resolver(toStandardSchemaV1(Type.Array(ScopeDomainSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TokenIntrospectionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          method: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(Type.Array(TokenAdminRelianceSchema))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          workspace_ids: Type.Optional(Type.Array(Type.String())),
          scopes: Type.Optional(Type.Array(Type.String())),
          read_only: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
