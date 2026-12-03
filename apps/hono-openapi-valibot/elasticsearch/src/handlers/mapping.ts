import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypesDurationSchema,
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
      v.object({
        fields: v.union([
          TypesFieldSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesFieldSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
