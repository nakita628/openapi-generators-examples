import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const APIErrorSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['103'] })),
        detail: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Detailed error message'] }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['400'] })),
        title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Error title'] })),
      }),
    ),
  ),
}).annotate({ description: 'API invocation or processing error' })

export type APIError = Schema.Schema.Type<typeof APIErrorSchema>

export const AuthorizationErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['No API key found in request'] }),
  ),
}).annotate({ description: 'API Platform authorization (API token) error' })

export type AuthorizationError = Schema.Schema.Type<typeof AuthorizationErrorSchema>

export const VeteranStatusConfirmationSchema = Schema.Struct({
  veteran_status: Schema.optionalKey(
    Schema.Literals(['confirmed', 'not confirmed']).annotate({
      description:
        'Whether the system could confirm the Veteran status of an individual based on traits\n',
    }),
  ),
}).annotate({ description: 'Veteran status confirmation for an individual' })

export type VeteranStatusConfirmation = Schema.Schema.Type<typeof VeteranStatusConfirmationSchema>

export const VeteranStatusRequestSchema = Schema.Struct({
  birth_date: Schema.String.annotate({
    description: 'Birth date for the person of interest in any valid ISO8601 format',
    jsonSchemaExamples: ['1965-01-01'],
  }),
  first_name: Schema.String.annotate({
    description: 'First name for the person of interest',
    jsonSchemaExamples: ['John'],
  }),
  gender: Schema.optionalKey(
    Schema.Literals(['M', 'F']).annotate({
      description: 'Optional gender of M or F for the person of interest',
      jsonSchemaExamples: ['M'],
    }),
  ),
  last_name: Schema.String.annotate({
    description: 'Last name for the person of interest',
    jsonSchemaExamples: ['Doe'],
  }),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional middle name for the person of interest',
      jsonSchemaExamples: ['Theodore'],
    }),
  ),
  ssn: Schema.String.annotate({
    description: 'Social Security Number for the person of interest with or without dashes',
    jsonSchemaExamples: ['555-55-5555'],
  }),
}).annotate({ description: "Attributes required to retrieve a Veteran's status" })

export type VeteranStatusRequest = Schema.Schema.Type<typeof VeteranStatusRequestSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const postStatusHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VeteranStatusRequestSchema),
  response: Schema.toStandardSchemaV1(VeteranStatusConfirmationSchema),
})
