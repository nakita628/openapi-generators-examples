import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddCustomHostnameSchema,
  DeleteCustomDomainSchemaSchema,
  ListCustomDomainSchemaSchema,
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

export const teamsHandler = new Hono()
  .get(
    '/teams/current/custom_domains',
    describeRoute({
      operationId: 'listCustomDomains',
      summary: 'List all custom domains and their verification statuses for the project',
      description: '',
      tags: ['Notifications'],
      responses: {
        '200': {
          description: 'List of custom domains',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCustomDomainSchemaSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/current/custom_domains',
    describeRoute({
      operationId: 'addCustomDomain',
      summary: 'Add a custom domain to the project',
      description: '',
      tags: ['Notifications'],
      responses: {
        '200': {
          description: 'Custom domain successfuly added',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AddCustomHostnameSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AddCustomHostnameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/current/custom_domains/:domain_id',
    describeRoute({
      operationId: 'deleteCustomDomain',
      summary: 'Removes a custom domain from the project',
      description: '',
      tags: ['Notifications'],
      responses: {
        '200': {
          description: 'Custom domain successfuly removed',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteCustomDomainSchemaSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
