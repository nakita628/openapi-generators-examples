import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const addressHandler = new Hono().post(
  '/address/autocomplete',
  describeRoute({
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Address Autocomplete Search*\n\nPerform a search:\n\n1. Add your key and key secret to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPIAddressAutoComplete\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Input":"1821 Q"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have parts of the address.\n\n+ <code>Input</code> = null (optional, string) ... address.',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  suggestions: [
                    {
                      addressLine1: 'house number, street, possible apt',
                      addressLine2: 'City, State',
                      city: '',
                      fullAddress: 'full address',
                      houseNumber: '',
                      id: 'id',
                      postDirection: '',
                      preDirection: '',
                      state: '',
                      streetName: '',
                      streetType: '',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Search',
    tags: [],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'galaxy-ap-name': Schema.optionalKey(Schema.String),
        'galaxy-ap-password': Schema.optionalKey(Schema.String),
        'galaxy-search-type': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ Input: Schema.optionalKey(Schema.String) }).annotate({
        jsonSchemaExamples: [{ Input: '1821 Q' }],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
