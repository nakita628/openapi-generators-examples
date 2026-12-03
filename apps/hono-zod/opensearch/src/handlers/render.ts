import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CommonIdSchema } from '../components'

export const renderHandler = new Hono()
  .get(
    '/_render/template',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: CommonIdSchema })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: CommonIdSchema })),
    sValidator(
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
    sValidator(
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
