import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentInstrumentId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchRegisteredDevicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegisteredDevices: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterSCARequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterSCAResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegisteredDevicesDeviceIdAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          ids: Schema.Array(Schema.String).annotate({
            description:
              'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
          }),
          type: Schema.Literal('PaymentInstrument').annotate({
            description:
              'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationInitiateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegisteredDevicesDeviceIdAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          ids: Schema.Array(Schema.String).annotate({
            description:
              'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
          }),
          strongCustomerAuthentication: AssociationDelegatedAuthenticationDataSchema.annotate({
            description:
              'Contains authentication information required to associate the resource with the SCA device.',
          }),
          type: Schema.Literal('PaymentInstrument').annotate({
            description:
              'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationFinaliseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegisteredDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, paymentInstrumentId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegisteredDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
            }),
          ),
          paymentInstrumentId: Schema.String.annotate({
            description:
              'The unique identifier of the payment instrument for which you are registering the SCA device.',
          }),
          strongCustomerAuthentication: DelegatedAuthenticationDataSchema.annotate({
            description: 'Contains information required to register the SCA device.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterSCAFinalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
