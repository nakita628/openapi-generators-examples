import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetSummarySchema,
  DatasetTypeSchema,
  DatasetsSchema,
  DateSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDatasetsRequestSchema,
  ListDatasetsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListdatasetsModel } from './model'

export const xAmzTargetAmazonpersonalizeListdatasets = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetSummary: DatasetSummarySchema,
    DatasetType: DatasetTypeSchema,
    Datasets: DatasetsSchema,
    Date: DateSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDatasetsRequest: ListDatasetsRequestSchema,
    ListDatasetsResponse: ListDatasetsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListDatasets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListdatasetsModel.ListDatasetsQuery,
    headers: XAmzTargetAmazonpersonalizeListdatasetsModel.ListDatasetsHeaders,
    body: 'ListDatasetsRequest',
    response: {
      200: 'ListDatasetsResponse',
      480: 'InvalidInputException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Returns the list of datasets contained in the given dataset group. The response provides the properties for each dataset, including the Amazon Resource Name (ARN). For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
      operationId: 'ListDatasets',
    },
  })
