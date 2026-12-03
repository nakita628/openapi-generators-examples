import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const versionHandler = new Hono().get(
  '/:version',
  describeRoute({
    description: '',
    operationId: 'Retrieve the Entry Point on Version',
    responses: {
      '200': {
        content: {
          'application/vnd.siren+json': {
            examples: {
              response: {
                value: {
                  links: {
                    accounts: 'https://api.ecota.co/v2/accounts',
                    addresses: 'https://api.ecota.co/v2/addresses',
                    catchement_areas: 'https://api.ecota.co/v2/catchement_areas',
                    products: 'https://api.ecota.co/v2/products',
                    promotional_codes: 'https://api.ecota.co/v2/promotional_codes',
                    rides: 'https://api.ecota.co/v2/rides',
                    self: 'https://api.ecota.co/v2',
                  },
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Retrieve the Entry Point on Version',
    tags: ['EcoTa.co API Root'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
