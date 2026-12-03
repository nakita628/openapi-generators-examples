import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CommonDurationSchema } from '../components'

export const remotestoreHandler = new Hono().post(
  '/_remotestore/_restore',
  sValidator(
    'query',
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      wait_for_completion: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Should this request wait until the operation has completed before returning.',
        ),
      ),
      pretty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      human: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      error_trace: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
    }),
  ),
  sValidator(
    'json',
    v.pipe(
      v.object({ indices: v.array(v.string()) }),
      v.description('Comma-separated list of index IDs'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
