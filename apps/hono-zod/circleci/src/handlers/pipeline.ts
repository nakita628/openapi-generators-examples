import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pipelineHandler = new Hono()
  .get(
    '/pipeline',
    sValidator(
      'query',
      z.object({
        'org-slug': z.string().exactOptional(),
        'page-token': z.string().exactOptional(),
        mine: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pipeline/continue',
    sValidator(
      'json',
      z.object({
        'continuation-key': z.string().meta({ description: 'A pipeline continuation key.' }),
        configuration: z.string().meta({ description: 'A configuration string for the pipeline.' }),
        parameters: z
          .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
          .meta({
            description:
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
            examples: [{ deploy_prod: true }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id',
    sValidator('param', z.object({ 'pipeline-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/config',
    sValidator('param', z.object({ 'pipeline-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/workflow',
    sValidator('param', z.object({ 'pipeline-id': z.uuid() })),
    sValidator('query', z.object({ 'page-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline_id/values',
    sValidator('param', z.object({ pipeline_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
