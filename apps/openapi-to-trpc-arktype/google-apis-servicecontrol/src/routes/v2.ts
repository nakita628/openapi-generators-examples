import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttributeContextSchema,
  CheckResponseSchema,
  ReportResponseSchema,
  ResourceInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ServicesServiceNameCheck: t.procedure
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
        serviceName: 'string',
        'attributes?': AttributeContextSchema.describe(
          'Describes attributes about the operation being executed by the service.',
        ),
        'flags?': type('string').describe('Optional. Contains a comma-separated list of flags.'),
        'resources?': type(ResourceInfoSchema)
          .array()
          .describe('Describes the resources and the policies applied to each resource.'),
        'serviceConfigId?': type('string').describe(
          "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
        ),
      }),
    )
    .output(CheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ServicesServiceNameReport: t.procedure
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
        serviceName: 'string',
        'operations?': type(AttributeContextSchema)
          .array()
          .describe(
            'Describes the list of operations to be reported. Each operation is represented as an AttributeContext, and contains all attributes around an API access.',
          ),
        'serviceConfigId?': type('string').describe(
          "Specifies the version of the service configuration that should be used to process the request. Must not be empty. Set this field to 'latest' to specify using the latest configuration.",
        ),
      }),
    )
    .output(ReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
