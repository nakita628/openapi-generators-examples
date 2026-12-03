import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pipelineHandler = new Hono()
  .get(
    '/pipeline',
    sValidator(
      'query',
      v.partial(
        v.object({
          'org-slug': v.string(),
          'page-token': v.string(),
          mine: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pipeline/continue',
    sValidator(
      'json',
      v.object({
        'continuation-key': v.pipe(v.string(), v.description('A pipeline continuation key.')),
        configuration: v.pipe(
          v.string(),
          v.description('A configuration string for the pipeline.'),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
            ),
            v.metadata({ examples: [{ deploy_prod: true }] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id',
    sValidator(
      'param',
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/config',
    sValidator(
      'param',
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/workflow',
    sValidator(
      'param',
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ 'page-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline_id/values',
    sValidator(
      'param',
      v.object({
        pipeline_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
