import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const bulkLookupHandler = new Hono().get(
  '/BulkLookup',
  describeRoute({
    description: 'BulkLookup endpoint: Returns the geolocation data of multiple IP Addresses.',
    externalDocs: {
      description: 'Greip API - Bulk Lookup',
      url: 'https://docs.greip.io/methods/bulk-lookup',
    },
    responses: {
      '200': { description: 'OK' },
      '400': { description: 'Bad Request' },
      '500': { description: 'Internal Server Error' },
    },
  }),
  validator(
    'query',
    v.object({
      key: v.pipe(
        v.string(),
        v.metadata({
          examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
          externalDocs: {
            description: 'Greip API - Authentication',
            url: 'https://docs.greip.io/get-started/authentication',
          },
        }),
      ),
      ips: v.pipe(
        v.string(),
        v.metadata({
          examples: ['1.1.1.1,2.2.2.2'],
          externalDocs: {
            description: 'Greip API - Bulk Lookup',
            url: 'https://docs.greip.io/methods/bulk-lookup',
          },
        }),
      ),
      params: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['currency'],
            externalDocs: {
              description: 'Greip API - Custom Modules Response',
              url: 'https://docs.greip.io/options/custom-modules-response',
            },
          }),
        ),
      ),
      lang: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['AR'],
            externalDocs: {
              description: 'Greip API - Localization',
              url: 'https://docs.greip.io/options/localization',
            },
          }),
        ),
      ),
      format: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['XML'],
            externalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
