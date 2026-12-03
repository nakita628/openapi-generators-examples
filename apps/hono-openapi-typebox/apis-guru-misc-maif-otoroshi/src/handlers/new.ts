import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiKeySchema, GroupSchema, ServiceSchema } from '../components'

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

export const newHandler = new Hono()
  .get(
    '/new/apikey',
    describeRoute({
      deprecated: false,
      description: 'Get a template of an Otoroshi Api Key. The generated entity is not persisted',
      operationId: 'initiateApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a template of an Otoroshi Api Key',
      tags: ['templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/new/group',
    describeRoute({
      deprecated: false,
      description:
        'Get a template of an Otoroshi service group. The generated entity is not persisted',
      operationId: 'initiateServiceGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a template of an Otoroshi service group',
      tags: ['templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/new/service',
    describeRoute({
      deprecated: false,
      description:
        'Get a template of an Otoroshi service descriptor. The generated entity is not persisted',
      operationId: 'initiateService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a template of an Otoroshi service descriptor',
      tags: ['templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
