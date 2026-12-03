import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    text: Schema.String.annotate({
                      description: 'Model-ready rendering of the results',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        url: Schema.String,
                        title: Schema.String,
                        score: Schema.Number.check(Schema.isInt()),
                        snippets: Schema.Array(Schema.String),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ text: Schema.String, source_url: Schema.String }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, section: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
