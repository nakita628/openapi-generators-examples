import * as z from 'zod'

export const AutocompletePlacesSchema = z.any().meta({ ref: 'Autocomplete_places' })

export type AutocompletePlaces = z.infer<typeof AutocompletePlacesSchema>

export const AutocompletePlacesDetailsSchema = z.any().meta({ ref: 'Autocomplete_places_details' })

export type AutocompletePlacesDetails = z.infer<typeof AutocompletePlacesDetailsSchema>

export const CancelRideSchema = z.any().meta({ ref: 'Cancel_Ride' })

export type CancelRide = z.infer<typeof CancelRideSchema>

export const CancelFeeSchema = z.any().meta({ ref: 'Cancel_fee' })

export type CancelFee = z.infer<typeof CancelFeeSchema>

export const CatchementAreaSchema = z.any().meta({ ref: 'Catchement_Area' })

export type CatchementArea = z.infer<typeof CatchementAreaSchema>

export const CollectionOfCatchementAreasSchema = z
  .any()
  .meta({ ref: 'Collection_of_catchement_areas' })

export type CollectionOfCatchementAreas = z.infer<typeof CollectionOfCatchementAreasSchema>

export const CollectionOfProductsSchema = z.any().meta({ ref: 'Collection_of_products' })

export type CollectionOfProducts = z.infer<typeof CollectionOfProductsSchema>

export const CreditCardSchema = z.any().meta({ ref: 'Credit_card' })

export type CreditCard = z.infer<typeof CreditCardSchema>

export const CurrentUserSchema = z.any().meta({ ref: 'Current_User' })

export type CurrentUser = z.infer<typeof CurrentUserSchema>

export const EndpointSchema = z.any().meta({ ref: 'Endpoint' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EstimateRideSchema = z.any().meta({ ref: 'Estimate_Ride' })

export type EstimateRide = z.infer<typeof EstimateRideSchema>

export const ForgetPasswordSchema = z.any().meta({ ref: 'Forget_password' })

export type ForgetPassword = z.infer<typeof ForgetPasswordSchema>

export const LoginSchema = z.any().meta({ ref: 'Login' })

export type Login = z.infer<typeof LoginSchema>

export const PasswordSchema = z.any().meta({ ref: 'Password' })

export type Password = z.infer<typeof PasswordSchema>

export const PaymentMethodsSchema = z.any().meta({ ref: 'Payment_Methods' })

export type PaymentMethods = z.infer<typeof PaymentMethodsSchema>

export const ProductSchema = z.any().meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const RegisterSchema = z.any().meta({ ref: 'Register' })

export type Register = z.infer<typeof RegisterSchema>

export const ReserveRideSchema = z.any().meta({ ref: 'Reserve_Ride' })

export type ReserveRide = z.infer<typeof ReserveRideSchema>

export const SettingsSchema = z.any().meta({ ref: 'Settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const UserCreditCardsSchema = z.any().meta({ ref: 'User_Credit_Cards' })

export type UserCreditCards = z.infer<typeof UserCreditCardsSchema>

export const UserPromotionalCodesSchema = z.any().meta({ ref: 'User_Promotional_Codes' })

export type UserPromotionalCodes = z.infer<typeof UserPromotionalCodesSchema>

export const UserRideSchema = z.any().meta({ ref: 'User_Ride' })

export type UserRide = z.infer<typeof UserRideSchema>

export const UserRidesSchema = z.any().meta({ ref: 'User_Rides' })

export type UserRides = z.infer<typeof UserRidesSchema>

export const VersionSchema = z.any().meta({ ref: 'Version' })

export type Version = z.infer<typeof VersionSchema>
