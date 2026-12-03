import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { OnvifModel } from './model'

export const onvif = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/onvif/probe', ({ query }) => { throw new Error('Not implemented') }, {
    query: OnvifModel.onvif_probe_onvif_probe_getQuery,
    response: {
      200: OnvifModel.onvif_probe_onvif_probe_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Probe ONVIF device',
      description:
        '**Access:** Admin role required.\n\nProbe an ONVIF device to determine capabilities and optionally test available stream URIs. Query params: host (required), port (default 80), username, password, test (boolean), auth_type (basic or digest, default basic).',
      operationId: 'onvif_probe_onvif_probe_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
