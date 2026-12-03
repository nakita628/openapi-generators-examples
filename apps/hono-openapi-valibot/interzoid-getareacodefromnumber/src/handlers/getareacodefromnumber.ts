import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getareacodefromnumberHandler = new Hono().get(
  '/getareacodefromnumber',
  describeRoute({
    description:
      'The area code will be parsed out of a telephone number and used to retrieve information about the area code.',
    operationId: 'getareacodefromnumber',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  Abbreviation: v.string(),
                  AreaCode: v.string(),
                  Code: v.string(),
                  Credits: v.string(),
                  Locale: v.string(),
                  PrimaryCity: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'Telephone number area code information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'area code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets area code information from a telephone number',
    tags: ['Area Code Information'],
  }),
  validator('query', v.object({ license: v.string(), number: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
