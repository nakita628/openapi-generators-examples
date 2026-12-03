import { Elysia } from 'elysia'
import { HardwareModel } from './model'

export const hardware = new Elysia().get('/hardware', () => { throw new Error('Not implemented') }, {
  response: { 200: HardwareModel.hardwareListResponse200 },
  detail: {
    tags: [],
    summary: 'List available hardware for models',
    description:
      'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/hardware\n```\n\nThe response will be a JSON array of hardware objects:\n\n```json\n[\n    {"name": "CPU", "sku": "cpu"},\n    {"name": "Nvidia T4 GPU", "sku": "gpu-t4"},\n    {"name": "Nvidia A40 GPU", "sku": "gpu-a40-small"},\n    {"name": "Nvidia A40 (Large) GPU", "sku": "gpu-a40-large"},\n]\n```\n',
    operationId: 'hardware.list',
  },
})
