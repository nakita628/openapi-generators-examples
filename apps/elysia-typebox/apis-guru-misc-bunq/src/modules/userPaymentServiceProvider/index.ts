import { Elysia } from 'elysia'
import {
  AvatarSchema,
  ErrorSchema,
  ImageSchema,
  PointerSchema,
  UserPaymentServiceProviderReadSchema,
} from '../../components/schemas'
import { UserPaymentServiceProviderModel } from './model'

export const userPaymentServiceProvider = new Elysia()
  .model({
    Avatar: AvatarSchema,
    Error: ErrorSchema,
    Image: ImageSchema,
    Pointer: PointerSchema,
    UserPaymentServiceProviderRead: UserPaymentServiceProviderReadSchema,
  })
  .get('/user-payment-service-provider/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserPaymentServiceProviderModel.READ_UserPaymentServiceProviderParams,
    headers: UserPaymentServiceProviderModel.READ_UserPaymentServiceProviderHeaders,
    response: {
      200: 'UserPaymentServiceProviderRead',
      400: UserPaymentServiceProviderModel.READ_UserPaymentServiceProviderResponse400,
    },
    detail: {
      tags: ['user-payment-service-provider'],
      description: 'Used to view UserPaymentServiceProvider for session creation.',
      operationId: 'READ_UserPaymentServiceProvider',
    },
  })
