import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  IdSchema,
  InviteResponseSchema,
  InviteJoinResponseSchema,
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

export const invitesHandler = new Hono()
  .get(
    '/invites/:target',
    describeRoute({
      tags: ['Invites'],
      summary: 'Fetch Invite',
      description: 'Fetch an invite by its id.',
      operationId: 'invite_fetch_fetch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InviteResponseSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invites/:target',
    describeRoute({
      tags: ['Invites'],
      summary: 'Join Invite',
      description: 'Join an invite by its ID',
      operationId: 'invite_join_join',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InviteJoinResponseSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invites/:target',
    describeRoute({
      tags: ['Invites'],
      summary: 'Delete Invite',
      description: 'Delete an invite by its id.',
      operationId: 'invite_delete_delete',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: IdSchema }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
