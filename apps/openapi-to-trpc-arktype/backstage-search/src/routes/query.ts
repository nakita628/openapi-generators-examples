import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonObjectSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQuery: t.procedure
    .input(
      type({
        'term?': 'string',
        'filters?': JsonObjectSchema,
        'types?': 'string[]',
        'pageCursor?': 'string',
        'pageLimit?': 'number.integer',
        'unknown?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
