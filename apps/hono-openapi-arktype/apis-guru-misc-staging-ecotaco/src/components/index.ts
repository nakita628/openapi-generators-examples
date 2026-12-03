import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AutocompletePlacesSchema = type('unknown').configure({ ref: 'Autocomplete_places' })

export type AutocompletePlaces = typeof AutocompletePlacesSchema.infer

export const AutocompletePlacesDetailsSchema = type('unknown').configure({
  ref: 'Autocomplete_places_details',
})

export type AutocompletePlacesDetails = typeof AutocompletePlacesDetailsSchema.infer

export const CancelRideSchema = type('unknown').configure({ ref: 'Cancel_Ride' })

export type CancelRide = typeof CancelRideSchema.infer

export const CancelFeeSchema = type('unknown').configure({ ref: 'Cancel_fee' })

export type CancelFee = typeof CancelFeeSchema.infer

export const CatchementAreaSchema = type('unknown').configure({ ref: 'Catchement_Area' })

export type CatchementArea = typeof CatchementAreaSchema.infer

export const CollectionOfCatchementAreasSchema = type('unknown').configure({
  ref: 'Collection_of_catchement_areas',
})

export type CollectionOfCatchementAreas = typeof CollectionOfCatchementAreasSchema.infer

export const CollectionOfProductsSchema = type('unknown').configure({
  ref: 'Collection_of_products',
})

export type CollectionOfProducts = typeof CollectionOfProductsSchema.infer

export const CreditCardSchema = type('unknown').configure({ ref: 'Credit_card' })

export type CreditCard = typeof CreditCardSchema.infer

export const CurrentUserSchema = type('unknown').configure({ ref: 'Current_User' })

export type CurrentUser = typeof CurrentUserSchema.infer

export const EndpointSchema = type('unknown').configure({ ref: 'Endpoint' })

export type Endpoint = typeof EndpointSchema.infer

export const EstimateRideSchema = type('unknown').configure({ ref: 'Estimate_Ride' })

export type EstimateRide = typeof EstimateRideSchema.infer

export const ForgetPasswordSchema = type('unknown').configure({ ref: 'Forget_password' })

export type ForgetPassword = typeof ForgetPasswordSchema.infer

export const LoginSchema = type('unknown').configure({ ref: 'Login' })

export type Login = typeof LoginSchema.infer

export const PasswordSchema = type('unknown').configure({ ref: 'Password' })

export type Password = typeof PasswordSchema.infer

export const PaymentMethodsSchema = type('unknown').configure({ ref: 'Payment_Methods' })

export type PaymentMethods = typeof PaymentMethodsSchema.infer

export const ProductSchema = type('unknown').configure({ ref: 'Product' })

export type Product = typeof ProductSchema.infer

export const RegisterSchema = type('unknown').configure({ ref: 'Register' })

export type Register = typeof RegisterSchema.infer

export const ReserveRideSchema = type('unknown').configure({ ref: 'Reserve_Ride' })

export type ReserveRide = typeof ReserveRideSchema.infer

export const SettingsSchema = type('unknown').configure({ ref: 'Settings' })

export type Settings = typeof SettingsSchema.infer

export const UserCreditCardsSchema = type('unknown').configure({ ref: 'User_Credit_Cards' })

export type UserCreditCards = typeof UserCreditCardsSchema.infer

export const UserPromotionalCodesSchema = type('unknown').configure({
  ref: 'User_Promotional_Codes',
})

export type UserPromotionalCodes = typeof UserPromotionalCodesSchema.infer

export const UserRideSchema = type('unknown').configure({ ref: 'User_Ride' })

export type UserRide = typeof UserRideSchema.infer

export const UserRidesSchema = type('unknown').configure({ ref: 'User_Rides' })

export type UserRides = typeof UserRidesSchema.infer

export const VersionSchema = type('unknown').configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer
