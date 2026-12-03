import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddThingsToThingGroupParamsSchema,
  CreateMitigationActionResponseSchema,
  DeleteMitigationActionResponseSchema,
  DescribeMitigationActionResponseSchema,
  EnableIoTLoggingParamsSchema,
  ListMitigationActionsResponseSchema,
  PublishFindingToSnsParamsSchema,
  ReplaceDefaultPolicyVersionParamsSchema,
  TagSchema,
  UpdateCACertificateParamsSchema,
  UpdateDeviceCertificateParamsSchema,
  UpdateMitigationActionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mitigationactionsRouter = t.router({
  getMitigationactionsActionsActionName: t.procedure
    .input(
      type({
        actionName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeMitigationActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMitigationactionsActionsActionName: t.procedure
    .input(
      type({
        actionName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the IAM role that is used to apply the mitigation action.'),
        actionParams: type({
          'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
            ),
          ),
          'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
            ),
          ),
          'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
            ),
          ),
          'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
            ),
          ),
          'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
            ),
          ),
          'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
            ),
          ),
        }).describe(
          'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
        ),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata that can be used to manage the mitigation action.'),
      }),
    )
    .output(CreateMitigationActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMitigationactionsActionsActionName: t.procedure
    .input(
      type({
        actionName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteMitigationActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMitigationactionsActionsActionName: t.procedure
    .input(
      type({
        actionName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'roleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the IAM role that is used to apply the mitigation action.'),
        'actionParams?': type({
          'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
            ),
          ),
          'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
            ),
          ),
          'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
            ),
          ),
          'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
            ),
          ),
          'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
            ),
          ),
          'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
            ),
          ),
        }).describe(
          'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
        ),
      }),
    )
    .output(UpdateMitigationActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMitigationactionsActions: t.procedure
    .input(
      type({
        'actionType?':
          "'UPDATE_DEVICE_CERTIFICATE' | 'UPDATE_CA_CERTIFICATE' | 'ADD_THINGS_TO_THING_GROUP' | 'REPLACE_DEFAULT_POLICY_VERSION' | 'ENABLE_IOT_LOGGING' | 'PUBLISH_FINDING_TO_SNS'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'nextToken?': 'string',
      }),
    )
    .output(ListMitigationActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
