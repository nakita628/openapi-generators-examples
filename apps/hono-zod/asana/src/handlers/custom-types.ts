import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const customTypesHandler = new Hono()
  .get(
    '/custom_types',
    sValidator(
      'query',
      z.object({
        project: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'asana_created_type_identifier',
                'name',
                'offset',
                'path',
                'status_options',
                'status_options.color',
                'status_options.completion_state',
                'status_options.enabled',
                'status_options.name',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_types/:custom_type_gid',
    sValidator('param', z.object({ custom_type_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'asana_created_type_identifier',
                'name',
                'status_options',
                'status_options.color',
                'status_options.completion_state',
                'status_options.enabled',
                'status_options.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
