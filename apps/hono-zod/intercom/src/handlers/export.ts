import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateDataExportsRequestSchema, IntercomVersionSchema } from '../components'

export const exportHandler = new Hono()
  .post(
    '/export/reporting_data/enqueue',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        dataset_id: z.string().meta({ examples: ['conversation'] }),
        attribute_ids: z
          .array(z.string())
          .meta({
            description:
              'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
            examples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
          }),
        start_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
            examples: [1788220800],
          }),
        end_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
            examples: [1788307200],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/reporting_data/:job_identifier',
    sValidator('param', z.object({ job_identifier: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/reporting_data/get_datasets',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/content/data',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateDataExportsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/content/data/:job_identifier',
    sValidator('param', z.object({ job_identifier: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/cancel/:job_identifier',
    sValidator('param', z.object({ job_identifier: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/workflows/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['12345'] }) })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
