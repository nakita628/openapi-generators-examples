import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const SchemasCollectionListItemSchema = z
  .object({
    description: z.string().meta({ description: 'A description of the collection' }),
    name: z.string().meta({ description: 'The name of the collection' }),
    slug: z.string().meta({ description: 'The slug of the collection (lowercase with dashes)' }),
  })
  .meta({ ref: 'schemas_collection_list_item' })

export type SchemasCollectionListItem = z.infer<typeof SchemasCollectionListItemSchema>

export const SchemasModelResponseSchema = z
  .object({
    cover_image_url: z
      .url()
      .nullable()
      .meta({ description: "A URL for the model's cover image" })
      .exactOptional(),
    default_example: z
      .object({})
      .nullable()
      .meta({ description: "The model's default example prediction" })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'A description of the model' })
      .exactOptional(),
    github_url: z
      .url()
      .nullable()
      .meta({ description: "A URL for the model's source code on GitHub" })
      .exactOptional(),
    is_official: z
      .boolean()
      .meta({
        description:
          'Boolean indicating whether the model is officially maintained by Replicate. Official models are always on, have stable API interfaces, and predictable pricing.',
      })
      .exactOptional(),
    latest_version: z
      .object({})
      .nullable()
      .meta({ description: "The model's latest version" })
      .exactOptional(),
    license_url: z
      .url()
      .nullable()
      .meta({ description: "A URL for the model's license" })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the model' }).exactOptional(),
    owner: z
      .string()
      .meta({ description: 'The name of the user or organization that owns the model' })
      .exactOptional(),
    paper_url: z
      .url()
      .nullable()
      .meta({ description: "A URL for the model's paper" })
      .exactOptional(),
    run_count: z
      .int()
      .meta({ description: 'The number of times the model has been run' })
      .exactOptional(),
    url: z.url().meta({ description: 'The URL of the model on Replicate' }).exactOptional(),
    visibility: z
      .enum(['public', 'private'])
      .meta({ description: 'Whether the model is public or private' })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_model_response' })

export type SchemasModelResponse = z.infer<typeof SchemasModelResponseSchema>

export const SchemasCollectionResponseSchema = z
  .object({
    description: z.string().meta({ description: 'A description of the collection' }),
    full_description: z
      .string()
      .nullable()
      .meta({ description: 'The full description of the collection in markdown format' })
      .exactOptional(),
    models: z
      .array(SchemasModelResponseSchema)
      .meta({ description: 'The models in this collection' }),
    name: z.string().meta({ description: 'The name of the collection' }),
    slug: z.string().meta({ description: 'The slug of the collection (lowercase with dashes)' }),
  })
  .meta({ ref: 'schemas_collection_response' })

export type SchemasCollectionResponse = z.infer<typeof SchemasCollectionResponseSchema>

export const SchemasDeploymentResponseSchema = z
  .object({
    current_release: z
      .object({
        configuration: z
          .object({
            hardware: z
              .string()
              .meta({ description: 'The SKU for the hardware used to run the model.' })
              .exactOptional(),
            max_instances: z
              .int()
              .meta({ description: 'The maximum number of instances for scaling.' })
              .exactOptional(),
            min_instances: z
              .int()
              .meta({ description: 'The minimum number of instances for scaling.' })
              .exactOptional(),
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time the release was created.' })
          .exactOptional(),
        created_by: z
          .object({
            avatar_url: z
              .url()
              .meta({ description: 'The avatar URL for the account that created the release.' })
              .exactOptional(),
            github_url: z
              .url()
              .meta({ description: 'The GitHub URL of the account that created the release.' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the account that created the release.' })
              .exactOptional(),
            type: z
              .enum(['organization', 'user'])
              .meta({
                description: 'The account type of the creator. Can be a user or an organization.',
              }),
            username: z
              .string()
              .meta({ description: 'The username of the account that created the release.' }),
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description:
              'The model identifier string in the format of `{model_owner}/{model_name}`.',
          })
          .exactOptional(),
        number: z.int().meta({ description: 'The release number.' }).exactOptional(),
        version: z
          .string()
          .meta({ description: 'The ID of the model version used in the release.' })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the deployment.' }).exactOptional(),
    owner: z.string().meta({ description: 'The owner of the deployment.' }).exactOptional(),
  })
  .meta({ ref: 'schemas_deployment_response' })

export type SchemasDeploymentResponse = z.infer<typeof SchemasDeploymentResponseSchema>

export const SchemasFileResponseSchema = z
  .object({
    checksums: z
      .object({
        sha256: z
          .string()
          .meta({
            description: 'SHA256 checksum of the file',
            examples: ['f047f8e745f9996c6e386064e06cb2007b8e6bc0a968a334fc0d2b2d64012066'],
          })
          .exactOptional(),
      })
      .meta({ description: 'A dictionary of checksums for the file keyed by the algorithm name' }),
    content_type: z
      .string()
      .meta({ description: 'The content / MIME type of the file', examples: ['application/zip'] }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the file was created',
        examples: ['2024-02-21T12:54:18.578761Z'],
      }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the file expires', examples: ['2024-02-21T13:54:18.578761Z'] }),
    id: z
      .string()
      .meta({
        description: 'A unique, randomly-generated identifier for the file resource',
        examples: ['cneqzikepnug6xezperrr4z55o'],
      }),
    metadata: z
      .object({})
      .meta({
        description: 'Metadata provided by user when the file was created',
        examples: [{ customer_reference_id: 123 }],
      }),
    size: z.int().meta({ description: 'The length of the file in bytes', examples: [69420] }),
    urls: z
      .object({
        get: z
          .url()
          .meta({
            description: 'A URL to the file resource',
            examples: ['https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o'],
          })
          .exactOptional(),
      })
      .meta({ description: 'A dictionary of URLs associated with the file resource' }),
  })
  .meta({ description: 'A file resource' })
  .meta({ ref: 'schemas_file_response' })

export type SchemasFileResponse = z.infer<typeof SchemasFileResponseSchema>

export const SchemasPageResponseSchema = z
  .object({
    href: z.string().meta({ description: 'URL path to the page' }),
    name: z.string().meta({ description: 'Title of the page' }),
  })
  .meta({ ref: 'schemas_page_response' })

export type SchemasPageResponse = z.infer<typeof SchemasPageResponseSchema>

export const SchemasPaginatedCollectionResponseSchema = z
  .object({
    next: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to the next page of collection objects, if any' })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to the previous page of collection objects, if any' })
      .exactOptional(),
    results: z
      .array(SchemasCollectionListItemSchema)
      .meta({ description: 'An array of collection objects' })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_paginated_collection_response' })

export type SchemasPaginatedCollectionResponse = z.infer<
  typeof SchemasPaginatedCollectionResponseSchema
>

export const SchemasPaginatedModelResponseSchema = z
  .object({
    next: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to the next page of model objects, if any' })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to the previous page of model objects, if any' })
      .exactOptional(),
    results: z
      .array(SchemasModelResponseSchema)
      .meta({ description: 'An array of model objects' })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_paginated_model_response' })

export type SchemasPaginatedModelResponse = z.infer<typeof SchemasPaginatedModelResponseSchema>

export const SchemasPredictionResponseSchema = z
  .object({
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time that the model completed the prediction and all outputs were uploaded',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time that the prediction was created' }),
    data_removed: z
      .boolean()
      .meta({ description: 'Whether the prediction output has been deleted' }),
    deadline: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The absolute time at which the prediction will be automatically canceled if it has not completed',
      })
      .exactOptional(),
    deployment: z
      .string()
      .meta({ description: 'The name of the deployment that created the prediction' })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({ description: 'An error string if the model status is `"failed"`' }),
    id: z.string(),
    input: z.any().meta({ description: 'The prediction input' }),
    logs: z.string().meta({ description: 'The log output from the model' }).exactOptional(),
    metrics: z
      .looseObject({
        total_time: z
          .number()
          .meta({ description: 'The total time, in seconds, that the prediction took to complete' })
          .exactOptional(),
      })
      .meta({ description: 'Additional metrics associated with the prediction' })
      .exactOptional(),
    model: z.string().meta({ description: 'The name of the model that created the prediction' }),
    output: z
      .any()
      .meta({
        description:
          'The prediction output, which can be any JSON-serializable value, depending on the model',
      }),
    source: z
      .enum(['web', 'api'])
      .meta({ description: 'Indicates how the prediction was created' })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time that the model began the prediction' })
      .exactOptional(),
    status: z
      .enum(['starting', 'processing', 'succeeded', 'failed', 'canceled', 'aborted'])
      .meta({
        description:
          'The prediction status. `canceled` means the prediction was canceled (either by the user or because it reached its deadline while running). `aborted` means the prediction was terminated before it started running (for example, when a deadline is reached before the prediction starts).\n',
      }),
    urls: z
      .object({
        cancel: z.url().meta({ description: 'Cancel the prediction via API' }),
        get: z.url().meta({ description: 'Retrieve the latest state of the prediction via API' }),
        stream: z
          .url()
          .meta({ description: 'An event source to stream the output of the prediction via API' })
          .exactOptional(),
        web: z.url().meta({ description: 'View the prediction in a browser' }),
      })
      .meta({ description: 'URLs for working with the prediction' }),
    version: z.xor([
      z.string().meta({ description: 'The ID of the model version that created the prediction' }),
      z
        .literal('hidden')
        .meta({ description: 'The model does not support versions, used by official models.' }),
    ]),
  })
  .meta({ ref: 'schemas_prediction_response' })

export type SchemasPredictionResponse = z.infer<typeof SchemasPredictionResponseSchema>

export const SchemasPaginatedPredictionResponseSchema = z
  .object({
    next: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to the next page of prediction objects, if any' })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to the previous page of prediction objects, if any' })
      .exactOptional(),
    results: z
      .array(SchemasPredictionResponseSchema)
      .meta({ description: 'An array of prediction objects' })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_paginated_prediction_response' })

export type SchemasPaginatedPredictionResponse = z.infer<
  typeof SchemasPaginatedPredictionResponseSchema
>

export const SchemasVersionResponseSchema = z
  .object({
    cog_version: z
      .string()
      .nullable()
      .meta({ description: 'The version of Cog used to create this version' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the version was created' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the version' }).exactOptional(),
    openapi_schema: z
      .object({})
      .nullable()
      .meta({ description: "The OpenAPI schema for the model's inputs and outputs" })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_version_response' })

export type SchemasVersionResponse = z.infer<typeof SchemasVersionResponseSchema>

export const SchemasPaginatedVersionResponseSchema = z
  .object({
    next: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to the next page of version objects, if any' })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({ description: 'A URL pointing to the previous page of version objects, if any' })
      .exactOptional(),
    results: z
      .array(SchemasVersionResponseSchema)
      .meta({ description: 'An array of version objects' })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_paginated_version_response' })

export type SchemasPaginatedVersionResponse = z.infer<typeof SchemasPaginatedVersionResponseSchema>

export const SchemasPredictionRequestSchema = z
  .strictObject({
    input: z
      .object({})
      .meta({
        description:
          "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
        examples: [{ prompt: 'Tell me a joke', system_prompt: 'You are a helpful assistant' }],
      }),
    stream: z
      .boolean()
      .meta({
        description:
          '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      })
      .exactOptional(),
    webhook: z
      .string()
      .meta({
        description:
          'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
        examples: ['https://example.com/my-webhook-handler'],
      })
      .exactOptional(),
    webhook_events_filter: z
      .array(z.enum(['start', 'output', 'logs', 'completed']))
      .meta({
        description:
          'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
        examples: [['start', 'completed']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_prediction_request' })

export type SchemasPredictionRequest = z.infer<typeof SchemasPredictionRequestSchema>

export const SchemasSearchCollectionResponseSchema = z
  .object({
    description: z.string().meta({ description: 'A description of the collection' }),
    models: z
      .array(z.string().meta({ description: 'Model name in owner/name format' }))
      .nullable()
      .meta({ description: 'Array of model names in the collection' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the collection' }),
    slug: z.string().meta({ description: 'The slug of the collection (lowercase with dashes)' }),
  })
  .meta({ ref: 'schemas_search_collection_response' })

export type SchemasSearchCollectionResponse = z.infer<typeof SchemasSearchCollectionResponseSchema>

export const SchemasSearchModelMetadataResponseSchema = z
  .object({
    generated_description: z
      .string()
      .nullable()
      .meta({ description: 'AI-generated detailed description of the model' })
      .exactOptional(),
    score: z.number().nullable().meta({ description: 'Search relevance score' }).exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Array of descriptive tags for the model' })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_search_model_metadata_response' })

export type SchemasSearchModelMetadataResponse = z.infer<
  typeof SchemasSearchModelMetadataResponseSchema
>

export const SchemasSearchResponseSchema = z
  .object({
    collections: z
      .array(SchemasSearchCollectionResponseSchema)
      .meta({ description: 'Array of collections that match the search query' }),
    models: z
      .array(
        z.object({
          metadata: SchemasSearchModelMetadataResponseSchema,
          model: SchemasModelResponseSchema,
        }),
      )
      .meta({
        description:
          'Array of models that match the search query, each containing model data and extra metadata',
      }),
    pages: z
      .array(SchemasPageResponseSchema)
      .meta({ description: 'Array of Replicate documentation pages that match the search query' }),
    query: z.string().meta({ description: 'The search term that was evaluated' }),
  })
  .meta({ ref: 'schemas_search_response' })

export type SchemasSearchResponse = z.infer<typeof SchemasSearchResponseSchema>

export const SchemasTrainingRequestSchema = z
  .object({
    destination: z
      .string()
      .meta({
        description:
          'A string representing the desired model to push to in the format `{destination_model_owner}/{destination_model_name}`. This should be an existing model owned by the user or organization making the API request. If the destination is invalid, the server will return an appropriate 4XX response.\n',
      }),
    input: z
      .object({})
      .meta({
        description: "An object containing inputs to the Cog model's `train()` function.\n",
      }),
    webhook: z
      .string()
      .meta({
        description:
          'An HTTPS URL for receiving a webhook when the training completes. The webhook will be a POST request where the request body is the same as the response body of the [get training](#trainings.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.',
      })
      .exactOptional(),
    webhook_events_filter: z
      .array(z.enum(['start', 'output', 'logs', 'completed']))
      .meta({
        description:
          'By default, we will send requests to your webhook URL whenever there are new outputs or the training has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the training request:\n\n- `start`: immediately on training start\n- `output`: each time a training generates an output (note that trainings can generate multiple outputs)\n- `logs`: each time log output is generated by a training\n- `completed`: when the training reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the training, you would provide:\n\n```json\n{\n  "destination": "my-organization/my-model",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_training_request' })

export type SchemasTrainingRequest = z.infer<typeof SchemasTrainingRequestSchema>

export const SchemasTrainingResponseSchema = z
  .object({
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the training completed' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the training was created' })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({ description: 'Error message if the training failed' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique ID of the training' }).exactOptional(),
    input: z
      .any()
      .meta({ description: 'The input parameters used for the training' })
      .exactOptional(),
    logs: z.string().meta({ description: 'The logs from the training process' }).exactOptional(),
    metrics: z
      .object({
        predict_time: z
          .number()
          .meta({
            description:
              'The amount of CPU or GPU time, in seconds, that the training used while running',
          })
          .exactOptional(),
        total_time: z
          .number()
          .meta({ description: 'The total time, in seconds, that the training took to complete' })
          .exactOptional(),
      })
      .meta({ description: 'Metrics about the training process' })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'The name of the model in the format owner/name' })
      .exactOptional(),
    output: z
      .object({
        version: z
          .string()
          .meta({ description: 'The version of the model created by the training' })
          .exactOptional(),
        weights: z
          .string()
          .meta({ description: 'The weights of the trained model' })
          .exactOptional(),
      })
      .meta({ description: 'The output of the training process' })
      .exactOptional(),
    source: z
      .enum(['web', 'api'])
      .meta({ description: 'How the training was created' })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the training started' })
      .exactOptional(),
    status: z
      .enum(['starting', 'processing', 'succeeded', 'failed', 'canceled', 'aborted'])
      .meta({
        description:
          'The current status of the training. `canceled` means the training was canceled (either by the user or because it reached its deadline while running). `aborted` means the training was terminated before it started running (for example, when a deadline is reached before the training starts).\n',
      })
      .exactOptional(),
    urls: z
      .object({
        cancel: z.url().meta({ description: 'URL to cancel the training' }).exactOptional(),
        get: z.url().meta({ description: 'URL to get the training details' }).exactOptional(),
      })
      .meta({ description: 'URLs for interacting with the training' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The ID of the model version used for training' })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_training_response' })

export type SchemasTrainingResponse = z.infer<typeof SchemasTrainingResponseSchema>

export const SchemasVersionPredictionRequestSchema = z
  .strictObject({
    input: z
      .object({})
      .meta({
        description:
          "The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the \"API\" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.\n\nFiles should be passed as HTTP URLs or data URLs.\n\nUse an HTTP URL when:\n\n- you have a large file > 256kb\n- you want to be able to use the file multiple times\n- you want your prediction metadata to be associable with your input files\n\nUse a data URL when:\n\n- you have a small file <= 256kb\n- you don't want to upload and host the file somewhere\n- you don't need to use the file again (Replicate will not store it)\n",
        examples: [{ text: 'Alice' }],
      }),
    stream: z
      .boolean()
      .meta({
        description:
          '**This field is deprecated.**\n\nRequest a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).\n\nThis field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.\n',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The identifier for the model or model version that you want to run. This can be specified in a few different formats:\n\n- `{owner_name}/{model_name}` - Use this format for [official models](https://replicate.com/docs/topics/models/official-models). For example, `black-forest-labs/flux-schnell`. For all other models, the specific version is required.\n- `{owner_name}/{model_name}:{version_id}` - The owner and model name, plus the full 64-character version ID. For example, `replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`.\n- `{version_id}` - Just the 64-character version ID. For example, `9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`\n',
        examples: [
          'replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426',
        ],
      }),
    webhook: z
      .string()
      .meta({
        description:
          'An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.\n',
        examples: ['https://example.com/my-webhook-handler'],
      })
      .exactOptional(),
    webhook_events_filter: z
      .array(z.enum(['start', 'output', 'logs', 'completed']))
      .meta({
        description:
          'By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:\n\n- `start`: immediately on prediction start\n- `output`: each time a prediction generates an output (note that predictions can generate multiple outputs)\n- `logs`: each time log output is generated by a prediction\n- `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)\n\nFor example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:\n\n```json\n{\n  "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",\n  "input": {\n    "text": "Alice"\n  },\n  "webhook": "https://example.com/my-webhook",\n  "webhook_events_filter": ["start", "completed"]\n}\n```\n\nRequests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they\'ll always be sent regardless of throttling.\n',
        examples: [['start', 'completed']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'schemas_version_prediction_request' })

export type SchemasVersionPredictionRequest = z.infer<typeof SchemasVersionPredictionRequestSchema>

export const ParametersCancelAfterHeaderParamsSchema = resolver(
  z.string().meta({ examples: ['5m'] }),
)
export const ParametersPreferHeaderParamsSchema = resolver(
  z
    .string()
    .regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)
    .meta({ examples: ['wait=5'] }),
)

export const BearerAuthSecurityScheme = {
  bearerFormat:
    'All API requests must include a valid API token in the `Authorization` request header. The token must be prefixed by "Bearer", followed by a space and the token value.\nExample: `Authorization: Bearer r8_Hw***********************************`\nFind your tokens at https://replicate.com/account/api-tokens\n',
  scheme: 'bearer',
  type: 'http',
}
