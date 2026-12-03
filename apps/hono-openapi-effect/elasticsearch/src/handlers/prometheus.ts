import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIndexNameSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
  PrometheusLabelValues200Response,
  PrometheusLabelValues400Response,
  PrometheusLabelValues403Response,
  PrometheusLabelValues500Response,
  PrometheusLabels200Response,
  PrometheusLabels400Response,
  PrometheusLabels403Response,
  PrometheusLabels406Response,
  PrometheusLabels500Response,
  PrometheusMetadata200Response,
  PrometheusMetadata400Response,
  PrometheusMetadata403Response,
  PrometheusMetadata500Response,
  PrometheusQuery200Response,
  PrometheusQuery400Response,
  PrometheusQuery403Response,
  PrometheusQuery406Response,
  PrometheusQuery500Response,
  PrometheusQuery503Response,
  PrometheusQueryExemplars200Response,
  PrometheusQueryExemplars400Response,
  PrometheusQueryExemplars403Response,
  PrometheusQueryExemplars406Response,
  PrometheusQueryExemplars500Response,
  PrometheusQueryExemplars503Response,
  PrometheusQueryRange200Response,
  PrometheusQueryRange400Response,
  PrometheusQueryRange403Response,
  PrometheusQueryRange406Response,
  PrometheusQueryRange500Response,
  PrometheusQueryRange503Response,
  PrometheusRemoteWrite200Response,
  PrometheusSeries200Response,
  PrometheusSeries400Response,
  PrometheusSeries403Response,
  PrometheusSeries406Response,
  PrometheusSeries500Response,
  PrometheusStatusBuildinfo200Response,
} from '../components'

export const prometheusHandler = new Hono()
  .get(
    '/_prometheus/api/v1/label/:name/values',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus label values',
      description:
        'Get the sorted deduplicated values of one label on the matching time series.\nLabel names can use the OpenMetrics `U__` encoding for characters that are not valid in Prometheus label names.\nAn unknown label returns an empty list.\nThe endpoint mirrors the Prometheus `/api/v1/label/{name}/values` endpoint.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-label-values',
      responses: {
        '200': PrometheusLabelValues200Response,
        '400': PrometheusLabelValues400Response,
        '403': PrometheusLabelValues403Response,
        '500': PrometheusLabelValues500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/label/:name/values',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus label values',
      description:
        'Get the sorted deduplicated values of one label on the matching time series.\nLabel names can use the OpenMetrics `U__` encoding for characters that are not valid in Prometheus label names.\nAn unknown label returns an empty list.\nThe endpoint mirrors the Prometheus `/api/v1/label/{name}/values` endpoint.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-label-values-1',
      responses: {
        '200': PrometheusLabelValues200Response,
        '400': PrometheusLabelValues400Response,
        '403': PrometheusLabelValues403Response,
        '500': PrometheusLabelValues500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: TypesIndexNameSchema, name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/labels',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus label names',
      description:
        'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-labels',
      responses: {
        '200': PrometheusLabels200Response,
        '400': PrometheusLabels400Response,
        '403': PrometheusLabels403Response,
        '406': PrometheusLabels406Response,
        '500': PrometheusLabels500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/labels',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus label names',
      description:
        'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-labels-1',
      responses: {
        '200': PrometheusLabels200Response,
        '400': PrometheusLabels400Response,
        '403': PrometheusLabels403Response,
        '406': PrometheusLabels406Response,
        '500': PrometheusLabels500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/labels',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus label names',
      description:
        'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-labels-2',
      responses: {
        '200': PrometheusLabels200Response,
        '400': PrometheusLabels400Response,
        '403': PrometheusLabels403Response,
        '406': PrometheusLabels406Response,
        '500': PrometheusLabels500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/labels',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus label names',
      description:
        'Get the sorted names of the labels present on the matching time series.\nThe endpoint mirrors the Prometheus `/api/v1/labels` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-labels-3',
      responses: {
        '200': PrometheusLabels200Response,
        '400': PrometheusLabels400Response,
        '403': PrometheusLabels403Response,
        '406': PrometheusLabels406Response,
        '500': PrometheusLabels500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/metadata',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus metric metadata',
      description:
        'Get the type and unit of the metrics in time series data streams, over a fixed 24-hour lookback.\nThe `help` field is always an empty string.\nThe endpoint mirrors the Prometheus `/api/v1/metadata` endpoint, without `match[]`, `start` and `end`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-metadata',
      responses: {
        '200': PrometheusMetadata200Response,
        '400': PrometheusMetadata400Response,
        '403': PrometheusMetadata403Response,
        '500': PrometheusMetadata500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit_per_metric: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/metadata',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus metric metadata',
      description:
        'Get the type and unit of the metrics in time series data streams, over a fixed 24-hour lookback.\nThe `help` field is always an empty string.\nThe endpoint mirrors the Prometheus `/api/v1/metadata` endpoint, without `match[]`, `start` and `end`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-metadata-1',
      responses: {
        '200': PrometheusMetadata200Response,
        '400': PrometheusMetadata400Response,
        '403': PrometheusMetadata403Response,
        '500': PrometheusMetadata500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit_per_metric: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Run a PromQL instant query',
      description:
        'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query',
      responses: {
        '200': PrometheusQuery200Response,
        '400': PrometheusQuery400Response,
        '403': PrometheusQuery403Response,
        '406': PrometheusQuery406Response,
        '500': PrometheusQuery500Response,
        '503': PrometheusQuery503Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          time: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Run a PromQL instant query',
      description:
        'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-1',
      responses: {
        '200': PrometheusQuery200Response,
        '400': PrometheusQuery400Response,
        '403': PrometheusQuery403Response,
        '406': PrometheusQuery406Response,
        '500': PrometheusQuery500Response,
        '503': PrometheusQuery503Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          time: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Run a PromQL instant query',
      description:
        'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-2',
      responses: {
        '200': PrometheusQuery200Response,
        '400': PrometheusQuery400Response,
        '403': PrometheusQuery403Response,
        '406': PrometheusQuery406Response,
        '500': PrometheusQuery500Response,
        '503': PrometheusQuery503Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          time: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Run a PromQL instant query',
      description:
        'Evaluate a PromQL expression at a single instant and return vector data.\nThe endpoint mirrors the Prometheus `/api/v1/query` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-3',
      responses: {
        '200': PrometheusQuery200Response,
        '400': PrometheusQuery400Response,
        '403': PrometheusQuery403Response,
        '406': PrometheusQuery406Response,
        '500': PrometheusQuery500Response,
        '503': PrometheusQuery503Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          time: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_exemplars',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Query Prometheus exemplars',
      description:
        'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-exemplars',
      responses: {
        '200': PrometheusQueryExemplars200Response,
        '400': PrometheusQueryExemplars400Response,
        '403': PrometheusQueryExemplars403Response,
        '406': PrometheusQueryExemplars406Response,
        '500': PrometheusQueryExemplars500Response,
        '503': PrometheusQueryExemplars503Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_exemplars',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Query Prometheus exemplars',
      description:
        'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-exemplars-1',
      responses: {
        '200': PrometheusQueryExemplars200Response,
        '400': PrometheusQueryExemplars400Response,
        '403': PrometheusQueryExemplars403Response,
        '406': PrometheusQueryExemplars406Response,
        '500': PrometheusQueryExemplars500Response,
        '503': PrometheusQueryExemplars503Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_exemplars',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Query Prometheus exemplars',
      description:
        'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-exemplars-2',
      responses: {
        '200': PrometheusQueryExemplars200Response,
        '400': PrometheusQueryExemplars400Response,
        '403': PrometheusQueryExemplars403Response,
        '406': PrometheusQueryExemplars406Response,
        '500': PrometheusQueryExemplars500Response,
        '503': PrometheusQueryExemplars503Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_exemplars',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Query Prometheus exemplars',
      description:
        'Get the exemplars of the series selected by a PromQL expression over a time range.\nThe endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.\n\nGET requests send parameters in the query string.\nPOST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-exemplars-3',
      responses: {
        '200': PrometheusQueryExemplars200Response,
        '400': PrometheusQueryExemplars400Response,
        '403': PrometheusQueryExemplars403Response,
        '406': PrometheusQueryExemplars406Response,
        '500': PrometheusQueryExemplars500Response,
        '503': PrometheusQueryExemplars503Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_range',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Run a PromQL range query',
      description:
        'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-range',
      responses: {
        '200': PrometheusQueryRange200Response,
        '400': PrometheusQueryRange400Response,
        '403': PrometheusQueryRange403Response,
        '406': PrometheusQueryRange406Response,
        '500': PrometheusQueryRange500Response,
        '503': PrometheusQueryRange503Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          step: Schema.String,
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_range',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Run a PromQL range query',
      description:
        'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-range-1',
      responses: {
        '200': PrometheusQueryRange200Response,
        '400': PrometheusQueryRange400Response,
        '403': PrometheusQueryRange403Response,
        '406': PrometheusQueryRange406Response,
        '500': PrometheusQueryRange500Response,
        '503': PrometheusQueryRange503Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          step: Schema.String,
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_range',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Run a PromQL range query',
      description:
        'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-range-2',
      responses: {
        '200': PrometheusQueryRange200Response,
        '400': PrometheusQueryRange400Response,
        '403': PrometheusQueryRange403Response,
        '406': PrometheusQueryRange406Response,
        '500': PrometheusQueryRange500Response,
        '503': PrometheusQueryRange503Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          step: Schema.String,
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_range',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Run a PromQL range query',
      description:
        'Evaluate a PromQL expression over a time range and return matrix data.\nThe endpoint mirrors the Prometheus `/api/v1/query_range` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-query-range-3',
      responses: {
        '200': PrometheusQueryRange200Response,
        '400': PrometheusQueryRange400Response,
        '403': PrometheusQueryRange403Response,
        '406': PrometheusQueryRange406Response,
        '500': PrometheusQueryRange500Response,
        '503': PrometheusQueryRange503Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String,
          end: Schema.String,
          step: Schema.String,
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2m'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/write',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Ingest Prometheus remote write data',
      description:
        'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
      operationId: 'prometheus-remote-write',
      responses: { '200': PrometheusRemoteWrite200Response },
    }),
    validator('json', Schema.toStandardSchemaV1(PrometheusRemoteWritePrometheusWriteMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/metrics/:dataset/api/v1/write',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Ingest Prometheus remote write data',
      description:
        'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
      operationId: 'prometheus-remote-write-1',
      responses: { '200': PrometheusRemoteWrite200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('generic'))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PrometheusRemoteWritePrometheusWriteMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/metrics/:dataset/:namespace/api/v1/write',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Ingest Prometheus remote write data',
      description:
        'Index Prometheus time series into metrics data streams.\nThe request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).\nA message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.\nSamples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.\nIn 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.\nThe `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`auto_configure`\n',
      operationId: 'prometheus-remote-write-2',
      responses: { '200': PrometheusRemoteWrite200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('generic'))),
          namespace: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PrometheusRemoteWritePrometheusWriteMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/series',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Find Prometheus series',
      description:
        'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-series',
      responses: {
        '200': PrometheusSeries200Response,
        '400': PrometheusSeries400Response,
        '403': PrometheusSeries403Response,
        '406': PrometheusSeries406Response,
        '500': PrometheusSeries500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/series',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Find Prometheus series',
      description:
        'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-series-1',
      responses: {
        '200': PrometheusSeries200Response,
        '400': PrometheusSeries400Response,
        '403': PrometheusSeries403Response,
        '406': PrometheusSeries406Response,
        '500': PrometheusSeries500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/series',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Find Prometheus series',
      description:
        'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-series-2',
      responses: {
        '200': PrometheusSeries200Response,
        '400': PrometheusSeries400Response,
        '403': PrometheusSeries403Response,
        '406': PrometheusSeries406Response,
        '500': PrometheusSeries500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/series',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Find Prometheus series',
      description:
        'Get the time series that match the given selectors.\nThe endpoint mirrors the Prometheus `/api/v1/series` endpoint.\n\nGET requests send parameters in the query string.\nOn Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.\nForm-encoded POST requests are accepted only on authenticated TLS connections.\nIf you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'prometheus-series-3',
      responses: {
        '200': PrometheusSeries200Response,
        '400': PrometheusSeries400Response,
        '403': PrometheusSeries403Response,
        '406': PrometheusSeries406Response,
        '500': PrometheusSeries500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/status/buildinfo',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus build information',
      description:
        'Get Elasticsearch build information in the format of the Prometheus `/api/v1/status/buildinfo` endpoint.\nPrometheus-compatible clients, such as Grafana, call this endpoint to identify the backend and the features it supports.',
      operationId: 'prometheus-status-buildinfo',
      responses: { '200': PrometheusStatusBuildinfo200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/status/buildinfo',
    describeRoute({
      tags: ['prometheus'],
      summary: 'Get Prometheus build information',
      description:
        'Get Elasticsearch build information in the format of the Prometheus `/api/v1/status/buildinfo` endpoint.\nPrometheus-compatible clients, such as Grafana, call this endpoint to identify the backend and the features it supports.',
      operationId: 'prometheus-status-buildinfo-1',
      responses: { '200': PrometheusStatusBuildinfo200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
