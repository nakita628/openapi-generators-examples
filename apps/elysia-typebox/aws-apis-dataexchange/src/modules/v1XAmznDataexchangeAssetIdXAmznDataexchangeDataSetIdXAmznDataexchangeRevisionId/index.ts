import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  MapOfStringSchema,
  ResourceNotFoundExceptionSchema,
  SendApiAssetResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { V1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdModel } from './model'

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId =
  new Elysia()
    .model({
      AccessDeniedException: AccessDeniedExceptionSchema,
      InternalServerException: InternalServerExceptionSchema,
      MapOfString: MapOfStringSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      SendApiAssetResponse: SendApiAssetResponseSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      ValidationException: ValidationExceptionSchema,
      String: StringSchema,
    })
    .post(
      '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          V1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdModel.SendApiAssetQuery,
        headers:
          V1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdModel.SendApiAssetHeaders,
        body: V1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdModel.SendApiAssetBody,
        response: {
          200: 'SendApiAssetResponse',
          480: 'ResourceNotFoundException',
          481: 'ThrottlingException',
          482: 'AccessDeniedException',
          483: 'ValidationException',
          484: 'InternalServerException',
        },
        detail: {
          tags: [],
          description:
            'This operation invokes an API Gateway API asset. The request is proxied to the provider’s API Gateway API.',
          operationId: 'SendApiAsset',
        },
      },
    )
