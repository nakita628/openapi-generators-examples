import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const ipLookupHandler = new Hono().get(
  '/IPLookup',
  describeRoute({
    description: 'IPLookup endpoint: Returns the geolocation data of a specific IP Address.',
    externalDocs: {
      description: 'Greip API - Lookup IP Address',
      url: 'https://docs.greip.io/methods/lookup-ip-address',
    },
    responses: {
      '200': { description: 'OK' },
      '400': { description: 'Bad Request' },
      '500': { description: 'Internal Server Error' },
    },
  }),
  validator(
    'query',
    z.object({
      key: z
        .string()
        .meta({
          examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
          externalDocs: {
            description: 'Greip API - Authentication',
            url: 'https://docs.greip.io/get-started/authentication',
          },
        }),
      ip: z
        .string()
        .meta({
          examples: ['1.1.1.1'],
          externalDocs: {
            description: 'Greip API - Lookup IP Address',
            url: 'https://docs.greip.io/methods/lookup-ip-address',
          },
        }),
      params: z
        .string()
        .meta({
          examples: ['currency'],
          externalDocs: {
            description: 'Greip API - Custom Modules Response',
            url: 'https://docs.greip.io/options/custom-modules-response',
          },
        })
        .exactOptional(),
      lang: z
        .string()
        .meta({
          examples: ['AR'],
          externalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        })
        .exactOptional(),
      format: z
        .string()
        .meta({
          examples: ['XML'],
          externalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
