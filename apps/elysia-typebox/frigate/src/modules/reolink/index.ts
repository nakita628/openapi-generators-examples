import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { ReolinkModel } from './model'

export const reolink = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/reolink/detect', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReolinkModel.reolink_detect_reolink_detect_getQuery,
    response: {
      200: ReolinkModel.reolink_detect_reolink_detect_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Reolink Detect',
      description:
        "**Access:** Admin role required.\n\nDetect Reolink camera capabilities and recommend optimal protocol.\n\nQueries the Reolink camera API to determine the camera's resolution\nand recommends either http-flv (for 5MP and below) or rtsp (for higher resolutions).",
      operationId: 'reolink_detect_reolink_detect_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
