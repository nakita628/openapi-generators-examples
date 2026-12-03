import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  HTTPValidationErrorSchema,
  ImageEmbeddingInputSchema,
  OpenAIEmbeddingResultSchema,
} from '../components'

export const embeddingsImageHandler = new Hono().post(
  '/embeddings_image',
  describeRoute({
    summary: 'Deprecated: Use `embeddings` with `modality` set to `image`',
    description:
      'Encode Embeddings from Image files\n\nSupports URLs of Images and Base64-encoded Images\n\n```python\nimport requests\nrequests.post("http://..:7997/embeddings_image",\n    json={\n        "model":"openai/clip-vit-base-patch32",\n        "input": [\n            "http://images.cocodataset.org/val2017/000000039769.jpg",\n            "data:image/png;base64,iVBORw0KGgoDEMOoSAMPLEoENCODEDIMAGE"\n        ]\n    })\n```',
    operationId: 'embeddings_image',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpenAIEmbeddingResultSchema)),
          },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
    deprecated: true,
  }),
  validator('json', Schema.toStandardSchemaV1(ImageEmbeddingInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
