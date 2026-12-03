import { Elysia } from 'elysia'
import {
  DeleteSecurityConfigurationInputSchema,
  DeleteSecurityConfigurationOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceDeletesecurityconfigurationModel } from './model'

export const xAmzTargetElasticmapreduceDeletesecurityconfiguration = new Elysia()
  .model({
    DeleteSecurityConfigurationInput: DeleteSecurityConfigurationInputSchema,
    DeleteSecurityConfigurationOutput: DeleteSecurityConfigurationOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    XmlString: XmlStringSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceDeletesecurityconfigurationModel.DeleteSecurityConfigurationHeaders,
    body: 'DeleteSecurityConfigurationInput',
    response: {
      200: 'DeleteSecurityConfigurationOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Deletes a security configuration.',
      operationId: 'DeleteSecurityConfiguration',
    },
  })
