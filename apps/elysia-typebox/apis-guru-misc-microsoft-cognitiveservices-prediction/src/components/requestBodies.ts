import { t } from 'elysia'
import { ImageUrlSchema } from './schemas'

export const ClassifyImageRequestBodySchema = t.Unknown()

export const ClassifyImageWithNoStoreRequestBodySchema = t.Unknown()

export const ImageUrlRequestBodySchema = ImageUrlSchema

export const ImageUrl2RequestBodySchema = ImageUrlSchema
