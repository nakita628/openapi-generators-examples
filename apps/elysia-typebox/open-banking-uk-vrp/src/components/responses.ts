import { t } from 'elysia'
import {
  OBDomesticVRPConsentResponseSchema,
  OBDomesticVRPDetailsSchema,
  OBDomesticVRPResponseSchema,
  OBErrorResponse1Schema,
  OBVRPFundsConfirmationResponseSchema,
} from './schemas'

export const _204VRPConsentsConsentIdDeletedResponseSchema = t.Void()

export const _400ErrorResponseSchema = OBErrorResponse1Schema

export const _401ErrorResponseSchema = t.Void()

export const _403ErrorResponseSchema = OBErrorResponse1Schema

export const _404ErrorResponseSchema = t.Void()

export const _405ErrorResponseSchema = t.Void()

export const _406ErrorResponseSchema = t.Void()

export const _409ErrorResponseSchema = OBErrorResponse1Schema

export const _415ErrorResponseSchema = t.Void()

export const _422ErrorResponseSchema = OBErrorResponse1Schema

export const _429ErrorResponseSchema = t.Void()

export const InternalErrorResponseSchema = OBErrorResponse1Schema

export const _20xOBDomesticVRPConsentResponseResponseSchema = OBDomesticVRPConsentResponseSchema

export const _201OBDomesticVRPFundsConfirmationResponseResponseSchema =
  OBVRPFundsConfirmationResponseSchema

export const _20xOBDomesticVRPResponseResponseSchema = OBDomesticVRPResponseSchema

export const _20xOBDomesticVRPRequestDetailResponseResponseSchema = OBDomesticVRPDetailsSchema
