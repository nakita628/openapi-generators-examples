import * as v from 'valibot'

export const AutocompletePlacesSchema = v.pipe(v.any(), v.metadata({ ref: 'Autocomplete_places' }))

export type AutocompletePlaces = v.InferOutput<typeof AutocompletePlacesSchema>

export const AutocompletePlacesDetailsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Autocomplete_places_details' }),
)

export type AutocompletePlacesDetails = v.InferOutput<typeof AutocompletePlacesDetailsSchema>

export const CancelRideSchema = v.pipe(v.any(), v.metadata({ ref: 'Cancel_Ride' }))

export type CancelRide = v.InferOutput<typeof CancelRideSchema>

export const CancelFeeSchema = v.pipe(v.any(), v.metadata({ ref: 'Cancel_fee' }))

export type CancelFee = v.InferOutput<typeof CancelFeeSchema>

export const CatchementAreaSchema = v.pipe(v.any(), v.metadata({ ref: 'Catchement_Area' }))

export type CatchementArea = v.InferOutput<typeof CatchementAreaSchema>

export const CollectionOfCatchementAreasSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Collection_of_catchement_areas' }),
)

export type CollectionOfCatchementAreas = v.InferOutput<typeof CollectionOfCatchementAreasSchema>

export const CollectionOfProductsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Collection_of_products' }),
)

export type CollectionOfProducts = v.InferOutput<typeof CollectionOfProductsSchema>

export const CreditCardSchema = v.pipe(v.any(), v.metadata({ ref: 'Credit_card' }))

export type CreditCard = v.InferOutput<typeof CreditCardSchema>

export const CurrentUserSchema = v.pipe(v.any(), v.metadata({ ref: 'Current_User' }))

export type CurrentUser = v.InferOutput<typeof CurrentUserSchema>

export const EndpointSchema = v.pipe(v.any(), v.metadata({ ref: 'Endpoint' }))

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EstimateRideSchema = v.pipe(v.any(), v.metadata({ ref: 'Estimate_Ride' }))

export type EstimateRide = v.InferOutput<typeof EstimateRideSchema>

export const ForgetPasswordSchema = v.pipe(v.any(), v.metadata({ ref: 'Forget_password' }))

export type ForgetPassword = v.InferOutput<typeof ForgetPasswordSchema>

export const LoginSchema = v.pipe(v.any(), v.metadata({ ref: 'Login' }))

export type Login = v.InferOutput<typeof LoginSchema>

export const PasswordSchema = v.pipe(v.any(), v.metadata({ ref: 'Password' }))

export type Password = v.InferOutput<typeof PasswordSchema>

export const PaymentMethodsSchema = v.pipe(v.any(), v.metadata({ ref: 'Payment_Methods' }))

export type PaymentMethods = v.InferOutput<typeof PaymentMethodsSchema>

export const ProductSchema = v.pipe(v.any(), v.metadata({ ref: 'Product' }))

export type Product = v.InferOutput<typeof ProductSchema>

export const RegisterSchema = v.pipe(v.any(), v.metadata({ ref: 'Register' }))

export type Register = v.InferOutput<typeof RegisterSchema>

export const ReserveRideSchema = v.pipe(v.any(), v.metadata({ ref: 'Reserve_Ride' }))

export type ReserveRide = v.InferOutput<typeof ReserveRideSchema>

export const SettingsSchema = v.pipe(v.any(), v.metadata({ ref: 'Settings' }))

export type Settings = v.InferOutput<typeof SettingsSchema>

export const UserCreditCardsSchema = v.pipe(v.any(), v.metadata({ ref: 'User_Credit_Cards' }))

export type UserCreditCards = v.InferOutput<typeof UserCreditCardsSchema>

export const UserPromotionalCodesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'User_Promotional_Codes' }),
)

export type UserPromotionalCodes = v.InferOutput<typeof UserPromotionalCodesSchema>

export const UserRideSchema = v.pipe(v.any(), v.metadata({ ref: 'User_Ride' }))

export type UserRide = v.InferOutput<typeof UserRideSchema>

export const UserRidesSchema = v.pipe(v.any(), v.metadata({ ref: 'User_Rides' }))

export type UserRides = v.InferOutput<typeof UserRidesSchema>

export const VersionSchema = v.pipe(v.any(), v.metadata({ ref: 'Version' }))

export type Version = v.InferOutput<typeof VersionSchema>
