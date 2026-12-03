import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateDataExportsRequestSchema, IntercomVersionSchema } from '../components'

export const exportHandler = new Hono()
  .post(
    '/export/reporting_data/enqueue',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        dataset_id: Type.String({ examples: ['conversation'] }),
        attribute_ids: Type.Array(Type.String(), {
          description:
            'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
          examples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
        }),
        start_time: Type.Integer({
          description:
            "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
          examples: [1788220800],
        }),
        end_time: Type.Integer({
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
    tbValidator('param', Type.Object({ job_identifier: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/reporting_data/get_datasets',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/content/data',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateDataExportsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/content/data/:job_identifier',
    tbValidator('param', Type.Object({ job_identifier: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/cancel/:job_identifier',
    tbValidator('param', Type.Object({ job_identifier: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/workflows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['12345'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
