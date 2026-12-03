import { Elysia } from 'elysia'
import {
  AudioEmbeddingInputSchema,
  EmbeddingEncodingFormatSchema,
  HTTPValidationErrorSchema,
  OpenAIEmbeddingResultSchema,
  ValidationErrorSchema,
  EmbeddingObjectSchema,
  UsageSchema,
} from '../../components/schemas'
import { EmbeddingsAudioModel } from './model'

export const embeddingsAudio = new Elysia()
  .model({
    AudioEmbeddingInput: AudioEmbeddingInputSchema,
    EmbeddingEncodingFormat: EmbeddingEncodingFormatSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    OpenAIEmbeddingResult: OpenAIEmbeddingResultSchema,
    ValidationError: ValidationErrorSchema,
    EmbeddingObject: EmbeddingObjectSchema,
    Usage: UsageSchema,
  })
  .post('/embeddings_audio', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AudioEmbeddingInput',
    response: { 200: 'OpenAIEmbeddingResult', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Deprecated: Use `embeddings` with `modality` set to `audio`',
      description:
        'Encode Embeddings from Audio files\n\nSupports URLs of Audios and Base64-encoded Audios\n\n```python\nimport requests\nrequests.post("http://..:7997/embeddings_audio",\n    json={\n        "model":"laion/larger_clap_general",\n        "input": [\n            "https://github.com/michaelfeil/infinity/raw/3b72eb7c14bae06e68ddd07c1f23fe0bf403f220/libs/infinity_emb/tests/data/audio/beep.wav",\n            "data:audio/wav;base64,iVBORw0KGgoDEMOoSAMPLEoENCODEDAUDIO"\n        ]\n    })\n```',
      operationId: 'embeddings_audio',
    },
  })
