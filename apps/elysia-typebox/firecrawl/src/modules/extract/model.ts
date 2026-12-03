import { t, type UnwrapSchema } from 'elysia'
import { ScrapeOptionsSchema, ThreatProtectionOverrideSchema } from '../../components/schemas'

export const ExtractModel = {
  extractDataBody: t.Object({
    urls: t.Array(
      t.String({
        format: 'uri',
        description: 'The URLs to extract data from. URLs should be in glob format.',
      }),
    ),
    prompt: t.Optional(t.String({ description: 'Prompt to guide the extraction process' })),
    schema: t.Optional(
      t.Object(
        {},
        {
          description:
            'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
        },
      ),
    ),
    enableWebSearch: t.Optional(
      t.Boolean({
        description: 'When true, the extraction will use web search to find additional data',
        default: false,
      }),
    ),
    ignoreSitemap: t.Optional(
      t.Boolean({
        description: 'When true, sitemap.xml files will be ignored during website scanning',
        default: false,
      }),
    ),
    includeSubdomains: t.Optional(
      t.Boolean({
        description: 'When true, subdomains of the provided URLs will also be scanned',
        default: true,
      }),
    ),
    showSources: t.Optional(
      t.Boolean({
        description:
          'When true, the sources used to extract the data will be included in the response as `sources` key',
        default: false,
      }),
    ),
    scrapeOptions: t.Optional(ScrapeOptionsSchema),
    ignoreInvalidURLs: t.Optional(
      t.Boolean({
        description:
          'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
        default: true,
      }),
    ),
    threatProtection: t.Optional(ThreatProtectionOverrideSchema),
  }),
  extractDataResponse400: t.Object({
    error: t.Optional(t.String({ example: 'Invalid input data.' })),
  }),
  extractDataResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  getExtractStatusParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ExtractModel = {
  [k in keyof typeof ExtractModel]: UnwrapSchema<(typeof ExtractModel)[k]>
}
