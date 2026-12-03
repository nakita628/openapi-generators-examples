import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationDelegatedAuthenticationDataSchema,
  AssociationFinaliseResponseSchema,
  AssociationInitiateResponseSchema,
  DelegatedAuthenticationDataSchema,
  RegisterSCAFinalResponseSchema,
  RegisterSCARequestSchema,
  RegisterSCAResponseSchema,
  SearchRegisteredDevicesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const registeredDevicesRouter = t.router({
  getRegisteredDevices: t.procedure
    .input(
      type({
        paymentInstrumentId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SearchRegisteredDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegisteredDevices: t.procedure
    .input(RegisterSCARequestSchema)
    .output(RegisterSCAResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegisteredDevicesDeviceIdAssociations: t.procedure
    .input(
      type({
        deviceId: 'string',
        ids: type('string[]').describe(
          'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
        ),
        type: type("'PaymentInstrument'").describe(
          'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
        ),
      }),
    )
    .output(AssociationInitiateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegisteredDevicesDeviceIdAssociations: t.procedure
    .input(
      type({
        deviceId: 'string',
        ids: type('string[]').describe(
          'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
        ),
        strongCustomerAuthentication: AssociationDelegatedAuthenticationDataSchema.describe(
          'Contains authentication information required to associate the resource with the SCA device.',
        ),
        type: type("'PaymentInstrument'").describe(
          'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
        ),
      }),
    )
    .output(AssociationFinaliseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegisteredDevicesId: t.procedure
    .input(type({ id: 'string', paymentInstrumentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegisteredDevicesId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe(
          'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
        ),
        paymentInstrumentId: type('string').describe(
          'The unique identifier of the payment instrument for which you are registering the SCA device.',
        ),
        strongCustomerAuthentication: DelegatedAuthenticationDataSchema.describe(
          'Contains information required to register the SCA device.',
        ),
      }),
    )
    .output(RegisterSCAFinalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
