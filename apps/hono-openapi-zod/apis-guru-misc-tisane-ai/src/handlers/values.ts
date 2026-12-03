import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
            schema: resolver(
              z
                .array(z.string().meta({ examples: ['ada'] }))
                .meta({
                  examples: [
                    [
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
                  ],
                }),
            ),
          },
        },
        description: 'List entity subtypes',
      },
    },
    summary: 'List feature values',
    tags: ['Language Model Direct Access'],
  }),
  validator(
    'query',
    z.object({
      language: z
        .string()
        .meta({ examples: ['{language_code}'] })
        .exactOptional(),
      type: z
        .string()
        .meta({ examples: ['{Grammar/Style/Semantics}'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ examples: ['{feature_list_name}'] })
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      'ocp-apim-subscription-key': z
        .string()
        .meta({ examples: ['{{apiKey}}'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
