import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SchemasCollectionListItemSchema = type({
  description: type('string').describe('A description of the collection'),
  name: type('string').describe('The name of the collection'),
  slug: type('string').describe('The slug of the collection (lowercase with dashes)'),
})

export type SchemasCollectionListItem = typeof SchemasCollectionListItemSchema.infer

export const SchemasModelResponseSchema = type({
  'cover_image_url?': type('string.url | null').describe("A URL for the model's cover image"),
  'default_example?': type(type({})).or('null').describe("The model's default example prediction"),
  'description?': type('string | null').describe('A description of the model'),
  'github_url?': type('string.url | null').describe("A URL for the model's source code on GitHub"),
  'is_official?': type('boolean').describe(
    'Boolean indicating whether the model is officially maintained by Replicate. Official models are always on, have stable API interfaces, and predictable pricing.',
  ),
  'latest_version?': type(type({})).or('null').describe("The model's latest version"),
  'license_url?': type('string.url | null').describe("A URL for the model's license"),
  'name?': type('string').describe('The name of the model'),
  'owner?': type('string').describe('The name of the user or organization that owns the model'),
  'paper_url?': type('string.url | null').describe("A URL for the model's paper"),
  'run_count?': type('number.integer').describe('The number of times the model has been run'),
  'url?': type('string.url').describe('The URL of the model on Replicate'),
  'visibility?': type("'public' | 'private'").describe('Whether the model is public or private'),
})

export type SchemasModelResponse = typeof SchemasModelResponseSchema.infer

export const SchemasCollectionResponseSchema = type({
  description: type('string').describe('A description of the collection'),
  'full_description?': type('string | null').describe(
    'The full description of the collection in markdown format',
  ),
  models: type(SchemasModelResponseSchema).array().describe('The models in this collection'),
  name: type('string').describe('The name of the collection'),
  slug: type('string').describe('The slug of the collection (lowercase with dashes)'),
})

export type SchemasCollectionResponse = typeof SchemasCollectionResponseSchema.infer

export const SchemasDeploymentResponseSchema = type({
  'current_release?': type({
    'configuration?': type({
      'hardware?': type('string').describe('The SKU for the hardware used to run the model.'),
      'max_instances?': type('number.integer').describe(
        'The maximum number of instances for scaling.',
      ),
      'min_instances?': type('number.integer').describe(
        'The minimum number of instances for scaling.',
      ),
    }),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time the release was created.'),
    'created_by?': type({
      'avatar_url?': type('string.url').describe(
        'The avatar URL for the account that created the release.',
      ),
      'github_url?': type('string.url').describe(
        'The GitHub URL of the account that created the release.',
      ),
      'name?': type('string').describe('The name of the account that created the release.'),
      type: type("'organization' | 'user'").describe(
        'The account type of the creator. Can be a user or an organization.',
      ),
      username: type('string').describe('The username of the account that created the release.'),
    }),
    'model?': type('string').describe(
      'The model identifier string in the format of `{model_owner}/{model_name}`.',
    ),
    'number?': type('number.integer').describe('The release number.'),
    'version?': type('string').describe('The ID of the model version used in the release.'),
  }),
  'name?': type('string').describe('The name of the deployment.'),
  'owner?': type('string').describe('The owner of the deployment.'),
})

export type SchemasDeploymentResponse = typeof SchemasDeploymentResponseSchema.infer

export const SchemasFileResponseSchema = type({
  checksums: type({ 'sha256?': type('string').describe('SHA256 checksum of the file') }).describe(
    'A dictionary of checksums for the file keyed by the algorithm name',
  ),
  content_type: type('string').describe('The content / MIME type of the file'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the file was created'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the file expires'),
  id: type('string').describe('A unique, randomly-generated identifier for the file resource'),
  metadata: type({}).describe('Metadata provided by user when the file was created'),
  size: type('number.integer').describe('The length of the file in bytes'),
  urls: type({ 'get?': type('string.url').describe('A URL to the file resource') }).describe(
    'A dictionary of URLs associated with the file resource',
  ),
}).describe('A file resource')

export type SchemasFileResponse = typeof SchemasFileResponseSchema.infer

export const SchemasPageResponseSchema = type({
  href: type('string').describe('URL path to the page'),
  name: type('string').describe('Title of the page'),
})

export type SchemasPageResponse = typeof SchemasPageResponseSchema.infer

export const SchemasPaginatedCollectionResponseSchema = type({
  'next?': type('string | null').describe(
    'A URL pointing to the next page of collection objects, if any',
  ),
  'previous?': type('string | null').describe(
    'A URL pointing to the previous page of collection objects, if any',
  ),
  'results?': type(SchemasCollectionListItemSchema)
    .array()
    .describe('An array of collection objects'),
})

export type SchemasPaginatedCollectionResponse =
  typeof SchemasPaginatedCollectionResponseSchema.infer

export const SchemasPaginatedModelResponseSchema = type({
  'next?': type('string | null').describe(
    'A URL pointing to the next page of model objects, if any',
  ),
  'previous?': type('string | null').describe(
    'A URL pointing to the previous page of model objects, if any',
  ),
  'results?': type(SchemasModelResponseSchema).array().describe('An array of model objects'),
})

export type SchemasPaginatedModelResponse = typeof SchemasPaginatedModelResponseSchema.infer

export const SchemasPredictionResponseSchema = type({
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time that the model completed the prediction and all outputs were uploaded'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time that the prediction was created'),
  data_removed: type('boolean').describe('Whether the prediction output has been deleted'),
  'deadline?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The absolute time at which the prediction will be automatically canceled if it has not completed',
  ),
  'deployment?': type('string').describe('The name of the deployment that created the prediction'),
  error: type('string | null').describe('An error string if the model status is `"failed"`'),
  id: 'string',
  input: type('unknown').describe('The prediction input'),
  'logs?': type('string').describe('The log output from the model'),
  'metrics?': type({
    'total_time?': type('number').describe(
      'The total time, in seconds, that the prediction took to complete',
    ),
    '+': 'delete',
  }).describe('Additional metrics associated with the prediction'),
  model: type('string').describe('The name of the model that created the prediction'),
  output: type('unknown').describe(
    'The prediction output, which can be any JSON-serializable value, depending on the model',
  ),
  'source?': type("'web' | 'api'").describe('Indicates how the prediction was created'),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time that the model began the prediction'),
  status: type(
    "'starting' | 'processing' | 'succeeded' | 'failed' | 'canceled' | 'aborted'",
  ).describe(
    'The prediction status. `canceled` means the prediction was canceled (either by the user or because it reached its deadline while running). `aborted` means the prediction was terminated before it started running (for example, when a deadline is reached before the prediction starts).\n',
  ),
  urls: type({
    cancel: type('string.url').describe('Cancel the prediction via API'),
    get: type('string.url').describe('Retrieve the latest state of the prediction via API'),
    'stream?': type('string.url').describe(
      'An event source to stream the output of the prediction via API',
    ),
    web: type('string.url').describe('View the prediction in a browser'),
  }).describe('URLs for working with the prediction'),
  version: type(
    type('string').describe('The ID of the model version that created the prediction'),
  ).or(type("'hidden'").describe('The model does not support versions, used by official models.')),
})

export type SchemasPredictionResponse = typeof SchemasPredictionResponseSchema.infer

export const SchemasPaginatedPredictionResponseSchema = type({
  'next?': type('string | null').describe(
    'A URL pointing to the next page of prediction objects, if any',
  ),
  'previous?': type('string | null').describe(
    'A URL pointing to the previous page of prediction objects, if any',
  ),
  'results?': type(SchemasPredictionResponseSchema)
    .array()
    .describe('An array of prediction objects'),
})

export type SchemasPaginatedPredictionResponse =
  typeof SchemasPaginatedPredictionResponseSchema.infer

export const SchemasVersionResponseSchema = type({
  'cog_version?': type('string | null').describe('The version of Cog used to create this version'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the version was created'),
  'id?': type('string').describe('The ID of the version'),
  'openapi_schema?': type(type({}))
    .or('null')
    .describe("The OpenAPI schema for the model's inputs and outputs"),
})

export type SchemasVersionResponse = typeof SchemasVersionResponseSchema.infer

export const SchemasPaginatedVersionResponseSchema = type({
  'next?': type('string | null').describe(
    'A URL pointing to the next page of version objects, if any',
  ),
  'previous?': type('string | null').describe(
    'A URL pointing to the previous page of version objects, if any',
  ),
  'results?': type(SchemasVersionResponseSchema).array().describe('An array of version objects'),
})

export type SchemasPaginatedVersionResponse = typeof SchemasPaginatedVersionResponseSchema.infer

export const SchemasPredictionRequestSchema = type({
  input: type({}).describe(
    "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
  ),
  'stream?': type('boolean').describe(
    '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
  ),
  'webhook?': type('string').describe(
    'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
  ),
  'webhook_events_filter?': type("'start' | 'output' | 'logs' | 'completed'")
    .array()
    .describe(
      'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
    ),
  '+': 'reject',
})

export type SchemasPredictionRequest = typeof SchemasPredictionRequestSchema.infer

export const SchemasSearchCollectionResponseSchema = type({
  description: type('string').describe('A description of the collection'),
  'models?': type(type(type('string').describe('Model name in owner/name format')).array())
    .or('null')
    .describe('Array of model names in the collection'),
  name: type('string').describe('The name of the collection'),
  slug: type('string').describe('The slug of the collection (lowercase with dashes)'),
})

export type SchemasSearchCollectionResponse = typeof SchemasSearchCollectionResponseSchema.infer

export const SchemasSearchModelMetadataResponseSchema = type({
  'generated_description?': type('string | null').describe(
    'AI-generated detailed description of the model',
  ),
  'score?': type('number | null').describe('Search relevance score'),
  'tags?': type('string[]').describe('Array of descriptive tags for the model'),
})

export type SchemasSearchModelMetadataResponse =
  typeof SchemasSearchModelMetadataResponseSchema.infer

export const SchemasSearchResponseSchema = type({
  collections: type(SchemasSearchCollectionResponseSchema)
    .array()
    .describe('Array of collections that match the search query'),
  models: type(
    type({ metadata: SchemasSearchModelMetadataResponseSchema, model: SchemasModelResponseSchema }),
  )
    .array()
    .describe(
      'Array of models that match the search query, each containing model data and extra metadata',
    ),
  pages: type(SchemasPageResponseSchema)
    .array()
    .describe('Array of Replicate documentation pages that match the search query'),
  query: type('string').describe('The search term that was evaluated'),
})

export type SchemasSearchResponse = typeof SchemasSearchResponseSchema.infer

export const SchemasTrainingRequestSchema = type({
  destination: type('string').describe(
    'A string representing the desired model to push to in the format `{destination_model_owner}/{destination_model_name}`. This should be an existing model owned by the user or organization making the API request. If the destination is invalid, the server will return an appropriate 4XX response.\n',
  ),
  input: type({}).describe("An object containing inputs to the Cog model's `train()` function.\n"),
  'webhook?': type('string').describe(
    'An HTTPS URL for receiving a webhook when the training completes. The webhook will be a POST request where the request body is the same as the response body of the [get training](#trainings.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.',
  ),
  'webhook_events_filter?': type("'start' | 'output' | 'logs' | 'completed'")
    .array()
    .describe(
      'By default, we will send requests to your webhook URL whenever there are new outputs or the training has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the training request:\n\n- `start`: immediately on training start\n- `output`: each time a training generates an output (note that trainings can generate multiple outputs)\n- `logs`: each time log output is generated by a training\n- `completed`: when the training reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the training, you would provide:\n\n```json\n{\n  "destination": "my-organization/my-model",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
    ),
})

export type SchemasTrainingRequest = typeof SchemasTrainingRequestSchema.infer

export const SchemasTrainingResponseSchema = type({
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the training completed'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the training was created'),
  'error?': type('string | null').describe('Error message if the training failed'),
  'id?': type('string').describe('The unique ID of the training'),
  'input?': type('unknown').describe('The input parameters used for the training'),
  'logs?': type('string').describe('The logs from the training process'),
  'metrics?': type({
    'predict_time?': type('number').describe(
      'The amount of CPU or GPU time, in seconds, that the training used while running',
    ),
    'total_time?': type('number').describe(
      'The total time, in seconds, that the training took to complete',
    ),
  }).describe('Metrics about the training process'),
  'model?': type('string').describe('The name of the model in the format owner/name'),
  'output?': type({
    'version?': type('string').describe('The version of the model created by the training'),
    'weights?': type('string').describe('The weights of the trained model'),
  }).describe('The output of the training process'),
  'source?': type("'web' | 'api'").describe('How the training was created'),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the training started'),
  'status?': type(
    "'starting' | 'processing' | 'succeeded' | 'failed' | 'canceled' | 'aborted'",
  ).describe(
    'The current status of the training. `canceled` means the training was canceled (either by the user or because it reached its deadline while running). `aborted` means the training was terminated before it started running (for example, when a deadline is reached before the training starts).\n',
  ),
  'urls?': type({
    'cancel?': type('string.url').describe('URL to cancel the training'),
    'get?': type('string.url').describe('URL to get the training details'),
  }).describe('URLs for interacting with the training'),
  'version?': type('string').describe('The ID of the model version used for training'),
})

export type SchemasTrainingResponse = typeof SchemasTrainingResponseSchema.infer

export const SchemasVersionPredictionRequestSchema = type({
  input: type({}).describe(
    "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
  ),
  'stream?': type('boolean').describe(
    '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
  ),
  version: type('string').describe(
    'The identifier for the model or model version that you want to run. This can be specified in a few different formats:\n\n- `{owner_name}/{model_name}` - Use this format for [official models](https://replicate.com/docs/topics/models/official-models). For example, `black-forest-labs/flux-schnell`. For all other models, the specific version is required.\n- `{owner_name}/{model_name}:{version_id}` - The owner and model name, plus the full 64-character version ID. For example, `replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`.\n- `{version_id}` - Just the 64-character version ID. For example, `9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`\n',
  ),
  'webhook?': type('string').describe(
    'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
  ),
  'webhook_events_filter?': type("'start' | 'output' | 'logs' | 'completed'")
    .array()
    .describe(
      'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
    ),
  '+': 'reject',
})

export type SchemasVersionPredictionRequest = typeof SchemasVersionPredictionRequestSchema.infer

export const ParametersCancelAfterHeaderParamsSchema = type('string')
export const ParametersPreferHeaderParamsSchema = type('string').and(
  /^wait(=([1-9]|[1-9][0-9]|60))?$/,
)

export const BearerAuthSecurityScheme = {
  bearerFormat:
    'All API requests must include a valid API token in the `Authorization` request header. The token must be prefixed by "Bearer", followed by a space and the token value.\nExample: `Authorization: Bearer r8_Hw***********************************`\nFind your tokens at https://replicate.com/account/api-tokens\n',
  scheme: 'bearer',
  type: 'http',
}

export const getAccountHandler = defineHandler({
  response: {
    '~standard': type({
      'avatar_url?': type('string.url').describe('The avatar URL for the account.'),
      'github_url?': type('string.url').describe('The GitHub URL of the account.'),
      'name?': type('string').describe('The name of the account.'),
      type: type("'organization' | 'user'").describe(
        'The account type. Can be a user or an organization.',
      ),
      username: type('string').describe('The username of the account.'),
    })['~standard'],
  },
})

export const getCollectionsHandler = defineHandler({
  response: { '~standard': SchemasPaginatedCollectionResponseSchema['~standard'] },
})

export const getCollectionsCollectionSlugHandler = defineHandler({
  param: { '~standard': type({ collection_slug: 'string' })['~standard'] },
  response: { '~standard': SchemasCollectionResponseSchema['~standard'] },
})

export const getDeploymentsHandler = defineHandler({
  response: {
    '~standard': type({
      'next?': type('string | null').describe(
        'A URL pointing to the next page of deployment objects if any',
      ),
      'previous?': type('string | null').describe(
        'A URL pointing to the previous page of deployment objects if any',
      ),
      'results?': type(SchemasDeploymentResponseSchema)
        .array()
        .describe('An array containing a page of deployment objects'),
    })['~standard'],
  },
})

export const postDeploymentsHandler = defineHandler({
  json: {
    '~standard': type({
      hardware: type('string').describe(
        'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
      ),
      max_instances: type('number.integer >= 0 & number.integer <= 20').describe(
        'The maximum number of instances for scaling.',
      ),
      min_instances: type('number.integer >= 0 & number.integer <= 5').describe(
        'The minimum number of instances for scaling.',
      ),
      model: type('string').describe(
        'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
      ),
      name: type('string').describe('The name of the deployment.'),
      version: type('string').describe(
        'The 64-character string ID of the model version that you want to deploy.',
      ),
    })['~standard'],
  },
  response: { '~standard': SchemasDeploymentResponseSchema['~standard'] },
})

export const getDeploymentsDeploymentOwnerDeploymentNameHandler = defineHandler({
  param: {
    '~standard': type({ deployment_owner: 'string', deployment_name: 'string' })['~standard'],
  },
  response: { '~standard': SchemasDeploymentResponseSchema['~standard'] },
})

export const deleteDeploymentsDeploymentOwnerDeploymentNameHandler = defineHandler({
  param: {
    '~standard': type({ deployment_owner: 'string', deployment_name: 'string' })['~standard'],
  },
})

export const patchDeploymentsDeploymentOwnerDeploymentNameHandler = defineHandler({
  param: {
    '~standard': type({ deployment_owner: 'string', deployment_name: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'hardware?': type('string').describe(
        'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
      ),
      'max_instances?': type('number.integer >= 0 & number.integer <= 20').describe(
        'The maximum number of instances for scaling.',
      ),
      'min_instances?': type('number.integer >= 0 & number.integer <= 5').describe(
        'The minimum number of instances for scaling.',
      ),
      'version?': type('string').describe('The ID of the model version that you want to deploy'),
    })['~standard'],
  },
  response: { '~standard': SchemasDeploymentResponseSchema['~standard'] },
})

export const postDeploymentsDeploymentOwnerDeploymentNamePredictionsHandler = defineHandler({
  param: {
    '~standard': type({ deployment_owner: 'string', deployment_name: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'prefer?': type('string').and(/^wait(=([1-9]|[1-9][0-9]|60))?$/),
      'cancel-after?': 'string',
    })['~standard'],
  },
  json: { '~standard': SchemasPredictionRequestSchema['~standard'] },
  response: { '~standard': SchemasPredictionResponseSchema['~standard'] },
})

export const getFilesHandler = defineHandler({
  response: {
    '~standard': type({
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      'results?': type(SchemasFileResponseSchema).array(),
    })['~standard'],
  },
})

export const postFilesHandler = defineHandler({
  form: {
    '~standard': type({
      content: type('File').describe('The file content'),
      'filename?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The filename'),
      'metadata?': type({}).describe('User-provided metadata associated with the file'),
      'type?': type('string').describe('The content / MIME type for the file'),
    })['~standard'],
  },
  response: { '~standard': SchemasFileResponseSchema['~standard'] },
})

export const getFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': SchemasFileResponseSchema['~standard'] },
})

export const deleteFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const getFilesFileIdDownloadHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      owner: 'string',
      expiry: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      signature: 'string',
    })['~standard'],
  },
})

export const getHardwareHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'name?': type('string').describe('The name of the hardware.'),
        'sku?': type('string').describe('The SKU of the hardware.'),
      }),
    ).array()['~standard'],
  },
})

export const getModelsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_by?': "'model_created_at' | 'latest_version_created_at'",
      'sort_direction?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': SchemasPaginatedModelResponseSchema['~standard'] },
})

export const postModelsHandler = defineHandler({
  json: {
    '~standard': type({
      'cover_image_url?': type('string').describe(
        "A URL for the model's cover image. This should be an image file.",
      ),
      'description?': type('string').describe('A description of the model.'),
      'github_url?': type('string').describe("A URL for the model's source code on GitHub."),
      hardware: type('string').describe(
        'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
      ),
      'license_url?': type('string').describe("A URL for the model's license."),
      name: type('string').describe(
        'The name of the model. This must be unique among all models owned by the user or organization.',
      ),
      owner: type('string').describe(
        'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
      ),
      'paper_url?': type('string').describe("A URL for the model's paper."),
      visibility: type("'public' | 'private'").describe(
        'Whether the model should be public or private. A public model can be viewed and run by anyone, whereas a private model can be viewed and run only by the user or organization members that own the model.',
      ),
    })['~standard'],
  },
  response: { '~standard': SchemasModelResponseSchema['~standard'] },
})

export const getModelsModelOwnerModelNameHandler = defineHandler({
  param: { '~standard': type({ model_owner: 'string', model_name: 'string' })['~standard'] },
  response: { '~standard': SchemasModelResponseSchema['~standard'] },
})

export const deleteModelsModelOwnerModelNameHandler = defineHandler({
  param: { '~standard': type({ model_owner: 'string', model_name: 'string' })['~standard'] },
})

export const patchModelsModelOwnerModelNameHandler = defineHandler({
  param: { '~standard': type({ model_owner: 'string', model_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string').describe('A description of the model.'),
      'github_url?': type('string').describe("A URL for the model's source code on GitHub."),
      'license_url?': type('string').describe("A URL for the model's license."),
      'paper_url?': type('string').describe("A URL for the model's paper."),
      'readme?': type('string').describe('The README content of the model.'),
      'weights_url?': type('string').describe("A URL for the model's weights."),
    })['~standard'],
  },
  response: { '~standard': SchemasModelResponseSchema['~standard'] },
})

export const getModelsModelOwnerModelNameExamplesHandler = defineHandler({
  param: { '~standard': type({ model_owner: 'string', model_name: 'string' })['~standard'] },
  response: { '~standard': SchemasPaginatedPredictionResponseSchema['~standard'] },
})

export const postModelsModelOwnerModelNamePredictionsHandler = defineHandler({
  param: { '~standard': type({ model_owner: 'string', model_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'prefer?': type('string').and(/^wait(=([1-9]|[1-9][0-9]|60))?$/),
      'cancel-after?': 'string',
    })['~standard'],
  },
  json: { '~standard': SchemasPredictionRequestSchema['~standard'] },
  response: { '~standard': SchemasPredictionResponseSchema['~standard'] },
})

export const getModelsModelOwnerModelNameReadmeHandler = defineHandler({
  param: { '~standard': type({ model_owner: 'string', model_name: 'string' })['~standard'] },
})

export const getModelsModelOwnerModelNameVersionsHandler = defineHandler({
  param: { '~standard': type({ model_owner: 'string', model_name: 'string' })['~standard'] },
  response: { '~standard': SchemasPaginatedVersionResponseSchema['~standard'] },
})

export const getModelsModelOwnerModelNameVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({ model_owner: 'string', model_name: 'string', version_id: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': SchemasVersionResponseSchema['~standard'] },
})

export const deleteModelsModelOwnerModelNameVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({ model_owner: 'string', model_name: 'string', version_id: 'string' })[
      '~standard'
    ],
  },
})

export const postModelsModelOwnerModelNameVersionsVersionIdTrainingsHandler = defineHandler({
  param: {
    '~standard': type({ model_owner: 'string', model_name: 'string', version_id: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': SchemasTrainingRequestSchema['~standard'] },
  response: { '~standard': SchemasTrainingResponseSchema['~standard'] },
})

export const getPredictionsHandler = defineHandler({
  query: {
    '~standard': type({
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'source?': "'web'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      'results?': type(SchemasPredictionResponseSchema).array(),
    })['~standard'],
  },
})

export const postPredictionsHandler = defineHandler({
  header: {
    '~standard': type({
      'prefer?': type('string').and(/^wait(=([1-9]|[1-9][0-9]|60))?$/),
      'cancel-after?': 'string',
    })['~standard'],
  },
  json: { '~standard': SchemasVersionPredictionRequestSchema['~standard'] },
  response: { '~standard': SchemasPredictionResponseSchema['~standard'] },
})

export const getPredictionsPredictionIdHandler = defineHandler({
  param: { '~standard': type({ prediction_id: 'string' })['~standard'] },
  response: { '~standard': SchemasPredictionResponseSchema['~standard'] },
})

export const postPredictionsPredictionIdCancelHandler = defineHandler({
  param: { '~standard': type({ prediction_id: 'string' })['~standard'] },
  response: { '~standard': SchemasPredictionResponseSchema['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': SchemasSearchResponseSchema['~standard'] },
})

export const getTrainingsHandler = defineHandler({
  response: {
    '~standard': type({
      'next?': type('string | null').describe('URL to the next page of results'),
      'previous?': type('string | null').describe('URL to the previous page of results'),
      'results?': type(SchemasTrainingResponseSchema).array(),
    })['~standard'],
  },
})

export const getTrainingsTrainingIdHandler = defineHandler({
  param: { '~standard': type({ training_id: 'string' })['~standard'] },
  response: { '~standard': SchemasTrainingResponseSchema['~standard'] },
})

export const postTrainingsTrainingIdCancelHandler = defineHandler({
  param: { '~standard': type({ training_id: 'string' })['~standard'] },
  response: { '~standard': SchemasTrainingResponseSchema['~standard'] },
})

export const getWebhooksDefaultSecretHandler = defineHandler({
  response: {
    '~standard': type({ 'key?': type('string').describe('The signing secret.') })['~standard'],
  },
})
