import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  InferenceTypesRequestChatCompletionSchema,
  InferenceTypesChatCompletionInferenceResultSchema,
  TypesStreamResultSchema,
  InferenceTypesTaskSettingsSchema,
  InferenceTypesCompletionInferenceResultSchema,
  InferenceDecisionDecisionInputSchema,
  InferenceDecisionDecisionTaskSettingsSchema,
  InferenceTypesDecisionInferenceResultSchema,
  InferenceTypesTaskTypeSchema,
  InferenceDocumentExtractionDocumentExtractionInputSchema,
  InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema,
  InferenceTypesDocumentExtractionInferenceResultSchema,
  InferenceTypesRequestEmbeddingSchema,
  InferenceTypesEmbeddingInferenceResultSchema,
  InferenceTypesInferenceEndpointSchema,
  InferenceTypesInferenceChunkingSettingsSchema,
  InferenceTypesRegionPolicyDocSchema,
  InferenceTypesRegionPolicySchema,
  InferenceTypesAi21TaskTypeSchema,
  InferenceTypesAi21ServiceTypeSchema,
  InferenceTypesAi21ServiceSettingsSchema,
  InferenceTypesInferenceEndpointInfoAi21Schema,
  InferenceTypesAlibabaCloudTaskTypeSchema,
  InferenceTypesAlibabaCloudServiceTypeSchema,
  InferenceTypesAlibabaCloudServiceSettingsSchema,
  InferenceTypesAlibabaCloudTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoAlibabaCloudAISchema,
  InferenceTypesAmazonBedrockTaskTypeSchema,
  InferenceTypesAmazonBedrockServiceTypeSchema,
  InferenceTypesAmazonBedrockServiceSettingsSchema,
  InferenceTypesAmazonBedrockTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoAmazonBedrockSchema,
  InferenceTypesTaskTypeAmazonSageMakerSchema,
  InferenceTypesAmazonSageMakerServiceTypeSchema,
  InferenceTypesAmazonSageMakerServiceSettingsSchema,
  InferenceTypesAmazonSageMakerTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoAmazonSageMakerSchema,
  InferenceTypesAnthropicTaskTypeSchema,
  InferenceTypesAnthropicServiceTypeSchema,
  InferenceTypesAnthropicServiceSettingsSchema,
  InferenceTypesAnthropicTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoAnthropicSchema,
  InferenceTypesAzureAiStudioTaskTypeSchema,
  InferenceTypesAzureAiStudioServiceTypeSchema,
  InferenceTypesAzureAiStudioServiceSettingsSchema,
  InferenceTypesAzureAiStudioTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoAzureAIStudioSchema,
  InferenceTypesAzureOpenAITaskTypeSchema,
  InferenceTypesAzureOpenAIServiceTypeSchema,
  InferenceTypesAzureOpenAIServiceSettingsSchema,
  InferenceTypesAzureOpenAITaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoAzureOpenAISchema,
  InferenceTypesCohereTaskTypeSchema,
  InferenceTypesCohereServiceTypeSchema,
  InferenceTypesCohereServiceSettingsSchema,
  InferenceTypesCohereTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoCohereSchema,
  InferenceTypesTaskTypeContextualAISchema,
  InferenceTypesContextualAIServiceTypeSchema,
  InferenceTypesContextualAIServiceSettingsSchema,
  InferenceTypesContextualAITaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoContextualAiSchema,
  InferenceTypesCustomTaskTypeSchema,
  InferenceTypesCustomServiceTypeSchema,
  InferenceTypesCustomServiceSettingsSchema,
  InferenceTypesCustomTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoCustomSchema,
  InferenceTypesTaskTypeDeepSeekSchema,
  InferenceTypesDeepSeekServiceTypeSchema,
  InferenceTypesDeepSeekServiceSettingsSchema,
  InferenceTypesInferenceEndpointInfoDeepSeekSchema,
  InferenceTypesElasticsearchTaskTypeSchema,
  InferenceTypesElasticsearchServiceTypeSchema,
  InferenceTypesElasticsearchServiceSettingsSchema,
  InferenceTypesElasticsearchTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoElasticsearchSchema,
  InferenceTypesElserTaskTypeSchema,
  InferenceTypesElserServiceTypeSchema,
  InferenceTypesElserServiceSettingsSchema,
  InferenceTypesInferenceEndpointInfoELSERSchema,
  InferenceTypesFireworksAITaskTypeSchema,
  InferenceTypesFireworksAIServiceTypeSchema,
  InferenceTypesFireworksAIServiceSettingsSchema,
  InferenceTypesFireworksAITaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoFireworksAISchema,
  InferenceTypesGoogleAiStudioTaskTypeSchema,
  InferenceTypesGoogleAiServiceTypeSchema,
  InferenceTypesGoogleAiStudioServiceSettingsSchema,
  InferenceTypesInferenceEndpointInfoGoogleAIStudioSchema,
  InferenceTypesGoogleVertexAITaskTypeSchema,
  InferenceTypesGoogleVertexAIServiceTypeSchema,
  InferenceTypesGoogleVertexAIServiceSettingsSchema,
  InferenceTypesGoogleVertexAITaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoGoogleVertexAISchema,
  InferenceTypesGroqTaskTypeSchema,
  InferenceTypesGroqServiceTypeSchema,
  InferenceTypesGroqServiceSettingsSchema,
  InferenceTypesInferenceEndpointInfoGroqSchema,
  InferenceTypesHuggingFaceTaskTypeSchema,
  InferenceTypesHuggingFaceServiceTypeSchema,
  InferenceTypesHuggingFaceServiceSettingsSchema,
  InferenceTypesHuggingFaceTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoHuggingFaceSchema,
  InferenceTypesJinaAITaskTypeSchema,
  InferenceTypesJinaAIServiceTypeSchema,
  InferenceTypesJinaAIServiceSettingsSchema,
  InferenceTypesJinaAITaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoJinaAiSchema,
  InferenceTypesLlamaTaskTypeSchema,
  InferenceTypesLlamaServiceTypeSchema,
  InferenceTypesLlamaServiceSettingsSchema,
  InferenceTypesInferenceEndpointInfoLlamaSchema,
  InferenceTypesMistralTaskTypeSchema,
  InferenceTypesMistralServiceTypeSchema,
  InferenceTypesMistralServiceSettingsSchema,
  InferenceTypesInferenceEndpointInfoMistralSchema,
  InferenceTypesNvidiaTaskTypeSchema,
  InferenceTypesNvidiaServiceTypeSchema,
  InferenceTypesNvidiaServiceSettingsSchema,
  InferenceTypesNvidiaTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoNvidiaSchema,
  InferenceTypesOpenAITaskTypeSchema,
  InferenceTypesOpenAIServiceTypeSchema,
  InferenceTypesOpenAIServiceSettingsSchema,
  InferenceTypesOpenAITaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoOpenAISchema,
  InferenceTypesOpenShiftAiTaskTypeSchema,
  InferenceTypesOpenShiftAiServiceTypeSchema,
  InferenceTypesOpenShiftAiServiceSettingsSchema,
  InferenceTypesOpenShiftAiTaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoOpenShiftAiSchema,
  InferenceTypesVoyageAITaskTypeSchema,
  InferenceTypesVoyageAIServiceTypeSchema,
  InferenceTypesVoyageAIServiceSettingsSchema,
  InferenceTypesVoyageAITaskSettingsSchema,
  InferenceTypesInferenceEndpointInfoVoyageAISchema,
  InferenceTypesWatsonxTaskTypeSchema,
  InferenceTypesWatsonxServiceTypeSchema,
  InferenceTypesWatsonxServiceSettingsSchema,
  InferenceTypesInferenceEndpointInfoWatsonxSchema,
  InferenceRerankRerankQuerySchema,
  InferenceRerankRerankInputSchema,
  InferenceTypesRerankedInferenceResultSchema,
  InferenceTypesSparseEmbeddingInferenceResultSchema,
  InferenceTypesTextEmbeddingInferenceResultSchema,
  InferenceDelete200Response,
  InferenceGet200Response,
  InferenceInference200Response,
  InferencePut200Response,
  InferenceUpdate200Response,
} from '../components'

export const inferenceHandler = new Hono()
  .post(
    '/_inference/chat_completion/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform non-streaming chat completion inference on the service',
      description:
        'The chat completion inference API enables rich responses for chat completion tasks.\nIt only works with the `chat_completion` task type.\n\nNOTE: The `chat_completion` task type supports both streaming and non-streaming.\nTo stream the response, use the streaming chat completion API (`POST _inference/chat_completion/{inference_id}/_stream`).\nThe Chat completion inference API provides more comprehensive customization options through more fields and function calling support.\nTo determine whether a given inference service supports this task type, please see the page for that service.\n\nThese services support non-streaming chat completion inference:\n- AI21\n- Azure OpenAI\n- Deepseek\n- Elastic\n- FireworksAI\n- Groq\n- Huggingface\n- IBMWatsonX\n- Llama\n- Mistral\n- NVIDIA\n- OpenAI\n- OpenShiftAI\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-chat-completion',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesChatCompletionInferenceResultSchema),
              examples: {
                PostChatCompletionResponseExample1: {
                  summary: 'A non-streaming chat completion response',
                  description:
                    'A successful response from `POST _inference/chat_completion/openai-completion` for a plain user message. The `object` field is `chat.completion` (as opposed to `chat.completion.chunk` in streaming responses). The `message` wrapper contains the model-generated text. Usage statistics include per-category token breakdowns when available.\n',
                  value:
                    '{\n  "id": "chatcmpl-Ae0TWsy2VPnSfBbv5UztnSdYUMFP3",\n  "choices": [\n    {\n      "message": {\n        "content": "Elastic is a company that provides a range of software solutions for search, logging, security, and analytics, built around the open-source Elasticsearch engine.",\n        "role": "assistant"\n      },\n      "finish_reason": "stop",\n      "index": 0\n    }\n  ],\n  "model": "gpt-4o-2024-08-06",\n  "object": "chat.completion",\n  "usage": {\n    "completion_tokens": 34,\n    "prompt_tokens": 14,\n    "total_tokens": 48,\n    "prompt_tokens_details": {\n      "cached_tokens": 0\n    },\n    "completion_tokens_details": {\n      "reasoning_tokens": 0\n    }\n  }\n}',
                },
                PostChatCompletionResponseExample2: {
                  summary: 'A non-streaming chat completion response with tool calls',
                  description:
                    'A successful response from `POST _inference/chat_completion/openai-completion` when the model decides to call a tool. The `message` contains `tool_calls` instead of `content`, and `finish_reason` is `tool_calls`. Each tool call includes an `index`, an `id`, the function `name` and `arguments` (as a JSON string), and a `type`.\n',
                  value:
                    '{\n  "id": "chatcmpl-Ae0TWsy2VPnSfBbv5UztnSdYUMFP3",\n  "choices": [\n    {\n      "message": {\n        "role": "assistant",\n        "tool_calls": [\n          {\n            "index": 0,\n            "id": "call_KcAjWtAww20AihPHphUh46Gd",\n            "function": {\n              "arguments": "{\\"item\\":\\"scarf\\"}",\n              "name": "get_current_price"\n            },\n            "type": "function"\n          }\n        ]\n      },\n      "finish_reason": "tool_calls",\n      "index": 0\n    }\n  ],\n  "model": "gpt-4o-2024-08-06",\n  "object": "chat.completion",\n  "usage": {\n    "completion_tokens": 19,\n    "prompt_tokens": 135,\n    "total_tokens": 154,\n    "prompt_tokens_details": {\n      "cached_tokens": 0\n    },\n    "completion_tokens_details": {\n      "reasoning_tokens": 0\n    }\n  }\n}',
                },
                PostChatCompletionResponseExample3: {
                  summary: 'A non-streaming chat completion response with reasoning details',
                  description:
                    'A successful response from `POST _inference/chat_completion/reasoning-chat-completion` when the model returns structured reasoning data alongside its answer. The `message` includes a `reasoning` plaintext summary and a `reasoning_details` array covering all three detail types: `reasoning.encrypted` (opaque data), `reasoning.summary` (human-readable summary), and `reasoning.text` (full reasoning text with a verification signature). Currently supported only for the `elastic` provider.\n',
                  value:
                    '{\n  "id": "chatcmpl-910TWsy2VPnSfBbv5UztnSdYUJA10",\n  "choices": [\n    {\n      "message": {\n        "content": "With two barbers, the paradox disappears — each barber can shave the other.",\n        "role": "assistant",\n        "reasoning": "The contradiction only arises when a single barber must decide whether to shave himself. Two barbers eliminate the self-reference.",\n        "reasoning_details": [\n          {\n            "type": "reasoning.encrypted",\n            "data": "[REDACTED]"\n          },\n          {\n            "type": "reasoning.summary",\n            "summary": "Two barbers can shave each other, avoiding the self-reference paradox."\n          },\n          {\n            "type": "reasoning.text",\n            "text": "The contradiction only arises when a single barber must decide whether to shave himself. Two barbers eliminate the self-reference.",\n            "signature": "sig_example"\n          }\n        ]\n      },\n      "finish_reason": "stop",\n      "index": 0\n    }\n  ],\n  "model": "openai-gpt-oss-120b",\n  "object": "chat.completion",\n  "usage": {\n    "completion_tokens": 38,\n    "prompt_tokens": 74,\n    "total_tokens": 112,\n    "completion_tokens_details": {\n      "reasoning_tokens": 10\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('120s')
          .exactOptional(),
      }),
    ),
    validator('json', InferenceTypesRequestChatCompletionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/chat_completion/:inference_id/_stream',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform streaming chat completion inference on the service',
      description:
        'The chat completion inference API enables real-time responses for chat completion tasks by delivering answers incrementally, reducing response times during computation.\nIt only works with the `chat_completion` task type.\n\nNOTE: The `chat_completion` task type supports both streaming and non-streaming.\nFor a single, non-streamed response, use the chat completion API (`POST _inference/chat_completion/{inference_id}`).\nThe Chat completion inference API and the Stream inference API differ in their response structure and capabilities.\nThe Chat completion inference API provides more comprehensive customization options through more fields and function calling support.\nTo determine whether a given inference service supports this task type, please see the page for that service.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-chat-completion-streaming',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesStreamResultSchema),
              examples: {
                PostChatCompletionResponseExample1: {
                  description:
                    'A successful response when performing a chat completion task using a User message with `tools` and `tool_choice`.',
                  value:
                    'event: message\ndata: {"chat_completion":{"id":"chatcmpl-Ae0TWsy2VPnSfBbv5UztnSdYUMFP3","choices":[{"delta":{"content":"","role":"assistant"},"index":0}],"model":"gpt-4o-2024-08-06","object":"chat.completion.chunk"}}\n\nevent: message\ndata: {"chat_completion":{"id":"chatcmpl-Ae0TWsy2VPnSfBbv5UztnSdYUMFP3","choices":[{"delta":{"content":Elastic"},"index":0}],"model":"gpt-4o-2024-08-06","object":"chat.completion.chunk"}}\n\nevent: message\ndata: {"chat_completion":{"id":"chatcmpl-Ae0TWsy2VPnSfBbv5UztnSdYUMFP3","choices":[{"delta":{"content":" is"},"index":0}],"model":"gpt-4o-2024-08-06","object":"chat.completion.chunk"}}\n\n(...)\n\nevent: message\ndata: {"chat_completion":{"id":"chatcmpl-Ae0TWsy2VPnSfBbv5UztnSdYUMFP3","choices":[],"model":"gpt-4o-2024-08-06","object":"chat.completion.chunk","usage":{"completion_tokens":28,"prompt_tokens":16,"total_tokens":44}}} \n\nevent: message\ndata: [DONE]',
                },
                PostChatCompletionResponseExample2: {
                  description:
                    'A successful response when performing a chat completion task with response-level reasoning data.',
                  value:
                    'event: message\ndata: {"chat_completion":{"id":"chatcmpl-910TWsy2VPnSfBbv5UztnSdYUJA10","choices":[{"delta":{"content":"With two barbers, the paradox disappears.","role":"assistant"},"index":0,"reasoning":"The contradiction only occurs when a barber must determine whether to shave himself.","reasoning_details":[{"type":"reasoning.encrypted","data":"[REDACTED]"},{"type":"reasoning.summary","summary":"Two barbers can shave each other."},{"type":"reasoning.text","text":"The contradiction only occurs when a barber must determine whether to shave himself.","signature":"sig_example"}]}],"model":"openai-gpt-oss-120b","object":"chat.completion.chunk"}}\n\nevent: message\ndata: {"chat_completion":{"id":"chatcmpl-910TWsy2VPnSfBbv5UztnSdYUJA10","choices":[{"delta":{"summary":"Each barber can shave the other, so neither needs to shave himself.","role":"assistant"},"index":0,"reasoning":"With two barbers, they can shave each other.","reasoning_details":[{"type":"reasoning.encrypted","data":"[REDACTED]"},{"type":"reasoning.summary","summary":"avoiding the self-reference paradox"},{"type":"reasoning.text","format":"some_text_reasoning_detail_format","text":"With two barbers, they can shave each other.","signature":"sig_example"}]}],"model":"openai-gpt-oss-120b","object":"chat.completion.chunk"}}\n\n(...)\n\nevent: message\ndata: {"chat_completion":{"id":"chatcmpl-910TWsy2VPnSfBbv5UztnSdYUJA10","choices":[],"model":"openai-gpt-oss-120b","object":"chat.completion.chunk","usage":{"completion_tokens":28,"prompt_tokens":16,"total_tokens":44,"completion_tokens_details":{"reasoning_tokens":10}}}}\n\nevent: message\ndata: [DONE]',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('120s')
          .exactOptional(),
      }),
    ),
    validator('json', InferenceTypesRequestChatCompletionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/completion/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform completion inference on the service',
      description:
        'Get responses for completion tasks.\nThis API works only with the completion task type.\n\nIMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face. For built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models. However, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\nThis API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-completion',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesCompletionInferenceResultSchema),
              examples: {
                CompletionResponseExample1: {
                  summary: 'Completion task',
                  description:
                    'A successful response from `POST _inference/completion/openai_completions`.\n',
                  value:
                    '{\n  "completion": [\n    {\n      "result": "Elastic is a company that provides a range of software solutions for search, logging, security, and analytics. Their flagship product is Elasticsearch, an open-source, distributed search engine that allows users to search, analyze, and visualize large volumes of data in real-time. Elastic also offers products such as Kibana, a data visualization tool, and Logstash, a log management and pipeline tool, as well as various other tools and solutions for data analysis and management."\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('120s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({ description: 'Inference input.\nEither a string or an array of strings.' }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/decision/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform decision inference on the service',
      description:
        'Answer a set of named questions about an input, such as whether a customer is complaining, which team should handle a request, or how angry a customer is.\nThe questions are defined in the task settings of the inference endpoint, and can be replaced for a single request through `task_settings`.\n\n> info\n> Only the `elastic` service currently supports the `decision` task.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-decision',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesDecisionInferenceResultSchema),
              examples: {
                DecisionResponseExample1: {
                  summary: 'Decision task',
                  description:
                    'A response from `POST _inference/decision/my-decision-endpoint`, with an answer for each question.\n',
                  value:
                    '{\n  "decision": {\n    "answers": {\n      "is_complaint": {\n        "type": "predicate",\n        "probability": 0.94\n      },\n      "team": {\n        "type": "choice",\n        "choice": "billing",\n        "probabilities": [\n          { "value": "billing", "probability": 0.91 },\n          { "value": "shipping", "probability": 0.04 },\n          { "value": "other", "probability": 0.05 }\n        ],\n        "confidence": 0.89\n      },\n      "anger": {\n        "type": "score",\n        "score": 1.4,\n        "probabilities": [\n          { "value": 0, "label": "calm", "probability": 0.1 },\n          { "value": 1, "label": "annoyed", "probability": 0.4 },\n          { "value": 2, "label": "furious", "probability": 0.5 }\n        ],\n        "confidence": 0.62\n      }\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        input: InferenceDecisionDecisionInputSchema.meta({
          description:
            'The input to answer the questions about.\nIt can be specified as a string, or as an object.\nThe object form additionally allows specifying images.\n\nstring example:\n```\n"input": "I was charged twice for my order and nobody answers my emails."\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```',
        }),
        task_settings: InferenceDecisionDecisionTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings override the task settings specified when creating the inference endpoint.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Get an inference endpoint',
      description:
        'This API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-get-1',
      responses: { '200': InferenceGet200Response },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an inference endpoint',
      description:
        'IMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Mistral, Azure OpenAI, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face.\nFor built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models.\nHowever, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\nThe following integrations are available through the inference API. You can find the available task types next to the integration name:\n* AI21 (`chat_completion`, `completion`)\n* AlibabaCloud AI Search (`completion`, `rerank`, `sparse_embedding`, `text_embedding`)\n* Amazon Bedrock (`chat_completion`, `completion`, `text_embedding`)\n* Amazon SageMaker (`chat_completion`, `completion`, `rerank`, `sparse_embedding`, `text_embedding`)\n* Anthropic (`chat_completion`, `completion`)\n* Azure AI Studio (`completion`, `rerank`, `text_embedding`)\n* Azure OpenAI (`chat_completion`, `completion`, `text_embedding`)\n* Cohere (`completion`, `rerank`, `text_embedding`)\n* DeepSeek (`chat_completion`, `completion`)\n* Elasticsearch (`rerank`, `sparse_embedding`, `text_embedding` - this service is for built-in models and models uploaded through Eland)\n* ELSER (`sparse_embedding`)\n* Fireworks AI (`chat_completion`, `completion`, `text_embedding`)\n* Google AI Studio (`completion`, `text_embedding`)\n* Google Vertex AI (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* Groq (`chat_completion`)\n* Hugging Face (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* JinaAI (`embedding`, `rerank`, `text_embedding`)\n* Llama (`chat_completion`, `completion`, `text_embedding`)\n* Mistral (`chat_completion`, `completion`, `text_embedding`)\n* Nvidia (`chat_completion`, `completion`, `text_embedding`, `rerank`)\n* OpenAI (`chat_completion`, `completion`, `text_embedding`)\n* OpenShift AI (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* VoyageAI (`rerank`, `text_embedding`)\n* Watsonx (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put',
      responses: { '200': InferencePut200Response },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform inference on the service',
      description:
        'This API enables you to use machine learning models to perform specific tasks on data that you provide as an input.\nIt returns a response with the results of the tasks.\nThe inference endpoint you use can perform one specific task that has been defined when the endpoint was created with the create inference API.\n\nFor details about using this API with a service, such as Amazon Bedrock, Anthropic, or HuggingFace, refer to the service-specific documentation.\n\n> info\n> The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face. For built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models. However, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-inference',
      responses: { '200': InferenceInference200Response },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        query: z
          .string()
          .meta({
            description:
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
          })
          .exactOptional(),
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          }),
        input_type: z
          .string()
          .meta({
            description:
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_inference/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Delete an inference endpoint',
      description:
        'This API requires the manage_inference cluster privilege (the built-in `inference_admin` role grants this privilege).\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-delete',
      responses: { '200': InferenceDelete200Response },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        dry_run: z.stringbool().default(false).exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference/:task_type/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Get an inference endpoint',
      description:
        'This API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-get-2',
      responses: { '200': InferenceGet200Response },
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an inference endpoint',
      description:
        'IMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Mistral, Azure OpenAI, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face.\nFor built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models.\nHowever, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\nThe following integrations are available through the inference API. You can find the available task types next to the integration name:\n* AI21 (`chat_completion`, `completion`)\n* AlibabaCloud AI Search (`completion`, `rerank`, `sparse_embedding`, `text_embedding`)\n* Amazon Bedrock (`chat_completion`, `completion`, `text_embedding`)\n* Amazon SageMaker (`chat_completion`, `completion`, `rerank`, `sparse_embedding`, `text_embedding`)\n* Anthropic (`chat_completion`, `completion`)\n* Azure AI Studio (`completion`, `rerank`, `text_embedding`)\n* Azure OpenAI (`chat_completion`, `completion`, `text_embedding`)\n* Cohere (`completion`, `rerank`, `text_embedding`)\n* DeepSeek (`chat_completion`, `completion`)\n* Elasticsearch (`rerank`, `sparse_embedding`, `text_embedding` - this service is for built-in models and models uploaded through Eland)\n* ELSER (`sparse_embedding`)\n* Fireworks AI (`chat_completion`, `completion`, `text_embedding`)\n* Google AI Studio (`completion`, `text_embedding`)\n* Google Vertex AI (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* Groq (`chat_completion`)\n* Hugging Face (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* JinaAI (`embedding`, `rerank`, `text_embedding`)\n* Llama (`chat_completion`, `completion`, `text_embedding`)\n* Mistral (`chat_completion`, `completion`, `text_embedding`)\n* Nvidia (`chat_completion`, `completion`, `text_embedding`, `rerank`)\n* OpenAI (`chat_completion`, `completion`, `text_embedding`)\n* OpenShift AI (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* VoyageAI (`rerank`, `text_embedding`)\n* Watsonx (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-1',
      responses: { '200': InferencePut200Response },
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/:task_type/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform inference on the service',
      description:
        'This API enables you to use machine learning models to perform specific tasks on data that you provide as an input.\nIt returns a response with the results of the tasks.\nThe inference endpoint you use can perform one specific task that has been defined when the endpoint was created with the create inference API.\n\nFor details about using this API with a service, such as Amazon Bedrock, Anthropic, or HuggingFace, refer to the service-specific documentation.\n\n> info\n> The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face. For built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models. However, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-inference-1',
      responses: { '200': InferenceInference200Response },
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        query: z
          .string()
          .meta({
            description:
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
          })
          .exactOptional(),
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          }),
        input_type: z
          .string()
          .meta({
            description:
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_inference/:task_type/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Delete an inference endpoint',
      description:
        'This API requires the manage_inference cluster privilege (the built-in `inference_admin` role grants this privilege).\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-delete-1',
      responses: { '200': InferenceDelete200Response },
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    validator(
      'query',
      z.object({
        dry_run: z.stringbool().default(false).exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference/_region_policy',
    describeRoute({
      tags: ['inference'],
      summary: 'Get the inference region policy',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-get-region-policy',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesRegionPolicyDocSchema),
              examples: {
                GetRegionPolicyResponseExample1: {
                  summary: 'The configured region policy',
                  description:
                    'A successful response when retrieving the currently configured region policy.',
                  value:
                    '{\n  "region_policy": {\n    "allowed_geos": ["us", "eu"]\n  },\n  "created_at": "2026-07-13T12:00:00.000Z",\n  "created_by": "inference_user",\n  "updated_at": "2026-07-13T13:30:00.000Z",\n  "updated_by": "inference_user"\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/_region_policy',
    describeRoute({
      tags: ['inference'],
      summary: 'Create or update the inference region policy',
      description:
        'The region policy restricts inference to a set of allowed geographic areas or cloud service provider regions.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-region-policy',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesRegionPolicyDocSchema),
              examples: {
                PutRegionPolicyResponseExample1: {
                  summary: 'A region policy allowing specific cloud service provider regions',
                  description:
                    'A successful response when creating a region policy that allows specific cloud service provider regions.',
                  value:
                    '{\n  "region_policy": {\n    "allowed_regions": [\n      { "csp": "aws", "region": "us-east-1" },\n      { "csp": "aws", "region": "eu-west-1" }\n    ]\n  },\n  "created_at": "2026-07-13T12:00:00.000Z",\n  "created_by": "inference_user"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('query', z.object({ force: z.stringbool().default(false).exactOptional() })),
    validator(
      'json',
      z.object({
        region_policy: InferenceTypesRegionPolicySchema.meta({
          description: 'The region policy configuration.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_inference/_region_policy',
    describeRoute({
      tags: ['inference'],
      summary: 'Delete the inference region policy',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-delete-region-policy',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                DeleteRegionPolicyResponseExample1: {
                  summary: 'A deleted region policy',
                  description: 'A successful response when deleting the region policy.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/document_extraction/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform document extraction inference on the service',
      description:
        'Extract the content of documents, such as PDFs or images of documents, into a textual format.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-document-extraction',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesDocumentExtractionInferenceResultSchema),
              examples: {
                DocumentExtractionResponseExample1: {
                  summary: 'Document extraction task',
                  description:
                    'An abbreviated response from `POST _inference/document_extraction/my-document-extraction-endpoint`.\n',
                  value:
                    '{\n  "document_extraction": [\n    {\n      "content": "# Annual Report 2025\\n\\n...",\n      "format": "markdown",\n      "metadata": {\n        "title": "Annual Report 2025"\n      }\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('120s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        input: InferenceDocumentExtractionDocumentExtractionInputSchema.meta({
          description:
            'The documents to extract the content from.\nEither a `content` object or an array of `content` objects.\n\n`content` object example:\n```\n"input": {\n  "content": {\n    "type": "pdf",\n    "format": "base64",\n    "value": "data:application/pdf;base64,..."\n  }\n}\n```\n`content` object array example:\n```\n"input": [\n  {\n    "content": {\n      "type": "pdf",\n      "format": "base64",\n      "value": "data:application/pdf;base64,..."\n    }\n  },\n  {\n    "content": {\n      "type": "image",\n      "format": "url",\n      "value": "https://example.com/scanned-page.png"\n    }\n  }\n]\n```',
        }),
        task_settings: InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/embedding/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform dense embedding inference on the service',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-embedding',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesEmbeddingInferenceResultSchema),
              examples: {
                EmbeddingResponseExample1: {
                  summary: 'Multimodal embedding task',
                  description:
                    'An abbreviated response from `POST _inference/embedding/my-multimodal-endpoint`.\n',
                  value:
                    '{\n  "embeddings": [\n    {\n      "embedding": [\n        -0.0189209,\n        -0.04174805,\n        0.00854492,\n        0.01556396,\n        0.01928711,\n        -0.00616455,\n        -0.00460815,\n        0.01477051,\n        -0.00656128,\n        0.05419922\n      ]\n    },\n    {\n      "embedding": [\n        -0.01379395,\n        -0.02368164,\n        0.01068115,\n        0.0279541,\n        0.01043701,\n        -7.7057E-4,\n        0.04150391,\n        0.00836182,\n        -0.01135254,\n        0.0246582\n      ]\n    }\n  ]\n}',
                },
                EmbeddingResponseExample2: {
                  summary: 'Text-only embedding task',
                  description:
                    'An abbreviated response from `POST _inference/embedding/my-text-only-endpoint`.\n',
                  value:
                    '{\n  "embeddings": [\n    {\n      "embedding": [\n        0.00854492,\n        -0.00616455,\n        -0.0189209,\n        0.01556396,\n        -0.00460815,\n        0.01477051,\n        -0.04174805,\n        0.01928711,\n        -0.00656128,\n        0.05419922\n      ]\n    },\n    {\n      "embedding": [\n        -0.01135254,\n        0.0279541,\n        -0.02368164,\n        0.01068115,\n        0.01043701,\n        0.04150391,\n        0.00836182,\n        -7.7057E-4,\n        -0.01379395,\n        0.0246582\n      ]\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator('json', InferenceTypesRequestEmbeddingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference',
    describeRoute({
      tags: ['inference'],
      summary: 'Get an inference endpoint',
      description:
        'This API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-get',
      responses: { '200': InferenceGet200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference/:task_type/_all',
    describeRoute({
      tags: ['inference'],
      summary: 'Get an inference endpoint',
      description:
        'This API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-get-3',
      responses: { '200': InferenceGet200Response },
    }),
    validator('param', z.object({ task_type: InferenceTypesTaskTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:ai21_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a AI21 inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `ai21` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-ai21',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(InferenceTypesInferenceEndpointInfoAi21Schema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesAi21TaskTypeSchema, ai21_inference_id: TypesIdSchema }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        service: InferenceTypesAi21ServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `ai21`.',
        }),
        service_settings: InferenceTypesAi21ServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `ai21` service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:alibabacloud_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an AlibabaCloud AI Search inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `alibabacloud-ai-search` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-alibabacloud',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoAlibabaCloudAISchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesAlibabaCloudTaskTypeSchema,
        alibabacloud_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAlibabaCloudServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `alibabacloud-ai-search`.',
        }),
        service_settings: InferenceTypesAlibabaCloudServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `alibabacloud-ai-search` service.',
        }),
        task_settings: InferenceTypesAlibabaCloudTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:amazonbedrock_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Amazon Bedrock inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `amazonbedrock` service.\n\n>info\n> You need to provide the access and secret keys only once, during the inference model creation. The get inference API does not retrieve your access or secret keys. After creating the inference model, you cannot change the associated key pairs. If you want to use a different access and secret key pair, delete the inference model and recreate it with the same name and the updated keys.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-amazonbedrock',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoAmazonBedrockSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesAmazonBedrockTaskTypeSchema,
        amazonbedrock_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `chat_completion` and `completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAmazonBedrockServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `amazonbedrock`.',
        }),
        service_settings: InferenceTypesAmazonBedrockServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `amazonbedrock` service.',
        }),
        task_settings: InferenceTypesAmazonBedrockTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:amazonsagemaker_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Amazon SageMaker inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `amazon_sagemaker` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-amazonsagemaker',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoAmazonSageMakerSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesTaskTypeAmazonSageMakerSchema,
        amazonsagemaker_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAmazonSageMakerServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `amazon_sagemaker`.',
        }),
        service_settings: InferenceTypesAmazonSageMakerServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model.\nThese settings are specific to the `amazon_sagemaker` service and `service_settings.api` you specified.',
        }),
        task_settings: InferenceTypesAmazonSageMakerTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type and `service_settings.api` you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:anthropic_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Anthropic inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `anthropic` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-anthropic',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoAnthropicSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesAnthropicTaskTypeSchema,
        anthropic_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        service: InferenceTypesAnthropicServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `anthropic`.',
        }),
        service_settings: InferenceTypesAnthropicServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `anthropic` service.',
        }),
        task_settings: InferenceTypesAnthropicTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:azureaistudio_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Azure AI studio inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `azureaistudio` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-azureaistudio',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoAzureAIStudioSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesAzureAiStudioTaskTypeSchema,
        azureaistudio_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAzureAiStudioServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `azureaistudio`.',
        }),
        service_settings: InferenceTypesAzureAiStudioServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `azureaistudio` service.',
        }),
        task_settings: InferenceTypesAzureAiStudioTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:azureopenai_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Azure OpenAI inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `azureopenai` service.\n\nThe list of chat completion models that you can choose from in your Azure OpenAI deployment include:\n\n* [GPT-4 and GPT-4 Turbo models](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models?tabs=global-standard%2Cstandard-chat-completions#gpt-4-and-gpt-4-turbo-models)\n* [GPT-3.5](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models?tabs=global-standard%2Cstandard-chat-completions#gpt-35)\n\nThe list of embeddings models that you can choose from in your deployment can be found in the [Azure models documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models?tabs=global-standard%2Cstandard-chat-completions#embeddings).\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-azureopenai',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoAzureOpenAISchema),
              examples: {
                PutAzureOpenAiResponseExample1: {
                  summary: 'A text embedding task',
                  description:
                    'A successful response when creating an Azure OpenAI `text_embedding` inference endpoint.',
                  value:
                    '{\n  "inference_id": "azure_openai_embeddings",\n  "task_type": "text_embedding",\n  "service": "azureopenai",\n  "service_settings": {\n    "resource_name": "Resource-name",\n    "deployment_id": "Deployment-id",\n    "api_version": "2024-02-01",\n    "rate_limit": {\n      "requests_per_minute": 1140\n    },\n    "dimensions": 1536,\n    "similarity": "dot_product"\n  },\n  "chunking_settings": {\n    "strategy": "sentence",\n    "max_chunk_size": 250,\n    "sentence_overlap": 1\n  }\n}',
                },
                PutAzureOpenAiResponseExample2: {
                  summary: 'A completion task',
                  description:
                    'A successful response when creating an Azure OpenAI `completion` inference endpoint.',
                  value:
                    '{\n  "inference_id": "azure_openai_completion",\n  "task_type": "completion",\n  "service": "azureopenai",\n  "service_settings": {\n    "resource_name": "Resource-name",\n    "deployment_id": "Deployment-id",\n    "api_version": "2024-02-01",\n    "rate_limit": {\n      "requests_per_minute": 120\n    }\n  }\n}',
                },
                PutAzureOpenAiResponseExample3: {
                  summary: 'A chat completion task',
                  description:
                    'A successful response when creating an Azure OpenAI `chat_completion` inference endpoint.',
                  value:
                    '{\n  "inference_id": "azure_openai_chat_completion",\n  "task_type": "chat_completion",\n  "service": "azureopenai",\n  "service_settings": {\n    "resource_name": "Resource-name",\n    "deployment_id": "Deployment-id",\n    "api_version": "2024-02-01",\n    "rate_limit": {\n      "requests_per_minute": 120\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesAzureOpenAITaskTypeSchema,
        azureopenai_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` and `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAzureOpenAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `azureopenai`.',
        }),
        service_settings: InferenceTypesAzureOpenAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `azureopenai` service.',
        }),
        task_settings: InferenceTypesAzureOpenAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:cohere_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a Cohere inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `cohere` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-cohere',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoCohereSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesCohereTaskTypeSchema,
        cohere_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesCohereServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `cohere`.',
        }),
        service_settings: InferenceTypesCohereServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model.\nThese settings are specific to the `cohere` service.',
        }),
        task_settings: InferenceTypesCohereTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:contextualai_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Contextual AI inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `contexualai` service.\n\nTo review the available `rerank` models, refer to <https://docs.contextual.ai/api-reference/rerank/rerank#body-model>.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-contextualai',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoContextualAiSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesTaskTypeContextualAISchema,
        contextualai_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        service: InferenceTypesContextualAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `contextualai`.',
        }),
        service_settings: InferenceTypesContextualAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `contextualai` service.',
        }),
        task_settings: InferenceTypesContextualAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:custom_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a custom inference endpoint',
      description:
        'The custom service gives more control over how to interact with external inference services that aren\'t explicitly supported through dedicated integrations.\nThe custom service gives you the ability to define the headers, url, query parameters, request body, and secrets.\nThe custom service supports the template replacement functionality, which enables you to define a template that can be replaced with the value associated with that key.\nTemplates are portions of a string that start with `${` and end with `}`.\nThe parameters `secret_parameters` and `task_settings` are checked for keys for template replacement. Template replacement is supported in the `request`, `headers`, `url`, and `query_parameters`.\nIf the definition (key) is not found for a template, an error message is returned.\nIn case of an endpoint definition like the following:\n```\nPUT _inference/text_embedding/test-text-embedding\n{\n  "service": "custom",\n  "service_settings": {\n     "secret_parameters": {\n          "api_key": "<some api key>"\n     },\n     "url": "...endpoints.huggingface.cloud/v1/embeddings",\n     "headers": {\n         "Authorization": "Bearer ${api_key}",\n         "Content-Type": "application/json"\n     },\n     "request": "{\\"input\\": ${input}}",\n     "response": {\n         "json_parser": {\n             "text_embeddings":"$.data[*].embedding[*]"\n         }\n     }\n  }\n}\n```\nTo replace `${api_key}` the `secret_parameters` and `task_settings` are checked for a key named `api_key`.\n\n> info\n> Templates should not be surrounded by quotes.\n\nPre-defined templates:\n* `${input}` refers to the array of input strings that comes from the `input` field of the subsequent inference requests.\n* `${input_type}` refers to the input type translation values.\n* `${query}` refers to the query field used specifically for reranking tasks.\n* `${top_n}` refers to the `top_n` field available when performing rerank requests.\n* `${return_documents}` refers to the `return_documents` field available when performing rerank requests.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-custom',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoCustomSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesCustomTaskTypeSchema,
        custom_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesCustomServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `custom`.',
        }),
        service_settings: InferenceTypesCustomServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model.\nThese settings are specific to the `custom` service.',
        }),
        task_settings: InferenceTypesCustomTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:deepseek_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a DeepSeek inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `deepseek` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-deepseek',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoDeepSeekSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesTaskTypeDeepSeekSchema,
        deepseek_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        service: InferenceTypesDeepSeekServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `deepseek`.',
        }),
        service_settings: InferenceTypesDeepSeekServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model.\nThese settings are specific to the `deepseek` service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:elasticsearch_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Elasticsearch inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `elasticsearch` service.\n\n> info\n> Your Elasticsearch deployment contains preconfigured ELSER and E5 inference endpoints, you only need to create the enpoints using the API if you want to customize the settings.\n\nIf you use the ELSER or the E5 model through the `elasticsearch` service, the API request will automatically download and deploy the model if it isn\'t downloaded yet.\n\n> info\n> You might see a 502 bad gateway error in the response when using the Kibana Console. This error usually just reflects a timeout, while the model downloads in the background. You can check the download progress in the Machine Learning UI. If using the Python client, you can set the timeout parameter to a higher value.\n\nAfter creating the endpoint, wait for the model deployment to complete before using it.\nTo verify the deployment status, use the get trained model statistics API.\nLook for `"state": "fully_allocated"` in the response and ensure that the `"allocation_count"` matches the `"target_allocation_count"`.\nAvoid creating multiple endpoints for the same model unless required, as each endpoint consumes significant resources.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-elasticsearch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoElasticsearchSchema),
              examples: {
                PutElasticsearchResponseExample1: {
                  description:
                    'A successful response from `PUT _inference/sparse_embedding/use_existing_deployment`. It contains the model ID and the threads and allocations settings from the model deployment.\n',
                  value:
                    '{\n  "inference_id": "use_existing_deployment",\n  "task_type": "sparse_embedding",\n  "service": "elasticsearch",\n  "service_settings": {\n    "num_allocations": 2,\n    "num_threads": 1,\n    "model_id": ".elser_model_2",\n    "deployment_id": ".elser_model_2"\n  },\n  "chunking_settings": {\n    "strategy": "sentence",\n    "max_chunk_size": 250,\n    "sentence_overlap": 1\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesElasticsearchTaskTypeSchema,
        elasticsearch_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesElasticsearchServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `elasticsearch`.',
        }),
        service_settings: InferenceTypesElasticsearchServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `elasticsearch` service.',
        }),
        task_settings: InferenceTypesElasticsearchTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:elser_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an ELSER inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `elser` service.\nYou can also deploy ELSER by using the Elasticsearch inference integration.\n\n> info\n> Your Elasticsearch deployment contains a preconfigured ELSER inference endpoint, you only need to create the enpoint using the API if you want to customize the settings.\n\nThe API request will automatically download and deploy the ELSER model if it isn\'t already downloaded.\n\n> info\n> You might see a 502 bad gateway error in the response when using the Kibana Console. This error usually just reflects a timeout, while the model downloads in the background. You can check the download progress in the Machine Learning UI. If using the Python client, you can set the timeout parameter to a higher value.\n\nAfter creating the endpoint, wait for the model deployment to complete before using it.\nTo verify the deployment status, use the get trained model statistics API.\nLook for `"state": "fully_allocated"` in the response and ensure that the `"allocation_count"` matches the `"target_allocation_count"`.\nAvoid creating multiple endpoints for the same model unless required, as each endpoint consumes significant resources.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-elser',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoELSERSchema),
              examples: {
                PutElserResponseExample1: {
                  description: 'A successful response when creating an ELSER inference endpoint.',
                  value:
                    '{\n  "inference_id": "my-elser-model",\n  "task_type": "sparse_embedding",\n  "service": "elser",\n  "service_settings": {\n    "num_allocations": 1,\n    "num_threads": 1\n  },\n  "task_settings": {}\n}',
                },
              },
            },
          },
        },
      },
      deprecated: true,
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesElserTaskTypeSchema, elser_inference_id: TypesIdSchema }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nNote that for ELSER endpoints, the max_chunk_size may not exceed `300`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesElserServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `elser`.',
        }),
        service_settings: InferenceTypesElserServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `elser` service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:fireworksai_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a Fireworks AI inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `fireworksai` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-fireworksai',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoFireworksAISchema),
              examples: {
                PutFireworksAiResponseExample1: {
                  summary: 'Response for created text embedding endpoint',
                  description:
                    'A successful response when creating a Fireworks AI `text_embedding` inference endpoint.',
                  value:
                    '{\n    "inference_id": "my-fireworks-embeddings",\n    "task_type": "text_embedding",\n    "service": "fireworksai",\n    "service_settings": {\n        "model_id": "fireworks/qwen3-embedding-8b",\n        "url": "https://api.fireworks.ai/inference/v1/embeddings",\n        "similarity": "cosine",\n        "dimensions": 4096,\n        "rate_limit": {\n            "requests_per_minute": 6000\n        }\n    },\n    "chunking_settings": {\n        "strategy": "sentence",\n        "max_chunk_size": 250,\n        "sentence_overlap": 1\n    }\n}',
                },
                PutFireworksAiResponseExample2: {
                  summary: 'Response for created completion endpoint',
                  description:
                    'A successful response when creating a Fireworks AI `chat_completion` inference endpoint.',
                  value:
                    '{\n  "inference_id": "my-fireworks-chat",\n  "task_type": "chat_completion",\n  "service": "fireworksai",\n  "service_settings": {\n    "model_id": "accounts/fireworks/models/deepseek-v3p1",\n    "rate_limit": {\n      "requests_per_minute": 6000\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesFireworksAITaskTypeSchema,
        fireworksai_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesFireworksAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `fireworksai`.',
        }),
        service_settings: InferenceTypesFireworksAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `fireworksai` service.',
        }),
        task_settings: InferenceTypesFireworksAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nApplies only to the `completion` or `chat_completion` task types.\nNot applicable to the `text_embedding` task type.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:googleaistudio_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Google AI Studio inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `googleaistudio` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-googleaistudio',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoGoogleAIStudioSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesGoogleAiStudioTaskTypeSchema,
        googleaistudio_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesGoogleAiServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `googleaistudio`.',
        }),
        service_settings: InferenceTypesGoogleAiStudioServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `googleaistudio` service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:googlevertexai_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a Google Vertex AI inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `googlevertexai` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-googlevertexai',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoGoogleVertexAISchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesGoogleVertexAITaskTypeSchema,
        googlevertexai_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesGoogleVertexAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `googlevertexai`.',
        }),
        service_settings: InferenceTypesGoogleVertexAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `googlevertexai` service.',
        }),
        task_settings: InferenceTypesGoogleVertexAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:groq_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a Groq inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `groq` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-groq',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(InferenceTypesInferenceEndpointInfoGroqSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesGroqTaskTypeSchema, groq_inference_id: TypesIdSchema }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        service: InferenceTypesGroqServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `groq`.',
        }),
        service_settings: InferenceTypesGroqServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `groq` service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:huggingface_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a Hugging Face inference endpoint',
      description:
        "Create an inference endpoint to perform an inference task with the `hugging_face` service.\nSupported tasks include: `text_embedding`, `completion`, and `chat_completion`.\n\nTo configure the endpoint, first visit the Hugging Face Inference Endpoints page and create a new endpoint.\nSelect a model that supports the task you intend to use.\n\nFor Elastic's `text_embedding` task:\nThe selected model must support the `Sentence Embeddings` task. On the new endpoint creation page, select the `Sentence Embeddings` task under the `Advanced Configuration` section.\nAfter the endpoint has initialized, copy the generated endpoint URL.\nRecommended models for `text_embedding` task:\n\n* `all-MiniLM-L6-v2`\n* `all-MiniLM-L12-v2`\n* `all-mpnet-base-v2`\n* `e5-base-v2`\n* `e5-small-v2`\n* `multilingual-e5-base`\n* `multilingual-e5-small`\n\nFor Elastic's `chat_completion` and `completion` tasks:\nThe selected model must support the `Text Generation` task and expose OpenAI API. HuggingFace supports both serverless and dedicated endpoints for `Text Generation`. When creating dedicated endpoint select the `Text Generation` task.\nAfter the endpoint is initialized (for dedicated) or ready (for serverless), ensure it supports the OpenAI API and includes `/v1/chat/completions` part in URL. Then, copy the full endpoint URL for use.\nRecommended models for `chat_completion` and `completion` tasks:\n\n* `Mistral-7B-Instruct-v0.2`\n* `QwQ-32B`\n* `Phi-3-mini-128k-instruct`\n\nFor Elastic's `rerank` task:\nThe selected model must support the `sentence-ranking` task and expose OpenAI API.\nHuggingFace supports only dedicated (not serverless) endpoints for `Rerank` so far.\nAfter the endpoint is initialized, copy the full endpoint URL for use.\nTested models for `rerank` task:\n\n* `bge-reranker-base`\n* `jina-reranker-v1-turbo-en-GGUF`\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n",
      operationId: 'inference-put-hugging-face',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoHuggingFaceSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesHuggingFaceTaskTypeSchema,
        huggingface_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesHuggingFaceServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `hugging_face`.',
        }),
        service_settings: InferenceTypesHuggingFaceServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `hugging_face` service.',
        }),
        task_settings: InferenceTypesHuggingFaceTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:jinaai_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an JinaAI inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `jinaai` service.\n\nTo review the available `rerank` models, refer to <https://jina.ai/reranker>.\nTo review the available `embedding` and `text_embedding` models, refer to <https://jina.ai/embeddings/>.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-jinaai',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoJinaAiSchema),
              examples: {
                PutJinaAiResponseExample1: {
                  summary: 'A text embedding task',
                  description:
                    'A successful response when creating a JinaAI `text_embedding` inference endpoint.',
                  value:
                    '{\n   "inference_id": "jinaai-embeddings",\n   "task_type": "text_embedding",\n   "service": "jinaai",\n   "service_settings": {\n       "model_id": "jina-embeddings-v3",\n       "rate_limit": {\n           "requests_per_minute": 2000\n       },\n       "dimensions": 1024,\n       "embedding_type": "float",\n       "similarity": "dot_product"\n   },\n   "chunking_settings": {\n       "strategy": "sentence",\n       "max_chunk_size": 250,\n       "sentence_overlap": 1\n   }\n}',
                },
                PutJinaAiResponseExample2: {
                  summary: 'A rerank task',
                  description:
                    'A successful response when creating a JinaAI `rerank` inference endpoint.',
                  value:
                    '{\n  "inference_id": "jinaai-rerank",\n  "task_type": "rerank",\n  "service": "jinaai",\n  "service_settings": {\n    "model_id": "jina-reranker-v2-base-multilingual",\n    "rate_limit": {\n      "requests_per_minute": 2000\n    }\n  },\n  "task_settings": {\n    "top_n": 10,\n    "return_documents": true\n  }\n}',
                },
                PutJinaAiResponseExample3: {
                  summary: 'An embedding task using a multimodal model',
                  description:
                    'A successful response when creating a JinaAI `embedding` inference endpoint.',
                  value:
                    '{\n  "inference_id": "jinaai-embeddings-multimodal",\n  "task_type": "embedding",\n  "service": "jinaai",\n  "service_settings": {\n    "model_id": "jina-embeddings-v4",\n    "rate_limit": {\n      "requests_per_minute": 2000\n    },\n    "dimensions": 2048,\n    "embedding_type": "float",\n    "similarity": "dot_product",\n    "multimodal_model": true\n  },\n  "chunking_settings": {\n    "strategy": "sentence",\n    "max_chunk_size": 250,\n    "sentence_overlap": 1\n  }\n}',
                },
                PutJinaAiResponseExample4: {
                  summary: 'An embedding task using a non-multimodal model',
                  description:
                    'A successful response when creating a JinaAI `embedding` inference endpoint with a model that does not support multimodal inputs.',
                  value:
                    '{\n  "inference_id": "jinaai-embeddings-text-only",\n  "task_type": "embedding",\n  "service": "jinaai",\n  "service_settings": {\n    "model_id": "jina-embeddings-v3",\n    "rate_limit": {\n      "requests_per_minute": 2000\n    },\n    "dimensions": 1024,\n    "embedding_type": "float",\n    "similarity": "dot_product",\n    "multimodal_model": false\n  },\n  "chunking_settings": {\n    "strategy": "sentence",\n    "max_chunk_size": 250,\n    "sentence_overlap": 1\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesJinaAITaskTypeSchema,
        jinaai_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `embedding` and text_embedding` task types.\nNot applicable to the `rerank` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesJinaAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `jinaai`.',
        }),
        service_settings: InferenceTypesJinaAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `jinaai` service.',
        }),
        task_settings: InferenceTypesJinaAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:llama_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a Llama inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `llama` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-llama',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoLlamaSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesLlamaTaskTypeSchema, llama_inference_id: TypesIdSchema }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesLlamaServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `llama`.',
        }),
        service_settings: InferenceTypesLlamaServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `llama` service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:mistral_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a Mistral inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `mistral` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-mistral',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoMistralSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesMistralTaskTypeSchema,
        mistral_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesMistralServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `mistral`.',
        }),
        service_settings: InferenceTypesMistralServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `mistral` service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:nvidia_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an Nvidia inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `nvidia` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-nvidia',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoNvidiaSchema),
              examples: {
                PutNvidiaResponseExample1: {
                  summary: 'A text embedding task',
                  description:
                    'A successful response when creating an Nvidia `text_embedding` inference endpoint.',
                  value:
                    '{\n  "inference_id": "nvidia-text-embedding",\n  "task_type": "text_embedding",\n  "service": "nvidia",\n  "service_settings": {\n    "model_id": "nvidia/llama-3.2-nv-embedqa-1b-v2",\n    "url": "nvidia-embeddings-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    },\n    "dimensions": 2048,\n    "similarity": "dot_product"\n  },\n  "chunking_settings": {\n    "strategy": "sentence",\n    "max_chunk_size": 250,\n    "sentence_overlap": 1\n  }\n}',
                },
                PutNvidiaResponseExample2: {
                  summary:
                    'A text embedding task with custom `task_settings` and no `url` parameter',
                  description:
                    'A successful response when creating an Nvidia `text_embedding` inference endpoint with custom `task_settings` and no `url` parameter.',
                  value:
                    '{\n  "inference_id": "nvidia-text-embedding",\n  "task_type": "text_embedding",\n  "service": "nvidia",\n  "service_settings": {\n    "model_id": "nvidia/llama-3.2-nv-embedqa-1b-v2",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    },\n    "dimensions": 2048,\n    "similarity": "dot_product"\n  },\n  "task_settings": {\n    "input_type": "ingest",\n    "truncate": "start"\n  },\n  "chunking_settings": {\n    "strategy": "sentence",\n    "max_chunk_size": 250,\n    "sentence_overlap": 1\n  }\n}',
                },
                PutNvidiaResponseExample3: {
                  summary: 'A completion task',
                  description:
                    'A successful response when creating an Nvidia `completion` inference endpoint.',
                  value:
                    '{\n  "inference_id": "nvidia-completion",\n  "task_type": "completion",\n  "service": "nvidia",\n  "service_settings": {\n    "model_id": "microsoft/phi-3-mini-128k-instruct",\n    "url": "nvidia-completion-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
                PutNvidiaResponseExample4: {
                  summary: 'A completion task without `url` parameter',
                  description:
                    'A successful response when creating an Nvidia `completion` inference endpoint without `url` parameter.',
                  value:
                    '{\n  "inference_id": "nvidia-completion",\n  "task_type": "completion",\n  "service": "nvidia",\n  "service_settings": {\n    "model_id": "microsoft/phi-3-mini-128k-instruct",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
                PutNvidiaResponseExample5: {
                  summary: 'A chat completion task',
                  description:
                    'A successful response when creating an Nvidia `chat_completion` inference endpoint.',
                  value:
                    '{\n  "inference_id": "nvidia-chat-completion",\n  "task_type": "chat_completion",\n  "service": "nvidia",\n  "service_settings": {\n    "model_id": "microsoft/phi-3-mini-128k-instruct",\n    "url": "nvidia-chat-completion-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
                PutNvidiaResponseExample6: {
                  summary: 'A chat completion task without `url` parameter',
                  description:
                    'A successful response when creating an Nvidia `chat_completion` inference endpoint without `url` parameter.',
                  value:
                    '{\n  "inference_id": "nvidia-chat-completion",\n  "task_type": "chat_completion",\n  "service": "nvidia",\n  "service_settings": {\n    "model_id": "microsoft/phi-3-mini-128k-instruct",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
                PutNvidiaResponseExample7: {
                  summary: 'A rerank task',
                  description:
                    'A successful response when creating an Nvidia `rerank` inference endpoint.',
                  value:
                    '{\n  "inference_id": "nvidia-rerank",\n  "task_type": "rerank",\n  "service": "nvidia",\n  "service_settings": {\n    "model_id": "nv-rerank-qa-mistral-4b:1",\n    "url": "nvidia-rerank-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
                PutNvidiaResponseExample8: {
                  summary: 'A rerank task without `url` parameter',
                  description:
                    'A successful response when creating an Nvidia `rerank` inference endpoint without `url` parameter.',
                  value:
                    '{\n  "inference_id": "nvidia-rerank",\n  "task_type": "rerank",\n  "service": "nvidia",\n  "service_settings": {\n    "model_id": "nv-rerank-qa-mistral-4b:1",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesNvidiaTaskTypeSchema,
        nvidia_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesNvidiaServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `nvidia`.',
        }),
        service_settings: InferenceTypesNvidiaServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `nvidia` service.',
        }),
        task_settings: InferenceTypesNvidiaTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:openai_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an OpenAI inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `openai` service or `openai` compatible APIs.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-openai',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoOpenAISchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesOpenAITaskTypeSchema,
        openai_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesOpenAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `openai`.',
        }),
        service_settings: InferenceTypesOpenAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `openai` service.',
        }),
        task_settings: InferenceTypesOpenAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:openshiftai_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create an OpenShift AI inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `openshift_ai` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-openshift-ai',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoOpenShiftAiSchema),
              examples: {
                PutOpenShiftAiResponseExample1: {
                  summary: 'A text embedding task',
                  description:
                    'A successful response when creating an OpenShift AI `text_embedding` inference endpoint.',
                  value:
                    '{\n  "inference_id": "openshift-ai-text-embedding",\n  "task_type": "text_embedding",\n  "service": "openshift_ai",\n  "service_settings": {\n    "model_id": "gritlm-7b",\n    "url": "openshift-ai-embeddings-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    },\n    "dimensions": 4096,\n    "similarity": "dot_product",\n    "dimensions_set_by_user": false\n  },\n  "chunking_settings": {\n    "strategy": "sentence",\n    "max_chunk_size": 250,\n    "sentence_overlap": 1\n  }\n}',
                },
                PutOpenShiftAiResponseExample2: {
                  summary: 'A completion task',
                  description:
                    'A successful response when creating an OpenShift AI `completion` inference endpoint.',
                  value:
                    '{\n  "inference_id": "openshift-ai-completion",\n  "task_type": "completion",\n  "service": "openshift_ai",\n  "service_settings": {\n    "model_id": "llama-31-8b-instruct",\n    "url": "openshift-ai-completion-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
                PutOpenShiftAiResponseExample3: {
                  summary: 'A chat completion task',
                  description:
                    'A successful response when creating an OpenShift AI `chat_completion` inference endpoint.',
                  value:
                    '{\n  "inference_id": "openshift-ai-chat-completion",\n  "task_type": "chat_completion",\n  "service": "openshift_ai",\n  "service_settings": {\n    "model_id": "llama-31-8b-instruct",\n    "url": "openshift-ai-chat-completion-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
                PutOpenShiftAiResponseExample4: {
                  summary: 'A rerank task',
                  description:
                    'A successful response when creating an OpenShift AI `rerank` inference endpoint.',
                  value:
                    '{\n  "inference_id": "openshift-ai-rerank",\n  "task_type": "rerank",\n  "service": "openshift_ai",\n  "service_settings": {\n    "model_id": "bge-reranker-v2-m3",\n    "url": "openshift-ai-rerank-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  }\n}',
                },
                PutOpenShiftAiResponseExample5: {
                  summary: 'A rerank task with custom `task_settings` and omitted `model_id`',
                  description:
                    'A successful response when creating an OpenShift AI `rerank` inference endpoint with custom `task_settings` and omitted `model_id`',
                  value:
                    '{\n  "inference_id": "openshift-ai-rerank",\n  "task_type": "rerank",\n  "service": "openshift_ai",\n  "service_settings": {\n    "url": "openshift-ai-rerank-url",\n    "rate_limit": {\n      "requests_per_minute": 3000\n    }\n  },\n  "task_settings": {\n    "return_documents": true,\n    "top_n": 2\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesOpenShiftAiTaskTypeSchema,
        openshiftai_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesOpenShiftAiServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `openshift_ai`.',
        }),
        service_settings: InferenceTypesOpenShiftAiServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `openshift_ai` service.',
        }),
        task_settings: InferenceTypesOpenShiftAiTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nApplies only to the `rerank` task type.\nNot applicable to the `text_embedding`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:voyageai_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a VoyageAI inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `voyageai` service.\n\nAvoid creating multiple endpoints for the same model unless required, as each endpoint consumes significant resources.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-voyageai',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoVoyageAISchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesVoyageAITaskTypeSchema,
        voyageai_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesVoyageAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `voyageai`.',
        }),
        service_settings: InferenceTypesVoyageAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `voyageai` service.',
        }),
        task_settings: InferenceTypesVoyageAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:watsonx_inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Create a Watsonx inference endpoint',
      description:
        'Create an inference endpoint to perform an inference task with the `watsonxai` service.\nYou need an IBM Cloud Databases for Elasticsearch deployment to use the `watsonxai` inference service.\nYou can provision one through the IBM catalog, the Cloud Databases CLI plug-in, the Cloud Databases API, or Terraform.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-put-watsonx',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesInferenceEndpointInfoWatsonxSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        task_type: InferenceTypesWatsonxTaskTypeSchema,
        watsonx_inference_id: TypesIdSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesWatsonxServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `watsonxai`.',
        }),
        service_settings: InferenceTypesWatsonxServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `watsonxai` service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/rerank/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform reranking inference on the service',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-rerank',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesRerankedInferenceResultSchema),
              examples: {
                RerankResponseExample1: {
                  summary: 'Rerank task',
                  description:
                    'A successful response from `POST _inference/rerank/cohere_rerank`.\n',
                  value:
                    '{\n  "rerank": [\n    {\n      "index": "2",\n      "relevance_score": "0.011597361",\n      "text": "leia"\n    },\n    {\n      "index": "0",\n      "relevance_score": "0.006338922",\n      "text": "luke"\n    },\n    {\n      "index": "5",\n      "relevance_score": "0.0016166499",\n      "text": "star"\n    },\n    {\n      "index": "4",\n      "relevance_score": "0.0011695103",\n      "text": "r2d2"\n    },\n    {\n      "index": "1",\n      "relevance_score": "5.614787E-4",\n      "text": "like"\n    },\n    {\n      "index": "6",\n      "relevance_score": "3.7850367E-4",\n      "text": "wars"\n    },\n    {\n      "index": "3",\n      "relevance_score": "1.2508839E-5",\n      "text": "chewy"\n    }\n  ]\n}',
                },
                RerankResponseExample2: {
                  summary: 'Rerank task',
                  description:
                    'A successful response from `POST _inference/rerank/bge-reranker-base-mkn`.\n',
                  value:
                    '{\n  "rerank": [\n    {\n      "index": 6,\n      "relevance_score": 0.50955844\n    },\n    {\n      "index": 5,\n      "relevance_score": 0.084341794\n    }\n  ]\n}',
                },
                RerankResponseExample3: {
                  summary: 'Rerank task',
                  description:
                    'A successful response from `POST _inference/rerank/bge-reranker-base-mkn`.\n',
                  value:
                    '{\n  "rerank": [\n    {\n      "index": 6,\n      "relevance_score": 0.50955844,\n      "text": "wars"\n    },\n    {\n      "index": 5,\n      "relevance_score": 0.084341794,\n      "text": "star"\n    },\n    {\n      "index": 3,\n      "relevance_score": 0.004520818,\n      "text": "chewy"\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        query: InferenceRerankRerankQuerySchema.meta({
          description:
            'Query input.\nThe query can be specified as a single string, or as an object.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text queries for the `rerank` task. For all other services, the query must be a string.\n\nstring example:\n```\n"query": "some query text"\n```\nobject example:\n```\n"query": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"query": {\n  "type": "image",\n  "format": "url",\n  "value": "https://example.com/image.jpg"\n}\n```',
        }),
        input: InferenceRerankRerankInputSchema.meta({
          description:
            'The documents to rank.\nThe input can be specified as a single string or an array of strings, or as an object or an array of objects.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text inputs for the `rerank` task. For all other services, the input must be a string or an array of strings.\n\nstring example:\n```\n"input": "some document text"\n```\nstring array example:\n```\n"input": ["some document text", "some more document text"]\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject array example:\n```\n"input": [\n  {\n    "type": "text",\n    "format": "text",\n    "value": "some document text"\n  },\n  {\n    "type": "image",\n    "format": "base64",\n    "value": "data:image/jpeg;base64,..."\n  }\n]\n```\nobject array example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"input": [\n  {\n    "type": "image",\n    "format": "url",\n    "value": "https://example.com/image.jpg"\n  }\n]\n```',
        }),
        return_documents: z
          .boolean()
          .meta({ description: 'Include the document text in the response.' })
          .exactOptional(),
        top_n: z
          .number()
          .meta({ description: 'Limit the response to the top N documents.' })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/sparse_embedding/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform sparse embedding inference on the service',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-sparse-embedding',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesSparseEmbeddingInferenceResultSchema),
              examples: {
                SparseEmbeddingResponseExample1: {
                  summary: 'Sparse embedding task',
                  description:
                    'An abbreviated response from `POST _inference/sparse_embedding/my-elser-model`.\n',
                  value:
                    '{\n  "sparse_embedding": [\n    {\n      "is_truncated": false,\n      "embedding": {\n        "port": 2.1259406,\n        "sky": 1.7073475,\n        "color": 1.6922266,\n        "dead": 1.6247464,\n        "television": 1.3525393,\n        "above": 1.2425821,\n        "tuned": 1.1440028,\n        "colors": 1.1218185,\n        "tv": 1.0111054,\n        "ports": 1.0067928,\n        "poem": 1.0042328,\n        "channel": 0.99471164,\n        "tune": 0.96235967,\n        "scene": 0.9020516\n      }\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({ description: 'Inference input.\nEither a string or an array of strings.' }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/completion/:inference_id/_stream',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform streaming completion inference on the service',
      description:
        'Get real-time responses for completion tasks by delivering answers incrementally, reducing response times during computation.\nThis API works only with the completion task type.\n\nIMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face. For built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models. However, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\nThis API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege). You must use a client that supports streaming.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-stream-completion',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TypesStreamResultSchema) } },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\nNOTE: Inference endpoints for the completion task type currently only support a single string as input.',
          }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/text_embedding/:inference_id',
    describeRoute({
      tags: ['inference'],
      summary: 'Perform text embedding inference on the service',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
      operationId: 'inference-text-embedding',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(InferenceTypesTextEmbeddingInferenceResultSchema),
              examples: {
                TextEmbeddingResponseExample1: {
                  summary: 'Text embedding task',
                  description:
                    'An abbreviated response from `POST _inference/text_embedding/my-text-embedding-endpoint`.\n',
                  value:
                    '{\n  "text_embedding": [\n    {\n      "embedding": [\n        0.018569946,\n        -0.036895752,\n        0.01486969,\n        -0.0045204163,\n        -0.04385376,\n        0.0075950623,\n        0.04260254,\n        -0.004005432,\n        0.007865906,\n        0.030792236,\n        -0.050476074,\n        0.011795044,\n        -0.011642456,\n        -0.010070801\n      ]\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({ description: 'Inference input.\nEither a string or an array of strings.' }),
        input_type: z
          .string()
          .meta({
            description:
              'The input data type for the text embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:inference_id/_update',
    describeRoute({
      tags: ['inference'],
      summary: 'Update an inference endpoint',
      description:
        'Modify `task_settings`, secrets (within `service_settings`), or `num_allocations` for an inference endpoint, depending on the specific endpoint service and `task_type`.\n\nIMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face.\nFor built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models.\nHowever, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-update',
      responses: { '200': InferenceUpdate200Response },
    }),
    validator('param', z.object({ inference_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:inference_id/_update',
    describeRoute({
      tags: ['inference'],
      summary: 'Update an inference endpoint',
      description:
        'Modify `task_settings`, secrets (within `service_settings`), or `num_allocations` for an inference endpoint, depending on the specific endpoint service and `task_type`.\n\nIMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face.\nFor built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models.\nHowever, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
      operationId: 'inference-update-1',
      responses: { '200': InferenceUpdate200Response },
    }),
    validator(
      'param',
      z.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    validator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
