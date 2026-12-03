import { Type } from 'typebox'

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
      schema: Type.Object({
        errors: Type.Optional(Type.Object({})),
        status: Type.Optional(Type.Integer()),
        title: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    },
  },
  description: 'Error',
}
export const SuccessResponse = {
  content: {
    'application/pdf': { schema: Type.String({ description: 'The output PDF document' }) },
  },
  description: 'The document was processed succesfully.',
}
