import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const SchemasCollectionListItemSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'A description of the collection' }),
  name: Schema.String.annotate({ description: 'The name of the collection' }),
  slug: Schema.String.annotate({
    description: 'The slug of the collection (lowercase with dashes)',
  }),
}).annotate({ identifier: 'schemas_collection_list_item' })

export type SchemasCollectionListItem = Schema.Schema.Type<typeof SchemasCollectionListItemSchema>

export const SchemasModelResponseSchema = Schema.Struct({
  cover_image_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: "A URL for the model's cover image",
    }),
  ),
  default_example: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: "The model's default example prediction",
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the model' }),
  ),
  github_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: "A URL for the model's source code on GitHub",
    }),
  ),
  is_official: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean indicating whether the model is officially maintained by Replicate. Official models are always on, have stable API interfaces, and predictable pricing.',
    }),
  ),
  latest_version: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: "The model's latest version" }),
  ),
  license_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: "A URL for the model's license",
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the model' })),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user or organization that owns the model',
    }),
  ),
  paper_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: "A URL for the model's paper",
    }),
  ),
  run_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of times the model has been run',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the model on Replicate',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['public', 'private']).annotate({
      description: 'Whether the model is public or private',
    }),
  ),
}).annotate({ identifier: 'schemas_model_response' })

export type SchemasModelResponse = Schema.Schema.Type<typeof SchemasModelResponseSchema>

export const SchemasCollectionResponseSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'A description of the collection' }),
  full_description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The full description of the collection in markdown format',
    }),
  ),
  models: Schema.Array(SchemasModelResponseSchema).annotate({
    description: 'The models in this collection',
  }),
  name: Schema.String.annotate({ description: 'The name of the collection' }),
  slug: Schema.String.annotate({
    description: 'The slug of the collection (lowercase with dashes)',
  }),
}).annotate({ identifier: 'schemas_collection_response' })

export type SchemasCollectionResponse = Schema.Schema.Type<typeof SchemasCollectionResponseSchema>

export const SchemasDeploymentResponseSchema = Schema.Struct({
  current_release: Schema.optionalKey(
    Schema.Struct({
      configuration: Schema.optionalKey(
        Schema.Struct({
          hardware: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The SKU for the hardware used to run the model.',
            }),
          ),
          max_instances: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The maximum number of instances for scaling.',
            }),
          ),
          min_instances: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The minimum number of instances for scaling.',
            }),
          ),
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The time the release was created.' }),
      ),
      created_by: Schema.optionalKey(
        Schema.Struct({
          avatar_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The avatar URL for the account that created the release.',
            }),
          ),
          github_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The GitHub URL of the account that created the release.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the account that created the release.',
            }),
          ),
          type: Schema.Literals(['organization', 'user']).annotate({
            description: 'The account type of the creator. Can be a user or an organization.',
          }),
          username: Schema.String.annotate({
            description: 'The username of the account that created the release.',
          }),
        }),
      ),
      model: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The model identifier string in the format of `{model_owner}/{model_name}`.',
        }),
      ),
      number: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The release number.' }),
      ),
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the model version used in the release.' }),
      ),
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the deployment.' })),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'The owner of the deployment.' }),
  ),
}).annotate({ identifier: 'schemas_deployment_response' })

export type SchemasDeploymentResponse = Schema.Schema.Type<typeof SchemasDeploymentResponseSchema>

export const SchemasFileResponseSchema = Schema.Struct({
  checksums: Schema.Struct({
    sha256: Schema.optionalKey(
      Schema.String.annotate({
        description: 'SHA256 checksum of the file',
        jsonSchemaExamples: ['f047f8e745f9996c6e386064e06cb2007b8e6bc0a968a334fc0d2b2d64012066'],
      }),
    ),
  }).annotate({
    description: 'A dictionary of checksums for the file keyed by the algorithm name',
  }),
  content_type: Schema.String.annotate({
    description: 'The content / MIME type of the file',
    jsonSchemaExamples: ['application/zip'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the file was created',
    jsonSchemaExamples: ['2024-02-21T12:54:18.578761Z'],
  }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the file expires',
    jsonSchemaExamples: ['2024-02-21T13:54:18.578761Z'],
  }),
  id: Schema.String.annotate({
    description: 'A unique, randomly-generated identifier for the file resource',
    jsonSchemaExamples: ['cneqzikepnug6xezperrr4z55o'],
  }),
  metadata: Schema.Struct({}).annotate({
    description: 'Metadata provided by user when the file was created',
    jsonSchemaExamples: [{ customer_reference_id: 123 }],
  }),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The length of the file in bytes',
    jsonSchemaExamples: [69420],
  }),
  urls: Schema.Struct({
    get: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A URL to the file resource',
        jsonSchemaExamples: ['https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o'],
      }),
    ),
  }).annotate({ description: 'A dictionary of URLs associated with the file resource' }),
})
  .annotate({ description: 'A file resource' })
  .annotate({ identifier: 'schemas_file_response' })

export type SchemasFileResponse = Schema.Schema.Type<typeof SchemasFileResponseSchema>

export const SchemasPageResponseSchema = Schema.Struct({
  href: Schema.String.annotate({ description: 'URL path to the page' }),
  name: Schema.String.annotate({ description: 'Title of the page' }),
}).annotate({ identifier: 'schemas_page_response' })

export type SchemasPageResponse = Schema.Schema.Type<typeof SchemasPageResponseSchema>

export const SchemasPaginatedCollectionResponseSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to the next page of collection objects, if any',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to the previous page of collection objects, if any',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(SchemasCollectionListItemSchema).annotate({
      description: 'An array of collection objects',
    }),
  ),
}).annotate({ identifier: 'schemas_paginated_collection_response' })

export type SchemasPaginatedCollectionResponse = Schema.Schema.Type<
  typeof SchemasPaginatedCollectionResponseSchema
>

export const SchemasPaginatedModelResponseSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to the next page of model objects, if any',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to the previous page of model objects, if any',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(SchemasModelResponseSchema).annotate({ description: 'An array of model objects' }),
  ),
}).annotate({ identifier: 'schemas_paginated_model_response' })

export type SchemasPaginatedModelResponse = Schema.Schema.Type<
  typeof SchemasPaginatedModelResponseSchema
>

export const SchemasPredictionResponseSchema = Schema.Struct({
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time that the model completed the prediction and all outputs were uploaded',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time that the prediction was created' }),
  data_removed: Schema.Boolean.annotate({
    description: 'Whether the prediction output has been deleted',
  }),
  deadline: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The absolute time at which the prediction will be automatically canceled if it has not completed',
    }),
  ),
  deployment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the deployment that created the prediction',
    }),
  ),
  error: Schema.NullOr(Schema.String).annotate({
    description: 'An error string if the model status is `"failed"`',
  }),
  id: Schema.String,
  input: Schema.Unknown.annotate({ description: 'The prediction input' }),
  logs: Schema.optionalKey(
    Schema.String.annotate({ description: 'The log output from the model' }),
  ),
  metrics: Schema.optionalKey(
    Schema.Struct({
      total_time: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The total time, in seconds, that the prediction took to complete',
        }),
      ),
    }).annotate({ description: 'Additional metrics associated with the prediction' }),
  ),
  model: Schema.String.annotate({
    description: 'The name of the model that created the prediction',
  }),
  output: Schema.Unknown.annotate({
    description:
      'The prediction output, which can be any JSON-serializable value, depending on the model',
  }),
  source: Schema.optionalKey(
    Schema.Literals(['web', 'api']).annotate({
      description: 'Indicates how the prediction was created',
    }),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time that the model began the prediction' }),
  ),
  status: Schema.Literals([
    'starting',
    'processing',
    'succeeded',
    'failed',
    'canceled',
    'aborted',
  ]).annotate({
    description:
      'The prediction status. `canceled` means the prediction was canceled (either by the user or because it reached its deadline while running). `aborted` means the prediction was terminated before it started running (for example, when a deadline is reached before the prediction starts).\n',
  }),
  urls: Schema.Struct({
    cancel: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Cancel the prediction via API',
    }),
    get: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Retrieve the latest state of the prediction via API',
    }),
    stream: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'An event source to stream the output of the prediction via API',
      }),
    ),
    web: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'View the prediction in a browser',
    }),
  }).annotate({ description: 'URLs for working with the prediction' }),
  version: Schema.Union([
    Schema.String.annotate({
      description: 'The ID of the model version that created the prediction',
    }),
    Schema.Literal('hidden').annotate({
      description: 'The model does not support versions, used by official models.',
    }),
  ]),
}).annotate({ identifier: 'schemas_prediction_response' })

export type SchemasPredictionResponse = Schema.Schema.Type<typeof SchemasPredictionResponseSchema>

export const SchemasPaginatedPredictionResponseSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to the next page of prediction objects, if any',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to the previous page of prediction objects, if any',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(SchemasPredictionResponseSchema).annotate({
      description: 'An array of prediction objects',
    }),
  ),
}).annotate({ identifier: 'schemas_paginated_prediction_response' })

export type SchemasPaginatedPredictionResponse = Schema.Schema.Type<
  typeof SchemasPaginatedPredictionResponseSchema
>

export const SchemasVersionResponseSchema = Schema.Struct({
  cog_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of Cog used to create this version',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the version was created' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the version' })),
  openapi_schema: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: "The OpenAPI schema for the model's inputs and outputs",
    }),
  ),
}).annotate({ identifier: 'schemas_version_response' })

export type SchemasVersionResponse = Schema.Schema.Type<typeof SchemasVersionResponseSchema>

export const SchemasPaginatedVersionResponseSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to the next page of version objects, if any',
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL pointing to the previous page of version objects, if any',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(SchemasVersionResponseSchema).annotate({
      description: 'An array of version objects',
    }),
  ),
}).annotate({ identifier: 'schemas_paginated_version_response' })

export type SchemasPaginatedVersionResponse = Schema.Schema.Type<
  typeof SchemasPaginatedVersionResponseSchema
>

export const SchemasPredictionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    input: Schema.Struct({}).annotate({
      description:
        "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
      jsonSchemaExamples: [
        { prompt: 'Tell me a joke', system_prompt: 'You are a helpful assistant' },
      ],
    }),
    stream: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      }),
    ),
    webhook: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
        jsonSchemaExamples: ['https://example.com/my-webhook-handler'],
      }),
    ),
    webhook_events_filter: Schema.optionalKey(
      Schema.Array(Schema.Literals(['start', 'output', 'logs', 'completed'])).annotate({
        description:
          'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
        jsonSchemaExamples: [['start', 'completed']],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['input', 'stream', 'webhook', 'webhook_events_filter'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'schemas_prediction_request' })

export type SchemasPredictionRequest = Schema.Schema.Type<typeof SchemasPredictionRequestSchema>

export const SchemasSearchCollectionResponseSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'A description of the collection' }),
  models: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.String.annotate({ description: 'Model name in owner/name format' })),
    ).annotate({ description: 'Array of model names in the collection' }),
  ),
  name: Schema.String.annotate({ description: 'The name of the collection' }),
  slug: Schema.String.annotate({
    description: 'The slug of the collection (lowercase with dashes)',
  }),
}).annotate({ identifier: 'schemas_search_collection_response' })

export type SchemasSearchCollectionResponse = Schema.Schema.Type<
  typeof SchemasSearchCollectionResponseSchema
>

export const SchemasSearchModelMetadataResponseSchema = Schema.Struct({
  generated_description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'AI-generated detailed description of the model',
    }),
  ),
  score: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Search relevance score' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of descriptive tags for the model',
    }),
  ),
}).annotate({ identifier: 'schemas_search_model_metadata_response' })

export type SchemasSearchModelMetadataResponse = Schema.Schema.Type<
  typeof SchemasSearchModelMetadataResponseSchema
>

export const SchemasSearchResponseSchema = Schema.Struct({
  collections: Schema.Array(SchemasSearchCollectionResponseSchema).annotate({
    description: 'Array of collections that match the search query',
  }),
  models: Schema.Array(
    Schema.Struct({
      metadata: SchemasSearchModelMetadataResponseSchema,
      model: SchemasModelResponseSchema,
    }),
  ).annotate({
    description:
      'Array of models that match the search query, each containing model data and extra metadata',
  }),
  pages: Schema.Array(SchemasPageResponseSchema).annotate({
    description: 'Array of Replicate documentation pages that match the search query',
  }),
  query: Schema.String.annotate({ description: 'The search term that was evaluated' }),
}).annotate({ identifier: 'schemas_search_response' })

export type SchemasSearchResponse = Schema.Schema.Type<typeof SchemasSearchResponseSchema>

export const SchemasTrainingRequestSchema = Schema.Struct({
  destination: Schema.String.annotate({
    description:
      'A string representing the desired model to push to in the format `{destination_model_owner}/{destination_model_name}`. This should be an existing model owned by the user or organization making the API request. If the destination is invalid, the server will return an appropriate 4XX response.\n',
  }),
  input: Schema.Struct({}).annotate({
    description: "An object containing inputs to the Cog model's `train()` function.\n",
  }),
  webhook: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An HTTPS URL for receiving a webhook when the training completes. The webhook will be a POST request where the request body is the same as the response body of the [get training](#trainings.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.',
    }),
  ),
  webhook_events_filter: Schema.optionalKey(
    Schema.Array(Schema.Literals(['start', 'output', 'logs', 'completed'])).annotate({
      description:
        'By default, we will send requests to your webhook URL whenever there are new outputs or the training has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the training request:\n\n- `start`: immediately on training start\n- `output`: each time a training generates an output (note that trainings can generate multiple outputs)\n- `logs`: each time log output is generated by a training\n- `completed`: when the training reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the training, you would provide:\n\n```json\n{\n  "destination": "my-organization/my-model",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
    }),
  ),
}).annotate({ identifier: 'schemas_training_request' })

export type SchemasTrainingRequest = Schema.Schema.Type<typeof SchemasTrainingRequestSchema>

export const SchemasTrainingResponseSchema = Schema.Struct({
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the training completed' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the training was created' }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Error message if the training failed' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The unique ID of the training' })),
  input: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The input parameters used for the training' }),
  ),
  logs: Schema.optionalKey(
    Schema.String.annotate({ description: 'The logs from the training process' }),
  ),
  metrics: Schema.optionalKey(
    Schema.Struct({
      predict_time: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The amount of CPU or GPU time, in seconds, that the training used while running',
        }),
      ),
      total_time: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The total time, in seconds, that the training took to complete',
        }),
      ),
    }).annotate({ description: 'Metrics about the training process' }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the model in the format owner/name' }),
  ),
  output: Schema.optionalKey(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'The version of the model created by the training' }),
      ),
      weights: Schema.optionalKey(
        Schema.String.annotate({ description: 'The weights of the trained model' }),
      ),
    }).annotate({ description: 'The output of the training process' }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['web', 'api']).annotate({ description: 'How the training was created' }),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the training started' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'starting',
      'processing',
      'succeeded',
      'failed',
      'canceled',
      'aborted',
    ]).annotate({
      description:
        'The current status of the training. `canceled` means the training was canceled (either by the user or because it reached its deadline while running). `aborted` means the training was terminated before it started running (for example, when a deadline is reached before the training starts).\n',
    }),
  ),
  urls: Schema.optionalKey(
    Schema.Struct({
      cancel: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URL to cancel the training',
        }),
      ),
      get: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URL to get the training details',
        }),
      ),
    }).annotate({ description: 'URLs for interacting with the training' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the model version used for training' }),
  ),
}).annotate({ identifier: 'schemas_training_response' })

export type SchemasTrainingResponse = Schema.Schema.Type<typeof SchemasTrainingResponseSchema>

export const SchemasVersionPredictionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    input: Schema.Struct({}).annotate({
      description:
        "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
      jsonSchemaExamples: [{ text: 'Alice' }],
    }),
    stream: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      }),
    ),
    version: Schema.String.annotate({
      description:
        'The identifier for the model or model version that you want to run. This can be specified in a few different formats:\n\n- `{owner_name}/{model_name}` - Use this format for [official models](https://replicate.com/docs/topics/models/official-models). For example, `black-forest-labs/flux-schnell`. For all other models, the specific version is required.\n- `{owner_name}/{model_name}:{version_id}` - The owner and model name, plus the full 64-character version ID. For example, `replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`.\n- `{version_id}` - Just the 64-character version ID. For example, `9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`\n',
      jsonSchemaExamples: [
        'replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426',
      ],
    }),
    webhook: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
        jsonSchemaExamples: ['https://example.com/my-webhook-handler'],
      }),
    ),
    webhook_events_filter: Schema.optionalKey(
      Schema.Array(Schema.Literals(['start', 'output', 'logs', 'completed'])).annotate({
        description:
          'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
        jsonSchemaExamples: [['start', 'completed']],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['input', 'stream', 'version', 'webhook', 'webhook_events_filter'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'schemas_version_prediction_request' })

export type SchemasVersionPredictionRequest = Schema.Schema.Type<
  typeof SchemasVersionPredictionRequestSchema
>

export const ParametersCancelAfterHeaderParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['5m'] })),
)
export const ParametersPreferHeaderParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^wait(=([1-9]|[1-9][0-9]|60))?$/)).annotate({
      jsonSchemaExamples: ['wait=5'],
    }),
  ),
)

export const BearerAuthSecurityScheme = {
  bearerFormat:
    'All API requests must include a valid API token in the `Authorization` request header. The token must be prefixed by "Bearer", followed by a space and the token value.\nExample: `Authorization: Bearer r8_Hw***********************************`\nFind your tokens at https://replicate.com/account/api-tokens\n',
  scheme: 'bearer',
  type: 'http',
}
