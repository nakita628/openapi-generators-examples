import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LinkDeliveryCreateRequestSchema,
  LinkDeliveryCreateResponseSchema,
  LinkDeliveryGetRequestSchema,
  LinkDeliveryGetResponseSchema,
  PlaidErrorSchema,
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

export const linkDeliveryHandler = new Hono()
  .post(
    '/link_delivery/create',
    describeRoute({
      description: 'Use the `/link_delivery/create` endpoint to create a Link Delivery session.',
      externalDocs: { url: '/docs/assets/waitlist/link-delivery/' },
      operationId: 'linkDeliveryCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    link_delivery_session_id: '99ace160-3cf7-4e51-a083-403633425815',
                    link_delivery_url:
                      'http://hosted.plaid.com/99ace160-3cf7-4e51-a083-403633425815',
                    request_id: '4ciYmmesdqSiUAB',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LinkDeliveryCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create Link Delivery session',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(LinkDeliveryCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/link_delivery/get',
    describeRoute({
      description:
        'Use the `/link_delivery/get` endpoint to get the status of a Link Delivery session.',
      externalDocs: { url: '/docs/assets/waitlist/link-delivery/' },
      operationId: 'linkDeliveryGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    completed_at: '2019-10-12T07:21:50.52Z',
                    created_at: '2019-10-12T07:20:50.52Z',
                    public_tokens: ['public-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d'],
                    request_id: '4ciYmmesdqSiUAB',
                    status: 'COMPLETED',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LinkDeliveryGetResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get Link Delivery session',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(LinkDeliveryGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
