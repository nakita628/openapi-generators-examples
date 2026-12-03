import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesFieldSchema,
  TypesExpandWildcardSchema,
  IndicesGetFieldMapping200Response,
  IndicesGetMapping200Response,
} from '../components'

export const mappingHandler = new Hono()
  .get(
    '/_mapping/field/:fields',
    describeRoute({
      tags: ['indices'],
      summary: 'Get field mapping definitions',
      description:
        "Retrieves mapping definitions for one or more fields.\nFor data streams, the API retrieves field mappings for the stream’s backing indices.\n\nThis API is useful if you don't need a complete mapping or if an index mapping contains a large number of fields.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
      operationId: 'indices-get-field-mapping',
      responses: { '200': IndicesGetFieldMapping200Response },
    }),
    validator(
      'param',
      z.object({
        fields: z.union([
          TypesFieldSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesFieldSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_mapping',
    describeRoute({
      tags: ['indices'],
      summary: 'Get mapping definitions',
      description:
        'For data streams, the API retrieves mappings for the stream’s backing indices.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
      operationId: 'indices-get-mapping',
      responses: { '200': IndicesGetMapping200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
