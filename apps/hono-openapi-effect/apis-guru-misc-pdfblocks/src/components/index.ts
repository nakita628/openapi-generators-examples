import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const ApiKeySecurityScheme = {
  description:
    'Find your API key in [your dashboard](https://dashboard.pdfblocks.com/users/sign_in), or [get a free API key](https://www.pdfblocks.com/try-free).',
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
}

export const ErrorResponse = {
  content: {
    'application/problem+json': {
      example: {
        errors: { file: ['Could not parse the PDF document. The file may be invalid or corrupt.'] },
        status: 400,
        title: 'One or more validation errors occurred.',
        type: 'https://www.pdfblocks.com/docs/api/v1/error/400',
      },
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(Schema.Struct({})),
            status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            title: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Error',
}
export const SuccessResponse = {
  content: {
    'application/pdf': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.instanceOf(File).annotate({ description: 'The output PDF document' }),
        ),
      ),
    },
  },
  description: 'The document was processed succesfully.',
}
