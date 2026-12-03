import { Elysia, t } from 'elysia'
import { GetfullnameparsedmatchModel } from './model'

export const getfullnameparsedmatch = new Elysia().get(
  '/getfullnameparsedmatch',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: GetfullnameparsedmatchModel.getfullnameparsedmatchQuery,
    response: {
      200: GetfullnameparsedmatchModel.getfullnameparsedmatchResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Full Name Parsed Similarity Key'],
      summary: 'Gets a similarity key for matching purposes for parsed full name data',
      description:
        'Gets a similarity key for matching purposes for parsed full name data, where the first name and last name are split into separate fields in the source data rather than combined.',
      operationId: 'getfullnameparsedmatch',
    },
  },
)
