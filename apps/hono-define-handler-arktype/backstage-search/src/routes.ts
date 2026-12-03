import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string' }),
  request: type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
})

export type Error = typeof ErrorSchema.infer

export const JsonObjectSchema = type({}).narrow((data) =>
  Object.values(data).every((value) => type('unknown').allows(value)),
)

export type JsonObject = typeof JsonObjectSchema.infer

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getQueryHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})
