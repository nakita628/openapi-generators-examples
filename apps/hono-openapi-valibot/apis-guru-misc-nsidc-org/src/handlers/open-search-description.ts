import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const openSearchDescriptionHandler = new Hono().get(
  '/OpenSearchDescription',
  describeRoute({
    operationId: 'opensearch description',
    responses: {
      '200': {
        content: { 'application/opensearchdescription+xml': { schema: resolver(v.string()) } },
        description: 'Success',
      },
    },
    summary: "Describes the web interface of NSIDC's data search engine",
    tags: ['SwaggerDocs'],
  }),
  (c) => { throw new Error('Not implemented') },
)
