import { Elysia } from 'elysia'
import {
  ArnSchema,
  CampaignSchema,
  CampaignConfigSchema,
  CampaignUpdateSummarySchema,
  DateSchema,
  DescribeCampaignRequestSchema,
  DescribeCampaignResponseSchema,
  FailureReasonSchema,
  HyperParametersSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  ParameterValueSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
  TransactionsPerSecondSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribecampaignModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribecampaign = new Elysia()
  .model({
    Arn: ArnSchema,
    Campaign: CampaignSchema,
    CampaignConfig: CampaignConfigSchema,
    CampaignUpdateSummary: CampaignUpdateSummarySchema,
    Date: DateSchema,
    DescribeCampaignRequest: DescribeCampaignRequestSchema,
    DescribeCampaignResponse: DescribeCampaignResponseSchema,
    FailureReason: FailureReasonSchema,
    HyperParameters: HyperParametersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    ParameterValue: ParameterValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
    TransactionsPerSecond: TransactionsPerSecondSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeCampaign', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescribecampaignModel.DescribeCampaignHeaders,
    body: 'DescribeCampaignRequest',
    response: {
      200: 'DescribeCampaignResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the given campaign, including its status.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul> <p>When the <code>status</code> is <code>CREATE FAILED</code>, the response includes the <code>failureReason</code> key, which describes why.</p> <p>For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.</p>',
      operationId: 'DescribeCampaign',
    },
  })
