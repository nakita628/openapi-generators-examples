import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const docsHandler = new Hono()
  .get(
    '/docs/search',
    describeRoute({
      summary:
        'Full-text search across the entire Windmill documentation. Provide one or more keywords; returns the most relevant docs pages, each with its Source URL and short matching snippets. Use this FIRST to find relevant pages by their content (a flag, function, error message, config key or concept). If the snippets answer the question, answer directly; otherwise call readDocsPage with a returned Source URL to read more.',
      operationId: 'searchDocs',
      tags: ['documentation'],
      responses: {
        '200': {
          description: 'matching documentation pages',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  text: v.pipe(v.string(), v.description('Model-ready rendering of the results')),
                  results: v.array(
                    v.object({
                      url: v.string(),
                      title: v.string(),
                      score: v.pipe(v.number(), v.integer()),
                      snippets: v.array(v.string()),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', v.object({ query: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/page',
    describeRoute({
      summary:
        'Fetch the markdown of a single Windmill documentation page. Provide the `url` of a page found via searchDocs (its Source URL). If the page is large, this returns its list of section headings instead of the full content; call again with the `section` argument set to one of those headings to read that section.',
      operationId: 'readDocsPage',
      tags: ['documentation'],
      responses: {
        '200': {
          description: 'documentation page content',
          content: {
            'application/json': {
              schema: resolver(v.object({ text: v.string(), source_url: v.string() })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ url: v.string(), section: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
