import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonVersionNumberSchema,
  IndicesCommonIndexStateSchema,
} from '../components'

export const componentTemplateHandler = new Hono()
  .get(
    '/_component_template',
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.default('30s').exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_component_template/:name',
    sValidator('param', z.object({ name: CommonNameSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.default('30s').exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_component_template/:name',
    sValidator('param', z.object({ name: CommonNameSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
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
          allow_auto_create: z
            .boolean()
            .meta({
              description:
                'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
            })
            .exactOptional(),
          template: IndicesCommonIndexStateSchema,
          version: CommonVersionNumberSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
        })
        .meta({ description: 'The template definition.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_component_template/:name',
    sValidator('param', z.object({ name: CommonNameSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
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
          allow_auto_create: z
            .boolean()
            .meta({
              description:
                'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
            })
            .exactOptional(),
          template: IndicesCommonIndexStateSchema,
          version: CommonVersionNumberSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
        })
        .meta({ description: 'The template definition.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_component_template/:name',
    sValidator('param', z.object({ name: CommonNameSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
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
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/_component_template/:name',
    sValidator('param', z.object({ name: CommonNameSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
    (c) => { throw new Error('Not implemented') },
  )
