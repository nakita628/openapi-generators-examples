import { Elysia } from 'elysia'
import {
  AllowedHeadersSchema,
  AllowedMethodsSchema,
  AllowedOriginsSchema,
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  CorsPolicySchema,
  CorsPolicyNotFoundExceptionSchema,
  CorsRuleSchema,
  ExposeHeadersSchema,
  GetCorsPolicyInputSchema,
  GetCorsPolicyOutputSchema,
  HeaderSchema,
  InternalServerErrorSchema,
  MaxAgeSecondsSchema,
  MethodNameSchema,
  OriginSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901GetcorspolicyModel } from './model'

export const xAmzTargetMediastore20170901Getcorspolicy = new Elysia()
  .model({
    AllowedHeaders: AllowedHeadersSchema,
    AllowedMethods: AllowedMethodsSchema,
    AllowedOrigins: AllowedOriginsSchema,
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    CorsPolicy: CorsPolicySchema,
    CorsPolicyNotFoundException: CorsPolicyNotFoundExceptionSchema,
    CorsRule: CorsRuleSchema,
    ExposeHeaders: ExposeHeadersSchema,
    GetCorsPolicyInput: GetCorsPolicyInputSchema,
    GetCorsPolicyOutput: GetCorsPolicyOutputSchema,
    Header: HeaderSchema,
    InternalServerError: InternalServerErrorSchema,
    MaxAgeSeconds: MaxAgeSecondsSchema,
    MethodName: MethodNameSchema,
    Origin: OriginSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.GetCorsPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901GetcorspolicyModel.GetCorsPolicyHeaders,
    body: 'GetCorsPolicyInput',
    response: {
      200: 'GetCorsPolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'CorsPolicyNotFoundException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:GetCorsPolicy</code> action. By default, the container owner has this permission and can grant it to others.</p>',
      operationId: 'GetCorsPolicy',
    },
  })
