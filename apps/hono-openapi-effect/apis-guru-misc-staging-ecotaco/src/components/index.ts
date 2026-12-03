import { Schema } from 'effect'

export const AutocompletePlacesSchema = Schema.Unknown.annotate({
  identifier: 'Autocomplete_places',
})

export type AutocompletePlaces = Schema.Schema.Type<typeof AutocompletePlacesSchema>

export const AutocompletePlacesDetailsSchema = Schema.Unknown.annotate({
  identifier: 'Autocomplete_places_details',
})

export type AutocompletePlacesDetails = Schema.Schema.Type<typeof AutocompletePlacesDetailsSchema>

export const CancelRideSchema = Schema.Unknown.annotate({ identifier: 'Cancel_Ride' })

export type CancelRide = Schema.Schema.Type<typeof CancelRideSchema>

export const CancelFeeSchema = Schema.Unknown.annotate({ identifier: 'Cancel_fee' })

export type CancelFee = Schema.Schema.Type<typeof CancelFeeSchema>

export const CatchementAreaSchema = Schema.Unknown.annotate({ identifier: 'Catchement_Area' })

export type CatchementArea = Schema.Schema.Type<typeof CatchementAreaSchema>

export const CollectionOfCatchementAreasSchema = Schema.Unknown.annotate({
  identifier: 'Collection_of_catchement_areas',
})

export type CollectionOfCatchementAreas = Schema.Schema.Type<
  typeof CollectionOfCatchementAreasSchema
>

export const CollectionOfProductsSchema = Schema.Unknown.annotate({
  identifier: 'Collection_of_products',
})

export type CollectionOfProducts = Schema.Schema.Type<typeof CollectionOfProductsSchema>

export const CreditCardSchema = Schema.Unknown.annotate({ identifier: 'Credit_card' })

export type CreditCard = Schema.Schema.Type<typeof CreditCardSchema>

export const CurrentUserSchema = Schema.Unknown.annotate({ identifier: 'Current_User' })

export type CurrentUser = Schema.Schema.Type<typeof CurrentUserSchema>

export const EndpointSchema = Schema.Unknown.annotate({ identifier: 'Endpoint' })

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const EstimateRideSchema = Schema.Unknown.annotate({ identifier: 'Estimate_Ride' })

export type EstimateRide = Schema.Schema.Type<typeof EstimateRideSchema>

export const ForgetPasswordSchema = Schema.Unknown.annotate({ identifier: 'Forget_password' })

export type ForgetPassword = Schema.Schema.Type<typeof ForgetPasswordSchema>

export const LoginSchema = Schema.Unknown.annotate({ identifier: 'Login' })

export type Login = Schema.Schema.Type<typeof LoginSchema>

export const PasswordSchema = Schema.Unknown.annotate({ identifier: 'Password' })

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const PaymentMethodsSchema = Schema.Unknown.annotate({ identifier: 'Payment_Methods' })

export type PaymentMethods = Schema.Schema.Type<typeof PaymentMethodsSchema>

export const ProductSchema = Schema.Unknown.annotate({ identifier: 'Product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const RegisterSchema = Schema.Unknown.annotate({ identifier: 'Register' })

export type Register = Schema.Schema.Type<typeof RegisterSchema>

export const ReserveRideSchema = Schema.Unknown.annotate({ identifier: 'Reserve_Ride' })

export type ReserveRide = Schema.Schema.Type<typeof ReserveRideSchema>

export const SettingsSchema = Schema.Unknown.annotate({ identifier: 'Settings' })

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const UserCreditCardsSchema = Schema.Unknown.annotate({ identifier: 'User_Credit_Cards' })

export type UserCreditCards = Schema.Schema.Type<typeof UserCreditCardsSchema>

export const UserPromotionalCodesSchema = Schema.Unknown.annotate({
  identifier: 'User_Promotional_Codes',
})

export type UserPromotionalCodes = Schema.Schema.Type<typeof UserPromotionalCodesSchema>

export const UserRideSchema = Schema.Unknown.annotate({ identifier: 'User_Ride' })

export type UserRide = Schema.Schema.Type<typeof UserRideSchema>

export const UserRidesSchema = Schema.Unknown.annotate({ identifier: 'User_Rides' })

export type UserRides = Schema.Schema.Type<typeof UserRidesSchema>

export const VersionSchema = Schema.Unknown.annotate({ identifier: 'Version' })

export type Version = Schema.Schema.Type<typeof VersionSchema>
