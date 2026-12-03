import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const storageCommitmentRouter = t.router({
  getStorageCommitmentId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'Failures?': type(type({}))
          .array()
          .describe(
            'List of failures that have been encountered during the storage commitment request',
          ),
        'RemoteAET?': type('string').describe('AET of the remote DICOM modality'),
        'Status?': type('string').describe(
          'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
        ),
        'Success?': type(type({}))
          .array()
          .describe(
            'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
          ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageCommitmentIdRemove: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
