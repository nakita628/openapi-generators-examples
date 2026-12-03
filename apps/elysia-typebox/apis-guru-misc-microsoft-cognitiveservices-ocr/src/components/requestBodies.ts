import { t } from 'elysia'
import { ImageUrlSchema } from './schemas'

export const ImageUrlRequestBodySchema = ImageUrlSchema

export const RecognizeTextInStreamImageRequestBodySchema = t.Unknown()
