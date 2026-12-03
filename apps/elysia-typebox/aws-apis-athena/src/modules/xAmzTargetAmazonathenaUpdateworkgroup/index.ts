import { Elysia } from 'elysia'
import {
  AclConfigurationSchema,
  AwsAccountIdSchema,
  BoxedBooleanSchema,
  BytesScannedCutoffValueSchema,
  CustomerContentEncryptionConfigurationSchema,
  EncryptionConfigurationSchema,
  EncryptionOptionSchema,
  EngineVersionSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  KmsKeySchema,
  NameStringSchema,
  ResultConfigurationUpdatesSchema,
  ResultOutputLocationSchema,
  RoleArnSchema,
  S3AclOptionSchema,
  StringSchema,
  UpdateWorkGroupInputSchema,
  UpdateWorkGroupOutputSchema,
  WorkGroupConfigurationUpdatesSchema,
  WorkGroupDescriptionStringSchema,
  WorkGroupNameSchema,
  WorkGroupStateSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaUpdateworkgroupModel } from './model'

export const xAmzTargetAmazonathenaUpdateworkgroup = new Elysia()
  .model({
    AclConfiguration: AclConfigurationSchema,
    AwsAccountId: AwsAccountIdSchema,
    BoxedBoolean: BoxedBooleanSchema,
    BytesScannedCutoffValue: BytesScannedCutoffValueSchema,
    CustomerContentEncryptionConfiguration: CustomerContentEncryptionConfigurationSchema,
    EncryptionConfiguration: EncryptionConfigurationSchema,
    EncryptionOption: EncryptionOptionSchema,
    EngineVersion: EngineVersionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KmsKey: KmsKeySchema,
    NameString: NameStringSchema,
    ResultConfigurationUpdates: ResultConfigurationUpdatesSchema,
    ResultOutputLocation: ResultOutputLocationSchema,
    RoleArn: RoleArnSchema,
    S3AclOption: S3AclOptionSchema,
    String: StringSchema,
    UpdateWorkGroupInput: UpdateWorkGroupInputSchema,
    UpdateWorkGroupOutput: UpdateWorkGroupOutputSchema,
    WorkGroupConfigurationUpdates: WorkGroupConfigurationUpdatesSchema,
    WorkGroupDescriptionString: WorkGroupDescriptionStringSchema,
    WorkGroupName: WorkGroupNameSchema,
    WorkGroupState: WorkGroupStateSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.UpdateWorkGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaUpdateworkgroupModel.UpdateWorkGroupHeaders,
    body: 'UpdateWorkGroupInput',
    response: {
      200: 'UpdateWorkGroupOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        "Updates the workgroup with the specified name. The workgroup's name cannot be changed. Only <code>ConfigurationUpdates</code> can be specified.",
      operationId: 'UpdateWorkGroup',
    },
  })
