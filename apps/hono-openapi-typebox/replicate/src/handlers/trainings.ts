import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SchemasTrainingResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const trainingsHandler = new Hono()
  .get(
    '/trainings',
    describeRoute({
      description:
        'Get a paginated list of all trainings created by the user or organization associated with the provided API token.\n\nThis will include trainings created from the API and the website. It will return 100 records per page.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/trainings\n```\n\nThe response will be a paginated JSON array of training objects, sorted with the most recent training first:\n\n```json\n{\n  "next": null,\n  "previous": null,\n  "results": [\n    {\n      "completed_at": "2023-09-08T16:41:19.826523Z",\n      "created_at": "2023-09-08T16:32:57.018467Z",\n      "error": null,\n      "id": "zz4ibbonubfz7carwiefibzgga",\n      "input": {\n        "input_images": "https://example.com/my-input-images.zip"\n      },\n      "metrics": {\n        "predict_time": 502.713876\n      },\n      "output": {\n        "version": "...",\n        "weights": "..."\n      },\n      "started_at": "2023-09-08T16:32:57.112647Z",\n      "source": "api",\n      "status": "succeeded",\n      "urls": {\n        "web": "https://replicate.com/p/zz4ibbonubfz7carwiefibzgga",\n        "get": "https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga",\n        "cancel": "https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga/cancel"\n      },\n      "model": "stability-ai/sdxl",\n      "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    }\n  ]\n}\n```\n\n`id` will be the unique ID of the training.\n\n`source` will indicate how the training was created. Possible values are `web` or `api`.\n\n`status` will be the status of the training. Refer to [get a single training](#trainings.get) for possible values.\n\n`urls` will be a convenience object that can be used to construct new API requests for the given training.\n\n`version` will be the unique ID of model version used to create the training.\n',
      operationId: 'trainings.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'URL to the next page of results' }),
                        Type.Null(),
                      ]),
                    ),
                    previous: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'URL to the previous page of results' }),
                        Type.Null(),
                      ]),
                    ),
                    results: Type.Optional(Type.Array(SchemasTrainingResponseSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List trainings',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trainings/:training_id',
    describeRoute({
      description:
        'Get the current state of a training.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga\n```\n\nThe response will be the training object:\n\n```json\n{\n  "completed_at": "2023-09-08T16:41:19.826523Z",\n  "created_at": "2023-09-08T16:32:57.018467Z",\n  "error": null,\n  "id": "zz4ibbonubfz7carwiefibzgga",\n  "input": {\n    "input_images": "https://example.com/my-input-images.zip"\n  },\n  "logs": "...",\n  "metrics": {\n    "predict_time": 502.713876\n  },\n  "output": {\n    "version": "...",\n    "weights": "..."\n  },\n  "started_at": "2023-09-08T16:32:57.112647Z",\n  "status": "succeeded",\n  "urls": {\n    "web": "https://replicate.com/p/zz4ibbonubfz7carwiefibzgga",\n    "get": "https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga",\n    "cancel": "https://api.replicate.com/v1/trainings/zz4ibbonubfz7carwiefibzgga/cancel"\n  },\n  "model": "stability-ai/sdxl",\n  "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n}\n```\n\n`status` will be one of:\n\n- `starting`: the training is starting up. If this status lasts longer than a few seconds, then it\'s typically because a new worker is being started to run the training.\n- `processing`: the `train()` method of the model is currently running.\n- `succeeded`: the training completed successfully.\n- `failed`: the training encountered an error during processing.\n- `canceled`: the training was canceled by its creator.\n\nIn the case of success, `output` will be an object containing the output of the model. Any files will be represented as HTTPS URLs. You\'ll need to pass the `Authorization` header to request them.\n\nIn the case of failure, `error` will contain the error encountered during the training.\n\nTerminated trainings (with a status of `succeeded`, `failed`, or `canceled`) will include a `metrics` object with a `predict_time` property showing the amount of CPU or GPU time, in seconds, that the training used while running. It won\'t include time waiting for the training to start. The `metrics` object will also include a `total_time` property showing the total time, in seconds, that the training took to complete.\n',
      operationId: 'trainings.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SchemasTrainingResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get a training',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ training_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/trainings/:training_id/cancel',
    describeRoute({
      operationId: 'trainings.cancel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SchemasTrainingResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Cancel a training',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ training_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
