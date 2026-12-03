import { Elysia, t } from 'elysia'
import {
  SchemasDeploymentResponseSchema,
  SchemasPredictionRequestSchema,
  SchemasPredictionResponseSchema,
} from '../../components/schemas'
import { DeploymentsModel } from './model'

export const deployments = new Elysia()
  .model({
    SchemasDeploymentResponse: SchemasDeploymentResponseSchema,
    SchemasPredictionRequest: SchemasPredictionRequestSchema,
    SchemasPredictionResponse: SchemasPredictionResponseSchema,
  })
  .get('/deployments', () => { throw new Error('Not implemented') }, {
    response: { 200: DeploymentsModel.deploymentsListResponse200 },
    detail: {
      tags: [],
      summary: 'List deployments',
      description:
        'Get a list of deployments associated with the current account, including the latest release configuration for each deployment.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments\n```\n\nThe response will be a paginated JSON array of deployment objects, sorted with the most recent deployment first:\n\n```json\n{\n  "next": "http://api.replicate.com/v1/deployments?cursor=cD0yMDIzLTA2LTA2KzIzJTNBNDAlM0EwOC45NjMwMDAlMkIwMCUzQTAw",\n  "previous": null,\n  "results": [\n    {\n      "owner": "replicate",\n      "name": "my-app-image-generator",\n      "current_release": {\n        "number": 1,\n        "model": "stability-ai/sdxl",\n        "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n        "created_at": "2024-02-15T16:32:57.018467Z",\n        "created_by": {\n          "type": "organization",\n          "username": "acme",\n          "name": "Acme Corp, Inc.",\n          "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n          "github_url": "https://github.com/acme"\n        },\n        "configuration": {\n          "hardware": "gpu-t4",\n          "min_instances": 1,\n          "max_instances": 5\n        }\n      }\n    }\n  ]\n}\n```\n',
      operationId: 'deployments.list',
    },
  })
  .post('/deployments', ({ body }) => { throw new Error('Not implemented') }, {
    body: DeploymentsModel.deploymentsCreateBody,
    response: { 200: 'SchemasDeploymentResponse' },
    detail: {
      tags: [],
      summary: 'Create a deployment',
      description:
        'Create a new deployment:\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -X POST \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n        "name": "my-app-image-generator",\n        "model": "stability-ai/sdxl",\n        "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n        "hardware": "gpu-t4",\n        "min_instances": 0,\n        "max_instances": 3\n      }\' \\\n  https://api.replicate.com/v1/deployments\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 1,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 1,\n      "max_instances": 5\n    }\n  }\n}\n```\n',
      operationId: 'deployments.create',
    },
  })
  .get('/deployments/:deployment_owner/:deployment_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeploymentsModel.deploymentsGetParams,
    response: { 200: 'SchemasDeploymentResponse' },
    detail: {
      tags: [],
      summary: 'Get a deployment',
      description:
        'Get information about a deployment by name including the current release.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments/replicate/my-app-image-generator\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 1,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 1,\n      "max_instances": 5\n    }\n  }\n}\n```\n',
      operationId: 'deployments.get',
    },
  })
  .delete('/deployments/:deployment_owner/:deployment_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeploymentsModel.deploymentsDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a deployment',
      description:
        'Delete a deployment\n\nDeployment deletion has some restrictions:\n\n- You can only delete deployments that have been offline and unused for at least 15 minutes.\n\nExample cURL request:\n\n```command\ncurl -s -X DELETE \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator\n```\n\nThe response will be an empty 204, indicating the deployment has been deleted.\n',
      operationId: 'deployments.delete',
    },
  })
  .patch('/deployments/:deployment_owner/:deployment_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeploymentsModel.deploymentsUpdateParams,
    body: DeploymentsModel.deploymentsUpdateBody,
    response: { 200: 'SchemasDeploymentResponse' },
    detail: {
      tags: [],
      summary: 'Update a deployment',
      description:
        'Update properties of an existing deployment, including hardware, min/max instances, and the deployment\'s underlying model [version](https://replicate.com/docs/how-does-replicate-work#versions).\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -X PATCH \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"min_instances": 3, "max_instances": 10}\' \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 2,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 3,\n      "max_instances": 10\n    }\n  }\n}\n```\n\nUpdating any deployment properties will increment the `number` field of the `current_release`.\n',
      operationId: 'deployments.update',
    },
  })
  .post(
    '/deployments/:deployment_owner/:deployment_name/predictions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentsModel.deploymentsPredictionsCreateParams,
      headers: DeploymentsModel.deploymentsPredictionsCreateHeaders,
      body: 'SchemasPredictionRequest',
      response: { 201: 'SchemasPredictionResponse', 202: 'SchemasPredictionResponse' },
      detail: {
        tags: [],
        summary: 'Create a prediction using a deployment',
        description:
          'Create a prediction for the deployment and inputs you provide.\n\nExample cURL request:\n\n```console\ncurl -s -X POST -H \'Prefer: wait\' \\\n  -d \'{"input": {"prompt": "A photo of a bear riding a bicycle over the moon"}}\' \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H \'Content-Type: application/json\' \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator/predictions\n```\n\nThe request will wait up to 60 seconds for the model to run. If this time is exceeded the prediction will be returned in a `"starting"` state and need to be retrieved using the `predictions.get` endpoint.\n\nFor a complete overview of the `deployments.predictions.create` API check out our documentation on [creating a prediction](https://replicate.com/docs/topics/predictions/create-a-prediction) which covers a variety of use cases.\n',
        operationId: 'deployments.predictions.create',
      },
    },
  )
