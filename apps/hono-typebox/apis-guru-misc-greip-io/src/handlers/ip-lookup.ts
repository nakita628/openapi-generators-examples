import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ipLookupHandler = new Hono().get(
  '/IPLookup',
  tbValidator(
    'query',
    Type.Object({
      key: Type.String({
        examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
        externalDocs: {
          description: 'Greip API - Authentication',
          url: 'https://docs.greip.io/get-started/authentication',
        },
      }),
      ip: Type.String({
        examples: ['1.1.1.1'],
        externalDocs: {
          description: 'Greip API - Lookup IP Address',
          url: 'https://docs.greip.io/methods/lookup-ip-address',
        },
      }),
      params: Type.Optional(
        Type.String({
          examples: ['currency'],
          externalDocs: {
            description: 'Greip API - Custom Modules Response',
            url: 'https://docs.greip.io/options/custom-modules-response',
          },
        }),
      ),
      lang: Type.Optional(
        Type.String({
          examples: ['AR'],
          externalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        }),
      ),
      format: Type.Optional(
        Type.String({
          examples: ['XML'],
          externalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
