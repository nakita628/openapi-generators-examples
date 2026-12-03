import { Elysia, t } from 'elysia'
import { RequestbodyMultiMediaTypesModel } from './model'

export const requestbodyMultiMediaTypes = new Elysia().post(
  '/requestBody-multi-media-types',
  () => { throw new Error('Not implemented') },
  {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Multiple media types'],
      summary: 'Within `examples`',
      description:
        'This operation has a `requestBody` containing multiple media types with each containing a separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'postRequestBodyMultiMediaTypes',
    },
  },
)
