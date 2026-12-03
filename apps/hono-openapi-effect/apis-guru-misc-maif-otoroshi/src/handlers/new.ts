import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiKeySchema, GroupSchema, ServiceSchema } from '../components'

export const newHandler = new Hono()
  .get(
    '/new/apikey',
    describeRoute({
      deprecated: false,
      description: 'Get a template of an Otoroshi Api Key. The generated entity is not persisted',
      operationId: 'initiateApiKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiKeySchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceSchema)) },
          },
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
