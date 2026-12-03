import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const valuesHandler = new Hono().get(
  '/values',
  describeRoute({
    description:
      'Lists feature values for a particular category of features. This allows obtaining all the values such as entity types, subtypes, abuse types and tags, and more.\n\nReturns the values as a JSON array of strings.',
    operationId: 'listFeatureValues',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'List entity subtypes': {
                value: [
                  'ada',
                  'american_express',
                  'authorities',
                  'bcg',
                  'bitcoin',
                  'dash',
                  'diners_club',
                  'darknet',
                  'discovery',
                  'ethereum',
                  'extremist',
                  'facebook',
                  'fictional_character',
                  'hexadecimal',
                  'http',
                  'iban',
                  'important_person',
                  'instagram',
                  'intelligence_agency',
                  'jcb',
                  'law_enforcement_agency',
                  'litecoin',
                  'mastercard',
                  'md5',
                  'media',
                  'monero',
                  'monero_payment_id',
                  'maestro',
                  'ordinal',
                  'piracy',
                  'pnr',
                  'sha-1',
                  'spiritual_being',
                  'tor',
                  'twitter',
                  'unix',
                  'unionpay',
                  'v4',
                  'v6',
                  'visa',
                  'weibo',
                  'windows',
                  'zcash',
                ],
              },
            },
            schema: resolver(type('string[]')),
          },
        },
        description: 'List entity subtypes',
      },
    },
    summary: 'List feature values',
    tags: ['Language Model Direct Access'],
  }),
  validator('query', type({ 'language?': 'string', 'type?': 'string', 'description?': 'string' })),
  validator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
