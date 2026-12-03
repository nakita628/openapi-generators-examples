import { Elysia, t } from 'elysia'
import { StorageCommitmentModel } from './model'

export const storageCommitment = new Elysia()
  .get('/storage-commitment/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StorageCommitmentModel.getStorageCommitmentByIdParams,
    response: { 200: StorageCommitmentModel.getStorageCommitmentByIdResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Get storage commitment report',
      description:
        'Get the storage commitment report whose identifier is provided in the URL: https://book.orthanc-server.com/users/storage-commitment.html#storage-commitment-scu',
      operationId: 'getStorageCommitmentById',
    },
  })
  .post('/storage-commitment/:id/remove', ({ params }) => { throw new Error('Not implemented') }, {
    params: StorageCommitmentModel.postStorageCommitmentByIdRemoveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Remove after storage commitment',
      description:
        'Remove out of Orthanc, the DICOM instances that have been reported to have been properly received the storage commitment report whose identifier is provided in the URL. This is only possible if the `Status` of the storage commitment report is `Success`. https://book.orthanc-server.com/users/storage-commitment.html#removing-the-instances',
      operationId: 'postStorageCommitmentByIdRemove',
    },
  })
