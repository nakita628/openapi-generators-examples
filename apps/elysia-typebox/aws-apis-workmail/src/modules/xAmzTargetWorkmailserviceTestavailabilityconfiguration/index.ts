import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DomainNameSchema,
  EwsAvailabilityProviderSchema,
  ExternalUserNameSchema,
  InvalidParameterExceptionSchema,
  LambdaArnSchema,
  LambdaAvailabilityProviderSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PasswordSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TestAvailabilityConfigurationRequestSchema,
  TestAvailabilityConfigurationResponseSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceTestavailabilityconfigurationModel } from './model'

export const xAmzTargetWorkmailserviceTestavailabilityconfiguration = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DomainName: DomainNameSchema,
    EwsAvailabilityProvider: EwsAvailabilityProviderSchema,
    ExternalUserName: ExternalUserNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LambdaArn: LambdaArnSchema,
    LambdaAvailabilityProvider: LambdaAvailabilityProviderSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Password: PasswordSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    TestAvailabilityConfigurationRequest: TestAvailabilityConfigurationRequestSchema,
    TestAvailabilityConfigurationResponse: TestAvailabilityConfigurationResponseSchema,
    Url: UrlSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceTestavailabilityconfigurationModel.TestAvailabilityConfigurationHeaders,
    body: 'TestAvailabilityConfigurationRequest',
    response: {
      200: 'TestAvailabilityConfigurationResponse',
      480: 'OrganizationNotFoundException',
      481: 'OrganizationStateException',
      482: 'ResourceNotFoundException',
      483: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        '<p>Performs a test on an availability provider to ensure that access is allowed. For EWS, it verifies the provided credentials can be used to successfully log in. For Lambda, it verifies that the Lambda function can be invoked and that the resource access policy was configured to deny anonymous access. An anonymous invocation is one done without providing either a <code>SourceArn</code> or <code>SourceAccount</code> header.</p> <note> <p>The request must contain either one provider definition (<code>EwsProvider</code> or <code>LambdaProvider</code>) or the <code>DomainName</code> parameter. If the <code>DomainName</code> parameter is provided, the configuration stored under the <code>DomainName</code> will be tested.</p> </note>',
      operationId: 'TestAvailabilityConfiguration',
    },
  })
