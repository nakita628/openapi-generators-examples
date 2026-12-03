import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SchemasDeploymentResponseSchema, SchemasPredictionResponseSchema } from '../components'

const t = initTRPC.create()

export const deploymentsRouter = t.router({
  getDeployments: t.procedure
    .output(
      type({
        'next?': type('string | null').describe(
          'A URL pointing to the next page of deployment objects if any',
        ),
        'previous?': type('string | null').describe(
          'A URL pointing to the previous page of deployment objects if any',
        ),
        'results?': type(SchemasDeploymentResponseSchema)
          .array()
          .describe('An array containing a page of deployment objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeployments: t.procedure
    .input(
      type({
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
      }),
    )
    .output(SchemasDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(type({ deployment_owner: 'string', deployment_name: 'string' }))
    .output(SchemasDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(type({ deployment_owner: 'string', deployment_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentsDeploymentOwnerDeploymentName: t.procedure
    .input(
      type({
        deployment_owner: 'string',
        deployment_name: 'string',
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
      }),
    )
    .output(SchemasDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentsDeploymentOwnerDeploymentNamePredictions: t.procedure
    .input(
      type({
        deployment_owner: 'string',
        deployment_name: 'string',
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
      }),
    )
    .output(SchemasPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
