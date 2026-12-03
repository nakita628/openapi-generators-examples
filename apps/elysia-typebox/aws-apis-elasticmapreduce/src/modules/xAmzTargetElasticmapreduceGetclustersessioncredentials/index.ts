import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CredentialsSchema,
  DateSchema,
  GetClusterSessionCredentialsInputSchema,
  GetClusterSessionCredentialsOutputSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  UsernamePasswordSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceGetclustersessioncredentialsModel } from './model'

export const xAmzTargetElasticmapreduceGetclustersessioncredentials = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    Credentials: CredentialsSchema,
    Date: DateSchema,
    GetClusterSessionCredentialsInput: GetClusterSessionCredentialsInputSchema,
    GetClusterSessionCredentialsOutput: GetClusterSessionCredentialsOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    UsernamePassword: UsernamePasswordSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceGetclustersessioncredentialsModel.GetClusterSessionCredentialsHeaders,
    body: 'GetClusterSessionCredentialsInput',
    response: {
      200: 'GetClusterSessionCredentialsOutput',
      480: 'InternalServerError',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Provides temporary, HTTP basic credentials that are associated with a given runtime IAM role and used by a cluster with fine-grained access control activated. You can use these credentials to connect to cluster endpoints that support username and password authentication.',
      operationId: 'GetClusterSessionCredentials',
    },
  })
