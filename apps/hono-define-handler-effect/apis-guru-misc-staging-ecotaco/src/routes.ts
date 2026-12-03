import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AutocompletePlacesSchema = Schema.Unknown

export type AutocompletePlaces = Schema.Schema.Type<typeof AutocompletePlacesSchema>

export const AutocompletePlacesDetailsSchema = Schema.Unknown

export type AutocompletePlacesDetails = Schema.Schema.Type<typeof AutocompletePlacesDetailsSchema>

export const CancelRideSchema = Schema.Unknown

export type CancelRide = Schema.Schema.Type<typeof CancelRideSchema>

export const CancelFeeSchema = Schema.Unknown

export type CancelFee = Schema.Schema.Type<typeof CancelFeeSchema>

export const CatchementAreaSchema = Schema.Unknown

export type CatchementArea = Schema.Schema.Type<typeof CatchementAreaSchema>

export const CollectionOfCatchementAreasSchema = Schema.Unknown

export type CollectionOfCatchementAreas = Schema.Schema.Type<
  typeof CollectionOfCatchementAreasSchema
>

export const CollectionOfProductsSchema = Schema.Unknown

export type CollectionOfProducts = Schema.Schema.Type<typeof CollectionOfProductsSchema>

export const CreditCardSchema = Schema.Unknown

export type CreditCard = Schema.Schema.Type<typeof CreditCardSchema>

export const CurrentUserSchema = Schema.Unknown

export type CurrentUser = Schema.Schema.Type<typeof CurrentUserSchema>

export const EndpointSchema = Schema.Unknown

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const EstimateRideSchema = Schema.Unknown

export type EstimateRide = Schema.Schema.Type<typeof EstimateRideSchema>

export const ForgetPasswordSchema = Schema.Unknown

export type ForgetPassword = Schema.Schema.Type<typeof ForgetPasswordSchema>

export const LoginSchema = Schema.Unknown

export type Login = Schema.Schema.Type<typeof LoginSchema>

export const PasswordSchema = Schema.Unknown

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const PaymentMethodsSchema = Schema.Unknown

export type PaymentMethods = Schema.Schema.Type<typeof PaymentMethodsSchema>

export const ProductSchema = Schema.Unknown

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const RegisterSchema = Schema.Unknown

export type Register = Schema.Schema.Type<typeof RegisterSchema>

export const ReserveRideSchema = Schema.Unknown

export type ReserveRide = Schema.Schema.Type<typeof ReserveRideSchema>

export const SettingsSchema = Schema.Unknown

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const UserCreditCardsSchema = Schema.Unknown

export type UserCreditCards = Schema.Schema.Type<typeof UserCreditCardsSchema>

export const UserPromotionalCodesSchema = Schema.Unknown

export type UserPromotionalCodes = Schema.Schema.Type<typeof UserPromotionalCodesSchema>

export const UserRideSchema = Schema.Unknown

export type UserRide = Schema.Schema.Type<typeof UserRideSchema>

export const UserRidesSchema = Schema.Unknown

export type UserRides = Schema.Schema.Type<typeof UserRidesSchema>

export const VersionSchema = Schema.Unknown

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const getHandler = defineHandler({})

export const getAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAccountsPasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountsPaymentMethodsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAccountsSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAccountsSignInHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putAccountsUpdatePasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAddressesPlacesAutocompleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAddressesPlacesDetailsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCatchementAreasHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCatchementAreasIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCreditCardsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCreditCardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getProductsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPromotionalCodesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postPromotionalCodesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getRidesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getRidesIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getRidesIdCancelFeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getRidesIdEstimateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postRidesIdReserveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getRidesPagePagePerPagePerPageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      per_page: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postRidesPagePagePerPagePerPageHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'accept-language': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })),
})
