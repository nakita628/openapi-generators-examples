import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConnectionSchema = z
  .object({
    id: z.uuid().meta({ description: 'Xero identifier' }).exactOptional(),
    tenantId: z.uuid().meta({ description: 'Xero identifier of organisation' }).exactOptional(),
    authEventId: z
      .uuid()
      .meta({ description: 'Identifier shared across connections authorised at the same time' })
      .exactOptional(),
    tenantType: z
      .string()
      .meta({ description: 'Xero tenant type (i.e. ORGANISATION, PRACTICE)' })
      .exactOptional(),
    tenantName: z.string().meta({ description: 'Xero tenant name' }).exactOptional(),
    createdDateUtc: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the user connected this tenant to your app' })
      .exactOptional(),
    updatedDateUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date when the user most recently connected this tenant to your app. May differ to the created date if the user has disconnected and subsequently reconnected this tenant to your app.',
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com' } })

export type Connection = z.infer<typeof ConnectionSchema>

export const RefreshTokenSchema = z
  .object({
    grant_type: z.string().meta({ description: 'Xero grant type' }).exactOptional(),
    refresh_token: z
      .string()
      .meta({ description: 'refresh token provided during authentication flow' })
      .exactOptional(),
    client_id: z.string().meta({ description: 'client id for Xero app' }).exactOptional(),
    client_secret: z.string().meta({ description: 'client secret for Xero app 2' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com' } })

export type RefreshToken = z.infer<typeof RefreshTokenSchema>

export const AccessTokenSchema = z
  .object({
    id_token: z.string().meta({ description: 'Xero unique identifier' }).exactOptional(),
    access_token: z
      .string()
      .meta({ description: 'access token provided during authentication flow' })
      .exactOptional(),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'time in seconds until access token expires.' })
      .exactOptional(),
    token_type: z.string().meta({ description: 'type of token i.e. Bearer' }).exactOptional(),
    refresh_token: z
      .string()
      .meta({ description: 'token used to refresh an expired access token' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com' } })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description: 'For more information',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        email: 'Grant read-only access to your email',
        openid: 'Grant read-only access to your open id',
        profile: 'your profile information',
      },
    },
  },
}

export const getConnectionsHandler = defineHandler({
  query: z.object({ authEventId: z.uuid().exactOptional() }),
  response: z.array(ConnectionSchema),
})

export const deleteConnectionsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })
