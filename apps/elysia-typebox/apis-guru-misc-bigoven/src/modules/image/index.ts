import { Elysia, t } from 'elysia'
import { SystemObjectSchema } from '../../components/schemas'
import { ImageModel } from './model'

export const image = new Elysia()
  .model({ SystemObject: SystemObjectSchema })
  .post('/image/avatar', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemObject', 400: t.Void(), 401: t.Void(), 415: t.Void() },
    detail: {
      tags: ['Images'],
      summary:
        'POST: /image/avatar\r\n             \r\n            Testing with Postman (validated 11/20/2015):\r\n            1) Remove the Content-Type header; add authentication information\r\n            2) On the request, click Body and choose "form-data", then add a line item with "key" column set to "file" and on the right,\r\n            change the type of the input from Text to File.  Browse and choose a JPG.',
      operationId: 'Images_UploadUserAvatar',
    },
  })
