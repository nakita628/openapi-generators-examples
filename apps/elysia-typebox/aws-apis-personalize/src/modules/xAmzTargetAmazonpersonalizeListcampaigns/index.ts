import { Elysia } from 'elysia'
import {
  ArnSchema,
  CampaignSummarySchema,
  CampaignsSchema,
  DateSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCampaignsRequestSchema,
  ListCampaignsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListcampaignsModel } from './model'

export const xAmzTargetAmazonpersonalizeListcampaigns = new Elysia()
  .model({
    Arn: ArnSchema,
    CampaignSummary: CampaignSummarySchema,
    Campaigns: CampaignsSchema,
    Date: DateSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListCampaignsRequest: ListCampaignsRequestSchema,
    ListCampaignsResponse: ListCampaignsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListCampaigns', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListcampaignsModel.ListCampaignsQuery,
    headers: XAmzTargetAmazonpersonalizeListcampaignsModel.ListCampaignsHeaders,
    body: 'ListCampaignsRequest',
    response: {
      200: 'ListCampaignsResponse',
      480: 'InvalidInputException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of campaigns that use the given solution. When a solution is not specified, all the campaigns associated with the account are listed. The response provides the properties for each campaign, including the Amazon Resource Name (ARN). For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.',
      operationId: 'ListCampaigns',
    },
  })
