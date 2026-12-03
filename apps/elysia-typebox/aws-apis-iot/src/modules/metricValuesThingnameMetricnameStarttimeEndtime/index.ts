import { Elysia } from 'elysia'
import {
  CidrSchema,
  CidrsSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListMetricValuesResponseSchema,
  MetricDatumSchema,
  MetricDatumListSchema,
  MetricValueSchema,
  NextTokenSchema,
  NumberSchema,
  NumberListSchema,
  PortSchema,
  PortsSchema,
  ResourceNotFoundExceptionSchema,
  StringListSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UnsignedLongSchema,
  StringValueSchema,
} from '../../components/schemas'
import { MetricValuesThingnameMetricnameStarttimeEndtimeModel } from './model'

export const metricValuesThingnameMetricnameStarttimeEndtime = new Elysia()
  .model({
    Cidr: CidrSchema,
    Cidrs: CidrsSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListMetricValuesResponse: ListMetricValuesResponseSchema,
    MetricDatum: MetricDatumSchema,
    MetricDatumList: MetricDatumListSchema,
    MetricValue: MetricValueSchema,
    NextToken: NextTokenSchema,
    Number: NumberSchema,
    NumberList: NumberListSchema,
    Port: PortSchema,
    Ports: PortsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringList: StringListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UnsignedLong: UnsignedLongSchema,
    StringValue: StringValueSchema,
  })
  .get('/metric-values#thingName&metricName&startTime&endTime', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MetricValuesThingnameMetricnameStarttimeEndtimeModel.ListMetricValuesQuery,
    headers: MetricValuesThingnameMetricnameStarttimeEndtimeModel.ListMetricValuesHeaders,
    response: {
      200: 'ListMetricValuesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Lists the values reported for an IoT Device Defender metric (device-side metric, cloud-side metric, or custom metric) by the given thing during the specified time period.',
      operationId: 'ListMetricValues',
    },
  })
