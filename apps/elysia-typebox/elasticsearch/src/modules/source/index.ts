import { Elysia, t } from 'elysia'
import { SourceModel } from './model'

export const source = new Elysia()
  .get('/:alias/_source/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourceModel.getSourceParams,
    query: SourceModel.getSourceQuery,
    response: { 200: SourceModel.getSourceResponse200 },
    detail: {
      tags: ['document'],
      summary: "Get a document's source",
      description:
        'Get the source of a document.\nFor example:\n\n```\nGET my-index-000001/_source/1\n```\n\nYou can use the source filtering parameters to control which parts of the `_source` are returned:\n\n```\nGET my-index-000001/_source/1/?_source_includes=*.id&_source_excludes=entities\n```\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'get-source',
    },
  })
  .head('/:alias/_source/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourceModel.existsSourceParams,
    query: SourceModel.existsSourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['document'],
      summary: 'Check for a document source',
      description:
        "Check whether a document source exists in an index.\nFor example:\n\n```\nHEAD my-index-000001/_source/1\n```\n\nA document's source is not available if it is disabled in the mapping.\n\n## Required authorization\n\n* Index privileges: `read`\n",
      operationId: 'exists-source',
    },
  })
