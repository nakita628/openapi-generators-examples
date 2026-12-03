import * as v from 'valibot'

export const APIErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.array(
          v.partial(
            v.object({
              code: v.pipe(v.string(), v.metadata({ examples: ['103'] })),
              detail: v.pipe(v.string(), v.metadata({ examples: ['Detailed error message'] })),
              status: v.pipe(v.string(), v.metadata({ examples: ['400'] })),
              title: v.pipe(v.string(), v.metadata({ examples: ['Error title'] })),
            }),
          ),
        ),
      }),
    ),
    v.description('API invocation or processing error'),
  ),
  v.metadata({ ref: 'APIError' }),
)

export type APIError = v.InferOutput<typeof APIErrorSchema>

export const AuthorizationErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(v.string(), v.metadata({ examples: ['No API key found in request'] })),
      }),
    ),
    v.description('API Platform authorization (API token) error'),
  ),
  v.metadata({ ref: 'AuthorizationError' }),
)

export type AuthorizationError = v.InferOutput<typeof AuthorizationErrorSchema>

export const VeteranStatusConfirmationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        veteran_status: v.pipe(
          v.picklist(['confirmed', 'not confirmed']),
          v.description(
            'Whether the system could confirm the Veteran status of an individual based on traits\n',
          ),
        ),
      }),
    ),
    v.description('Veteran status confirmation for an individual'),
  ),
  v.metadata({ ref: 'VeteranStatusConfirmation' }),
)

export type VeteranStatusConfirmation = v.InferOutput<typeof VeteranStatusConfirmationSchema>

export const VeteranStatusRequestSchema = v.pipe(
  v.pipe(
    v.object({
      birth_date: v.pipe(
        v.string(),
        v.description('Birth date for the person of interest in any valid ISO8601 format'),
        v.metadata({ examples: ['1965-01-01'] }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description('First name for the person of interest'),
        v.metadata({ examples: ['John'] }),
      ),
      gender: v.optional(
        v.pipe(
          v.picklist(['M', 'F']),
          v.description('Optional gender of M or F for the person of interest'),
          v.metadata({ examples: ['M'] }),
        ),
      ),
      last_name: v.pipe(
        v.string(),
        v.description('Last name for the person of interest'),
        v.metadata({ examples: ['Doe'] }),
      ),
      middle_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional middle name for the person of interest'),
          v.metadata({ examples: ['Theodore'] }),
        ),
      ),
      ssn: v.pipe(
        v.string(),
        v.description('Social Security Number for the person of interest with or without dashes'),
        v.metadata({ examples: ['555-55-5555'] }),
      ),
    }),
    v.description("Attributes required to retrieve a Veteran's status"),
  ),
  v.metadata({ ref: 'VeteranStatusRequest' }),
)

export type VeteranStatusRequest = v.InferOutput<typeof VeteranStatusRequestSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }
