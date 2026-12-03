import { Elysia } from 'elysia'
import {
  AllowedHeadersSchema,
  AllowedMethodsSchema,
  AllowedOriginsSchema,
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  CorsPolicySchema,
  CorsRuleSchema,
  ExposeHeadersSchema,
  HeaderSchema,
  InternalServerErrorSchema,
  MaxAgeSecondsSchema,
  MethodNameSchema,
  OriginSchema,
  PutCorsPolicyInputSchema,
  PutCorsPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901PutcorspolicyModel } from './model'

export const xAmzTargetMediastore20170901Putcorspolicy = new Elysia()
  .model({
    AllowedHeaders: AllowedHeadersSchema,
    AllowedMethods: AllowedMethodsSchema,
    AllowedOrigins: AllowedOriginsSchema,
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    CorsPolicy: CorsPolicySchema,
    CorsRule: CorsRuleSchema,
    ExposeHeaders: ExposeHeadersSchema,
    Header: HeaderSchema,
    InternalServerError: InternalServerErrorSchema,
    MaxAgeSeconds: MaxAgeSecondsSchema,
    MethodName: MethodNameSchema,
    Origin: OriginSchema,
    PutCorsPolicyInput: PutCorsPolicyInputSchema,
    PutCorsPolicyOutput: PutCorsPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.PutCorsPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901PutcorspolicyModel.PutCorsPolicyHeaders,
    body: 'PutCorsPolicyInput',
    response: {
      200: 'PutCorsPolicyOutput',
      480: 'ContainerNotFoundException',
      481: 'ContainerInUseException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the cross-origin resource sharing (CORS) configuration on a container so that the container can service cross-origin requests. For example, you might want to enable a request whose origin is http://www.example.com to access your AWS Elemental MediaStore container at my.example.container.com by using the browser\'s XMLHttpRequest capability.</p> <p>To enable CORS on a container, you attach a CORS policy to the container. In the CORS policy, you configure rules that identify origins and the HTTP methods that can be executed on your container. The policy can contain up to 398,000 characters. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.</p> <p>To learn more about CORS, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/cors-policy.html">Cross-Origin Resource Sharing (CORS) in AWS Elemental MediaStore</a>.</p>',
      operationId: 'PutCorsPolicy',
    },
  })
