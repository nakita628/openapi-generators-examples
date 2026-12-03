import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ScrapeOptionsSchema, ThreatProtectionOverrideSchema } from '../components'

export const extractHandler = new Hono()
  .post(
    '/extract',
    tbValidator(
      'json',
      Type.Object({
        urls: Type.Array(
          Type.String({
            format: 'uri',
            description: 'The URLs to extract data from. URLs should be in glob format.',
          }),
        ),
        prompt: Type.Optional(
          Type.String({ description: 'Prompt to guide the extraction process' }),
        ),
        schema: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
            },
          ),
        ),
        enableWebSearch: Type.Optional(
          Type.Boolean({
            description: 'When true, the extraction will use web search to find additional data',
            default: false,
          }),
        ),
        ignoreSitemap: Type.Optional(
          Type.Boolean({
            description: 'When true, sitemap.xml files will be ignored during website scanning',
            default: false,
          }),
        ),
        includeSubdomains: Type.Optional(
          Type.Boolean({
            description: 'When true, subdomains of the provided URLs will also be scanned',
            default: true,
          }),
        ),
        showSources: Type.Optional(
          Type.Boolean({
            description:
              'When true, the sources used to extract the data will be included in the response as `sources` key',
            default: false,
          }),
        ),
        scrapeOptions: Type.Optional(ScrapeOptionsSchema),
        ignoreInvalidURLs: Type.Optional(
          Type.Boolean({
            description:
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
            default: true,
          }),
        ),
        threatProtection: Type.Optional(ThreatProtectionOverrideSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extract/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
