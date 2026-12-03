import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiKeyParamSchema,
  BadRequestResponseSchema,
  FilterParamSchema,
  PostcodeNotFoundResponseSchema,
  PostcodeResponseSchema,
  PafPostcodeSchema,
} from '../components'

export const postcodesHandler = new Hono().get(
  '/postcodes/:postcode',
  describeRoute({
    description:
      'Returns the complete list of addresses for a postcode. Postcode searches are space and case insensitive.\n\nThe Postcode Lookup API provides a JSON interface to search UK addresses from a postcode. It can be used to power Postcode Lookup driven address searches, like [Postcode Lookup](/postcode-lookup).\n\n## Postcode Not Found\n\nLookup balance is unaffected by invalid postcodes. The API returns a `404` response with response body:\n\n```json\n{\n  "code": 4040,\n  "message": "Postcode not found",\n  "suggestions": ["SW1A 0AA"]\n}\n```\n\n### Suggestions\n\nIf a postcode cannot be found, the API will provide up to 5 closest matching postcodes. Common errors will be corrected first (e.g. mixing up `O` and `0` or `I` and `1`).\n\nIf the suggestion list is small (fewer than 3), there is a high probability the correct postcode is there. You may notify the user or immediately trigger new searches.\n\nThe suggestion list will be empty if the postcode has deviated too far from a valid postcode format.\n\n## Multiple Residence\n\nA small number of postcodes will return more than 100 premises. These may require pagination. Use `page` to paginate the result set.\n',
    operationId: 'Postcodes',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PostcodeResponseSchema) } },
        description: 'Success',
      },
      '400': {
        content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
        description: 'Bad Request',
      },
      '404': {
        content: { 'application/json': { schema: resolver(PostcodeNotFoundResponseSchema) } },
        description: 'Postcode Not Found',
      },
    },
    summary: 'Lookup Postcode',
    tags: ['UK'],
  }),
  validator('param', type({ postcode: PafPostcodeSchema })),
  validator(
    'query',
    type({
      'api_key?': ApiKeyParamSchema,
      'filter?': FilterParamSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
        .describe(
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
