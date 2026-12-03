import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteThingShadowResponseSchema,
  GetThingShadowResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  JsonDocumentSchema,
  MethodNotAllowedExceptionSchema,
  RequestEntityTooLargeExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  UnsupportedDocumentEncodingExceptionSchema,
  UpdateThingShadowResponseSchema,
} from '../../components/schemas'
import { ThingsModel } from './model'

export const things = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteThingShadowResponse: DeleteThingShadowResponseSchema,
    GetThingShadowResponse: GetThingShadowResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JsonDocument: JsonDocumentSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    RequestEntityTooLargeException: RequestEntityTooLargeExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedDocumentEncodingException: UnsupportedDocumentEncodingExceptionSchema,
    UpdateThingShadowResponse: UpdateThingShadowResponseSchema,
  })
  .get('/things/:thingName/shadow', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ThingsModel.GetThingShadowParams,
    query: ThingsModel.GetThingShadowQuery,
    headers: ThingsModel.GetThingShadowHeaders,
    response: {
      200: 'GetThingShadowResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
      486: 'MethodNotAllowedException',
      487: 'UnsupportedDocumentEncodingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_GetThingShadow.html">GetThingShadow</a> in the IoT Developer Guide.</p>',
      operationId: 'GetThingShadow',
    },
  })
  .post('/things/:thingName/shadow', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ThingsModel.UpdateThingShadowParams,
    query: ThingsModel.UpdateThingShadowQuery,
    headers: ThingsModel.UpdateThingShadowHeaders,
    body: ThingsModel.UpdateThingShadowBody,
    response: {
      200: 'UpdateThingShadowResponse',
      480: 'ConflictException',
      481: 'RequestEntityTooLargeException',
      482: 'InvalidRequestException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
      485: 'ServiceUnavailableException',
      486: 'InternalFailureException',
      487: 'MethodNotAllowedException',
      488: 'UnsupportedDocumentEncodingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_UpdateThingShadow.html">UpdateThingShadow</a> in the IoT Developer Guide.</p>',
      operationId: 'UpdateThingShadow',
    },
  })
  .delete('/things/:thingName/shadow', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ThingsModel.DeleteThingShadowParams,
    query: ThingsModel.DeleteThingShadowQuery,
    headers: ThingsModel.DeleteThingShadowHeaders,
    response: {
      200: 'DeleteThingShadowResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
      486: 'MethodNotAllowedException',
      487: 'UnsupportedDocumentEncodingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_DeleteThingShadow.html">DeleteThingShadow</a> in the IoT Developer Guide.</p>',
      operationId: 'DeleteThingShadow',
    },
  })
