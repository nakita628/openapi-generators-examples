import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OutcomeSchema } from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      v.object({
        folder_id: v.string(),
        trigger_type: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/start',
    sValidator('param', v.object({ workflow_id: v.string() })),
    sValidator(
      'json',
      v.object({
        type: v.optional(
          v.pipe(
            v.literal('workflow_parameters'),
            v.description('The type of the parameters object.'),
            v.metadata({ examples: ['workflow_parameters'] }),
          ),
        ),
        flow: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description('The type of the flow object.'),
                v.metadata({ examples: ['flow'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The id of the flow.'),
                v.metadata({ examples: ['123456789'] }),
              ),
            }),
          ),
          v.description('The flow that will be triggered.'),
        ),
        files: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.literal('file'),
                    v.description('The type of the file object.'),
                    v.metadata({ examples: ['file'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The id of the file.'),
                    v.metadata({ examples: ['12345678'] }),
                  ),
                }),
              ),
              v.description('A file the workflow should start for.'),
            ),
          ),
          v.description(
            "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          ),
        ),
        folder: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.literal('folder'),
                v.description('The type of the folder object.'),
                v.metadata({ examples: ['folder'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The id of the folder.'),
                v.metadata({ examples: ['87654321'] }),
              ),
            }),
          ),
          v.description('The folder object for which the workflow is configured.'),
        ),
        outcomes: v.optional(
          v.pipe(
            v.array(OutcomeSchema),
            v.description('A configurable outcome the workflow should complete.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
