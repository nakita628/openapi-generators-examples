import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PortainerTeamMembershipSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
  TeammembershipsTeamMembershipUpdatePayloadSchema,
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

export const teamMembershipsHandler = new Hono()
  .get(
    '/team_memberships',
    describeRoute({
      description:
        'List team memberships. Access is only available to administrators and team leaders. Team leaders only see memberships of teams they lead.\n**Access policy**: administrator or team leader',
      operationId: 'TeamMembershipList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortainerTeamMembershipSchema))),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List team memberships',
      tags: ['team_memberships'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team_memberships',
    describeRoute({
      description:
        'Create a new team memberships. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipCreate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortainerTeamMembershipSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied to manage memberships' },
        '409': { description: 'Team membership already registered' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new team membership',
      tags: ['team_memberships'],
    }),
    validator('json', toStandardSchemaV1(TeammembershipsTeamMembershipCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/team_memberships/:id',
    describeRoute({
      description:
        'Update a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortainerTeamMembershipSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'TeamMembership not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a team membership',
      tags: ['team_memberships'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TeammembershipsTeamMembershipUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team_memberships/:id',
    describeRoute({
      description:
        'Remove a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'TeamMembership not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a team membership',
      tags: ['team_memberships'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
