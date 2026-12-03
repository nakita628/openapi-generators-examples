import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const descriptionHandler = new Hono().get(
  '/description',
  describeRoute({
    externalDocs: {
      description: 'OpenSearch github repository',
      url: 'https://github.com/dewitt/opensearch/blob/master/opensearch-1-1-draft-6.md#opensearch-description-document',
    },
    responses: {
      '200': {
        content: { 'application/opensearchdescription+xml': {} },
        description: 'Open Search Description',
      },
    },
    summary: 'OpenSearch description document',
    tags: ['Description'],
  }),
  (c) => { throw new Error('Not implemented') },
)
