import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MediaRequestBodySchema,
  GenericErrorResponseResponse,
  UploadMediaResponseResponse,
  UploadedMediaResponseResponse,
} from '../components'

export const whatsappMediaHandler = new Hono()
  .post(
    '/whatsapp_media',
    describeRoute({
      deprecated: false,
      description:
        'Upload media. Accepted media types include image/jpeg, image/png, video/mp4, video/3gpp, audio/aac, audio/ogg.',
      operationId: 'uploadMedia',
      responses: { '200': UploadMediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Upload Media',
      tags: ['WhatsApp Media'],
    }),
    validator('form', MediaRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve uploaded media. Media is typically available for 30 days after uploading.',
      responses: { '200': UploadedMediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Download Media',
      tags: ['WhatsApp Media'],
    }),
    validator('param', v.object({ whatsapp_user_id: v.string(), media_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    describeRoute({
      deprecated: false,
      description: 'Delete uploaded media.',
      responses: {
        '204': { description: 'Request successful, empty response body.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete Media',
      tags: ['WhatsApp Media'],
    }),
    validator('param', v.object({ whatsapp_user_id: v.string(), media_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
