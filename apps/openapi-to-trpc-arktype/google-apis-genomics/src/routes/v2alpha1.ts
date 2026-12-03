import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CheckInResponseSchema,
  EmptySchema,
  ListOperationsResponseSchema,
  OperationSchema,
  PipelineSchema,
  StatusSchema,
  TimestampedEventSchema,
  WorkerStatusSchema,
} from '../components'

const t = initTRPC.create()

export const v2alpha1Router = t.router({
  postV2alpha1PipelinesRun: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'labels?': type({ '[string]': 'string' }).describe(
          'User-defined labels to associate with the returned operation. These labels are not propagated to any Google Cloud Platform resources used by the operation, and can be modified at any time. To associate labels with resources created while executing the operation, see the appropriate resource message (for example, `VirtualMachine`).',
        ),
        'pipeline?': PipelineSchema.describe('Required. The description of the pipeline to run.'),
        'pubSubTopic?': type('string').describe(
          'The name of an existing Pub/Sub topic. The server will publish messages to this topic whenever the status of the operation changes. The Genomics Service Agent account must have publisher permissions to the specified topic or notifications will not be sent.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1WorkersIdCheckIn: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'deadlineExpired?': EmptySchema.describe(
          'The deadline has expired and the worker needs more time.',
        ),
        'event?': type({
          '[string]': type('unknown').describe(
            'Properties of the object. Contains field @type with type URL.',
          ),
        }).describe('A workflow specific event occurred.'),
        'events?': type(TimestampedEventSchema).array().describe('A list of timestamped events.'),
        'result?': StatusSchema.describe('The operation has finished with the given result.'),
        'sosReport?': type('string').describe('An SOS report for an unexpected VM failure.'),
        'workerStatus?': WorkerStatusSchema.describe('Data about the status of the worker VM.'),
      }),
    )
    .output(CheckInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1IdCheckIn: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'deadlineExpired?': EmptySchema.describe(
          'The deadline has expired and the worker needs more time.',
        ),
        'event?': type({
          '[string]': type('unknown').describe(
            'Properties of the object. Contains field @type with type URL.',
          ),
        }).describe('A workflow specific event occurred.'),
        'events?': type(TimestampedEventSchema).array().describe('A list of timestamped events.'),
        'result?': StatusSchema.describe('The operation has finished with the given result.'),
        'sosReport?': type('string').describe('An SOS report for an unexpected VM failure.'),
        'workerStatus?': WorkerStatusSchema.describe('Data about the status of the worker VM.'),
      }),
    )
    .output(CheckInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2alpha1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
