import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateDataExportsRequestSchema, IntercomVersionSchema } from '../components'

export const exportHandler = new Hono()
  .post(
    '/export/reporting_data/enqueue',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        dataset_id: v.pipe(v.string(), v.metadata({ examples: ['conversation'] })),
        attribute_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
          ),
          v.metadata({
            examples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
          }),
        ),
        start_time: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
          ),
          v.metadata({ examples: [1788220800] }),
        ),
        end_time: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
          ),
          v.metadata({ examples: [1788307200] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/reporting_data/:job_identifier',
    sValidator('param', v.object({ job_identifier: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/reporting_data/get_datasets',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/content/data',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateDataExportsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/content/data/:job_identifier',
    sValidator('param', v.object({ job_identifier: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/cancel/:job_identifier',
    sValidator('param', v.object({ job_identifier: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/workflows/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })) })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
