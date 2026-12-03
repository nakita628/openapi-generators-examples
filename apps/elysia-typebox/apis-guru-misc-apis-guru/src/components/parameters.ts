import { t } from 'elysia'

export const ApiParamsSchema = t.String({ minLength: 1, maxLength: 255, example: '2.1.0' })

export const ProviderParamsSchema = t.String({ minLength: 1, maxLength: 255, example: 'apis.guru' })
