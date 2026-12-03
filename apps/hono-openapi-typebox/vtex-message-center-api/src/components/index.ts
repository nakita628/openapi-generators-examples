import { Type, type Static } from 'typebox'

export const _200OKSchema = Type.Object(
  {
    dkimKeys: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
    status: Type.Union([
      Type.Literal('emailNotFound'),
      Type.Literal('emailNotVerified'),
      Type.Literal('created'),
    ]),
  },
  { ref: '200_OK' },
)

export type _200OK = Static<typeof _200OKSchema>

export const _401UnauthorizedSchema = Type.Object(
  {
    status: Type.Literal(401),
    title: Type.Literal('Unauthorized'),
    traceId: Type.String({ pattern: '^00-[0-9a-f]{32}-[0-9a-f]{16}-00$' }),
    type: Type.Literal('https://tools.ietf.org/html/rfc7235#section-3.1'),
  },
  { ref: '401_Unauthorized' },
)

export type _401Unauthorized = Static<typeof _401UnauthorizedSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
