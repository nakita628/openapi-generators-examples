import { Elysia } from 'elysia'
import {
  ActivationCodeSchema,
  ActivationDescriptionSchema,
  ActivationIdSchema,
  CreateActivationRequestSchema,
  CreateActivationResultSchema,
  DefaultInstanceNameSchema,
  ExpirationDateSchema,
  IamRoleSchema,
  InternalServerErrorSchema,
  InvalidParametersSchema,
  RegistrationLimitSchema,
  RegistrationMetadataItemSchema,
  RegistrationMetadataKeySchema,
  RegistrationMetadataListSchema,
  RegistrationMetadataValueSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmCreateactivationModel } from './model'

export const xAmzTargetAmazonssmCreateactivation = new Elysia()
  .model({
    ActivationCode: ActivationCodeSchema,
    ActivationDescription: ActivationDescriptionSchema,
    ActivationId: ActivationIdSchema,
    CreateActivationRequest: CreateActivationRequestSchema,
    CreateActivationResult: CreateActivationResultSchema,
    DefaultInstanceName: DefaultInstanceNameSchema,
    ExpirationDate: ExpirationDateSchema,
    IamRole: IamRoleSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameters: InvalidParametersSchema,
    RegistrationLimit: RegistrationLimitSchema,
    RegistrationMetadataItem: RegistrationMetadataItemSchema,
    RegistrationMetadataKey: RegistrationMetadataKeySchema,
    RegistrationMetadataList: RegistrationMetadataListSchema,
    RegistrationMetadataValue: RegistrationMetadataValueSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.CreateActivation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmCreateactivationModel.CreateActivationHeaders,
    body: 'CreateActivationRequest',
    response: {
      200: 'CreateActivationResult',
      480: 'InvalidParameters',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Generates an activation code and activation ID you can use to register your on-premises servers, edge devices, or virtual machine (VM) with Amazon Web Services Systems Manager. Registering these machines with Systems Manager makes it possible to manage them using Systems Manager capabilities. You use the activation code and ID when installing SSM Agent on machines in your hybrid environment. For more information about requirements for managing on-premises machines using Systems Manager, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-managedinstances.html">Setting up Amazon Web Services Systems Manager for hybrid environments</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>Amazon Elastic Compute Cloud (Amazon EC2) instances, edge devices, and on-premises servers and VMs that are configured for Systems Manager are all called <i>managed nodes</i>.</p> </note>',
      operationId: 'CreateActivation',
    },
  })
