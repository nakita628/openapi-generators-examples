import { t } from 'elysia'
import { BrandedFoodObjectSchema, IngredientObjectSchema } from './schemas'

export const _200BrandedResponseResponseSchema = BrandedFoodObjectSchema

export const _200IngredientResponseResponseSchema = IngredientObjectSchema

export const _400ErrorResponseSchema = t.Void()

export const _401ErrorResponseSchema = t.Void()

export const _404ErrorResponseSchema = t.Void()

export const _500ErrorResponseSchema = t.Void()
