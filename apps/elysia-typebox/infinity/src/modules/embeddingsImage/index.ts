import { Elysia } from 'elysia'
import {
  EmbeddingEncodingFormatSchema,
  HTTPValidationErrorSchema,
  ImageEmbeddingInputSchema,
  OpenAIEmbeddingResultSchema,
  ValidationErrorSchema,
  EmbeddingObjectSchema,
  UsageSchema,
} from '../../components/schemas'
import { EmbeddingsImageModel } from './model'

export const embeddingsImage = new Elysia()
  .model({
    EmbeddingEncodingFormat: EmbeddingEncodingFormatSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ImageEmbeddingInput: ImageEmbeddingInputSchema,
    OpenAIEmbeddingResult: OpenAIEmbeddingResultSchema,
    ValidationError: ValidationErrorSchema,
    EmbeddingObject: EmbeddingObjectSchema,
    Usage: UsageSchema,
  })
  .post('/embeddings_image', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageEmbeddingInput',
    response: { 200: 'OpenAIEmbeddingResult', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Deprecated: Use `embeddings` with `modality` set to `image`',
      description:
        'Encode Embeddings from Image files\n\nSupports URLs of Images and Base64-encoded Images\n\n```python\nimport requests\nrequests.post("http://..:7997/embeddings_image",\n    json={\n        "model":"openai/clip-vit-base-patch32",\n        "input": [\n            "http://images.cocodataset.org/val2017/000000039769.jpg",\n            "data:image/png;base64,iVBORw0KGgoDEMOoSAMPLEoENCODEDIMAGE"\n        ]\n    })\n```',
      operationId: 'embeddings_image',
    },
  })
