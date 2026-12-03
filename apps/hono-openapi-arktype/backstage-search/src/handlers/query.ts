import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { JsonObjectSchema, ErrorResponseResponse } from '../components'

export const queryHandler = new Hono().get(
  '/query',
  describeRoute({
    operationId: 'Query',
    description: 'Query documents with a given filter.',
    tags: ['Search'],
    responses: {
      '200': {
        description: 'Ok',
        content: {
          'application/json': {
            schema: resolver(
              type({
                results: type(
                  type({
                    type: type('string').describe('The "type" of the given document.'),
                    document: type({
                      'title?': type('string').describe(
                        'The primary name of the document (e.g. name, title, identifier, etc).',
                      ),
                      'text?': type('string').describe(
                        'Free-form text of the document (e.g. description, content, etc).',
                      ),
                      'location?': type('string').describe(
                        'The relative or absolute URL of the document (target when a search result is clicked).',
                      ),
                    }).describe('The raw value of the document, as indexed.'),
                    'highlight?': type({}).describe(
                      'Optional result highlight. Useful for improving the search result\ndisplay/experience.',
                    ),
                    'rank?': type('number.integer').describe(
                      'Optional result rank, where 1 is the first/top result returned. \nUseful for understanding search effectiveness in analytics.',
                    ),
                    '+': 'reject',
                  }),
                ).array(),
                'nextPageCursor?': 'string',
                'previousPageCursor?': 'string',
                'numberOfResults?': 'number.integer',
              }),
            ),
          },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'query',
    type({
      'term?': 'string',
      'filters?': JsonObjectSchema,
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pageCursor?': 'string',
      'pageLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unknown?': type({ '[string]': 'unknown' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
