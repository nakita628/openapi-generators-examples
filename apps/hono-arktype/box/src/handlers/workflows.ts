import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OutcomeSchema } from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      type({
        folder_id: 'string',
        'trigger_type?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/start',
    sValidator('param', type({ workflow_id: 'string' })),
    sValidator(
      'json',
      type({
        'type?': type("'workflow_parameters'").describe('The type of the parameters object.'),
        flow: type({
          'type?': type('string').describe('The type of the flow object.'),
          'id?': type('string').describe('The id of the flow.'),
        }).describe('The flow that will be triggered.'),
        files: type(
          type({
            'type?': type("'file'").describe('The type of the file object.'),
            'id?': type('string').describe('The id of the file.'),
          }).describe('A file the workflow should start for.'),
        )
          .array()
          .describe(
            "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          ),
        folder: type({
          'type?': type("'folder'").describe('The type of the folder object.'),
          'id?': type('string').describe('The id of the folder.'),
        }).describe('The folder object for which the workflow is configured.'),
        'outcomes?': type(OutcomeSchema)
          .array()
          .describe('A configurable outcome the workflow should complete.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
