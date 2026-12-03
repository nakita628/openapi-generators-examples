import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AutocompletePlacesSchema = z.any()

export type AutocompletePlaces = z.infer<typeof AutocompletePlacesSchema>

export const AutocompletePlacesDetailsSchema = z.any()

export type AutocompletePlacesDetails = z.infer<typeof AutocompletePlacesDetailsSchema>

export const CancelRideSchema = z.any()

export type CancelRide = z.infer<typeof CancelRideSchema>

export const CancelFeeSchema = z.any()

export type CancelFee = z.infer<typeof CancelFeeSchema>

export const CatchementAreaSchema = z.any()

export type CatchementArea = z.infer<typeof CatchementAreaSchema>

export const CollectionOfCatchementAreasSchema = z.any()

export type CollectionOfCatchementAreas = z.infer<typeof CollectionOfCatchementAreasSchema>

export const CollectionOfProductsSchema = z.any()

export type CollectionOfProducts = z.infer<typeof CollectionOfProductsSchema>

export const CreditCardSchema = z.any()

export type CreditCard = z.infer<typeof CreditCardSchema>

export const CurrentUserSchema = z.any()

export type CurrentUser = z.infer<typeof CurrentUserSchema>

export const EndpointSchema = z.any()

export type Endpoint = z.infer<typeof EndpointSchema>

export const EstimateRideSchema = z.any()

export type EstimateRide = z.infer<typeof EstimateRideSchema>

export const ForgetPasswordSchema = z.any()

export type ForgetPassword = z.infer<typeof ForgetPasswordSchema>

export const LoginSchema = z.any()

export type Login = z.infer<typeof LoginSchema>

export const PasswordSchema = z.any()

export type Password = z.infer<typeof PasswordSchema>

export const PaymentMethodsSchema = z.any()

export type PaymentMethods = z.infer<typeof PaymentMethodsSchema>

export const ProductSchema = z.any()

export type Product = z.infer<typeof ProductSchema>

export const RegisterSchema = z.any()

export type Register = z.infer<typeof RegisterSchema>

export const ReserveRideSchema = z.any()

export type ReserveRide = z.infer<typeof ReserveRideSchema>

export const SettingsSchema = z.any()

export type Settings = z.infer<typeof SettingsSchema>

export const UserCreditCardsSchema = z.any()

export type UserCreditCards = z.infer<typeof UserCreditCardsSchema>

export const UserPromotionalCodesSchema = z.any()

export type UserPromotionalCodes = z.infer<typeof UserPromotionalCodesSchema>

export const UserRideSchema = z.any()

export type UserRide = z.infer<typeof UserRideSchema>

export const UserRidesSchema = z.any()

export type UserRides = z.infer<typeof UserRidesSchema>

export const VersionSchema = z.any()

export type Version = z.infer<typeof VersionSchema>

export const getHandler = defineHandler({})

export const getAccountsHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const putAccountsHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postAccountsHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postAccountsPasswordHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getAccountsPaymentMethodsHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postAccountsSettingsHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postAccountsSignInHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const putAccountsUpdatePasswordHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postAddressesPlacesAutocompleteHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postAddressesPlacesDetailsHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getCatchementAreasHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getCatchementAreasIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getCreditCardsHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getCreditCardsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getProductsHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getProductsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getPromotionalCodesHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postPromotionalCodesHandler = defineHandler({
  header: z.object({ accept: z.string().exactOptional() }),
})

export const getRidesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getRidesIdCancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getRidesIdCancelFeesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getRidesIdEstimateHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postRidesIdReserveHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getRidesPagePagePerPagePerPageHandler = defineHandler({
  param: z.object({
    page: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    per_page: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const postRidesPagePagePerPagePerPageHandler = defineHandler({
  header: z.object({
    accept: z.string().exactOptional(),
    'accept-language': z.string().exactOptional(),
  }),
})

export const getVersionHandler = defineHandler({ param: z.object({ version: z.string() }) })
