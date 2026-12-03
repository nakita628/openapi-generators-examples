import { Elysia } from 'elysia'
import {
  EmbeddingEncodingFormatSchema,
  HTTPValidationErrorSchema,
  MultiModalOpenAIEmbeddingSchema,
  OpenAIEmbeddingInputAudioSchema,
  OpenAIEmbeddingInputImageSchema,
  OpenAIEmbeddingResultSchema,
  ValidationErrorSchema,
  EmbeddingObjectSchema,
  OpenAIEmbeddingInputTextSchema,
  UsageSchema,
} from '../../components/schemas'
import { EmbeddingsModel } from './model'

export const embeddings = new Elysia()
  .model({
    EmbeddingEncodingFormat: EmbeddingEncodingFormatSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    MultiModalOpenAIEmbedding: MultiModalOpenAIEmbeddingSchema,
    OpenAIEmbeddingInputAudio: OpenAIEmbeddingInputAudioSchema,
    OpenAIEmbeddingInputImage: OpenAIEmbeddingInputImageSchema,
    OpenAIEmbeddingResult: OpenAIEmbeddingResultSchema,
    ValidationError: ValidationErrorSchema,
    EmbeddingObject: EmbeddingObjectSchema,
    OpenAIEmbeddingInputText: OpenAIEmbeddingInputTextSchema,
    Usage: UsageSchema,
  })
  .post('/embeddings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MultiModalOpenAIEmbedding',
    response: { 200: 'OpenAIEmbeddingResult', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: ' Embeddings',
      description:
        'Encode Embeddings. Supports with multimodal inputs. Aligned with OpenAI Embeddings API.\n\n## Running Text Embeddings\n```python\nimport requests, base64\nrequests.post("http://..:7997/embeddings",\n    json={"model":"openai/clip-vit-base-patch32","input":["Two cute cats."]})\n```\n\n## Running Image Embeddings\n```python\nrequests.post("http://..:7997/embeddings",\n    json={\n        "model": "openai/clip-vit-base-patch32",\n        "encoding_format": "base64",\n        "input": [\n            "http://images.cocodataset.org/val2017/000000039769.jpg",\n            # can also be base64 encoded\n        ],\n        # set extra modality to image to process as image\n        "modality": "image"\n)\n```\n\n## Running Audio Embeddings\n```python\nimport requests, base64\nurl = "https://github.com/michaelfeil/infinity/raw/3b72eb7c14bae06e68ddd07c1f23fe0bf403f220/libs/infinity_emb/tests/data/audio/beep.wav"\n\ndef url_to_base64(url, modality = "image"):\n    \'\'\'small helper to convert url to base64 without server requiring access to the url\'\'\'\n    response = requests.get(url)\n    response.raise_for_status()\n    base64_encoded = base64.b64encode(response.content).decode(\'utf-8\')\n    mimetype = f"{modality}/{url.split(\'.\')[-1]}"\n    return f"data:{mimetype};base64,{base64_encoded}"\n\nrequests.post("http://localhost:7997/embeddings",\n    json={\n        "model": "laion/larger_clap_general",\n        "encoding_format": "float",\n        "input": [\n            url, url_to_base64(url, "audio")\n        ],\n        # set extra modality to audio to process as audio\n        "modality": "audio"\n    }\n)\n```\n\n## Running via OpenAI Client\n```python\nfrom openai import OpenAI # pip install openai==1.51.0\nclient = OpenAI(base_url="http://localhost:7997/")\nclient.embeddings.create(\n    model="laion/larger_clap_general",\n    input=[url_to_base64(url, "audio")],\n    encoding_format="float",\n    extra_body={\n        "modality": "audio"\n    }\n)\n\nclient.embeddings.create(\n    model="laion/larger_clap_general",\n    input=["the sound of a beep", "the sound of a cat"],\n    encoding_format="base64", # base64: optional high performance setting\n    extra_body={\n        "modality": "text"\n    }\n)\n```\n\n### Hint: Run all the above models on one server:\n```bash\ninfinity_emb v2 --model-id BAAI/bge-small-en-v1.5 --model-id openai/clip-vit-base-patch32 --model-id laion/larger_clap_general\n```',
      operationId: 'embeddings',
    },
  })
