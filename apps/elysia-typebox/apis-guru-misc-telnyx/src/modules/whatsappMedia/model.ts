import { t, type UnwrapSchema } from 'elysia'
import { UploadMediaSchema } from '../../components/schemas'

export const WhatsappMediaModel = {
  uploadMediaBody: t.Form(
    {
      media_content_type: t.String({ description: 'The content-type of the uplaoded media.' }),
      upload_file: t.File({ description: 'The media to store with WhatsApp.' }),
      whatsapp_user_id: t.String({ description: "The user's WhatsApp ID." }),
    },
    { title: 'Media Request Body', description: '' },
  ),
  uploadMediaResponse200: t.Object(
    { data: t.Optional(t.Array(UploadMediaSchema)) },
    { title: 'Upload Media.' },
  ),
  getWhatsapp_mediaByWhatsapp_user_idByMedia_idParams: t.Object({
    whatsapp_user_id: t.String(),
    media_id: t.String(),
  }),
  deleteWhatsapp_mediaByWhatsapp_user_idByMedia_idParams: t.Object({
    whatsapp_user_id: t.String(),
    media_id: t.String(),
  }),
} as const

export type WhatsappMediaModel = {
  [k in keyof typeof WhatsappMediaModel]: UnwrapSchema<(typeof WhatsappMediaModel)[k]>
}
