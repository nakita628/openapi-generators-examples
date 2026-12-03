import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WorkspaceMembershipResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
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

export const workspaceMembershipsHandler = new Hono().get(
  '/workspace_memberships/:workspace_membership_gid',
  describeRoute({
    summary: 'Get a workspace membership',
    description: 'Returns the complete workspace record for a single workspace membership.',
    tags: ['Workspace memberships'],
    operationId: 'getWorkspaceMembership',
    responses: {
      '200': {
        description: 'Successfully retrieved the requested workspace membership.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ data: Type.Optional(WorkspaceMembershipResponseSchema) }),
              ),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ workspace_membership_gid: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('is_active'),
              Type.Literal('is_admin'),
              Type.Literal('is_guest'),
              Type.Literal('is_view_only'),
              Type.Literal('user'),
              Type.Literal('user.name'),
              Type.Literal('user_task_list'),
              Type.Literal('user_task_list.name'),
              Type.Literal('user_task_list.owner'),
              Type.Literal('user_task_list.workspace'),
              Type.Literal('vacation_dates'),
              Type.Literal('vacation_dates.end_on'),
              Type.Literal('vacation_dates.start_on'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
