import { Elysia } from 'elysia'
import {
  DescribeReleaseLabelInputSchema,
  DescribeReleaseLabelOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxResultsNumberSchema,
  OSReleaseSchema,
  OSReleaseListSchema,
  SimplifiedApplicationSchema,
  SimplifiedApplicationListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceDescribereleaselabelModel } from './model'

export const xAmzTargetElasticmapreduceDescribereleaselabel = new Elysia()
  .model({
    DescribeReleaseLabelInput: DescribeReleaseLabelInputSchema,
    DescribeReleaseLabelOutput: DescribeReleaseLabelOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxResultsNumber: MaxResultsNumberSchema,
    OSRelease: OSReleaseSchema,
    OSReleaseList: OSReleaseListSchema,
    SimplifiedApplication: SimplifiedApplicationSchema,
    SimplifiedApplicationList: SimplifiedApplicationListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceDescribereleaselabelModel.DescribeReleaseLabelHeaders,
    body: 'DescribeReleaseLabelInput',
    response: {
      200: 'DescribeReleaseLabelOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Provides EMR release label details, such as releases available the region where the API request is run, and the available applications for a specific EMR release label. Can also list EMR release versions that support a specified version of Spark.',
      operationId: 'DescribeReleaseLabel',
    },
  })
