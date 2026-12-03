import { Elysia, t } from 'elysia'
import { ErrorSchema, ErrorsSchema, UploadMediaSchema } from '../../components/schemas'
import { WhatsappMediaModel } from './model'

export const whatsappMedia = new Elysia()
  .model({ Error: ErrorSchema, Errors: ErrorsSchema, UploadMedia: UploadMediaSchema })
  .post('/whatsapp_media', ({ body }) => { throw new Error('Not implemented') }, {
    body: WhatsappMediaModel.uploadMediaBody,
    response: { 200: WhatsappMediaModel.uploadMediaResponse200, default: 'Errors' },
    detail: {
      tags: ['WhatsApp Media'],
      summary: 'Upload Media',
      description:
        'Upload media. Accepted media types include image/jpeg, image/png, video/mp4, video/3gpp, audio/aac, audio/ogg.',
      operationId: 'uploadMedia',
    },
  })
  .get('/whatsapp_media/:whatsapp_user_id/:media_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappMediaModel.getWhatsapp_mediaByWhatsapp_user_idByMedia_idParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: ['WhatsApp Media'],
      summary: 'Download Media',
      description:
        'Retrieve uploaded media. Media is typically available for 30 days after uploading.',
      operationId: 'getWhatsapp_mediaByWhatsapp_user_idByMedia_id',
    },
  })
  .delete('/whatsapp_media/:whatsapp_user_id/:media_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappMediaModel.deleteWhatsapp_mediaByWhatsapp_user_idByMedia_idParams,
    response: { 204: t.Void(), default: 'Errors' },
    detail: {
      tags: ['WhatsApp Media'],
      summary: 'Delete Media',
      description: 'Delete uploaded media.',
      operationId: 'deleteWhatsapp_mediaByWhatsapp_user_idByMedia_id',
    },
  })
