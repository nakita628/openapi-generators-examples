import { Elysia } from 'elysia'
import { ErrorSchema, FileSchema, ResponseParametersSchema } from '../../components/schemas'
import { GetfileModel } from './model'

export const getfile = new Elysia()
  .model({ Error: ErrorSchema, File: FileSchema, ResponseParameters: ResponseParametersSchema })
  .post('/getFile', ({ body }) => { throw new Error('Not implemented') }, {
    body: GetfileModel.postGetFileBody,
    response: { 200: GetfileModel.postGetFileResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to get basic info about a file and prepare it for downloading. For the moment, bots can download files of up to 20MB in size. On success, a [File](https://core.telegram.org/bots/api/#file) object is returned. The file can then be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`, where `<file_path>` is taken from the response. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile) again.',
      operationId: 'postGetFile',
    },
  })
