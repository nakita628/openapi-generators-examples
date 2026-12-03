import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreateProvisionedProductPlanInputSchema,
  CreateProvisionedProductPlanOutputSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  InvalidStateExceptionSchema,
  NotificationArnSchema,
  NotificationArnsSchema,
  ParameterKeySchema,
  ParameterValueSchema,
  ProvisionedProductNameSchema,
  ProvisionedProductPlanNameSchema,
  ProvisionedProductPlanTypeSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  UpdateProvisioningParameterSchema,
  UpdateProvisioningParametersSchema,
  UsePreviousValueSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceCreateprovisionedproductplanModel } from './model'

export const xAmzTargetAws242servicecatalogserviceCreateprovisionedproductplan = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreateProvisionedProductPlanInput: CreateProvisionedProductPlanInputSchema,
    CreateProvisionedProductPlanOutput: CreateProvisionedProductPlanOutputSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    NotificationArn: NotificationArnSchema,
    NotificationArns: NotificationArnsSchema,
    ParameterKey: ParameterKeySchema,
    ParameterValue: ParameterValueSchema,
    ProvisionedProductName: ProvisionedProductNameSchema,
    ProvisionedProductPlanName: ProvisionedProductPlanNameSchema,
    ProvisionedProductPlanType: ProvisionedProductPlanTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    UpdateProvisioningParameter: UpdateProvisioningParameterSchema,
    UpdateProvisioningParameters: UpdateProvisioningParametersSchema,
    UsePreviousValue: UsePreviousValueSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceCreateprovisionedproductplanModel.CreateProvisionedProductPlanHeaders,
      body: 'CreateProvisionedProductPlanInput',
      response: {
        200: 'CreateProvisionedProductPlanOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
        482: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a plan.</p> <p>A plan includes the list of resources to be created (when provisioning a new product) or modified (when updating a provisioned product) when the plan is executed.</p> <p>You can create one plan for each provisioned product. To create a plan for an existing provisioned product, the product status must be AVAILABLE or TAINTED.</p> <p>To view the resource changes in the change set, use <a>DescribeProvisionedProductPlan</a>. To create or modify the provisioned product, use <a>ExecuteProvisionedProductPlan</a>.</p>',
        operationId: 'CreateProvisionedProductPlan',
      },
    },
  )
