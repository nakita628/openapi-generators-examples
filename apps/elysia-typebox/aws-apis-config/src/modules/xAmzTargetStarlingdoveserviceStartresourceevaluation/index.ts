import { Elysia } from 'elysia'
import {
  BaseResourceIdSchema,
  ClientTokenSchema,
  EvaluationContextSchema,
  EvaluationContextIdentifierSchema,
  EvaluationModeSchema,
  EvaluationTimeoutSchema,
  IdempotentParameterMismatchSchema,
  InvalidParameterValueExceptionSchema,
  ResourceConfigurationSchema,
  ResourceConfigurationSchemaTypeSchema,
  ResourceDetailsSchema,
  ResourceEvaluationIdSchema,
  StartResourceEvaluationRequestSchema,
  StartResourceEvaluationResponseSchema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceStartresourceevaluationModel } from './model'

export const xAmzTargetStarlingdoveserviceStartresourceevaluation = new Elysia()
  .model({
    BaseResourceId: BaseResourceIdSchema,
    ClientToken: ClientTokenSchema,
    EvaluationContext: EvaluationContextSchema,
    EvaluationContextIdentifier: EvaluationContextIdentifierSchema,
    EvaluationMode: EvaluationModeSchema,
    EvaluationTimeout: EvaluationTimeoutSchema,
    IdempotentParameterMismatch: IdempotentParameterMismatchSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ResourceConfiguration: ResourceConfigurationSchema,
    ResourceConfigurationSchemaType: ResourceConfigurationSchemaTypeSchema,
    ResourceDetails: ResourceDetailsSchema,
    ResourceEvaluationId: ResourceEvaluationIdSchema,
    StartResourceEvaluationRequest: StartResourceEvaluationRequestSchema,
    StartResourceEvaluationResponse: StartResourceEvaluationResponseSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.StartResourceEvaluation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStarlingdoveserviceStartresourceevaluationModel.StartResourceEvaluationHeaders,
    body: 'StartResourceEvaluationRequest',
    response: {
      200: 'StartResourceEvaluationResponse',
      480: 'InvalidParameterValueException',
      481: 'IdempotentParameterMismatch',
    },
    detail: {
      tags: [],
      description:
        '<p>Runs an on-demand evaluation for the specified resource to determine whether the resource details will comply with configured Config rules. You can also use it for evaluation purposes. Config recommends using an evaluation context. It runs an execution against the resource details with all of the Config rules in your account that match with the specified proactive mode and resource type.</p> <note> <p>Ensure you have the <code>cloudformation:DescribeType</code> role setup to validate the resource type schema.</p> <p>You can find the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource type schema</a> in "<i>Amazon Web Services public extensions</i>" within the CloudFormation registry or with the following CLI commmand: <code>aws cloudformation describe-type --type-name "AWS::S3::Bucket" --type RESOURCE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry.html#registry-view">Managing extensions through the CloudFormation registry</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the CloudFormation User Guide.</p> </note>',
      operationId: 'StartResourceEvaluation',
    },
  })
