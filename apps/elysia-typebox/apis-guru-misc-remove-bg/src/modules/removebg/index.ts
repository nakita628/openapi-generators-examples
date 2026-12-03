import { Elysia, t } from 'elysia'
import { RemoveBgJsonSchema, RemoveBgJsonResponseSchema } from '../../components/schemas'
import { RemovebgModel } from './model'

export const removebg = new Elysia()
  .model({ RemoveBgJson: RemoveBgJsonSchema, RemoveBgJsonResponse: RemoveBgJsonResponseSchema })
  .post('/removebg', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RemoveBgJson',
    response: {
      200: 'RemoveBgJsonResponse',
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Background Removal'],
      summary: 'Remove the background of an image',
      description:
        'Removes the background of a JPG/PNG image.\n\n* File size: up to 12 MB\n* Image source: File upload (binary or as base64 encoded string) or download from URL\n* Image Content: Any photo with a foreground [(e.g. people, products, animals, cars, etc.)](/supported-images)\n* Output resolutions available: Preview (up to 0.25 megapixels), Full (up to 25 megapixels)\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n',
      operationId: 'postRemovebg',
    },
  })
