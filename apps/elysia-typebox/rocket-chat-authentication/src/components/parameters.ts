import { t } from 'elysia'

export const AuthTokenParamsSchema = t.String({
  example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f',
})

export const AuthTokenNotRequiredParamsSchema = t.String({
  example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f',
})

export const UserIdParamsSchema = t.String({ example: 'rbAXPnMktTFbNpwtJ' })

export const UserIdNotRequiredParamsSchema = t.String({ example: 'rbAXPnMktTFbNpwtJ' })
