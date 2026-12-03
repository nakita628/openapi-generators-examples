import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIErrorSchema = z
  .object({
    errors: z
      .array(
        z.object({
          code: z
            .string()
            .meta({ examples: ['103'] })
            .exactOptional(),
          detail: z
            .string()
            .meta({ examples: ['Detailed error message'] })
            .exactOptional(),
          status: z
            .string()
            .meta({ examples: ['400'] })
            .exactOptional(),
          title: z
            .string()
            .meta({ examples: ['Error title'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'API invocation or processing error' })

export type APIError = z.infer<typeof APIErrorSchema>

export const AuthorizationErrorSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['No API key found in request'] })
      .exactOptional(),
  })
  .meta({ description: 'API Platform authorization (API token) error' })

export type AuthorizationError = z.infer<typeof AuthorizationErrorSchema>

export const VeteranStatusConfirmationSchema = z
  .object({
    veteran_status: z
      .enum(['confirmed', 'not confirmed'])
      .meta({
        description:
          'Whether the system could confirm the Veteran status of an individual based on traits\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Veteran status confirmation for an individual' })

export type VeteranStatusConfirmation = z.infer<typeof VeteranStatusConfirmationSchema>

export const VeteranStatusRequestSchema = z
  .object({
    birth_date: z
      .string()
      .meta({
        description: 'Birth date for the person of interest in any valid ISO8601 format',
        examples: ['1965-01-01'],
      }),
    first_name: z
      .string()
      .meta({ description: 'First name for the person of interest', examples: ['John'] }),
    gender: z
      .enum(['M', 'F'])
      .meta({
        description: 'Optional gender of M or F for the person of interest',
        examples: ['M'],
      })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'Last name for the person of interest', examples: ['Doe'] }),
    middle_name: z
      .string()
      .meta({
        description: 'Optional middle name for the person of interest',
        examples: ['Theodore'],
      })
      .exactOptional(),
    ssn: z
      .string()
      .meta({
        description: 'Social Security Number for the person of interest with or without dashes',
        examples: ['555-55-5555'],
      }),
  })
  .meta({ description: "Attributes required to retrieve a Veteran's status" })

export type VeteranStatusRequest = z.infer<typeof VeteranStatusRequestSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const postStatusHandler = defineHandler({
  json: VeteranStatusRequestSchema,
  response: VeteranStatusConfirmationSchema,
})
