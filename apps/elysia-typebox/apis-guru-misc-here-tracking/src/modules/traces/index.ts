import { Elysia, t } from 'elysia'
import { TracesModel } from './model'

export const traces = new Elysia()
  .get('/traces/v2/health', () => { throw new Error('Not implemented') }, {
    response: { 200: TracesModel.getTracesV2HealthResponse200, 500: t.Void() },
    detail: { tags: ['Traces'], summary: 'Gets service health', operationId: 'getTracesV2Health' },
  })
  .get('/traces/v2/version', () => { throw new Error('Not implemented') }, {
    response: { 200: TracesModel.getTracesV2VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Gets service version',
      operationId: 'getTracesV2Version',
    },
  })
  .get('/traces/v2/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TracesModel.getTracesV2ByTrackingIdParams,
    query: TracesModel.getTracesV2ByTrackingIdQuery,
    headers: TracesModel.getTracesV2ByTrackingIdHeaders,
    response: {
      200: TracesModel.getTracesV2ByTrackingIdResponse200,
      400: TracesModel.getTracesV2ByTrackingIdResponse400,
      401: TracesModel.getTracesV2ByTrackingIdResponse401,
      403: TracesModel.getTracesV2ByTrackingIdResponse403,
      404: TracesModel.getTracesV2ByTrackingIdResponse404,
    },
    detail: {
      tags: ['Traces'],
      summary: 'Gets traces within a specified time range',
      description:
        'Gets all traces of the device `trackingId` that were recorded within the specified time range. \nThe range is defined with `before` and `after` parameters.\nThe returned traces are sorted in descending order based on their timestamps.\n\nNOTE:\nBy default, the `after` parameter value is 0, and the `before` parameter is set to the current\nsystem time.\nAlways make sure to specify `before` and `after` parameters explicitly, as otherwise it may take \na very long time for the API call to complete.\n\nIf the `trackingId` is substituted with a valid `shipmentId`, the response\ncontains a composition of traces of each shipment segment. \nTraces are only fetched for those segments that are either in `ongoing` or `completed` state.\n\nThe `outliers` parameter can be used to select only traces that have\nbeen marked as outliers (if the parameter value is `true`), or only traces\nthat have not been marked as outliers (if the parameter value is `false`).\nIf the `outliers` parameter is not present, all the traces will be returned.\n\nThe `count` and `pageToken` parameters are used for pagination.\n',
      operationId: 'getTracesV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/traces/v2/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TracesModel.deleteTracesV2ByTrackingIdParams,
    query: TracesModel.deleteTracesV2ByTrackingIdQuery,
    headers: TracesModel.deleteTracesV2ByTrackingIdHeaders,
    response: {
      204: t.Void(),
      400: TracesModel.deleteTracesV2ByTrackingIdResponse400,
      401: TracesModel.deleteTracesV2ByTrackingIdResponse401,
      403: TracesModel.deleteTracesV2ByTrackingIdResponse403,
      404: TracesModel.deleteTracesV2ByTrackingIdResponse404,
    },
    detail: {
      tags: ['Traces'],
      summary: 'Deletes all the device traces and events',
      description:
        'Deletes all the device `trackingId` traces.\n\nThis will also trigger deletion of the entire event history of the device.\n',
      operationId: 'deleteTracesV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
