import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserOrganizationCreateRequestBodySchema,
  UserOrganizationCreateResponseSchema,
  UserOrganizationsListResponseSchema,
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

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    describeRoute({
      summary: 'List organizations the user belongs to',
      tags: ['Organizations'],
      operationId: 'UserOrganizationsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserOrganizationsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    describeRoute({
      summary: 'Create an organization',
      tags: ['Organizations'],
      operationId: 'UserOrganizationCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserOrganizationCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator('json', toStandardSchemaV1(UserOrganizationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
