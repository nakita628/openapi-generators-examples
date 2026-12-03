import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const OperationUpdateJobActionUpdateJobRouter = t.router({
  getOperationUpdateJobActionUpdateJob: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'UpdateJob'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        JobId: type('string').describe('A unique identifier which refers to a particular job.'),
        Manifest: type('string').describe('The UTF-8 encoded text of the manifest file.'),
        JobType: type("'Import' | 'Export'").describe(
          'Specifies whether the job to initiate is an import or export job.',
        ),
        ValidateOnly: type('boolean').describe(
          'Validate the manifest and parameter values in the request but do not actually create a job.',
        ),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: "'UpdateJob'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationUpdateJobActionUpdateJob: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'UpdateJob'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        Operation: "'UpdateJob'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
