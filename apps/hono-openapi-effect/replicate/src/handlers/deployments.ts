import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SchemasDeploymentResponseSchema,
  SchemasPredictionRequestSchema,
  SchemasPredictionResponseSchema,
} from '../components'

export const deploymentsHandler = new Hono()
  .get(
    '/deployments',
    describeRoute({
      description:
        'Get a list of deployments associated with the current account, including the latest release configuration for each deployment.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments\n```\n\nThe response will be a paginated JSON array of deployment objects, sorted with the most recent deployment first:\n\n```json\n{\n  "next": "http://api.replicate.com/v1/deployments?cursor=cD0yMDIzLTA2LTA2KzIzJTNBNDAlM0EwOC45NjMwMDAlMkIwMCUzQTAw",\n  "previous": null,\n  "results": [\n    {\n      "owner": "replicate",\n      "name": "my-app-image-generator",\n      "current_release": {\n        "number": 1,\n        "model": "stability-ai/sdxl",\n        "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n        "created_at": "2024-02-15T16:32:57.018467Z",\n        "created_by": {\n          "type": "organization",\n          "username": "acme",\n          "name": "Acme Corp, Inc.",\n          "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n          "github_url": "https://github.com/acme"\n        },\n        "configuration": {\n          "hardware": "gpu-t4",\n          "min_instances": 1,\n          "max_instances": 5\n        }\n      }\n    }\n  ]\n}\n```\n',
      operationId: 'deployments.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'A URL pointing to the next page of deployment objects if any',
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'A URL pointing to the previous page of deployment objects if any',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(SchemasDeploymentResponseSchema).annotate({
                        description: 'An array containing a page of deployment objects',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List deployments',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployments',
    describeRoute({
      description:
        'Create a new deployment:\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -X POST \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n        "name": "my-app-image-generator",\n        "model": "stability-ai/sdxl",\n        "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n        "hardware": "gpu-t4",\n        "min_instances": 0,\n        "max_instances": 3\n      }\' \\\n  https://api.replicate.com/v1/deployments\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 1,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 1,\n      "max_instances": 5\n    }\n  }\n}\n```\n',
      operationId: 'deployments.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasDeploymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Create a deployment',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hardware: Schema.String.annotate({
            description:
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          }),
          max_instances: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(20),
          ).annotate({ description: 'The maximum number of instances for scaling.' }),
          min_instances: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5),
          ).annotate({ description: 'The minimum number of instances for scaling.' }),
          model: Schema.String.annotate({
            description:
              'The full name of the model that you want to deploy e.g. stability-ai/sdxl.',
          }),
          name: Schema.String.annotate({ description: 'The name of the deployment.' }),
          version: Schema.String.annotate({
            description: 'The 64-character string ID of the model version that you want to deploy.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployments/:deployment_owner/:deployment_name',
    describeRoute({
      description:
        'Get information about a deployment by name including the current release.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments/replicate/my-app-image-generator\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 1,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 1,\n      "max_instances": 5\n    }\n  }\n}\n```\n',
      operationId: 'deployments.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasDeploymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get a deployment',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deployments/:deployment_owner/:deployment_name',
    describeRoute({
      description:
        'Delete a deployment\n\nDeployment deletion has some restrictions:\n\n- You can only delete deployments that have been offline and unused for at least 15 minutes.\n\nExample cURL request:\n\n```command\ncurl -s -X DELETE \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator\n```\n\nThe response will be an empty 204, indicating the deployment has been deleted.\n',
      operationId: 'deployments.delete',
      responses: { '204': { description: 'Success' } },
      summary: 'Delete a deployment',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/deployments/:deployment_owner/:deployment_name',
    describeRoute({
      description:
        'Update properties of an existing deployment, including hardware, min/max instances, and the deployment\'s underlying model [version](https://replicate.com/docs/how-does-replicate-work#versions).\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -X PATCH \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"min_instances": 3, "max_instances": 10}\' \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator\n```\n\nThe response will be a JSON object describing the deployment:\n\n```json\n{\n  "owner": "acme",\n  "name": "my-app-image-generator",\n  "current_release": {\n    "number": 2,\n    "model": "stability-ai/sdxl",\n    "version": "da77bc59ee60423279fd632efb4795ab731d9e3ca9705ef3341091fb989b7eaf",\n    "created_at": "2024-02-15T16:32:57.018467Z",\n    "created_by": {\n      "type": "organization",\n      "username": "acme",\n      "name": "Acme Corp, Inc.",\n      "avatar_url": "https://cdn.replicate.com/avatars/acme.png",\n      "github_url": "https://github.com/acme"\n    },\n    "configuration": {\n      "hardware": "gpu-t4",\n      "min_instances": 3,\n      "max_instances": 10\n    }\n  }\n}\n```\n\nUpdating any deployment properties will increment the `number` field of the `current_release`.\n',
      operationId: 'deployments.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasDeploymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Update a deployment',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hardware: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
            }),
          ),
          max_instances: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(20),
            ).annotate({ description: 'The maximum number of instances for scaling.' }),
          ),
          min_instances: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ).annotate({ description: 'The minimum number of instances for scaling.' }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the model version that you want to deploy',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployments/:deployment_owner/:deployment_name/predictions',
    describeRoute({
      description:
        'Create a prediction for the deployment and inputs you provide.\n\nExample cURL request:\n\n```console\ncurl -s -X POST -H \'Prefer: wait\' \\\n  -d \'{"input": {"prompt": "A photo of a bear riding a bicycle over the moon"}}\' \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  -H \'Content-Type: application/json\' \\\n  https://api.replicate.com/v1/deployments/acme/my-app-image-generator/predictions\n```\n\nThe request will wait up to 60 seconds for the model to run. If this time is exceeded the prediction will be returned in a `"starting"` state and need to be retrieved using the `predictions.get` endpoint.\n\nFor a complete overview of the `deployments.predictions.create` API check out our documentation on [creating a prediction](https://replicate.com/docs/topics/predictions/create-a-prediction) which covers a variety of use cases.\n',
      operationId: 'deployments.predictions.create',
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
      summary: 'Create a prediction using a deployment',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_owner: Schema.String, deployment_name: Schema.String }),
      ),
    ),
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
    validator('json', Schema.toStandardSchemaV1(SchemasPredictionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
