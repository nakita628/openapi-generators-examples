import { Elysia, t } from 'elysia'
import {
  TypesDateTimeSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesErrorResponseBaseSchema,
  TypesUnitMillisSchema,
  TypesVersionStringSchema,
  PrometheusTypesErrorBodySchema,
  PrometheusTypesErrorTypeSchema,
  PrometheusTypesQueryResultSchema,
  PrometheusMetadataMetricMetadataSchema,
  PrometheusQueryExemplarsExemplarSchema,
  PrometheusQueryExemplarsExemplarSeriesSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
  PrometheusStatusBuildinfoBuildInfoSchema,
} from '../../components/schemas'
import { PrometheusModel } from './model'

export const prometheus = new Elysia()
  .model({
    TypesDateTime: TypesDateTimeSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesErrorResponseBase: TypesErrorResponseBaseSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    TypesVersionString: TypesVersionStringSchema,
    PrometheusTypesErrorBody: PrometheusTypesErrorBodySchema,
    PrometheusTypesErrorType: PrometheusTypesErrorTypeSchema,
    PrometheusTypesQueryResult: PrometheusTypesQueryResultSchema,
    PrometheusMetadataMetricMetadata: PrometheusMetadataMetricMetadataSchema,
    PrometheusQueryExemplarsExemplar: PrometheusQueryExemplarsExemplarSchema,
    PrometheusQueryExemplarsExemplarSeries: PrometheusQueryExemplarsExemplarSeriesSchema,
    PrometheusRemoteWritePrometheusWriteMessage: PrometheusRemoteWritePrometheusWriteMessageSchema,
    PrometheusStatusBuildinfoBuildInfo: PrometheusStatusBuildinfoBuildInfoSchema,
  })
  .get('/_prometheus/api/v1/label/:name/values', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusLabelValuesParams,
    query: PrometheusModel.prometheusLabelValuesQuery,
    response: {
      200: PrometheusModel.prometheusLabelValuesResponse200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus label values',
      description:
        'Get the sorted deduplicated values of one label on the matching time series.\nLabel names can use the OpenMetrics `U__` encoding for characters that are not valid in Prometheus label names.\nAn unknown label returns an empty list.\nThe endpoint mirrors the Prometheus `/api/v1/label/{name}/values` endpoint.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-label-values',
    },
  })
  .get('/_prometheus/:index/api/v1/label/:name/values', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusLabelValues1Params,
    query: PrometheusModel.prometheusLabelValues1Query,
    response: {
      200: PrometheusModel.prometheusLabelValues1Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus label values',
      description:
        'Get the sorted deduplicated values of one label on the matching time series.\nLabel names can use the OpenMetrics `U__` encoding for characters that are not valid in Prometheus label names.\nAn unknown label returns an empty list.\nThe endpoint mirrors the Prometheus `/api/v1/label/{name}/values` endpoint.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-label-values-1',
    },
  })
  .get('/_prometheus/api/v1/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusLabelsQuery,
    response: {
      200: PrometheusModel.prometheusLabelsResponse200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus label names',
      description:
        'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-labels',
    },
  })
  .post('/_prometheus/api/v1/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusLabels1Query,
    response: {
      200: PrometheusModel.prometheusLabels1Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus label names',
      description:
        'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-labels-1',
    },
  })
  .get('/_prometheus/:index/api/v1/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusLabels2Params,
    query: PrometheusModel.prometheusLabels2Query,
    response: {
      200: PrometheusModel.prometheusLabels2Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus label names',
      description:
        'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-labels-2',
    },
  })
  .post('/_prometheus/:index/api/v1/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusLabels3Params,
    query: PrometheusModel.prometheusLabels3Query,
    response: {
      200: PrometheusModel.prometheusLabels3Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus label names',
      description:
        'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-labels-3',
    },
  })
  .get('/_prometheus/api/v1/metadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusMetadataQuery,
    response: {
      200: PrometheusModel.prometheusMetadataResponse200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus metric metadata',
      description:
        'Get the type and unit of the metrics in time series data streams, over a fixed 24-hour lookback.\nThe `help` field is always an empty string.\nThe endpoint mirrors the Prometheus `/api/v1/metadata` endpoint, without `match[]`, `start` and `end`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-metadata',
    },
  })
  .get('/_prometheus/:index/api/v1/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusMetadata1Params,
    query: PrometheusModel.prometheusMetadata1Query,
    response: {
      200: PrometheusModel.prometheusMetadata1Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus metric metadata',
      description:
        'Get the type and unit of the metrics in time series data streams, over a fixed 24-hour lookback.\nThe `help` field is always an empty string.\nThe endpoint mirrors the Prometheus `/api/v1/metadata` endpoint, without `match[]`, `start` and `end`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-metadata-1',
    },
  })
  .get('/_prometheus/api/v1/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusQueryQuery,
    response: {
      200: PrometheusModel.prometheusQueryResponse200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Run a PromQL instant query',
      description:
        'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query',
    },
  })
  .post('/_prometheus/api/v1/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusQuery1Query,
    response: {
      200: PrometheusModel.prometheusQuery1Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Run a PromQL instant query',
      description:
        'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-1',
    },
  })
  .get('/_prometheus/:index/api/v1/query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusQuery2Params,
    query: PrometheusModel.prometheusQuery2Query,
    response: {
      200: PrometheusModel.prometheusQuery2Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Run a PromQL instant query',
      description:
        'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-2',
    },
  })
  .post('/_prometheus/:index/api/v1/query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusQuery3Params,
    query: PrometheusModel.prometheusQuery3Query,
    response: {
      200: PrometheusModel.prometheusQuery3Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Run a PromQL instant query',
      description:
        'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-3',
    },
  })
  .get('/_prometheus/api/v1/query_exemplars', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusQueryExemplarsQuery,
    response: {
      200: PrometheusModel.prometheusQueryExemplarsResponse200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Query Prometheus exemplars',
      description:
        'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-exemplars',
    },
  })
  .post('/_prometheus/api/v1/query_exemplars', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusQueryExemplars1Query,
    response: {
      200: PrometheusModel.prometheusQueryExemplars1Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Query Prometheus exemplars',
      description:
        'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-exemplars-1',
    },
  })
  .get('/_prometheus/:index/api/v1/query_exemplars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusQueryExemplars2Params,
    query: PrometheusModel.prometheusQueryExemplars2Query,
    response: {
      200: PrometheusModel.prometheusQueryExemplars2Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Query Prometheus exemplars',
      description:
        'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-exemplars-2',
    },
  })
  .post('/_prometheus/:index/api/v1/query_exemplars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusQueryExemplars3Params,
    query: PrometheusModel.prometheusQueryExemplars3Query,
    response: {
      200: PrometheusModel.prometheusQueryExemplars3Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Query Prometheus exemplars',
      description:
        'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-exemplars-3',
    },
  })
  .get('/_prometheus/api/v1/query_range', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusQueryRangeQuery,
    response: {
      200: PrometheusModel.prometheusQueryRangeResponse200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Run a PromQL range query',
      description:
        'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-range',
    },
  })
  .post('/_prometheus/api/v1/query_range', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusQueryRange1Query,
    response: {
      200: PrometheusModel.prometheusQueryRange1Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Run a PromQL range query',
      description:
        'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-range-1',
    },
  })
  .get('/_prometheus/:index/api/v1/query_range', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusQueryRange2Params,
    query: PrometheusModel.prometheusQueryRange2Query,
    response: {
      200: PrometheusModel.prometheusQueryRange2Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Run a PromQL range query',
      description:
        'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-range-2',
    },
  })
  .post('/_prometheus/:index/api/v1/query_range', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusQueryRange3Params,
    query: PrometheusModel.prometheusQueryRange3Query,
    response: {
      200: PrometheusModel.prometheusQueryRange3Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
      503: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Run a PromQL range query',
      description:
        'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-range-3',
    },
  })
  .post('/_prometheus/api/v1/write', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrometheusRemoteWritePrometheusWriteMessage',
    response: { 200: t.Void() },
    detail: {
      tags: ['prometheus'],
      summary: 'Ingest Prometheus remote write data',
      description:
        'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
      operationId: 'prometheus-remote-write',
    },
  })
  .post('/_prometheus/metrics/:dataset/api/v1/write', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusRemoteWrite1Params,
    body: 'PrometheusRemoteWritePrometheusWriteMessage',
    response: { 200: t.Void() },
    detail: {
      tags: ['prometheus'],
      summary: 'Ingest Prometheus remote write data',
      description:
        'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
      operationId: 'prometheus-remote-write-1',
    },
  })
  .post('/_prometheus/metrics/:dataset/:namespace/api/v1/write', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusRemoteWrite2Params,
    body: 'PrometheusRemoteWritePrometheusWriteMessage',
    response: { 200: t.Void() },
    detail: {
      tags: ['prometheus'],
      summary: 'Ingest Prometheus remote write data',
      description:
        'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
      operationId: 'prometheus-remote-write-2',
    },
  })
  .get('/_prometheus/api/v1/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusSeriesQuery,
    response: {
      200: PrometheusModel.prometheusSeriesResponse200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Find Prometheus series',
      description:
        'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-series',
    },
  })
  .post('/_prometheus/api/v1/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrometheusModel.prometheusSeries1Query,
    response: {
      200: PrometheusModel.prometheusSeries1Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Find Prometheus series',
      description:
        'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-series-1',
    },
  })
  .get('/_prometheus/:index/api/v1/series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusSeries2Params,
    query: PrometheusModel.prometheusSeries2Query,
    response: {
      200: PrometheusModel.prometheusSeries2Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Find Prometheus series',
      description:
        'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-series-2',
    },
  })
  .post('/_prometheus/:index/api/v1/series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusSeries3Params,
    query: PrometheusModel.prometheusSeries3Query,
    response: {
      200: PrometheusModel.prometheusSeries3Response200,
      400: 'PrometheusTypesErrorBody',
      403: 'PrometheusTypesErrorBody',
      406: 'TypesErrorResponseBase',
      500: 'PrometheusTypesErrorBody',
    },
    detail: {
      tags: ['prometheus'],
      summary: 'Find Prometheus series',
      description:
        'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-series-3',
    },
  })
  .get('/_prometheus/api/v1/status/buildinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: PrometheusModel.prometheusStatusBuildinfoResponse200 },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus build information',
      description:
        'Get Elasticsearch build information in the format of the Prometheus `/api/v1/status/buildinfo` endpoint.\nPrometheus-compatible clients, such as Grafana, call this endpoint to identify the backend and the features it supports.',
      operationId: 'prometheus-status-buildinfo',
    },
  })
  .get('/_prometheus/:index/api/v1/status/buildinfo', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrometheusModel.prometheusStatusBuildinfo1Params,
    response: { 200: PrometheusModel.prometheusStatusBuildinfo1Response200 },
    detail: {
      tags: ['prometheus'],
      summary: 'Get Prometheus build information',
      description:
        'Get Elasticsearch build information in the format of the Prometheus `/api/v1/status/buildinfo` endpoint.\nPrometheus-compatible clients, such as Grafana, call this endpoint to identify the backend and the features it supports.',
      operationId: 'prometheus-status-buildinfo-1',
    },
  })
