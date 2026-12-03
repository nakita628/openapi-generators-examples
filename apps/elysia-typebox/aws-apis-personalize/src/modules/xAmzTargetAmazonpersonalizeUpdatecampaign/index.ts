import { Elysia } from 'elysia'
import {
  ArnSchema,
  CampaignConfigSchema,
  HyperParametersSchema,
  InvalidInputExceptionSchema,
  ParameterValueSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TransactionsPerSecondSchema,
  UpdateCampaignRequestSchema,
  UpdateCampaignResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeUpdatecampaignModel } from './model'

export const xAmzTargetAmazonpersonalizeUpdatecampaign = new Elysia()
  .model({
    Arn: ArnSchema,
    CampaignConfig: CampaignConfigSchema,
    HyperParameters: HyperParametersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ParameterValue: ParameterValueSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TransactionsPerSecond: TransactionsPerSecondSchema,
    UpdateCampaignRequest: UpdateCampaignRequestSchema,
    UpdateCampaignResponse: UpdateCampaignResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.UpdateCampaign', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeUpdatecampaignModel.UpdateCampaignHeaders,
    body: 'UpdateCampaignRequest',
    response: {
      200: 'UpdateCampaignResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a campaign by either deploying a new solution or changing the value of the campaign\'s <code>minProvisionedTPS</code> parameter.</p> <p>To update a campaign, the campaign status must be ACTIVE or CREATE FAILED. Check the campaign status using the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> operation.</p> <note> <p>You can still get recommendations from a campaign while an update is in progress. The campaign will use the previous solution version and campaign configuration to generate recommendations until the latest campaign update status is <code>Active</code>. </p> </note> <p>For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.</p>',
      operationId: 'UpdateCampaign',
    },
  })
