import { Elysia } from 'elysia'
import {
  DateSchema,
  DescribeSecurityConfigurationInputSchema,
  DescribeSecurityConfigurationOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceDescribesecurityconfigurationModel } from './model'

export const xAmzTargetElasticmapreduceDescribesecurityconfiguration = new Elysia()
  .model({
    Date: DateSchema,
    DescribeSecurityConfigurationInput: DescribeSecurityConfigurationInputSchema,
    DescribeSecurityConfigurationOutput: DescribeSecurityConfigurationOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
    XmlString: XmlStringSchema,
  })
  .post(
    '/#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetElasticmapreduceDescribesecurityconfigurationModel.DescribeSecurityConfigurationHeaders,
      body: 'DescribeSecurityConfigurationInput',
      response: {
        200: 'DescribeSecurityConfigurationOutput',
        480: 'InternalServerException',
        481: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          'Provides the details of a security configuration by returning the configuration JSON.',
        operationId: 'DescribeSecurityConfiguration',
      },
    },
  )
