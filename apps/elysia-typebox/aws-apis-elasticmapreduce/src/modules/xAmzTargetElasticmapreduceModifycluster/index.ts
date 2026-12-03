import { Elysia } from 'elysia'
import {
  IntegerSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ModifyClusterInputSchema,
  ModifyClusterOutputSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceModifyclusterModel } from './model'

export const xAmzTargetElasticmapreduceModifycluster = new Elysia()
  .model({
    Integer: IntegerSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ModifyClusterInput: ModifyClusterInputSchema,
    ModifyClusterOutput: ModifyClusterOutputSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.ModifyCluster', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceModifyclusterModel.ModifyClusterHeaders,
    body: 'ModifyClusterInput',
    response: {
      200: 'ModifyClusterOutput',
      480: 'InternalServerError',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Modifies the number of steps that can be executed concurrently for the cluster specified using ClusterID.',
      operationId: 'ModifyCluster',
    },
  })
