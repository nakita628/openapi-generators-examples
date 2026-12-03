import { t, type UnwrapSchema } from 'elysia'

export const ExportModel = {
  postExportReporting_dataEnqueueHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  postExportReporting_dataEnqueueBody: t.Object({
    dataset_id: t.String({ example: 'conversation' }),
    attribute_ids: t.Array(t.String(), {
      example: ['standard.conversation_id', 'timestamp.conversation_started_at'],
      description:
        'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
    }),
    start_time: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1788220800,
      description:
        "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
    }),
    end_time: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1788307200,
      description:
        'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
    }),
  }),
  postExportReporting_dataEnqueueResponse200: t.Object({
    job_identifier: t.Optional(t.String({ example: 'job1' })),
    status: t.Optional(
      t.String({
        example: 'pending',
        description: 'The status of the job. A newly enqueued job is `pending`.',
      }),
    ),
    download_url: t.Optional(t.String({ description: 'Empty until the job is complete.' })),
    download_expires_at: t.Optional(t.String({ description: 'Empty until the job is complete.' })),
  }),
  getExportReporting_dataByJob_identifierParams: t.Object({ job_identifier: t.String() }),
  getExportReporting_dataByJob_identifierHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  getExportReporting_dataByJob_identifierResponse200: t.Object({
    job_identifier: t.Optional(t.String({ description: 'Unique identifier of the job.' })),
    status: t.Optional(
      t.UnionEnum(['pending', 'complete', 'failed'], {
        description: 'The status of the job.',
        default: undefined,
      }),
    ),
    download_url: t.Optional(
      t.String({
        description: 'The URL to download the export from. Empty until the job is complete.',
      }),
    ),
    download_expires_at: t.Optional(
      t.Union(
        [t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String({ maxLength: 0 })],
        {
          description:
            'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
        },
      ),
    ),
  }),
  getExportReporting_dataGet_datasetsHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  getExportReporting_dataGet_datasetsResponse200: t.Object({
    type: t.Optional(t.String({ example: 'list' })),
    data: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: 'conversation' })),
          name: t.Optional(t.String({ example: 'Conversation' })),
          description: t.Optional(
            t.String({ example: 'Conversation-level details: status, channel, assignee.' }),
          ),
          default_time_attribute_id: t.Optional(
            t.String({ example: 'conversation.conversation_created_at' }),
          ),
          attributes: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.String({
                    example: 'conversation_id',
                    description:
                      'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                  }),
                ),
                qualified_id: t.Optional(
                  t.String({
                    example: 'standard.conversation_id',
                    description:
                      'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                  }),
                ),
                name: t.Optional(t.String({ example: 'Conversation ID' })),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  createDataExportHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  getDataExportParams: t.Object({ job_identifier: t.String() }),
  getDataExportHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  cancelDataExportParams: t.Object({ job_identifier: t.String() }),
  cancelDataExportHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  exportWorkflowParams: t.Object({ id: t.String({ example: '12345' }) }),
  exportWorkflowHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
} as const

export type ExportModel = { [k in keyof typeof ExportModel]: UnwrapSchema<(typeof ExportModel)[k]> }
