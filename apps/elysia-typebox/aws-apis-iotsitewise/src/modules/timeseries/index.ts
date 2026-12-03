import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  ConflictingOperationExceptionSchema,
  DescribeTimeSeriesResponseSchema,
  IDSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTimeSeriesResponseSchema,
  NameSchema,
  NextTokenSchema,
  PropertyAliasSchema,
  PropertyDataTypeSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimeSeriesIdSchema,
  TimeSeriesSummariesSchema,
  TimeSeriesSummarySchema,
  TimestampSchema,
} from '../../components/schemas'
import { TimeseriesModel } from './model'

export const timeseries = new Elysia()
  .model({
    ARN: ARNSchema,
    ConflictingOperationException: ConflictingOperationExceptionSchema,
    DescribeTimeSeriesResponse: DescribeTimeSeriesResponseSchema,
    ID: IDSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTimeSeriesResponse: ListTimeSeriesResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    PropertyAlias: PropertyAliasSchema,
    PropertyDataType: PropertyDataTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimeSeriesId: TimeSeriesIdSchema,
    TimeSeriesSummaries: TimeSeriesSummariesSchema,
    TimeSeriesSummary: TimeSeriesSummarySchema,
    Timestamp: TimestampSchema,
  })
  .post('/timeseries/associate/#alias&assetId&propertyId', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TimeseriesModel.AssociateTimeSeriesToAssetPropertyQuery,
    headers: TimeseriesModel.AssociateTimeSeriesToAssetPropertyHeaders,
    body: TimeseriesModel.AssociateTimeSeriesToAssetPropertyBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'ConflictingOperationException',
    },
    detail: {
      tags: [],
      description: 'Associates a time series (data stream) with an asset property.',
      operationId: 'AssociateTimeSeriesToAssetProperty',
    },
  })
  .post('/timeseries/delete', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TimeseriesModel.DeleteTimeSeriesQuery,
    headers: TimeseriesModel.DeleteTimeSeriesHeaders,
    body: TimeseriesModel.DeleteTimeSeriesBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'ConflictingOperationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a time series (data stream). If you delete a time series that's associated with an asset property, the asset property still exists, but the time series will no longer be associated with this asset property.</p> <p>To identify a time series, do one of the following:</p> <ul> <li> <p>If the time series isn't associated with an asset property, specify the <code>alias</code> of the time series.</p> </li> <li> <p>If the time series is associated with an asset property, specify one of the following: </p> <ul> <li> <p>The <code>alias</code> of the time series.</p> </li> <li> <p>The <code>assetId</code> and <code>propertyId</code> that identifies the asset property.</p> </li> </ul> </li> </ul>",
      operationId: 'DeleteTimeSeries',
    },
  })
  .get('/timeseries/describe', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TimeseriesModel.DescribeTimeSeriesQuery,
    headers: TimeseriesModel.DescribeTimeSeriesHeaders,
    response: {
      200: 'DescribeTimeSeriesResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "<p>Retrieves information about a time series (data stream).</p> <p>To identify a time series, do one of the following:</p> <ul> <li> <p>If the time series isn't associated with an asset property, specify the <code>alias</code> of the time series.</p> </li> <li> <p>If the time series is associated with an asset property, specify one of the following: </p> <ul> <li> <p>The <code>alias</code> of the time series.</p> </li> <li> <p>The <code>assetId</code> and <code>propertyId</code> that identifies the asset property.</p> </li> </ul> </li> </ul>",
      operationId: 'DescribeTimeSeries',
    },
  })
  .post('/timeseries/disassociate/#alias&assetId&propertyId', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TimeseriesModel.DisassociateTimeSeriesFromAssetPropertyQuery,
    headers: TimeseriesModel.DisassociateTimeSeriesFromAssetPropertyHeaders,
    body: TimeseriesModel.DisassociateTimeSeriesFromAssetPropertyBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'ConflictingOperationException',
    },
    detail: {
      tags: [],
      description: 'Disassociates a time series (data stream) from an asset property.',
      operationId: 'DisassociateTimeSeriesFromAssetProperty',
    },
  })
  .get('/timeseries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TimeseriesModel.ListTimeSeriesQuery,
    headers: TimeseriesModel.ListTimeSeriesHeaders,
    response: {
      200: 'ListTimeSeriesResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a paginated list of time series (data streams).',
      operationId: 'ListTimeSeries',
    },
  })
