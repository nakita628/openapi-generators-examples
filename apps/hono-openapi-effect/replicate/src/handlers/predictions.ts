import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SchemasPredictionResponseSchema,
  SchemasVersionPredictionRequestSchema,
} from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    describeRoute({
      description:
        'Get a paginated list of all predictions created by the user or organization associated with the provided API token.\n\nThis will include predictions created from the API and the website. It will return 100 records per page.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/predictions\n```\n\nThe response will be a paginated JSON array of prediction objects, sorted with the most recent prediction first:\n\n```json\n{\n  "next": null,\n  "previous": null,\n  "results": [\n    {\n      "completed_at": "2023-09-08T16:19:34.791859Z",\n      "created_at": "2023-09-08T16:19:34.907244Z",\n      "data_removed": false,\n      "error": null,\n      "id": "gm3qorzdhgbfurvjtvhg6dckhu",\n      "input": {\n        "text": "Alice"\n      },\n      "metrics": {\n        "predict_time": 0.012683\n      },\n      "output": "hello Alice",\n      "started_at": "2023-09-08T16:19:34.779176Z",\n      "source": "api",\n      "status": "succeeded",\n      "urls": {\n        "web": "https://replicate.com/p/gm3qorzdhgbfurvjtvhg6dckhu",\n        "get": "https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu",\n        "cancel": "https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu/cancel"\n      },\n      "model": "replicate/hello-world",\n      "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n    }\n  ]\n}\n```\n\n`id` will be the unique ID of the prediction.\n\n`source` will indicate how the prediction was created. Possible values are `web` or `api`.\n\n`status` will be the status of the prediction. Refer to [get a single prediction](#predictions.get) for possible values.\n\n`urls` will be a convenience object that can be used to construct new API requests for the given prediction. If the requested model version supports streaming, this will have a `stream` entry with an HTTPS URL that you can use to construct an [`EventSource`](https://developer.mozilla.org/en-US/docs/Web/API/EventSource).\n\n`model` will be the model identifier string in the format of `{model_owner}/{model_name}`.\n\n`version` will be the unique ID of model version used to create the prediction.\n\n`data_removed` will be `true` if the input and output data has been deleted.\n',
      operationId: 'predictions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.optionalKey(Schema.Array(SchemasPredictionResponseSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List predictions',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-02-01T00:00:00Z'] }),
          ),
          source: Schema.optionalKey(Schema.Literal('web')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    describeRoute({
      description:
        'Create a prediction for the model version and inputs you provide.\n\nExample cURL request:\n\n```console\ncurl -s -X POST -H \'Prefer: wait\' \\\n  -d \'{"version": "replicate/hello-world:5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa", "input": {"text": "Alice"}}\' \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H \'Content-Type: application/json\' \\\n  https://api.replicate.com/v1/predictions\n```\n\nThe request will wait up to 60 seconds for the model to run. If this time is exceeded the prediction will be returned in a `"starting"` state and need to be retrieved using the `predictions.get` endpoint.\n\nFor a complete overview of the `predictions.create` API check out our documentation on [creating a prediction](https://replicate.com/docs/topics/predictions/create-a-prediction) which covers a variety of use cases.\n',
      operationId: 'predictions.create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasPredictionResponseSchema)),
            },
          },
          description:
            'Prediction has been created. If the `Prefer: wait` header is provided it will contain the final output.',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasPredictionResponseSchema)),
            },
          },
          description: 'Prediction has been created but does not yet have all outputs',
        },
      },
      summary: 'Create a prediction',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^wait(=([1-9]|[1-9][0-9]|60))?$/)).annotate({
              jsonSchemaExamples: ['wait=5'],
            }),
          ),
          'cancel-after': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5m'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SchemasVersionPredictionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictions/:prediction_id',
    describeRoute({
      description:
        'Get the current state of a prediction.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu\n```\n\nThe response will be the prediction object:\n\n```json\n{\n  "id": "gm3qorzdhgbfurvjtvhg6dckhu",\n  "model": "replicate/hello-world",\n  "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "input": {\n    "text": "Alice"\n  },\n  "logs": "",\n  "output": "hello Alice",\n  "error": null,\n  "status": "succeeded",\n  "created_at": "2023-09-08T16:19:34.765994Z",\n  "source": "api",\n  "data_removed": false,\n  "started_at": "2023-09-08T16:19:34.779176Z",\n  "completed_at": "2023-09-08T16:19:34.791859Z",\n  "metrics": {\n    "predict_time": 0.012683\n  },\n  "urls": {\n    "web": "https://replicate.com/p/gm3qorzdhgbfurvjtvhg6dckhu",\n    "get": "https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu",\n    "cancel": "https://api.replicate.com/v1/predictions/gm3qorzdhgbfurvjtvhg6dckhu/cancel"\n  }\n}\n```\n\n`source` will indicate how the prediction was created. Possible values are `web` or `api`.\n\n`status` will be one of:\n\n- `starting`: the prediction is starting up. If this status lasts longer than a few seconds, then it\'s typically because a new worker is being started to run the prediction.\n- `processing`: the `predict()` method of the model is currently running.\n- `succeeded`: the prediction completed successfully.\n- `failed`: the prediction encountered an error during processing.\n- `canceled`: the prediction was canceled by its creator.\n\nIn the case of success, `output` will be an object containing the output of the model. Any files will be represented as HTTPS URLs. You\'ll need to pass the `Authorization` header to request them.\n\nIn the case of failure, `error` will contain the error encountered during the prediction.\n\nTerminated predictions (with a status of `succeeded`, `failed`, or `canceled`) will include a `metrics` object with a `predict_time` property showing the amount of CPU or GPU time, in seconds, that the prediction used while running. It won\'t include time waiting for the prediction to start. The `metrics` object will also include a `total_time` property showing the total time, in seconds, that the prediction took to complete.\n\nAll input parameters, output values, and logs are automatically removed after an hour, by default, for predictions created through the API.\n\nYou must save a copy of any data or files in the output if you\'d like to continue using them. The `output` key will still be present, but it\'s value will be `null` after the output has been removed.\n\nOutput files are served by `replicate.delivery` and its subdomains. If you use an allow list of external domains for your assets, add `replicate.delivery` and `*.replicate.delivery` to it.\n',
      operationId: 'predictions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasPredictionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get a prediction',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ prediction_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions/:prediction_id/cancel',
    describeRoute({
      description:
        'Cancel a prediction that is currently running.\n\nExample cURL request that creates a prediction and then cancels it:\n\n```console\n# First, create a prediction\nPREDICTION_ID=$(curl -s -X POST \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "input": {\n      "prompt": "a video that may take a while to generate"\n    }\n  }\' \\\n  https://api.replicate.com/v1/models/minimax/video-01/predictions | jq -r \'.id\')\n\n# Echo the prediction ID\necho "Created prediction with ID: $PREDICTION_ID"\n\n# Cancel the prediction\ncurl -s -X POST \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/predictions/$PREDICTION_ID/cancel\n```\n',
      operationId: 'predictions.cancel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasPredictionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Cancel a prediction',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ prediction_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
