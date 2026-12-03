import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  VLMMonitorRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { VlmModel } from './model'

export const vlm = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    VLMMonitorRequest: VLMMonitorRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/vlm/monitor', () => { throw new Error('Not implemented') }, {
    response: { 200: VlmModel.get_vlm_monitor_vlm_monitor_getResponse200 },
    detail: {
      tags: ['Chat'],
      summary: 'Get current VLM watch job',
      description:
        '**Access:** Admin role required.\n\nReturns the current (or most recently completed) VLM watch job.',
      operationId: 'get_vlm_monitor_vlm_monitor_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/vlm/monitor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VLMMonitorRequest',
    response: {
      200: VlmModel.start_vlm_monitor_vlm_monitor_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Chat'],
      summary: 'Start a VLM watch job',
      description:
        '**Access:** Admin role required.\n\nStart monitoring a camera with the vision provider. The VLM analyzes live frames until the specified condition is met, then sends a notification. Only one watch job can run at a time.',
      operationId: 'start_vlm_monitor_vlm_monitor_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/vlm/monitor', () => { throw new Error('Not implemented') }, {
    response: { 200: VlmModel.cancel_vlm_monitor_vlm_monitor_deleteResponse200 },
    detail: {
      tags: ['Chat'],
      summary: 'Cancel the current VLM watch job',
      description:
        '**Access:** Admin role required.\n\nCancels the running watch job if one exists.',
      operationId: 'cancel_vlm_monitor_vlm_monitor_delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
