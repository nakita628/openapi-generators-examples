import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const hardwareHandler = new Hono().get(
  '/hardware',
  describeRoute({
    description:
      'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/hardware\n```\n\nThe response will be a JSON array of hardware objects:\n\n```json\n[\n    {"name": "CPU", "sku": "cpu"},\n    {"name": "Nvidia T4 GPU", "sku": "gpu-t4"},\n    {"name": "Nvidia A40 GPU", "sku": "gpu-a40-small"},\n    {"name": "Nvidia A40 (Large) GPU", "sku": "gpu-a40-large"},\n]\n```\n',
    operationId: 'hardware.list',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the hardware.' }),
                    ),
                    sku: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The SKU of the hardware.' }),
                    ),
                  }),
                ),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: 'List available hardware for models',
  }),
  (c) => { throw new Error('Not implemented') },
)
