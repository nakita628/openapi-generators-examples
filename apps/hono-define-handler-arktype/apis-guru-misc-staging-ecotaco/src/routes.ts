import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AutocompletePlacesSchema = type('unknown')

export type AutocompletePlaces = typeof AutocompletePlacesSchema.infer

export const AutocompletePlacesDetailsSchema = type('unknown')

export type AutocompletePlacesDetails = typeof AutocompletePlacesDetailsSchema.infer

export const CancelRideSchema = type('unknown')

export type CancelRide = typeof CancelRideSchema.infer

export const CancelFeeSchema = type('unknown')

export type CancelFee = typeof CancelFeeSchema.infer

export const CatchementAreaSchema = type('unknown')

export type CatchementArea = typeof CatchementAreaSchema.infer

export const CollectionOfCatchementAreasSchema = type('unknown')

export type CollectionOfCatchementAreas = typeof CollectionOfCatchementAreasSchema.infer

export const CollectionOfProductsSchema = type('unknown')

export type CollectionOfProducts = typeof CollectionOfProductsSchema.infer

export const CreditCardSchema = type('unknown')

export type CreditCard = typeof CreditCardSchema.infer

export const CurrentUserSchema = type('unknown')

export type CurrentUser = typeof CurrentUserSchema.infer

export const EndpointSchema = type('unknown')

export type Endpoint = typeof EndpointSchema.infer

export const EstimateRideSchema = type('unknown')

export type EstimateRide = typeof EstimateRideSchema.infer

export const ForgetPasswordSchema = type('unknown')

export type ForgetPassword = typeof ForgetPasswordSchema.infer

export const LoginSchema = type('unknown')

export type Login = typeof LoginSchema.infer

export const PasswordSchema = type('unknown')

export type Password = typeof PasswordSchema.infer

export const PaymentMethodsSchema = type('unknown')

export type PaymentMethods = typeof PaymentMethodsSchema.infer

export const ProductSchema = type('unknown')

export type Product = typeof ProductSchema.infer

export const RegisterSchema = type('unknown')

export type Register = typeof RegisterSchema.infer

export const ReserveRideSchema = type('unknown')

export type ReserveRide = typeof ReserveRideSchema.infer

export const SettingsSchema = type('unknown')

export type Settings = typeof SettingsSchema.infer

export const UserCreditCardsSchema = type('unknown')

export type UserCreditCards = typeof UserCreditCardsSchema.infer

export const UserPromotionalCodesSchema = type('unknown')

export type UserPromotionalCodes = typeof UserPromotionalCodesSchema.infer

export const UserRideSchema = type('unknown')

export type UserRide = typeof UserRideSchema.infer

export const UserRidesSchema = type('unknown')

export type UserRides = typeof UserRidesSchema.infer

export const VersionSchema = type('unknown')

export type Version = typeof VersionSchema.infer

export const getHandler = defineHandler({})

export const getAccountsHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const putAccountsHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postAccountsHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postAccountsPasswordHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getAccountsPaymentMethodsHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postAccountsSettingsHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postAccountsSignInHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const putAccountsUpdatePasswordHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postAddressesPlacesAutocompleteHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postAddressesPlacesDetailsHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getCatchementAreasHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getCatchementAreasIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getCreditCardsHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getCreditCardsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getProductsHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getProductsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getPromotionalCodesHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postPromotionalCodesHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getRidesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getRidesIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getRidesIdCancelFeesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getRidesIdEstimateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postRidesIdReserveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getRidesPagePagePerPagePerPageHandler = defineHandler({
  param: {
    '~standard': type({
      page: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      per_page: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const postRidesPagePagePerPagePerPageHandler = defineHandler({
  header: { '~standard': type({ 'accept?': 'string', 'accept-language?': 'string' })['~standard'] },
})

export const getVersionHandler = defineHandler({
  param: { '~standard': type({ version: 'string' })['~standard'] },
})
