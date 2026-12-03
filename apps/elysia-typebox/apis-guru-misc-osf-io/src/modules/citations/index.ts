import { Elysia, t } from 'elysia'
import { CitationsModel } from './model'

export const citations = new Elysia()
  .get('/citations/styles', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Citations'],
      summary: 'List all citation styles',
      description:
        '\nA paginated list of all standard citation styles available for rendering citations.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 citation styles. Each resource in the array is a separate citation syle and contains the full representation of the citation style object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include citation styles that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/citations/styles/?filter[title]=open.\n\nCitation styles may be filtered by their `id`, `title`, `short-title`, and `summary`.\n#### Errors\nThis request should never return an error.',
      operationId: 'citations_styles_list',
    },
  })
  .get('/citations/styles/:style_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CitationsModel.citations_styles_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Citations'],
      summary: 'Retrieve a citation style',
      description:
        'Retrieves the details of a citation style.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested citation style, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'citations_styles_read',
    },
  })
