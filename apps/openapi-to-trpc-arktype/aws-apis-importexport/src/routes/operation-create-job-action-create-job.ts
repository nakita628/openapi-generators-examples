import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const OperationCreateJobActionCreateJobRouter = t.router({
  getOperationCreateJobActionCreateJob: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'CreateJob'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        JobType: type("'Import' | 'Export'").describe(
          'Specifies whether the job to initiate is an import or export job.',
        ),
        Manifest: type('string').describe('The UTF-8 encoded text of the manifest file.'),
        'ManifestAddendum?': type('string').describe('For internal use only.'),
        ValidateOnly: type('boolean').describe(
          'Validate the manifest and parameter values in the request but do not actually create a job.',
        ),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: "'CreateJob'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationCreateJobActionCreateJob: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'CreateJob'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        Operation: "'CreateJob'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
