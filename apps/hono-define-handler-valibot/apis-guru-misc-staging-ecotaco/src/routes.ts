import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AutocompletePlacesSchema = v.any()

export type AutocompletePlaces = v.InferOutput<typeof AutocompletePlacesSchema>

export const AutocompletePlacesDetailsSchema = v.any()

export type AutocompletePlacesDetails = v.InferOutput<typeof AutocompletePlacesDetailsSchema>

export const CancelRideSchema = v.any()

export type CancelRide = v.InferOutput<typeof CancelRideSchema>

export const CancelFeeSchema = v.any()

export type CancelFee = v.InferOutput<typeof CancelFeeSchema>

export const CatchementAreaSchema = v.any()

export type CatchementArea = v.InferOutput<typeof CatchementAreaSchema>

export const CollectionOfCatchementAreasSchema = v.any()

export type CollectionOfCatchementAreas = v.InferOutput<typeof CollectionOfCatchementAreasSchema>

export const CollectionOfProductsSchema = v.any()

export type CollectionOfProducts = v.InferOutput<typeof CollectionOfProductsSchema>

export const CreditCardSchema = v.any()

export type CreditCard = v.InferOutput<typeof CreditCardSchema>

export const CurrentUserSchema = v.any()

export type CurrentUser = v.InferOutput<typeof CurrentUserSchema>

export const EndpointSchema = v.any()

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EstimateRideSchema = v.any()

export type EstimateRide = v.InferOutput<typeof EstimateRideSchema>

export const ForgetPasswordSchema = v.any()

export type ForgetPassword = v.InferOutput<typeof ForgetPasswordSchema>

export const LoginSchema = v.any()

export type Login = v.InferOutput<typeof LoginSchema>

export const PasswordSchema = v.any()

export type Password = v.InferOutput<typeof PasswordSchema>

export const PaymentMethodsSchema = v.any()

export type PaymentMethods = v.InferOutput<typeof PaymentMethodsSchema>

export const ProductSchema = v.any()

export type Product = v.InferOutput<typeof ProductSchema>

export const RegisterSchema = v.any()

export type Register = v.InferOutput<typeof RegisterSchema>

export const ReserveRideSchema = v.any()

export type ReserveRide = v.InferOutput<typeof ReserveRideSchema>

export const SettingsSchema = v.any()

export type Settings = v.InferOutput<typeof SettingsSchema>

export const UserCreditCardsSchema = v.any()

export type UserCreditCards = v.InferOutput<typeof UserCreditCardsSchema>

export const UserPromotionalCodesSchema = v.any()

export type UserPromotionalCodes = v.InferOutput<typeof UserPromotionalCodesSchema>

export const UserRideSchema = v.any()

export type UserRide = v.InferOutput<typeof UserRideSchema>

export const UserRidesSchema = v.any()

export type UserRides = v.InferOutput<typeof UserRidesSchema>

export const VersionSchema = v.any()

export type Version = v.InferOutput<typeof VersionSchema>

export const getHandler = defineHandler({})

export const getAccountsHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const putAccountsHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postAccountsHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postAccountsPasswordHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getAccountsPaymentMethodsHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postAccountsSettingsHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postAccountsSignInHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const putAccountsUpdatePasswordHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postAddressesPlacesAutocompleteHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postAddressesPlacesDetailsHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getCatchementAreasHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getCatchementAreasIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getCreditCardsHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getCreditCardsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getProductsHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getProductsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getPromotionalCodesHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postPromotionalCodesHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string() })),
})

export const getRidesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getRidesIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getRidesIdCancelFeesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getRidesIdEstimateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postRidesIdReserveHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getRidesPagePagePerPagePerPageHandler = defineHandler({
  param: v.object({
    page: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    per_page: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const postRidesPagePagePerPagePerPageHandler = defineHandler({
  header: v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
})

export const getVersionHandler = defineHandler({ param: v.object({ version: v.string() }) })
