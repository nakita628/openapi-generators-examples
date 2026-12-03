import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  IpAddressResponseSchema,
  IpAddressResponseDataSchema,
  MetaSchema,
} from '../../components/schemas'
import { IpsModel } from './model'

export const ips = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    IpAddressResponse: IpAddressResponseSchema,
    IpAddressResponseData: IpAddressResponseDataSchema,
    Meta: MetaSchema,
  })
  .get('/ips', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IpAddressResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['IP addresses'],
      summary: 'Get Paddle IP addresses',
      description:
        "Returns Paddle IP addresses. You can add these IP addresses to your allowlist.\n\nIP addresses returned are for the environment that you're making the request in. For example, making the request to the production base URL returns all production IP addresses.",
      operationId: 'get-ip-addresses',
    },
  })
