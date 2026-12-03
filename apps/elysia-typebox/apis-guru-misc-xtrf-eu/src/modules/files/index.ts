import { Elysia, t } from 'elysia'
import { FilesModel } from './model'

export const files = new Elysia().post('/files', ({ body }) => { throw new Error('Not implemented') }, {
  body: FilesModel.uploadFileBody,
  response: { default: t.Void() },
  detail: {
    tags: ['Files'],
    summary:
      'Uploads a temporary file (ie. for XML import). Returns token which can be used in other API calls.',
    description:
      'When a file is required by an operation (ie. task creation) it must be uploaded previously to the API.\nUploading a file will result in a file token, which can be used to reference this file in other API calls.\n Each file must be uploaded separately.\n Keep in mind that file token has limited validity (ie. 10 minutes).\n Therefore files must be uploaded just before issuing API call which reference them.\n',
    operationId: 'uploadFile',
  },
})
