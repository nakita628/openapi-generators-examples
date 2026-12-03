import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ServiceDTOSchema } from '../components'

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

export const servicesHandler = new Hono()
  .get(
    '/services/active',
    describeRoute({
      description: 'Returns active workflows list',
      operationId: 'getAllActive',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/services/active-v1.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ServiceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns active services list',
      tags: ['Dictionaries'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ nameEquals: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/all',
    describeRoute({
      description: 'Returns workflows list. Both active and not active ones.',
      operationId: 'getAll_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/services/all-v1.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ServiceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns services list',
      tags: ['Dictionaries'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ nameEquals: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
