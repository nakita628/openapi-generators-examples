import { Type, type Static } from 'typebox'

export const APIErrorSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(Type.String({ examples: ['103'] })),
          detail: Type.Optional(Type.String({ examples: ['Detailed error message'] })),
          status: Type.Optional(Type.String({ examples: ['400'] })),
          title: Type.Optional(Type.String({ examples: ['Error title'] })),
        }),
      ),
    ),
  },
  { ref: 'APIError', description: 'API invocation or processing error' },
)

export type APIError = Static<typeof APIErrorSchema>

export const AuthorizationErrorSchema = Type.Object(
  { message: Type.Optional(Type.String({ examples: ['No API key found in request'] })) },
  { ref: 'AuthorizationError', description: 'API Platform authorization (API token) error' },
)

export type AuthorizationError = Static<typeof AuthorizationErrorSchema>

export const VeteranStatusConfirmationSchema = Type.Object(
  {
    veteran_status: Type.Optional(
      Type.Union([Type.Literal('confirmed'), Type.Literal('not confirmed')], {
        description:
          'Whether the system could confirm the Veteran status of an individual based on traits\n',
      }),
    ),
  },
  {
    ref: 'VeteranStatusConfirmation',
    description: 'Veteran status confirmation for an individual',
  },
)

export type VeteranStatusConfirmation = Static<typeof VeteranStatusConfirmationSchema>

export const VeteranStatusRequestSchema = Type.Object(
  {
    birth_date: Type.String({
      description: 'Birth date for the person of interest in any valid ISO8601 format',
      examples: ['1965-01-01'],
    }),
    first_name: Type.String({
      description: 'First name for the person of interest',
      examples: ['John'],
    }),
    gender: Type.Optional(
      Type.Union([Type.Literal('M'), Type.Literal('F')], {
        description: 'Optional gender of M or F for the person of interest',
        examples: ['M'],
      }),
    ),
    last_name: Type.String({
      description: 'Last name for the person of interest',
      examples: ['Doe'],
    }),
    middle_name: Type.Optional(
      Type.String({
        description: 'Optional middle name for the person of interest',
        examples: ['Theodore'],
      }),
    ),
    ssn: Type.String({
      description: 'Social Security Number for the person of interest with or without dashes',
      examples: ['555-55-5555'],
    }),
  },
  {
    ref: 'VeteranStatusRequest',
    description: "Attributes required to retrieve a Veteran's status",
  },
)

export type VeteranStatusRequest = Static<typeof VeteranStatusRequestSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }
