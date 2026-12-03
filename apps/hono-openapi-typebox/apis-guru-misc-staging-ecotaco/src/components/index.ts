import { Type, type Static } from 'typebox'

export const AutocompletePlacesSchema = Type.Any({ ref: 'Autocomplete_places' })

export type AutocompletePlaces = Static<typeof AutocompletePlacesSchema>

export const AutocompletePlacesDetailsSchema = Type.Any({ ref: 'Autocomplete_places_details' })

export type AutocompletePlacesDetails = Static<typeof AutocompletePlacesDetailsSchema>

export const CancelRideSchema = Type.Any({ ref: 'Cancel_Ride' })

export type CancelRide = Static<typeof CancelRideSchema>

export const CancelFeeSchema = Type.Any({ ref: 'Cancel_fee' })

export type CancelFee = Static<typeof CancelFeeSchema>

export const CatchementAreaSchema = Type.Any({ ref: 'Catchement_Area' })

export type CatchementArea = Static<typeof CatchementAreaSchema>

export const CollectionOfCatchementAreasSchema = Type.Any({ ref: 'Collection_of_catchement_areas' })

export type CollectionOfCatchementAreas = Static<typeof CollectionOfCatchementAreasSchema>

export const CollectionOfProductsSchema = Type.Any({ ref: 'Collection_of_products' })

export type CollectionOfProducts = Static<typeof CollectionOfProductsSchema>

export const CreditCardSchema = Type.Any({ ref: 'Credit_card' })

export type CreditCard = Static<typeof CreditCardSchema>

export const CurrentUserSchema = Type.Any({ ref: 'Current_User' })

export type CurrentUser = Static<typeof CurrentUserSchema>

export const EndpointSchema = Type.Any({ ref: 'Endpoint' })

export type Endpoint = Static<typeof EndpointSchema>

export const EstimateRideSchema = Type.Any({ ref: 'Estimate_Ride' })

export type EstimateRide = Static<typeof EstimateRideSchema>

export const ForgetPasswordSchema = Type.Any({ ref: 'Forget_password' })

export type ForgetPassword = Static<typeof ForgetPasswordSchema>

export const LoginSchema = Type.Any({ ref: 'Login' })

export type Login = Static<typeof LoginSchema>

export const PasswordSchema = Type.Any({ ref: 'Password' })

export type Password = Static<typeof PasswordSchema>

export const PaymentMethodsSchema = Type.Any({ ref: 'Payment_Methods' })

export type PaymentMethods = Static<typeof PaymentMethodsSchema>

export const ProductSchema = Type.Any({ ref: 'Product' })

export type Product = Static<typeof ProductSchema>

export const RegisterSchema = Type.Any({ ref: 'Register' })

export type Register = Static<typeof RegisterSchema>

export const ReserveRideSchema = Type.Any({ ref: 'Reserve_Ride' })

export type ReserveRide = Static<typeof ReserveRideSchema>

export const SettingsSchema = Type.Any({ ref: 'Settings' })

export type Settings = Static<typeof SettingsSchema>

export const UserCreditCardsSchema = Type.Any({ ref: 'User_Credit_Cards' })

export type UserCreditCards = Static<typeof UserCreditCardsSchema>

export const UserPromotionalCodesSchema = Type.Any({ ref: 'User_Promotional_Codes' })

export type UserPromotionalCodes = Static<typeof UserPromotionalCodesSchema>

export const UserRideSchema = Type.Any({ ref: 'User_Ride' })

export type UserRide = Static<typeof UserRideSchema>

export const UserRidesSchema = Type.Any({ ref: 'User_Rides' })

export type UserRides = Static<typeof UserRidesSchema>

export const VersionSchema = Type.Any({ ref: 'Version' })

export type Version = Static<typeof VersionSchema>
