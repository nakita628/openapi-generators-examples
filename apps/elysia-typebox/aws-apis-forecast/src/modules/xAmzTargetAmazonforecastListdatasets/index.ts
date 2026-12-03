import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetSummarySchema,
  DatasetTypeSchema,
  DatasetsSchema,
  DomainSchema,
  InvalidNextTokenExceptionSchema,
  ListDatasetsRequestSchema,
  ListDatasetsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListdatasetsModel } from './model'

export const xAmzTargetAmazonforecastListdatasets = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetSummary: DatasetSummarySchema,
    DatasetType: DatasetTypeSchema,
    Datasets: DatasetsSchema,
    Domain: DomainSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDatasetsRequest: ListDatasetsRequestSchema,
    ListDatasetsResponse: ListDatasetsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListDatasets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListdatasetsModel.ListDatasetsQuery,
    headers: XAmzTargetAmazonforecastListdatasetsModel.ListDatasetsHeaders,
    body: 'ListDatasetsRequest',
    response: { 200: 'ListDatasetsResponse', 480: 'InvalidNextTokenException' },
    detail: {
      tags: [],
      description:
        'Returns a list of datasets created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation. For each dataset, a summary of its properties, including its Amazon Resource Name (ARN), is returned. To retrieve the complete set of properties, use the ARN with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation.',
      operationId: 'ListDatasets',
    },
  })
