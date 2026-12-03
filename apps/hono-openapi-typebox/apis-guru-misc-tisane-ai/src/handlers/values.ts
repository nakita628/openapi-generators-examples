import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
              toStandardSchemaV1(
                Type.Array(Type.String({ examples: ['ada'] }), {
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
    toStandardSchemaV1(
      Type.Object({
        language: Type.Optional(Type.String({ examples: ['{language_code}'] })),
        type: Type.Optional(Type.String({ examples: ['{Grammar/Style/Semantics}'] })),
        description: Type.Optional(Type.String({ examples: ['{feature_list_name}'] })),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'ocp-apim-subscription-key': Type.Optional(Type.String({ examples: ['{{apiKey}}'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
