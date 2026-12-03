import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ScrapeOptionsSchema,
  ExtractResponseSchema,
  ExtractStatusResponseSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

export const extractHandler = new Hono()
  .post(
    '/extract',
    describeRoute({
      summary: 'Extract structured data from pages using LLMs',
      operationId: 'extractData',
      tags: ['Extraction'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful extraction',
          content: { 'application/json': { schema: resolver(ExtractResponseSchema) } },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
      },
    }),
    validator(
      'json',
      type({
        urls: type(
          type('string.url').describe(
            'The URLs to extract data from. URLs should be in glob format.',
          ),
        ).array(),
        'prompt?': type('string').describe('Prompt to guide the extraction process'),
        'schema?': type({}).describe(
          'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
        ),
        'enableWebSearch?': type('boolean').describe(
          'When true, the extraction will use web search to find additional data',
        ),
        'ignoreSitemap?': type('boolean').describe(
          'When true, sitemap.xml files will be ignored during website scanning',
        ),
        'includeSubdomains?': type('boolean').describe(
          'When true, subdomains of the provided URLs will also be scanned',
        ),
        'showSources?': type('boolean').describe(
          'When true, the sources used to extract the data will be included in the response as `sources` key',
        ),
        'scrapeOptions?': ScrapeOptionsSchema,
        'ignoreInvalidURLs?': type('boolean').describe(
          'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
        ),
        'threatProtection?': ThreatProtectionOverrideSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extract/:id',
    describeRoute({
      summary: 'Get the status of an extract job',
      operationId: 'getExtractStatus',
      tags: ['Extraction'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(ExtractStatusResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
