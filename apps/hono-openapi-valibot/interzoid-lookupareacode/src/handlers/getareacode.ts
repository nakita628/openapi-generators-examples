import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  describeRoute({
    description: 'Gets telephone area code information for a given area code.',
    operationId: 'getareacode',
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
        description: 'Telephone area code information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'area code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets telephone area code information',
    tags: ['Area Code Information'],
  }),
  validator('query', v.object({ license: v.string(), areacode: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
