import { resolver } from 'hono-openapi'
import * as v from 'valibot'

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
        v.partial(
          v.object({
            errors: v.object({}),
            status: v.pipe(v.number(), v.integer()),
            title: v.string(),
            type: v.pipe(v.string(), v.url()),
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
      schema: resolver(v.pipe(v.file(), v.description('The output PDF document'))),
    },
  },
  description: 'The document was processed succesfully.',
}
