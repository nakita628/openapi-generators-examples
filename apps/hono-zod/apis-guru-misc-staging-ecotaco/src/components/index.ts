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
