import { Elysia } from 'elysia'
import {
  CreateSecurityConfigurationInputSchema,
  CreateSecurityConfigurationOutputSchema,
  DateSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceCreatesecurityconfigurationModel } from './model'

export const xAmzTargetElasticmapreduceCreatesecurityconfiguration = new Elysia()
  .model({
    CreateSecurityConfigurationInput: CreateSecurityConfigurationInputSchema,
    CreateSecurityConfigurationOutput: CreateSecurityConfigurationOutputSchema,
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
    XmlString: XmlStringSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceCreatesecurityconfigurationModel.CreateSecurityConfigurationHeaders,
    body: 'CreateSecurityConfigurationInput',
    response: {
      200: 'CreateSecurityConfigurationOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Creates a security configuration, which is stored in the service and can be specified when a cluster is created.',
      operationId: 'CreateSecurityConfiguration',
    },
  })
