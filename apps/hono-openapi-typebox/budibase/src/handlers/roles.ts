import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RolesAssignSchema, RolesUnAssignSchema, RolesOutputSchema } from '../components'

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

export const rolesHandler = new Hono()
  .post(
    '/roles/assign',
    describeRoute({
      operationId: 'roleAssign',
      summary: 'Assign a role to a list of users',
      description: 'This is a business/enterprise only endpoint',
      tags: ['roles'],
      responses: {
        '200': {
          description: 'Returns a list of updated user IDs',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RolesOutputSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(RolesAssignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/unassign',
    describeRoute({
      operationId: 'roleUnAssign',
      summary: 'Un-assign a role from a list of users',
      description: 'This is a business/enterprise only endpoint',
      tags: ['roles'],
      responses: {
        '200': {
          description: 'Returns a list of updated user IDs',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RolesOutputSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(RolesUnAssignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
