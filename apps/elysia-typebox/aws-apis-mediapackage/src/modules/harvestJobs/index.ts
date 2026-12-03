import { Elysia } from 'elysia'
import {
  CreateHarvestJobResponseSchema,
  DescribeHarvestJobResponseSchema,
  ForbiddenExceptionSchema,
  HarvestJobSchema,
  InternalServerErrorExceptionSchema,
  ListHarvestJobsResponseSchema,
  NotFoundExceptionSchema,
  S3DestinationSchema,
  ServiceUnavailableExceptionSchema,
  StatusSchema,
  TooManyRequestsExceptionSchema,
  UnprocessableEntityExceptionSchema,
  ListOfHarvestJobSchema,
  StringSchema,
} from '../../components/schemas'
import { HarvestJobsModel } from './model'

export const harvestJobs = new Elysia()
  .model({
    CreateHarvestJobResponse: CreateHarvestJobResponseSchema,
    DescribeHarvestJobResponse: DescribeHarvestJobResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    HarvestJob: HarvestJobSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListHarvestJobsResponse: ListHarvestJobsResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    S3Destination: S3DestinationSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Status: StatusSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnprocessableEntityException: UnprocessableEntityExceptionSchema,
    ListOfHarvestJob: ListOfHarvestJobSchema,
    String: StringSchema,
  })
  .get('/harvest_jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HarvestJobsModel.ListHarvestJobsQuery,
    headers: HarvestJobsModel.ListHarvestJobsHeaders,
    response: {
      200: 'ListHarvestJobsResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns a collection of HarvestJob records.',
      operationId: 'ListHarvestJobs',
    },
  })
  .post('/harvest_jobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: HarvestJobsModel.CreateHarvestJobHeaders,
    body: HarvestJobsModel.CreateHarvestJobBody,
    response: {
      200: 'CreateHarvestJobResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a new HarvestJob record.',
      operationId: 'CreateHarvestJob',
    },
  })
  .get('/harvest_jobs/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HarvestJobsModel.DescribeHarvestJobParams,
    headers: HarvestJobsModel.DescribeHarvestJobHeaders,
    response: {
      200: 'DescribeHarvestJobResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets details about an existing HarvestJob.',
      operationId: 'DescribeHarvestJob',
    },
  })
