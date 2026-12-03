import { t, type UnwrapSchema } from 'elysia'

export const StorageCommitmentModel = {
  getStorageCommitmentByIdParams: t.Object({ id: t.String() }),
  getStorageCommitmentByIdResponse200: t.Object(
    {
      Failures: t.Optional(
        t.Array(t.Object({}), {
          description:
            'List of failures that have been encountered during the storage commitment request',
        }),
      ),
      RemoteAET: t.Optional(t.String({ description: 'AET of the remote DICOM modality' })),
      Status: t.Optional(
        t.String({
          description:
            'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
        }),
      ),
      Success: t.Optional(
        t.Array(t.Object({}), {
          description:
            'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
        }),
      ),
    },
    { description: '' },
  ),
  postStorageCommitmentByIdRemoveParams: t.Object({ id: t.String() }),
} as const

export type StorageCommitmentModel = {
  [k in keyof typeof StorageCommitmentModel]: UnwrapSchema<(typeof StorageCommitmentModel)[k]>
}
