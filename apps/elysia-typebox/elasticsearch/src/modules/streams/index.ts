import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesErrorCauseSchema,
  TypesErrorResponseBaseSchema,
  StreamsStatusStreamStatusSchema,
} from '../../components/schemas'
import { StreamsModel } from './model'

export const streams = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesErrorResponseBase: TypesErrorResponseBaseSchema,
    StreamsStatusStreamStatus: StreamsStatusStreamStatusSchema,
  })
  .post('/_streams/:name/_disable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StreamsModel.streamsLogsDisableParams,
    query: StreamsModel.streamsLogsDisableQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['streams'],
      summary: 'Disable a named stream',
      description:
        'Turn off the named stream feature for this cluster.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'streams-logs-disable',
    },
  })
  .post('/_streams/:name/_enable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StreamsModel.streamsLogsEnableParams,
    query: StreamsModel.streamsLogsEnableQuery,
    response: { 200: 'TypesAcknowledgedResponseBase', 409: 'TypesErrorResponseBase' },
    detail: {
      tags: ['streams'],
      summary: 'Enable a named stream',
      description:
        'Turn on the named stream feature for this cluster.\n\nNOTE: To protect existing data, this feature can be turned on only if the cluster does not have\nexisting indices or data streams that match the pattern `<name>|<name>.*` for the enabled stream\ntype name. If those indices or data streams exist, a `409 - Conflict` response and error is\nreturned.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'streams-logs-enable',
    },
  })
  .get('/_streams/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: StreamsModel.streamsStatusQuery,
    response: { 200: StreamsModel.streamsStatusResponse200 },
    detail: {
      tags: ['streams'],
      summary: 'Get the status of streams',
      description:
        'Get the current status for all types of streams.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'streams-status',
    },
  })
