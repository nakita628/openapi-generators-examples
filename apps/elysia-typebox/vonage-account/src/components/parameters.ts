import { t } from 'elysia'

export const APIKeyParamsSchema = t.String()

export const ApiKeyForAuthParamsSchema = t.String({ example: 'abcd1234' })

export const ApiSecretForAuthParamsSchema = t.String({ example: 'ABCDEFGH01234abc' })

export const SecretIdParamsSchema = t.String()
