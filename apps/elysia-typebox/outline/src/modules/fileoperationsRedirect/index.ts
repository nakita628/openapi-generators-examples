import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { FileoperationsRedirectModel } from './model'

export const fileoperationsRedirect = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/fileOperations.redirect', ({ body }) => { throw new Error('Not implemented') }, {
    body: FileoperationsRedirectModel.fileOperationsRedirectBody,
    response: {
      200: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: FileoperationsRedirectModel.fileOperationsRedirectResponse429,
    },
    detail: {
      tags: ['FileOperations'],
      summary: 'Retrieve the file',
      description:
        'Load the resulting file from where it is stored based on the id. A temporary, signed url with embedded credentials is generated on demand.',
      operationId: 'fileOperationsRedirect',
    },
  })
