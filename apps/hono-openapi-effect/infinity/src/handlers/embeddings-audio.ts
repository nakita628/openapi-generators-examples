import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AudioEmbeddingInputSchema,
  HTTPValidationErrorSchema,
  OpenAIEmbeddingResultSchema,
} from '../components'

export const embeddingsAudioHandler = new Hono().post(
  '/embeddings_audio',
  describeRoute({
    summary: 'Deprecated: Use `embeddings` with `modality` set to `audio`',
    description:
      'Encode Embeddings from Audio files\n\nSupports URLs of Audios and Base64-encoded Audios\n\n```python\nimport requests\nrequests.post("http://..:7997/embeddings_audio",\n    json={\n        "model":"laion/larger_clap_general",\n        "input": [\n            "https://github.com/michaelfeil/infinity/raw/3b72eb7c14bae06e68ddd07c1f23fe0bf403f220/libs/infinity_emb/tests/data/audio/beep.wav",\n            "data:audio/wav;base64,iVBORw0KGgoDEMOoSAMPLEoENCODEDAUDIO"\n        ]\n    })\n```',
    operationId: 'embeddings_audio',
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
  validator('json', Schema.toStandardSchemaV1(AudioEmbeddingInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
