import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { CommonIdSchema, RenderSearchTemplate200Response } from '../components'

export const renderHandler = new Hono()
  .get(
    '/_render/template',
    describeRoute({
      operationId: 'render_search_template.0',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          id: CommonIdSchema.exactOptional(),
          params: z
            .any()
            .meta({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The search definition template and its parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template',
    describeRoute({
      operationId: 'render_search_template.1',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          id: CommonIdSchema.exactOptional(),
          params: z
            .any()
            .meta({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The search definition template and its parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_render/template/:id',
    describeRoute({
      operationId: 'render_search_template.2',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          id: CommonIdSchema.exactOptional(),
          params: z
            .any()
            .meta({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The search definition template and its parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template/:id',
    describeRoute({
      operationId: 'render_search_template.3',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          id: CommonIdSchema.exactOptional(),
          params: z
            .any()
            .meta({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The search definition template and its parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
