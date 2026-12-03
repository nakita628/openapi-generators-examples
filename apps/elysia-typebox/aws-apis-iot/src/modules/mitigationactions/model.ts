import { t, type UnwrapSchema } from 'elysia'
import {
  AddThingsToThingGroupParamsSchema,
  EnableIoTLoggingParamsSchema,
  PublishFindingToSnsParamsSchema,
  ReplaceDefaultPolicyVersionParamsSchema,
  TagSchema,
  UpdateCACertificateParamsSchema,
  UpdateDeviceCertificateParamsSchema,
} from '../../components/schemas'

export const MitigationactionsModel = {
  DescribeMitigationActionParams: t.Object({
    actionName: t.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 }),
  }),
  DescribeMitigationActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMitigationActionParams: t.Object({
    actionName: t.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 }),
  }),
  CreateMitigationActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMitigationActionBody: t.Object({
    roleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description: 'The ARN of the IAM role that is used to apply the mitigation action.',
    }),
    actionParams: t.Object(
      {
        updateDeviceCertificateParams: t.Optional(
          t.Intersect([UpdateDeviceCertificateParamsSchema, t.Unknown()]),
        ),
        updateCACertificateParams: t.Optional(
          t.Intersect([UpdateCACertificateParamsSchema, t.Unknown()]),
        ),
        addThingsToThingGroupParams: t.Optional(
          t.Intersect([AddThingsToThingGroupParamsSchema, t.Unknown()]),
        ),
        replaceDefaultPolicyVersionParams: t.Optional(
          t.Intersect([ReplaceDefaultPolicyVersionParamsSchema, t.Unknown()]),
        ),
        enableIoTLoggingParams: t.Optional(
          t.Intersect([EnableIoTLoggingParamsSchema, t.Unknown()]),
        ),
        publishFindingToSnsParams: t.Optional(
          t.Intersect([PublishFindingToSnsParamsSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
      },
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description: 'Metadata that can be used to manage the mitigation action.',
      }),
    ),
  }),
  DeleteMitigationActionParams: t.Object({
    actionName: t.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 }),
  }),
  DeleteMitigationActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMitigationActionParams: t.Object({
    actionName: t.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 }),
  }),
  UpdateMitigationActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMitigationActionBody: t.Object({
    roleArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description: 'The ARN of the IAM role that is used to apply the mitigation action.',
      }),
    ),
    actionParams: t.Optional(
      t.Object(
        {
          updateDeviceCertificateParams: t.Optional(
            t.Intersect([UpdateDeviceCertificateParamsSchema, t.Unknown()]),
          ),
          updateCACertificateParams: t.Optional(
            t.Intersect([UpdateCACertificateParamsSchema, t.Unknown()]),
          ),
          addThingsToThingGroupParams: t.Optional(
            t.Intersect([AddThingsToThingGroupParamsSchema, t.Unknown()]),
          ),
          replaceDefaultPolicyVersionParams: t.Optional(
            t.Intersect([ReplaceDefaultPolicyVersionParamsSchema, t.Unknown()]),
          ),
          enableIoTLoggingParams: t.Optional(
            t.Intersect([EnableIoTLoggingParamsSchema, t.Unknown()]),
          ),
          publishFindingToSnsParams: t.Optional(
            t.Intersect([PublishFindingToSnsParamsSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
        },
      ),
    ),
  }),
  ListMitigationActionsQuery: t.Object({
    actionType: t.Optional(
      t.UnionEnum(
        [
          'UPDATE_DEVICE_CERTIFICATE',
          'UPDATE_CA_CERTIFICATE',
          'ADD_THINGS_TO_THING_GROUP',
          'REPLACE_DEFAULT_POLICY_VERSION',
          'ENABLE_IOT_LOGGING',
          'PUBLISH_FINDING_TO_SNS',
        ],
        { default: undefined },
      ),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListMitigationActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type MitigationactionsModel = {
  [k in keyof typeof MitigationactionsModel]: UnwrapSchema<(typeof MitigationactionsModel)[k]>
}
