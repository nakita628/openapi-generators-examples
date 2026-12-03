import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudDialogflowCxV3InputAudioConfigSchema = z
  .object({
    audioEncoding: z
      .enum([
        'AUDIO_ENCODING_UNSPECIFIED',
        'AUDIO_ENCODING_LINEAR_16',
        'AUDIO_ENCODING_FLAC',
        'AUDIO_ENCODING_MULAW',
        'AUDIO_ENCODING_AMR',
        'AUDIO_ENCODING_AMR_WB',
        'AUDIO_ENCODING_OGG_OPUS',
        'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE',
      ])
      .meta({ description: 'Required. Audio encoding of the audio content to process.' })
      .exactOptional(),
    enableWordInfo: z
      .boolean()
      .meta({
        description:
          "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
      })
      .exactOptional(),
    modelVariant: z
      .enum([
        'SPEECH_MODEL_VARIANT_UNSPECIFIED',
        'USE_BEST_AVAILABLE',
        'USE_STANDARD',
        'USE_ENHANCED',
      ])
      .meta({ description: 'Optional. Which variant of the Speech model to use.' })
      .exactOptional(),
    phraseHints: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
      })
      .exactOptional(),
    sampleRateHertz: z
      .int32()
      .meta({
        description:
          'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
      })
      .exactOptional(),
    singleUtterance: z
      .boolean()
      .meta({
        description:
          "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Instructs the speech recognizer on how to process the audio content.' })

export type GoogleCloudDialogflowCxV3InputAudioConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3InputAudioConfigSchema
>

export const GoogleCloudDialogflowCxV3AudioInputSchema = z
  .object({
    audio: z
      .string()
      .meta({
        description:
          'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
      })
      .exactOptional(),
    config: GoogleCloudDialogflowCxV3InputAudioConfigSchema.meta({
      description: 'Required. Instructs the speech recognizer how to process the speech audio.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents the natural speech audio to be processed.' })

export type GoogleCloudDialogflowCxV3AudioInput = z.infer<
  typeof GoogleCloudDialogflowCxV3AudioInputSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudDialogflowCxV3TestErrorSchema = z
  .object({
    status: GoogleRpcStatusSchema.meta({
      description: 'The status associated with the test.',
    }).exactOptional(),
    testCase: z.string().meta({ description: 'The test case resource name.' }).exactOptional(),
    testTime: z
      .string()
      .meta({ description: 'The timestamp when the test was completed.' })
      .exactOptional(),
  })
  .meta({ description: 'Error info for running a test.' })

export type GoogleCloudDialogflowCxV3TestError = z.infer<
  typeof GoogleCloudDialogflowCxV3TestErrorSchema
>

export const GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema = z
  .object({
    errors: z
      .array(GoogleCloudDialogflowCxV3TestErrorSchema)
      .meta({ description: 'The test errors.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata returned for the TestCases.BatchRunTestCases long running operation.',
  })

export type GoogleCloudDialogflowCxV3BatchRunTestCasesMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3DtmfInputSchema = z
  .object({
    digits: z.string().meta({ description: 'The dtmf digits.' }).exactOptional(),
    finishDigit: z.string().meta({ description: 'The finish digit (if any).' }).exactOptional(),
  })
  .meta({ description: 'Represents the input for dtmf event.' })

export type GoogleCloudDialogflowCxV3DtmfInput = z.infer<
  typeof GoogleCloudDialogflowCxV3DtmfInputSchema
>

export const GoogleCloudDialogflowCxV3EventInputSchema = z
  .object({ event: z.string().meta({ description: 'Name of the event.' }).exactOptional() })
  .meta({ description: 'Represents the event to trigger.' })

export type GoogleCloudDialogflowCxV3EventInput = z.infer<
  typeof GoogleCloudDialogflowCxV3EventInputSchema
>

export const GoogleCloudDialogflowCxV3IntentInputSchema = z
  .object({
    intent: z
      .string()
      .meta({
        description:
          'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
  })

export type GoogleCloudDialogflowCxV3IntentInput = z.infer<
  typeof GoogleCloudDialogflowCxV3IntentInputSchema
>

export const GoogleCloudDialogflowCxV3TextInputSchema = z
  .object({
    text: z
      .string()
      .meta({
        description:
          'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the natural language text to be processed.' })

export type GoogleCloudDialogflowCxV3TextInput = z.infer<
  typeof GoogleCloudDialogflowCxV3TextInputSchema
>

export const GoogleCloudDialogflowCxV3QueryInputSchema = z
  .object({
    audio: GoogleCloudDialogflowCxV3AudioInputSchema.meta({
      description: 'The natural language speech audio to be processed.',
    }).exactOptional(),
    dtmf: GoogleCloudDialogflowCxV3DtmfInputSchema.meta({
      description: 'The DTMF event to be handled.',
    }).exactOptional(),
    event: GoogleCloudDialogflowCxV3EventInputSchema.meta({
      description: 'The event to be triggered.',
    }).exactOptional(),
    intent: GoogleCloudDialogflowCxV3IntentInputSchema.meta({
      description: 'The intent to be triggered.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
      })
      .exactOptional(),
    text: GoogleCloudDialogflowCxV3TextInputSchema.meta({
      description: 'The natural language text to be processed.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
  })

export type GoogleCloudDialogflowCxV3QueryInput = z.infer<
  typeof GoogleCloudDialogflowCxV3QueryInputSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema = z
  .object({
    enableSentimentAnalysis: z
      .boolean()
      .meta({ description: 'Whether sentiment analysis is enabled.' })
      .exactOptional(),
    injectedParameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameters that need to be injected into the conversation during intent detection.',
      })
      .exactOptional(),
    input: GoogleCloudDialogflowCxV3QueryInputSchema.meta({
      description: 'Supports text input, event input, dtmf input in the test case.',
    }).exactOptional(),
    isWebhookEnabled: z
      .boolean()
      .meta({
        description:
          'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The input from the human user.' })

export type GoogleCloudDialogflowCxV3ConversationTurnUserInput = z.infer<
  typeof GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema = z
  .object({
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: "Custom metadata. Dialogflow doesn't impose any structure on this." })
      .exactOptional(),
  })
  .meta({
    description:
      "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
  })

export type GoogleCloudDialogflowCxV3ResponseMessageConversationSuccess = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema = z
  .object({})
  .meta({
    description:
      'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  })

export type GoogleCloudDialogflowCxV3ResponseMessageEndInteraction = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema = z
  .object({
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
  })

export type GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoff = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema = z
  .object({
    allowPlaybackInterruption: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
        readOnly: true,
      })
      .exactOptional(),
    audio: z
      .string()
      .meta({
        description:
          "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents one segment of audio.' })

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegment = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema = z
  .object({
    segments: z
      .array(GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema)
      .meta({ description: 'Segments this audio response is composed of.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  })

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudio = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema = z
  .object({
    allowPlaybackInterruption: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      })
      .exactOptional(),
    ssml: z
      .string()
      .meta({
        description:
          'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'The raw text to be synthesized.' }).exactOptional(),
  })
  .meta({
    description:
      'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
  })

export type GoogleCloudDialogflowCxV3ResponseMessageOutputAudioText = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema = z
  .object({
    allowPlaybackInterruption: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      })
      .exactOptional(),
    audioUri: z
      .string()
      .meta({
        description:
          'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies an audio clip to be played by the client as part of the response.',
  })

export type GoogleCloudDialogflowCxV3ResponseMessagePlayAudio = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema = z
  .object({
    phoneNumber: z
      .string()
      .meta({
        description:
          'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
  })

export type GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCall = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageTextSchema = z
  .object({
    allowPlaybackInterruption: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      })
      .exactOptional(),
    text: z
      .array(z.string())
      .meta({ description: 'Required. A collection of text responses.' })
      .exactOptional(),
  })
  .meta({ description: 'The text response message.' })

export type GoogleCloudDialogflowCxV3ResponseMessageText = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageTextSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageSchema = z
  .object({
    channel: z
      .string()
      .meta({
        description:
          'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
      })
      .exactOptional(),
    conversationSuccess: GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema.meta({
      description: 'Indicates that the conversation succeeded.',
    }).exactOptional(),
    endInteraction: GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema.meta({
      description:
        "Output only. A signal that indicates the interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only when the conversation reaches `END_SESSION` page. It is not supposed to be defined by the user. It's guaranteed that there is at most one such message in each response.",
      readOnly: true,
    }).exactOptional(),
    liveAgentHandoff: GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema.meta({
      description: 'Hands off conversation to a human agent.',
    }).exactOptional(),
    mixedAudio: GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema.meta({
      description:
        'Output only. An audio response message composed of both the synthesized Dialogflow agent responses and responses defined via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
      readOnly: true,
    }).exactOptional(),
    outputAudioText: GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema.meta({
      description:
        'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
    }).exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Returns a response containing a custom, platform-specific payload.' })
      .exactOptional(),
    playAudio: GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema.meta({
      description:
        'Signal that the client should play an audio clip hosted at a client-specific URI. Dialogflow uses this to construct mixed_audio. However, Dialogflow itself does not try to read or process the URI in any way.',
    }).exactOptional(),
    telephonyTransferCall: GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema.meta(
      {
        description:
          'A signal that the client should transfer the phone call connected to this agent to a third-party endpoint.',
      },
    ).exactOptional(),
    text: GoogleCloudDialogflowCxV3ResponseMessageTextSchema.meta({
      description: 'Returns a text response.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
  })

export type GoogleCloudDialogflowCxV3ResponseMessage = z.infer<
  typeof GoogleCloudDialogflowCxV3ResponseMessageSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesType = {
  cases?: z.infer<typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema>[]
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: z.ZodType<GoogleCloudDialogflowCxV3FulfillmentConditionalCasesType> =
  z
    .object({
      cases: z
        .array(z.lazy(() => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema))
        .meta({ description: 'A list of cascading if-else conditions.' })
        .exactOptional(),
    })
    .meta({
      description:
        'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
    })

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCases = z.infer<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseType = {
  caseContent?: z.infer<
    typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema
  >[]
  condition?: string
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: z.ZodType<GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseType> =
  z
    .object({
      caseContent: z
        .array(
          z.lazy(() => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema),
        )
        .meta({ description: 'A list of case content.' })
        .exactOptional(),
      condition: z
        .string()
        .meta({
          description:
            'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
    })

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase = z.infer<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentType = {
  additionalCases?: z.infer<typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema>
  message?: z.infer<typeof GoogleCloudDialogflowCxV3ResponseMessageSchema>
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: z.ZodType<GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentType> =
  z
    .object({
      additionalCases: z
        .lazy(() => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema)
        .meta({ description: 'Additional cases to be evaluated.' })
        .exactOptional(),
      message: GoogleCloudDialogflowCxV3ResponseMessageSchema.meta({
        description: 'Returned message.',
      }).exactOptional(),
    })
    .meta({ description: 'The list of messages or conditional cases to activate for this case.' })

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent = z.infer<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema = z
  .object({
    parameter: z.string().meta({ description: 'Display name of the parameter.' }).exactOptional(),
    value: z
      .any()
      .meta({ description: 'The new value of the parameter. A null value clears the parameter.' })
      .exactOptional(),
  })
  .meta({ description: 'Setting a parameter value.' })

export type GoogleCloudDialogflowCxV3FulfillmentSetParameterAction = z.infer<
  typeof GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentSchema = z
  .object({
    conditionalCases: z
      .array(GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema)
      .meta({ description: 'Conditional cases for this fulfillment.' })
      .exactOptional(),
    messages: z
      .array(GoogleCloudDialogflowCxV3ResponseMessageSchema)
      .meta({ description: 'The list of rich message responses to present to the user.' })
      .exactOptional(),
    returnPartialResponses: z
      .boolean()
      .meta({
        description:
          'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
      })
      .exactOptional(),
    setParameterActions: z
      .array(GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema)
      .meta({ description: 'Set parameter values before executing the webhook.' })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
      })
      .exactOptional(),
    webhook: z
      .string()
      .meta({
        description: 'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
  })

export type GoogleCloudDialogflowCxV3Fulfillment = z.infer<
  typeof GoogleCloudDialogflowCxV3FulfillmentSchema
>

export const GoogleCloudDialogflowCxV3EventHandlerSchema = z
  .object({
    event: z
      .string()
      .meta({ description: 'Required. The name of the event to handle.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The unique identifier of this event handler.',
        readOnly: true,
      })
      .exactOptional(),
    targetFlow: z
      .string()
      .meta({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
    targetPage: z
      .string()
      .meta({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
    triggerFulfillment: GoogleCloudDialogflowCxV3FulfillmentSchema.meta({
      description:
        'The fulfillment to call when the event occurs. Handling webhook errors with a fulfillment enabled with webhook could cause infinite loop. It is invalid to specify such fulfillment for a handler handling webhooks.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
  })

export type GoogleCloudDialogflowCxV3EventHandler = z.infer<
  typeof GoogleCloudDialogflowCxV3EventHandlerSchema
>

export const GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema = z
  .object({
    initialPromptFulfillment: GoogleCloudDialogflowCxV3FulfillmentSchema.meta({
      description:
        'Required. The fulfillment to provide the initial prompt that the agent can present to the user in order to fill the parameter.',
    }).exactOptional(),
    repromptEventHandlers: z
      .array(GoogleCloudDialogflowCxV3EventHandlerSchema)
      .meta({
        description:
          "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for how the filling of a parameter should be handled.' })

export type GoogleCloudDialogflowCxV3FormParameterFillBehavior = z.infer<
  typeof GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema
>

export const GoogleCloudDialogflowCxV3FormParameterSchema = z
  .object({
    defaultValue: z
      .any()
      .meta({
        description:
          'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the parameter, unique within the form.',
      })
      .exactOptional(),
    entityType: z
      .string()
      .meta({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      })
      .exactOptional(),
    fillBehavior: GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema.meta({
      description: 'Required. Defines fill behavior for the parameter.',
    }).exactOptional(),
    isList: z
      .boolean()
      .meta({ description: 'Indicates whether the parameter represents a list of values.' })
      .exactOptional(),
    redact: z
      .boolean()
      .meta({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description:
          'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a form parameter.' })

export type GoogleCloudDialogflowCxV3FormParameter = z.infer<
  typeof GoogleCloudDialogflowCxV3FormParameterSchema
>

export const GoogleCloudDialogflowCxV3FormSchema = z
  .object({
    parameters: z
      .array(GoogleCloudDialogflowCxV3FormParameterSchema)
      .meta({ description: 'Parameters to collect from the user.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
  })

export type GoogleCloudDialogflowCxV3Form = z.infer<typeof GoogleCloudDialogflowCxV3FormSchema>

export const GoogleCloudDialogflowCxV3TransitionRouteSchema = z
  .object({
    condition: z
      .string()
      .meta({
        description:
          'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      })
      .exactOptional(),
    intent: z
      .string()
      .meta({
        description:
          'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The unique identifier of this transition route.',
        readOnly: true,
      })
      .exactOptional(),
    targetFlow: z
      .string()
      .meta({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
    targetPage: z
      .string()
      .meta({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
    triggerFulfillment: GoogleCloudDialogflowCxV3FulfillmentSchema.meta({
      description:
        'The fulfillment to call when the condition is satisfied. At least one of `trigger_fulfillment` and `target` must be specified. When both are defined, `trigger_fulfillment` is executed first.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
  })

export type GoogleCloudDialogflowCxV3TransitionRoute = z.infer<
  typeof GoogleCloudDialogflowCxV3TransitionRouteSchema
>

export const GoogleCloudDialogflowCxV3PageSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the page, unique within the flow.',
      })
      .exactOptional(),
    entryFulfillment: GoogleCloudDialogflowCxV3FulfillmentSchema.meta({
      description: 'The fulfillment to call when the session is entering the page.',
    }).exactOptional(),
    eventHandlers: z
      .array(GoogleCloudDialogflowCxV3EventHandlerSchema)
      .meta({
        description:
          'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
      })
      .exactOptional(),
    form: GoogleCloudDialogflowCxV3FormSchema.meta({
      description:
        'The form associated with the page, used for collecting parameters relevant to the page.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
    transitionRouteGroups: z
      .array(z.string())
      .meta({
        description:
          "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      })
      .exactOptional(),
    transitionRoutes: z
      .array(GoogleCloudDialogflowCxV3TransitionRouteSchema)
      .meta({
        description:
          'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
  })

export type GoogleCloudDialogflowCxV3Page = z.infer<typeof GoogleCloudDialogflowCxV3PageSchema>

export const GoogleCloudDialogflowCxV3TestRunDifferenceSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A description of the diff, showing the actual output vs expected output.',
      })
      .exactOptional(),
    type: z
      .enum(['DIFF_TYPE_UNSPECIFIED', 'INTENT', 'PAGE', 'PARAMETERS', 'UTTERANCE'])
      .meta({ description: 'The type of diff.' })
      .exactOptional(),
  })
  .meta({
    description: 'The description of differences between original and replayed agent output.',
  })

export type GoogleCloudDialogflowCxV3TestRunDifference = z.infer<
  typeof GoogleCloudDialogflowCxV3TestRunDifferenceSchema
>

export const GoogleCloudDialogflowCxV3IntentParameterSchema = z
  .object({
    entityType: z
      .string()
      .meta({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
      })
      .exactOptional(),
    isList: z
      .boolean()
      .meta({ description: 'Indicates whether the parameter represents a list of values.' })
      .exactOptional(),
    redact: z
      .boolean()
      .meta({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an intent parameter.' })

export type GoogleCloudDialogflowCxV3IntentParameter = z.infer<
  typeof GoogleCloudDialogflowCxV3IntentParameterSchema
>

export const GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema = z
  .object({
    parameterId: z
      .string()
      .meta({
        description:
          'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'Required. The text for this part.' }).exactOptional(),
  })
  .meta({ description: 'Represents a part of a training phrase.' })

export type GoogleCloudDialogflowCxV3IntentTrainingPhrasePart = z.infer<
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Output only. The unique identifier of the training phrase.' })
      .exactOptional(),
    parts: z
      .array(GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema)
      .meta({
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
      })
      .exactOptional(),
    repeatCount: z
      .int32()
      .meta({ description: 'Indicates how many times this example was added to the intent.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents an example that the agent is trained on to identify the intent.',
  })

export type GoogleCloudDialogflowCxV3IntentTrainingPhrase = z.infer<
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowCxV3IntentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the intent, unique within the agent.',
      })
      .exactOptional(),
    isFallback: z
      .boolean()
      .meta({
        description:
          'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys.contextual" means the intent is a contextual intent.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudDialogflowCxV3IntentParameterSchema)
      .meta({ description: 'The collection of parameters associated with the intent.' })
      .exactOptional(),
    priority: z
      .int32()
      .meta({
        description:
          'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      })
      .exactOptional(),
    trainingPhrases: z
      .array(GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema)
      .meta({
        description:
          'The collection of training phrases the agent is trained on to identify the intent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent. Next ID: 15",
  })

export type GoogleCloudDialogflowCxV3Intent = z.infer<typeof GoogleCloudDialogflowCxV3IntentSchema>

export const GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema = z
  .object({
    currentPage: GoogleCloudDialogflowCxV3PageSchema.meta({
      description:
        'The Page on which the utterance was spoken. Only name and displayName will be set.',
    }).exactOptional(),
    diagnosticInfo: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
      })
      .exactOptional(),
    differences: z
      .array(GoogleCloudDialogflowCxV3TestRunDifferenceSchema)
      .meta({
        description:
          'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
        readOnly: true,
      })
      .exactOptional(),
    sessionParameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The session parameters available to the bot at this point.' })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description:
        'Response error from the agent in the test result. If set, other output is empty.',
    }).exactOptional(),
    textResponses: z
      .array(GoogleCloudDialogflowCxV3ResponseMessageTextSchema)
      .meta({ description: 'The text responses from the agent for the turn.' })
      .exactOptional(),
    triggeredIntent: GoogleCloudDialogflowCxV3IntentSchema.meta({
      description: 'The Intent that triggered the response. Only name and displayName will be set.',
    }).exactOptional(),
  })
  .meta({ description: 'The output from the virtual agent.' })

export type GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutput = z.infer<
  typeof GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnSchema = z
  .object({
    userInput: GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema.meta({
      description: 'The user input.',
    }).exactOptional(),
    virtualAgentOutput: GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema.meta({
      description: 'The virtual agent output.',
    }).exactOptional(),
  })
  .meta({
    description:
      'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
  })

export type GoogleCloudDialogflowCxV3ConversationTurn = z.infer<
  typeof GoogleCloudDialogflowCxV3ConversationTurnSchema
>

export const GoogleCloudDialogflowCxV3TestCaseResultSchema = z
  .object({
    conversationTurns: z
      .array(GoogleCloudDialogflowCxV3ConversationTurnSchema)
      .meta({
        description:
          'The conversation turns uttered during the test case replay in chronological order.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description:
          'Environment where the test was run. If not set, it indicates the draft environment.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
      })
      .exactOptional(),
    testResult: z
      .enum(['TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED'])
      .meta({ description: 'Whether the test case passed in the agent environment.' })
      .exactOptional(),
    testTime: z.string().meta({ description: 'The time that the test was run.' }).exactOptional(),
  })
  .meta({ description: 'Represents a result from running a test case in an agent environment.' })

export type GoogleCloudDialogflowCxV3TestCaseResult = z.infer<
  typeof GoogleCloudDialogflowCxV3TestCaseResultSchema
>

export const GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema = z
  .object({
    results: z
      .array(GoogleCloudDialogflowCxV3TestCaseResultSchema)
      .meta({
        description:
          'The test case results. The detailed conversation turns are empty in this response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.BatchRunTestCases.' })

export type GoogleCloudDialogflowCxV3BatchRunTestCasesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3ContinuousTestResultSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
      })
      .exactOptional(),
    result: z
      .enum(['AGGREGATED_TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED'])
      .meta({
        description:
          'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
      })
      .exactOptional(),
    runTime: z
      .string()
      .meta({ description: 'Time when the continuous testing run starts.' })
      .exactOptional(),
    testCaseResults: z
      .array(z.string())
      .meta({
        description: 'A list of individual test case results names in this continuous test run.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a result from running a test case in an agent environment.' })

export type GoogleCloudDialogflowCxV3ContinuousTestResult = z.infer<
  typeof GoogleCloudDialogflowCxV3ContinuousTestResultSchema
>

export const GoogleCloudDialogflowCxV3TurnSignalsSchema = z
  .object({
    agentEscalated: z
      .boolean()
      .meta({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' })
      .exactOptional(),
    dtmfUsed: z
      .boolean()
      .meta({ description: 'Whether user was using DTMF input.' })
      .exactOptional(),
    failureReasons: z
      .array(z.enum(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK']))
      .meta({ description: 'Failure reasons of the turn.' })
      .exactOptional(),
    noMatch: z.boolean().meta({ description: 'Whether NLU predicted NO_MATCH.' }).exactOptional(),
    noUserInput: z
      .boolean()
      .meta({ description: 'Whether user provided no input.' })
      .exactOptional(),
    reachedEndPage: z
      .boolean()
      .meta({ description: 'Whether turn resulted in End Session page.' })
      .exactOptional(),
    userEscalated: z
      .boolean()
      .meta({ description: 'Whether user was specifically asking for a live agent.' })
      .exactOptional(),
    webhookStatuses: z
      .array(z.string())
      .meta({ description: 'Human-readable statuses of the webhooks triggered during this turn.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  })

export type GoogleCloudDialogflowCxV3TurnSignals = z.infer<
  typeof GoogleCloudDialogflowCxV3TurnSignalsSchema
>

export const GoogleCloudDialogflowCxV3ConversationSignalsSchema = z
  .object({
    turnSignals: GoogleCloudDialogflowCxV3TurnSignalsSchema.meta({
      description: 'Required. Turn signals for the current turn.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  })

export type GoogleCloudDialogflowCxV3ConversationSignals = z.infer<
  typeof GoogleCloudDialogflowCxV3ConversationSignalsSchema
>

export const GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema = z
  .object({
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'])
      .meta({
        description: 'Required. Output only. The current state of this operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for CreateDocument operation.' })

export type GoogleCloudDialogflowCxV3CreateDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema = z
  .object({
    version: z
      .string()
      .meta({
        description:
          'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata associated with the long running operation for Versions.CreateVersion.',
  })

export type GoogleCloudDialogflowCxV3CreateVersionOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for DeleteDocument operation.' })

export type GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3DeployFlowMetadataSchema = z
  .object({
    testErrors: z
      .array(GoogleCloudDialogflowCxV3TestErrorSchema)
      .meta({ description: 'Errors of running deployment tests.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata returned for the Environments.DeployFlow long running operation.',
  })

export type GoogleCloudDialogflowCxV3DeployFlowMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3DeployFlowMetadataSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema = z
  .object({
    enableContinuousRun: z
      .boolean()
      .meta({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
      })
      .exactOptional(),
    enablePredeploymentRun: z
      .boolean()
      .meta({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
      })
      .exactOptional(),
    testCases: z
      .array(z.string())
      .meta({
        description:
          'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for continuous tests.' })

export type GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema = z
  .object({
    version: z
      .string()
      .meta({ description: 'Required. Format: projects//locations//agents//flows//versions/.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the version.' })

export type GoogleCloudDialogflowCxV3EnvironmentVersionConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema
>

export const GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema = z
  .object({
    allowedCaCerts: z
      .array(z.string())
      .meta({
        description:
          'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The password for HTTP Basic authentication.' })
      .exactOptional(),
    requestHeaders: z
      .record(z.string(), z.string())
      .meta({ description: 'The HTTP request headers to send together with webhook requests.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The webhook URI for receiving POST requests. It must use https protocol.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The user name for HTTP Basic authentication.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents configuration for a generic web service.' })

export type GoogleCloudDialogflowCxV3WebhookGenericWebService = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema
>

export const GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema = z
  .object({
    genericWebService: GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema.meta({
      description: 'Generic Service configuration of this webhook.',
    }).exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
  })

export type GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema
>

export const GoogleCloudDialogflowCxV3WebhookSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Indicates whether the webhook is disabled.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the webhook, unique within the agent.',
      })
      .exactOptional(),
    genericWebService: GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema.meta({
      description: 'Configuration for a generic web service.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
      })
      .exactOptional(),
    serviceDirectory: GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema.meta({
      description:
        'Configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
    }).exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
  })

export type GoogleCloudDialogflowCxV3Webhook = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema = z
  .object({
    webhookOverrides: z
      .array(GoogleCloudDialogflowCxV3WebhookSchema)
      .meta({
        description:
          'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for webhooks.' })

export type GoogleCloudDialogflowCxV3EnvironmentWebhookConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the environment. Format: `projects//locations//agents//environments/`.',
      })
      .exactOptional(),
    testCasesConfig: GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema.meta({
      description: 'The test cases config for continuous tests of this environment.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Update time of this environment.', readOnly: true })
      .exactOptional(),
    versionConfigs: z
      .array(GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema)
      .meta({
        description:
          'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
      })
      .exactOptional(),
    webhookConfig: GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema.meta({
      description: 'The webhook configuration for this environment.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
  })

export type GoogleCloudDialogflowCxV3Environment = z.infer<
  typeof GoogleCloudDialogflowCxV3EnvironmentSchema
>

export const GoogleCloudDialogflowCxV3DeployFlowResponseSchema = z
  .object({
    deployment: z
      .string()
      .meta({
        description:
          'The name of the flow version Deployment. Format: `projects//locations//agents// environments//deployments/`.',
      })
      .exactOptional(),
    environment: GoogleCloudDialogflowCxV3EnvironmentSchema.meta({
      description: 'The updated environment where the flow is deployed.',
    }).exactOptional(),
  })
  .meta({ description: 'The response message for Environments.DeployFlow.' })

export type GoogleCloudDialogflowCxV3DeployFlowResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3DeployFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportAgentResponseSchema = z
  .object({
    agentContent: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for agent.' })
      .exactOptional(),
    agentUri: z
      .string()
      .meta({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowCxV3ExportAgentResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3ExportAgentResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportFlowResponseSchema = z
  .object({
    flowContent: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for flow.' })
      .exactOptional(),
    flowUri: z
      .string()
      .meta({
        description:
          'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Flows.ExportFlow.' })

export type GoogleCloudDialogflowCxV3ExportFlowResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3ExportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
  })

export type GoogleCloudDialogflowCxV3ExportTestCasesMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for test cases.' })
      .exactOptional(),
    gcsUri: z
      .string()
      .meta({
        description:
          'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.ExportTestCases.' })

export type GoogleCloudDialogflowCxV3ExportTestCasesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ImportDocuments operation.' })

export type GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema = z
  .object({
    warnings: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'Includes details about skipped documents or any other warnings.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowCxV3ImportDocumentsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowCxV3ImportFlowResponseSchema = z
  .object({
    flow: z
      .string()
      .meta({
        description:
          'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Flows.ImportFlow.' })

export type GoogleCloudDialogflowCxV3ImportFlowResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3ImportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3TestConfigSchema = z
  .object({
    flow: z
      .string()
      .meta({
        description:
          'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      })
      .exactOptional(),
    page: z
      .string()
      .meta({
        description:
          'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      })
      .exactOptional(),
    trackingParameters: z
      .array(z.string())
      .meta({ description: 'Session parameters to be compared when calculating differences.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents configurations for a test case.' })

export type GoogleCloudDialogflowCxV3TestConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3TestConfigSchema
>

export const GoogleCloudDialogflowCxV3TestCaseSchema = z
  .object({
    creationTime: z
      .string()
      .meta({ description: 'Output only. When the test was created.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
      })
      .exactOptional(),
    lastTestResult: GoogleCloudDialogflowCxV3TestCaseResultSchema.meta({
      description: 'The latest test result.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Additional freeform notes about the test case. Limit of 400 characters.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
      })
      .exactOptional(),
    testCaseConversationTurns: z
      .array(GoogleCloudDialogflowCxV3ConversationTurnSchema)
      .meta({
        description:
          'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
      })
      .exactOptional(),
    testConfig: GoogleCloudDialogflowCxV3TestConfigSchema.meta({
      description: 'Config for the test case.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a test case.' })

export type GoogleCloudDialogflowCxV3TestCase = z.infer<
  typeof GoogleCloudDialogflowCxV3TestCaseSchema
>

export const GoogleCloudDialogflowCxV3TestCaseErrorSchema = z
  .object({
    status: GoogleRpcStatusSchema.meta({
      description: 'The status associated with the test case.',
    }).exactOptional(),
    testCase: GoogleCloudDialogflowCxV3TestCaseSchema.meta({
      description: 'The test case.',
    }).exactOptional(),
  })
  .meta({ description: 'Error info for importing a test.' })

export type GoogleCloudDialogflowCxV3TestCaseError = z.infer<
  typeof GoogleCloudDialogflowCxV3TestCaseErrorSchema
>

export const GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema = z
  .object({
    errors: z
      .array(GoogleCloudDialogflowCxV3TestCaseErrorSchema)
      .meta({ description: 'Errors for failed test cases.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata returned for the TestCases.ImportTestCases long running operation.',
  })

export type GoogleCloudDialogflowCxV3ImportTestCasesMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.ImportTestCases.' })

export type GoogleCloudDialogflowCxV3ImportTestCasesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
      })
      .exactOptional(),
    justCollected: z
      .boolean()
      .meta({
        description:
          'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description:
          'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      })
      .exactOptional(),
    state: z
      .enum(['PARAMETER_STATE_UNSPECIFIED', 'EMPTY', 'INVALID', 'FILLED'])
      .meta({
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
      })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents parameter information.' })

export type GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema
>

export const GoogleCloudDialogflowCxV3PageInfoFormInfoSchema = z
  .object({
    parameterInfo: z
      .array(GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema)
      .meta({
        description:
          'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents form information.' })

export type GoogleCloudDialogflowCxV3PageInfoFormInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoSchema
>

export const GoogleCloudDialogflowCxV3PageInfoSchema = z
  .object({
    currentPage: z
      .string()
      .meta({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
      })
      .exactOptional(),
    formInfo: GoogleCloudDialogflowCxV3PageInfoFormInfoSchema.meta({
      description:
        'Optional for both WebhookRequest and WebhookResponse. Information about the form.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents page information communicated to and from the webhook.' })

export type GoogleCloudDialogflowCxV3PageInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3PageInfoSchema
>

export const GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ReloadDocument operation.' })

export type GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema = z
  .object({
    errors: z
      .array(GoogleCloudDialogflowCxV3TestErrorSchema)
      .meta({ description: 'The test errors.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata returned for the Environments.RunContinuousTest long running operation.',
  })

export type GoogleCloudDialogflowCxV3RunContinuousTestMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema = z
  .object({
    continuousTestResult: GoogleCloudDialogflowCxV3ContinuousTestResultSchema.meta({
      description: 'The result for a continuous test run.',
    }).exactOptional(),
  })
  .meta({ description: 'The response message for Environments.RunContinuousTest.' })

export type GoogleCloudDialogflowCxV3RunContinuousTestResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema
>

export const GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
  })

export type GoogleCloudDialogflowCxV3RunTestCaseMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunTestCaseResponseSchema = z
  .object({
    result: GoogleCloudDialogflowCxV3TestCaseResultSchema.meta({
      description: 'The result.',
    }).exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.RunTestCase.' })

export type GoogleCloudDialogflowCxV3RunTestCaseResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3RunTestCaseResponseSchema
>

export const GoogleCloudDialogflowCxV3SessionInfoSchema = z
  .object({
    parameters: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
      })
      .exactOptional(),
    session: z
      .string()
      .meta({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents session information communicated to and from the webhook.' })

export type GoogleCloudDialogflowCxV3SessionInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3SessionInfoSchema
>

export const GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for UpdateDocument operation.' })

export type GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema = z
  .object({
    tag: z
      .string()
      .meta({
        description:
          'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents fulfillment information communicated to the webhook.' })

export type GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema = z
  .object({
    originalValue: z
      .string()
      .meta({ description: 'Always present. Original text value extracted from user utterance.' })
      .exactOptional(),
    resolvedValue: z
      .any()
      .meta({
        description:
          'Always present. Structured value for the parameter extracted from user utterance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a value for an intent parameter.' })

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValue = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Always present. The display name of the last matched intent.' })
      .exactOptional(),
    lastMatchedIntent: z
      .string()
      .meta({
        description:
          'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
    parameters: z
      .record(
        z.string(),
        GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema,
      )
      .meta({
        description:
          "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents intent information communicated to the webhook.' })

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema = z
  .object({
    magnitude: z
      .float32()
      .meta({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of sentiment analysis.' })

export type GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResult = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestSchema = z
  .object({
    detectIntentResponseId: z
      .string()
      .meta({
        description:
          'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
      })
      .exactOptional(),
    dtmfDigits: z
      .string()
      .meta({
        description: 'If DTMF was provided as input, this field will contain the DTMF digits.',
      })
      .exactOptional(),
    fulfillmentInfo: GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema.meta({
      description:
        'Always present. Information about the fulfillment that triggered this webhook call.',
    }).exactOptional(),
    intentInfo: GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema.meta({
      description: 'Information about the last matched intent.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'The language code specified in the original request.' })
      .exactOptional(),
    messages: z
      .array(GoogleCloudDialogflowCxV3ResponseMessageSchema)
      .meta({
        description:
          'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
      })
      .exactOptional(),
    pageInfo: GoogleCloudDialogflowCxV3PageInfoSchema.meta({
      description: 'Information about page status.',
    }).exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Custom data set in QueryParameters.payload.' })
      .exactOptional(),
    sentimentAnalysisResult:
      GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema.meta({
        description:
          'The sentiment analysis result of the current user request. The field is filled when sentiment analysis is configured to be enabled for the request.',
      }).exactOptional(),
    sessionInfo: GoogleCloudDialogflowCxV3SessionInfoSchema.meta({
      description: 'Information about session status.',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      })
      .exactOptional(),
    triggerEvent: z
      .string()
      .meta({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      })
      .exactOptional(),
    triggerIntent: z
      .string()
      .meta({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
  })

export type GoogleCloudDialogflowCxV3WebhookRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookRequestSchema
>

export const GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema = z
  .object({
    mergeBehavior: z
      .enum(['MERGE_BEHAVIOR_UNSPECIFIED', 'APPEND', 'REPLACE'])
      .meta({ description: 'Merge behavior for `messages`.' })
      .exactOptional(),
    messages: z
      .array(GoogleCloudDialogflowCxV3ResponseMessageSchema)
      .meta({ description: 'The list of rich message responses to present to the user.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a fulfillment response to the user.' })

export type GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema
>

export const GoogleCloudDialogflowCxV3WebhookResponseSchema = z
  .object({
    fulfillmentResponse: GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema.meta({
      description:
        'The fulfillment response to send to the user. This field can be omitted by the webhook if it does not intend to send any response to the user.',
    }).exactOptional(),
    pageInfo: GoogleCloudDialogflowCxV3PageInfoSchema.meta({
      description:
        'Information about page status. This field can be omitted by the webhook if it does not intend to modify page status.',
    }).exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Value to append directly to QueryResult.webhook_payloads.' })
      .exactOptional(),
    sessionInfo: GoogleCloudDialogflowCxV3SessionInfoSchema.meta({
      description:
        'Information about session status. This field can be omitted by the webhook if it does not intend to modify session status.',
    }).exactOptional(),
    targetFlow: z
      .string()
      .meta({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
    targetPage: z
      .string()
      .meta({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for a webhook call.' })

export type GoogleCloudDialogflowCxV3WebhookResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3WebhookResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Required. The Google Cloud Storage URI for the exported objects. A URI is of the form: gs://bucket/object-name-or-prefix Whether a full object name, or just a prefix, its usage depends on the Dialogflow operation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Google Cloud Storage location for a Dialogflow operation that writes or exports objects (e.g. exported agent or transcripts) outside of Dialogflow.',
  })

export type GoogleCloudDialogflowCxV3beta1GcsDestination = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1GcsDestinationSchema
>

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema = z
  .object({
    enableInteractionLogging: z
      .boolean()
      .meta({ description: 'If true, DF Interaction logging is currently enabled.' })
      .exactOptional(),
    enableStackdriverLogging: z
      .boolean()
      .meta({ description: 'If true, StackDriver logging is currently enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Define behaviors on logging.' })

export type GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettings = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema = z
  .object({
    audioExportGcsDestination: GoogleCloudDialogflowCxV3beta1GcsDestinationSchema.meta({
      description:
        'If present, incoming audio is exported by Dialogflow to the configured Google Cloud Storage destination. Exposed at the following levels: - Agent level - Flow level',
    }).exactOptional(),
    loggingSettings: GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema.meta({
      description:
        'Settings for logging. Settings for Dialogflow History, Contact Center messages, StackDriver logs, and speech logging. Exposed at the following levels: - Agent level.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Hierarchical advanced settings for agent/flow/page/fulfillment/parameter. Settings exposed at lower level overrides the settings exposed at higher level. Overriding occurs at the sub-setting level. For example, the playback_interruption_settings at fulfillment level only overrides the playback_interruption_settings at the agent level, leaving other settings at the agent level unchanged. DTMF settings does not override each other. DTMF settings set at different levels define DTMF detections running in parallel. Hierarchy: Agent->Flow->Page->Fulfillment/Parameter.',
  })

export type GoogleCloudDialogflowCxV3beta1AdvancedSettings = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema = z
  .object({
    enableSpeechAdaptation: z
      .boolean()
      .meta({ description: 'Whether to use speech adaptation for speech recognition.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings related to speech recognition.' })

export type GoogleCloudDialogflowCxV3beta1SpeechToTextSettings = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Optional. The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and ssml_gender. For the list of available voices, please refer to [Supported voices and languages](https://cloud.google.com/text-to-speech/docs/voices).',
      })
      .exactOptional(),
    ssmlGender: z
      .enum([
        'SSML_VOICE_GENDER_UNSPECIFIED',
        'SSML_VOICE_GENDER_MALE',
        'SSML_VOICE_GENDER_FEMALE',
        'SSML_VOICE_GENDER_NEUTRAL',
      ])
      .meta({
        description:
          'Optional. The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement. If a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of which voice to use for speech synthesis.' })

export type GoogleCloudDialogflowCxV3beta1VoiceSelectionParams = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema
>

export const GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema = z
  .object({
    effectsProfileId: z
      .array(z.string())
      .meta({
        description:
          "Optional. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given.",
      })
      .exactOptional(),
    pitch: z
      .number()
      .meta({
        description:
          'Optional. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
      })
      .exactOptional(),
    speakingRate: z
      .number()
      .meta({
        description:
          'Optional. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
      })
      .exactOptional(),
    voice: GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema.meta({
      description: 'Optional. The desired voice of the synthesized audio.',
    }).exactOptional(),
    volumeGainDb: z
      .number()
      .meta({
        description:
          "Optional. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. We strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of how speech should be synthesized.' })

export type GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema = z
  .object({
    synthesizeSpeechConfigs: z
      .record(z.string(), GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema)
      .meta({
        description:
          'Configuration of how speech should be synthesized, mapping from language (https://dialogflow.com/docs/reference/language) to SynthesizeSpeechConfig.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings related to speech generating.' })

export type GoogleCloudDialogflowCxV3beta1TextToSpeechSettings = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1AgentSchema = z
  .object({
    advancedSettings: GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema.meta({
      description:
        'Hierarchical advanced settings for this agent. The settings exposed at the lower level overrides the settings exposed at the higher level.',
    }).exactOptional(),
    avatarUri: z
      .string()
      .meta({
        description:
          "The URI of the agent's avatar. Avatars are used throughout the Dialogflow console and in the self-hosted [Web Demo](https://cloud.google.com/dialogflow/docs/integrations/web-demo) integration.",
      })
      .exactOptional(),
    defaultLanguageCode: z
      .string()
      .meta({
        description:
          'Required. Immutable. The default language of the agent as a language tag. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. This field cannot be set by the Agents.UpdateAgent method.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the agent. The maximum length is 500 characters. If exceeded, the request is rejected.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the agent, unique within the location.',
      })
      .exactOptional(),
    enableSpellCorrection: z
      .boolean()
      .meta({
        description:
          'Indicates if automatic spell correction is enabled in detect intent requests.',
      })
      .exactOptional(),
    enableStackdriverLogging: z
      .boolean()
      .meta({
        description:
          'Indicates if stackdriver logging is enabled for the agent. Please use agent.advanced_settings instead.',
      })
      .exactOptional(),
    locked: z
      .boolean()
      .meta({
        description:
          'Indicates whether the agent is locked for changes. If the agent is locked, modifications to the agent will be rejected except for RestoreAgent.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the agent. Required for the Agents.UpdateAgent method. Agents.CreateAgent populates the name automatically. Format: `projects//locations//agents/`.',
      })
      .exactOptional(),
    securitySettings: z
      .string()
      .meta({
        description:
          'Name of the SecuritySettings reference for the agent. Format: `projects//locations//securitySettings/`.',
      })
      .exactOptional(),
    speechToTextSettings: GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema.meta({
      description: 'Speech recognition related settings.',
    }).exactOptional(),
    startFlow: z
      .string()
      .meta({
        description:
          'Immutable. Name of the start flow in this agent. A start flow will be automatically created when the agent is created, and can only be deleted by deleting the agent. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
    supportedLanguageCodes: z
      .array(z.string())
      .meta({
        description:
          'The list of all languages supported by the agent (except for the `default_language_code`).',
      })
      .exactOptional(),
    textToSpeechSettings: GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema.meta({
      description:
        'Settings on instructing the speech synthesizer on how to generate the output audio content.',
    }).exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Required. The time zone of the agent from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Agents are best described as Natural Language Understanding (NLU) modules that transform user requests into actionable data. You can include agents in your app, product, or service to determine user intent and respond to the user in a natural way. After you create an agent, you can add Intents, Entity Types, Flows, Fulfillments, Webhooks, and so on to manage the conversation flows..',
  })

export type GoogleCloudDialogflowCxV3beta1Agent = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1AgentSchema
>

export const GoogleCloudDialogflowCxV3beta1ResourceNameSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display name.' }).exactOptional(),
    name: z.string().meta({ description: 'Name.' }).exactOptional(),
  })
  .meta({ description: 'Resource name and display name.' })

export type GoogleCloudDialogflowCxV3beta1ResourceName = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResourceNameSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidationMessageSchema = z
  .object({
    detail: z.string().meta({ description: 'The message detail.' }).exactOptional(),
    resourceNames: z
      .array(GoogleCloudDialogflowCxV3beta1ResourceNameSchema)
      .meta({ description: 'The resource names of the resources where the message is found.' })
      .exactOptional(),
    resourceType: z
      .enum([
        'RESOURCE_TYPE_UNSPECIFIED',
        'AGENT',
        'INTENT',
        'INTENT_TRAINING_PHRASE',
        'INTENT_PARAMETER',
        'INTENTS',
        'INTENT_TRAINING_PHRASES',
        'ENTITY_TYPE',
        'ENTITY_TYPES',
        'WEBHOOK',
        'FLOW',
        'PAGE',
        'PAGES',
        'TRANSITION_ROUTE_GROUP',
      ])
      .meta({ description: 'The type of the resources where the message is found.' })
      .exactOptional(),
    resources: z
      .array(z.string())
      .meta({ description: 'The names of the resources where the message is found.' })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'])
      .meta({ description: 'Indicates the severity of the message.' })
      .exactOptional(),
  })
  .meta({ description: 'Agent/flow validation message.' })

export type GoogleCloudDialogflowCxV3beta1ValidationMessage = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ValidationMessageSchema
>

export const GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the flow validation result. Format: `projects//locations//agents//flows//validationResult`.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Last time the flow was validated.' })
      .exactOptional(),
    validationMessages: z
      .array(GoogleCloudDialogflowCxV3beta1ValidationMessageSchema)
      .meta({ description: 'Contains all validation messages.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Flows.GetFlowValidationResult.' })

export type GoogleCloudDialogflowCxV3beta1FlowValidationResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema
>

export const GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema = z
  .object({
    flowValidationResults: z
      .array(GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema)
      .meta({ description: 'Contains all flow validation results.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the agent validation result. Format: `projects//locations//agents//validationResult`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Agents.GetAgentValidationResult.' })

export type GoogleCloudDialogflowCxV3beta1AgentValidationResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema
>

export const GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema = z
  .object({
    audioEncoding: z
      .enum([
        'AUDIO_ENCODING_UNSPECIFIED',
        'AUDIO_ENCODING_LINEAR_16',
        'AUDIO_ENCODING_FLAC',
        'AUDIO_ENCODING_MULAW',
        'AUDIO_ENCODING_AMR',
        'AUDIO_ENCODING_AMR_WB',
        'AUDIO_ENCODING_OGG_OPUS',
        'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE',
      ])
      .meta({ description: 'Required. Audio encoding of the audio content to process.' })
      .exactOptional(),
    enableWordInfo: z
      .boolean()
      .meta({
        description:
          "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
      })
      .exactOptional(),
    modelVariant: z
      .enum([
        'SPEECH_MODEL_VARIANT_UNSPECIFIED',
        'USE_BEST_AVAILABLE',
        'USE_STANDARD',
        'USE_ENHANCED',
      ])
      .meta({ description: 'Optional. Which variant of the Speech model to use.' })
      .exactOptional(),
    phraseHints: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
      })
      .exactOptional(),
    sampleRateHertz: z
      .int32()
      .meta({
        description:
          'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
      })
      .exactOptional(),
    singleUtterance: z
      .boolean()
      .meta({
        description:
          "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Instructs the speech recognizer on how to process the audio content.' })

export type GoogleCloudDialogflowCxV3beta1InputAudioConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1AudioInputSchema = z
  .object({
    audio: z
      .string()
      .meta({
        description:
          'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
      })
      .exactOptional(),
    config: GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema.meta({
      description: 'Required. Instructs the speech recognizer how to process the speech audio.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents the natural speech audio to be processed.' })

export type GoogleCloudDialogflowCxV3beta1AudioInput = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1AudioInputSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'Required. Format of test case names: `projects//locations/ /agents//testCases/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for TestCases.BatchDeleteTestCases.' })

export type GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1TestErrorSchema = z
  .object({
    status: GoogleRpcStatusSchema.meta({
      description: 'The status associated with the test.',
    }).exactOptional(),
    testCase: z.string().meta({ description: 'The test case resource name.' }).exactOptional(),
    testTime: z
      .string()
      .meta({ description: 'The timestamp when the test was completed.' })
      .exactOptional(),
  })
  .meta({ description: 'Error info for running a test.' })

export type GoogleCloudDialogflowCxV3beta1TestError = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TestErrorSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema = z
  .object({
    errors: z
      .array(GoogleCloudDialogflowCxV3beta1TestErrorSchema)
      .meta({ description: 'The test errors.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata returned for the TestCases.BatchRunTestCases long running operation.',
  })

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema = z
  .object({
    environment: z
      .string()
      .meta({
        description:
          'Optional. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      })
      .exactOptional(),
    testCases: z
      .array(z.string())
      .meta({ description: 'Required. Format: `projects//locations//agents//testCases/`.' })
      .exactOptional(),
  })
  .meta({ description: 'The request message for TestCases.BatchRunTestCases.' })

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1DtmfInputSchema = z
  .object({
    digits: z.string().meta({ description: 'The dtmf digits.' }).exactOptional(),
    finishDigit: z.string().meta({ description: 'The finish digit (if any).' }).exactOptional(),
  })
  .meta({ description: 'Represents the input for dtmf event.' })

export type GoogleCloudDialogflowCxV3beta1DtmfInput = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DtmfInputSchema
>

export const GoogleCloudDialogflowCxV3beta1EventInputSchema = z
  .object({ event: z.string().meta({ description: 'Name of the event.' }).exactOptional() })
  .meta({ description: 'Represents the event to trigger.' })

export type GoogleCloudDialogflowCxV3beta1EventInput = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EventInputSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentInputSchema = z
  .object({
    intent: z
      .string()
      .meta({
        description:
          'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
  })

export type GoogleCloudDialogflowCxV3beta1IntentInput = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1IntentInputSchema
>

export const GoogleCloudDialogflowCxV3beta1TextInputSchema = z
  .object({
    text: z
      .string()
      .meta({
        description:
          'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the natural language text to be processed.' })

export type GoogleCloudDialogflowCxV3beta1TextInput = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TextInputSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryInputSchema = z
  .object({
    audio: GoogleCloudDialogflowCxV3beta1AudioInputSchema.meta({
      description: 'The natural language speech audio to be processed.',
    }).exactOptional(),
    dtmf: GoogleCloudDialogflowCxV3beta1DtmfInputSchema.meta({
      description: 'The DTMF event to be handled.',
    }).exactOptional(),
    event: GoogleCloudDialogflowCxV3beta1EventInputSchema.meta({
      description: 'The event to be triggered.',
    }).exactOptional(),
    intent: GoogleCloudDialogflowCxV3beta1IntentInputSchema.meta({
      description: 'The intent to be triggered.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
      })
      .exactOptional(),
    text: GoogleCloudDialogflowCxV3beta1TextInputSchema.meta({
      description: 'The natural language text to be processed.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
  })

export type GoogleCloudDialogflowCxV3beta1QueryInput = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1QueryInputSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema = z
  .object({
    enableSentimentAnalysis: z
      .boolean()
      .meta({ description: 'Whether sentiment analysis is enabled.' })
      .exactOptional(),
    injectedParameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameters that need to be injected into the conversation during intent detection.',
      })
      .exactOptional(),
    input: GoogleCloudDialogflowCxV3beta1QueryInputSchema.meta({
      description: 'Supports text input, event input, dtmf input in the test case.',
    }).exactOptional(),
    isWebhookEnabled: z
      .boolean()
      .meta({
        description:
          'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The input from the human user.' })

export type GoogleCloudDialogflowCxV3beta1ConversationTurnUserInput = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema = z
  .object({
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: "Custom metadata. Dialogflow doesn't impose any structure on this." })
      .exactOptional(),
  })
  .meta({
    description:
      "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccess = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema = z
  .object({})
  .meta({
    description:
      'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteraction = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema = z
  .object({
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoff = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema = z
  .object({
    allowPlaybackInterruption: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
        readOnly: true,
      })
      .exactOptional(),
    audio: z
      .string()
      .meta({
        description:
          "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents one segment of audio.' })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegment = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema = z
  .object({
    segments: z
      .array(GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema)
      .meta({ description: 'Segments this audio response is composed of.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudio = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema = z
  .object({
    allowPlaybackInterruption: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      })
      .exactOptional(),
    ssml: z
      .string()
      .meta({
        description:
          'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'The raw text to be synthesized.' }).exactOptional(),
  })
  .meta({
    description:
      'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioText = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema = z
  .object({
    allowPlaybackInterruption: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      })
      .exactOptional(),
    audioUri: z
      .string()
      .meta({
        description:
          'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies an audio clip to be played by the client as part of the response.',
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudio = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema = z
  .object({
    phoneNumber: z
      .string()
      .meta({
        description:
          'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCall = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema = z
  .object({
    allowPlaybackInterruption: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      })
      .exactOptional(),
    text: z
      .array(z.string())
      .meta({ description: 'Required. A collection of text responses.' })
      .exactOptional(),
  })
  .meta({ description: 'The text response message.' })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageText = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageSchema = z
  .object({
    channel: z
      .string()
      .meta({
        description:
          'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
      })
      .exactOptional(),
    conversationSuccess:
      GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema.meta({
        description: 'Indicates that the conversation succeeded.',
      }).exactOptional(),
    endInteraction: GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema.meta({
      description:
        "Output only. A signal that indicates the interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only when the conversation reaches `END_SESSION` page. It is not supposed to be defined by the user. It's guaranteed that there is at most one such message in each response.",
      readOnly: true,
    }).exactOptional(),
    liveAgentHandoff: GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema.meta({
      description: 'Hands off conversation to a human agent.',
    }).exactOptional(),
    mixedAudio: GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema.meta({
      description:
        'Output only. An audio response message composed of both the synthesized Dialogflow agent responses and responses defined via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
      readOnly: true,
    }).exactOptional(),
    outputAudioText: GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema.meta({
      description:
        'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
    }).exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Returns a response containing a custom, platform-specific payload.' })
      .exactOptional(),
    playAudio: GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema.meta({
      description:
        'Signal that the client should play an audio clip hosted at a client-specific URI. Dialogflow uses this to construct mixed_audio. However, Dialogflow itself does not try to read or process the URI in any way.',
    }).exactOptional(),
    telephonyTransferCall:
      GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema.meta({
        description:
          'A signal that the client should transfer the phone call connected to this agent to a third-party endpoint.',
      }).exactOptional(),
    text: GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema.meta({
      description: 'Returns a text response.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessage = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesType = {
  cases?: z.infer<typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema>[]
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: z.ZodType<GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesType> =
  z
    .object({
      cases: z
        .array(z.lazy(() => GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema))
        .meta({ description: 'A list of cascading if-else conditions.' })
        .exactOptional(),
    })
    .meta({
      description:
        'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
    })

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseType = {
  caseContent?: z.infer<
    typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema
  >[]
  condition?: string
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: z.ZodType<GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseType> =
  z
    .object({
      caseContent: z
        .array(
          z.lazy(
            () => GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema,
          ),
        )
        .meta({ description: 'A list of case content.' })
        .exactOptional(),
      condition: z
        .string()
        .meta({
          description:
            'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
    })

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentType = {
  additionalCases?: z.infer<typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema>
  message?: z.infer<typeof GoogleCloudDialogflowCxV3beta1ResponseMessageSchema>
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: z.ZodType<GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentType> =
  z
    .object({
      additionalCases: z
        .lazy(() => GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema)
        .meta({ description: 'Additional cases to be evaluated.' })
        .exactOptional(),
      message: GoogleCloudDialogflowCxV3beta1ResponseMessageSchema.meta({
        description: 'Returned message.',
      }).exactOptional(),
    })
    .meta({ description: 'The list of messages or conditional cases to activate for this case.' })

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema = z
  .object({
    parameter: z.string().meta({ description: 'Display name of the parameter.' }).exactOptional(),
    value: z
      .any()
      .meta({ description: 'The new value of the parameter. A null value clears the parameter.' })
      .exactOptional(),
  })
  .meta({ description: 'Setting a parameter value.' })

export type GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterAction = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentSchema = z
  .object({
    conditionalCases: z
      .array(GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema)
      .meta({ description: 'Conditional cases for this fulfillment.' })
      .exactOptional(),
    messages: z
      .array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema)
      .meta({ description: 'The list of rich message responses to present to the user.' })
      .exactOptional(),
    returnPartialResponses: z
      .boolean()
      .meta({
        description:
          'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
      })
      .exactOptional(),
    setParameterActions: z
      .array(GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema)
      .meta({ description: 'Set parameter values before executing the webhook.' })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
      })
      .exactOptional(),
    webhook: z
      .string()
      .meta({
        description: 'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
  })

export type GoogleCloudDialogflowCxV3beta1Fulfillment = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSchema
>

export const GoogleCloudDialogflowCxV3beta1EventHandlerSchema = z
  .object({
    event: z
      .string()
      .meta({ description: 'Required. The name of the event to handle.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The unique identifier of this event handler.',
        readOnly: true,
      })
      .exactOptional(),
    targetFlow: z
      .string()
      .meta({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
    targetPage: z
      .string()
      .meta({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
    triggerFulfillment: GoogleCloudDialogflowCxV3beta1FulfillmentSchema.meta({
      description:
        'The fulfillment to call when the event occurs. Handling webhook errors with a fulfillment enabled with webhook could cause infinite loop. It is invalid to specify such fulfillment for a handler handling webhooks.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
  })

export type GoogleCloudDialogflowCxV3beta1EventHandler = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EventHandlerSchema
>

export const GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema = z
  .object({
    initialPromptFulfillment: GoogleCloudDialogflowCxV3beta1FulfillmentSchema.meta({
      description:
        'Required. The fulfillment to provide the initial prompt that the agent can present to the user in order to fill the parameter.',
    }).exactOptional(),
    repromptEventHandlers: z
      .array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema)
      .meta({
        description:
          "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for how the filling of a parameter should be handled.' })

export type GoogleCloudDialogflowCxV3beta1FormParameterFillBehavior = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema
>

export const GoogleCloudDialogflowCxV3beta1FormParameterSchema = z
  .object({
    defaultValue: z
      .any()
      .meta({
        description:
          'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the parameter, unique within the form.',
      })
      .exactOptional(),
    entityType: z
      .string()
      .meta({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      })
      .exactOptional(),
    fillBehavior: GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema.meta({
      description: 'Required. Defines fill behavior for the parameter.',
    }).exactOptional(),
    isList: z
      .boolean()
      .meta({ description: 'Indicates whether the parameter represents a list of values.' })
      .exactOptional(),
    redact: z
      .boolean()
      .meta({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description:
          'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a form parameter.' })

export type GoogleCloudDialogflowCxV3beta1FormParameter = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FormParameterSchema
>

export const GoogleCloudDialogflowCxV3beta1FormSchema = z
  .object({
    parameters: z
      .array(GoogleCloudDialogflowCxV3beta1FormParameterSchema)
      .meta({ description: 'Parameters to collect from the user.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
  })

export type GoogleCloudDialogflowCxV3beta1Form = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FormSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteSchema = z
  .object({
    condition: z
      .string()
      .meta({
        description:
          'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      })
      .exactOptional(),
    intent: z
      .string()
      .meta({
        description:
          'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The unique identifier of this transition route.',
        readOnly: true,
      })
      .exactOptional(),
    targetFlow: z
      .string()
      .meta({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
    targetPage: z
      .string()
      .meta({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
    triggerFulfillment: GoogleCloudDialogflowCxV3beta1FulfillmentSchema.meta({
      description:
        'The fulfillment to call when the condition is satisfied. At least one of `trigger_fulfillment` and `target` must be specified. When both are defined, `trigger_fulfillment` is executed first.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
  })

export type GoogleCloudDialogflowCxV3beta1TransitionRoute = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteSchema
>

export const GoogleCloudDialogflowCxV3beta1PageSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the page, unique within the flow.',
      })
      .exactOptional(),
    entryFulfillment: GoogleCloudDialogflowCxV3beta1FulfillmentSchema.meta({
      description: 'The fulfillment to call when the session is entering the page.',
    }).exactOptional(),
    eventHandlers: z
      .array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema)
      .meta({
        description:
          'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
      })
      .exactOptional(),
    form: GoogleCloudDialogflowCxV3beta1FormSchema.meta({
      description:
        'The form associated with the page, used for collecting parameters relevant to the page.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
    transitionRouteGroups: z
      .array(z.string())
      .meta({
        description:
          "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      })
      .exactOptional(),
    transitionRoutes: z
      .array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema)
      .meta({
        description:
          'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
  })

export type GoogleCloudDialogflowCxV3beta1Page = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1PageSchema
>

export const GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A description of the diff, showing the actual output vs expected output.',
      })
      .exactOptional(),
    type: z
      .enum(['DIFF_TYPE_UNSPECIFIED', 'INTENT', 'PAGE', 'PARAMETERS', 'UTTERANCE'])
      .meta({ description: 'The type of diff.' })
      .exactOptional(),
  })
  .meta({
    description: 'The description of differences between original and replayed agent output.',
  })

export type GoogleCloudDialogflowCxV3beta1TestRunDifference = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentParameterSchema = z
  .object({
    entityType: z
      .string()
      .meta({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
      })
      .exactOptional(),
    isList: z
      .boolean()
      .meta({ description: 'Indicates whether the parameter represents a list of values.' })
      .exactOptional(),
    redact: z
      .boolean()
      .meta({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an intent parameter.' })

export type GoogleCloudDialogflowCxV3beta1IntentParameter = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1IntentParameterSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema = z
  .object({
    parameterId: z
      .string()
      .meta({
        description:
          'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'Required. The text for this part.' }).exactOptional(),
  })
  .meta({ description: 'Represents a part of a training phrase.' })

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePart = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Output only. The unique identifier of the training phrase.' })
      .exactOptional(),
    parts: z
      .array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema)
      .meta({
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
      })
      .exactOptional(),
    repeatCount: z
      .int32()
      .meta({ description: 'Indicates how many times this example was added to the intent.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an example that the agent is trained on to identify the intent. Next ID: 15',
  })

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrase = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the intent, unique within the agent.',
      })
      .exactOptional(),
    isFallback: z
      .boolean()
      .meta({
        description:
          'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys-contextual" means the intent is a contextual intent.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudDialogflowCxV3beta1IntentParameterSchema)
      .meta({ description: 'The collection of parameters associated with the intent.' })
      .exactOptional(),
    priority: z
      .int32()
      .meta({
        description:
          'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      })
      .exactOptional(),
    trainingPhrases: z
      .array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema)
      .meta({
        description:
          'The collection of training phrases the agent is trained on to identify the intent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent.",
  })

export type GoogleCloudDialogflowCxV3beta1Intent = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1IntentSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema = z
  .object({
    currentPage: GoogleCloudDialogflowCxV3beta1PageSchema.meta({
      description:
        'The Page on which the utterance was spoken. Only name and displayName will be set.',
    }).exactOptional(),
    diagnosticInfo: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
      })
      .exactOptional(),
    differences: z
      .array(GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema)
      .meta({
        description:
          'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
        readOnly: true,
      })
      .exactOptional(),
    sessionParameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The session parameters available to the bot at this point.' })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description:
        'Response error from the agent in the test result. If set, other output is empty.',
    }).exactOptional(),
    textResponses: z
      .array(GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema)
      .meta({ description: 'The text responses from the agent for the turn.' })
      .exactOptional(),
    triggeredIntent: GoogleCloudDialogflowCxV3beta1IntentSchema.meta({
      description: 'The Intent that triggered the response. Only name and displayName will be set.',
    }).exactOptional(),
  })
  .meta({ description: 'The output from the virtual agent.' })

export type GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutput = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnSchema = z
  .object({
    userInput: GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema.meta({
      description: 'The user input.',
    }).exactOptional(),
    virtualAgentOutput: GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema.meta(
      { description: 'The virtual agent output.' },
    ).exactOptional(),
  })
  .meta({
    description:
      'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
  })

export type GoogleCloudDialogflowCxV3beta1ConversationTurn = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseResultSchema = z
  .object({
    conversationTurns: z
      .array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema)
      .meta({
        description:
          'The conversation turns uttered during the test case replay in chronological order.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description:
          'Environment where the test was run. If not set, it indicates the draft environment.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
      })
      .exactOptional(),
    testResult: z
      .enum(['TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED'])
      .meta({ description: 'Whether the test case passed in the agent environment.' })
      .exactOptional(),
    testTime: z.string().meta({ description: 'The time that the test was run.' }).exactOptional(),
  })
  .meta({ description: 'Represents a result from running a test case in an agent environment.' })

export type GoogleCloudDialogflowCxV3beta1TestCaseResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseResultSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema = z
  .object({
    results: z
      .array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema)
      .meta({
        description:
          'The test case results. The detailed conversation turns are empty in this response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.BatchRunTestCases.' })

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema = z
  .object({
    covered: z
      .boolean()
      .meta({
        description:
          "Whether or not the intent is covered by at least one of the agent's test cases.",
      })
      .exactOptional(),
    intent: z.string().meta({ description: 'The intent full resource name' }).exactOptional(),
  })
  .meta({ description: "The agent's intent." })

export type GoogleCloudDialogflowCxV3beta1IntentCoverageIntent = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentCoverageSchema = z
  .object({
    coverageScore: z
      .float32()
      .meta({ description: 'The percent of intents in the agent that are covered.' })
      .exactOptional(),
    intents: z
      .array(GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema)
      .meta({ description: 'The list of Intents present in the agent' })
      .exactOptional(),
  })
  .meta({
    description:
      "Intent coverage represents the percentage of all possible intents in the agent that are triggered in any of a parent's test cases.",
  })

export type GoogleCloudDialogflowCxV3beta1IntentCoverage = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human-readable name of the transition route group, unique within the flow. The display name can be no longer than 30 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the transition route group. TransitionRouteGroups.CreateTransitionRouteGroup populates the name automatically. Format: `projects//locations//agents//flows//transitionRouteGroups/`.',
      })
      .exactOptional(),
    transitionRoutes: z
      .array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema)
      .meta({ description: 'Transition routes associated with the TransitionRouteGroup.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An TransitionRouteGroup represents a group of `TransitionRoutes` to be used by a Page.',
  })

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroup = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema = z
  .object({
    covered: z
      .boolean()
      .meta({
        description:
          "Whether or not the transition route is covered by at least one of the agent's test cases.",
      })
      .exactOptional(),
    transitionRoute: GoogleCloudDialogflowCxV3beta1TransitionRouteSchema.meta({
      description: 'Intent route or condition route.',
    }).exactOptional(),
  })
  .meta({ description: 'A transition coverage in a transition route group.' })

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransition = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema = z
  .object({
    coverageScore: z
      .float32()
      .meta({
        description:
          'The percent of transition routes in the transition route group that are covered.',
      })
      .exactOptional(),
    routeGroup: GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema.meta({
      description: 'Transition route group metadata. Only name and displayName will be set.',
    }).exactOptional(),
    transitions: z
      .array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema)
      .meta({
        description: 'The list of transition routes and coverage in the transition route group.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Coverage result message for one transition route group.' })

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverage = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema = z
  .object({
    coverageScore: z
      .float32()
      .meta({
        description:
          'The percent of transition routes in all the transition route groups that are covered.',
      })
      .exactOptional(),
    coverages: z
      .array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema)
      .meta({ description: 'Transition route group coverages.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Transition route group coverage represents the percentage of all possible transition routes present within any of a parent's test cases. The results are grouped by the transition route group.",
  })

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverage = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1NluSettingsSchema = z
  .object({
    classificationThreshold: z
      .float32()
      .meta({
        description:
          'To filter out false positive results and still get variety in matched natural language inputs for your agent, you can tune the machine learning classification threshold. If the returned score value is less than the threshold value, then a no-match event will be triggered. The score values range from 0.0 (completely uncertain) to 1.0 (completely certain). If set to 0.0, the default of 0.3 is used.',
      })
      .exactOptional(),
    modelTrainingMode: z
      .enum([
        'MODEL_TRAINING_MODE_UNSPECIFIED',
        'MODEL_TRAINING_MODE_AUTOMATIC',
        'MODEL_TRAINING_MODE_MANUAL',
      ])
      .meta({ description: 'Indicates NLU model training mode.' })
      .exactOptional(),
    modelType: z
      .enum(['MODEL_TYPE_UNSPECIFIED', 'MODEL_TYPE_STANDARD', 'MODEL_TYPE_ADVANCED'])
      .meta({ description: 'Indicates the type of NLU model.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings related to NLU.' })

export type GoogleCloudDialogflowCxV3beta1NluSettings = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1NluSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1FlowSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'The description of the flow. The maximum length is 500 characters. If exceeded, the request is rejected.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The human-readable name of the flow.' })
      .exactOptional(),
    eventHandlers: z
      .array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema)
      .meta({
        description:
          "A flow's event handlers serve two purposes: * They are responsible for handling events (e.g. no match, webhook errors) in the flow. * They are inherited by every page's event handlers, which can be used to handle common events regardless of the current page. Event handlers defined in the page have higher priority than those defined in the flow. Unlike transition_routes, these handlers are evaluated on a first-match basis. The first one that matches the event get executed, with the rest being ignored.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the flow. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
    nluSettings: GoogleCloudDialogflowCxV3beta1NluSettingsSchema.meta({
      description: 'NLU related settings of the flow.',
    }).exactOptional(),
    transitionRouteGroups: z
      .array(z.string())
      .meta({
        description:
          "A flow's transition route group serve two purposes: * They are responsible for matching the user's first utterances in the flow. * They are inherited by every page's transition route groups. Transition route groups defined in the page have higher priority than those defined in the flow. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      })
      .exactOptional(),
    transitionRoutes: z
      .array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema)
      .meta({
        description:
          'A flow\'s transition routes serve two purposes: * They are responsible for matching the user\'s first utterances in the flow. * They are inherited by every page\'s transition routes and can support use cases such as the user saying "help" or "can I talk to a human?", which can be handled in a common way regardless of the current page. Transition routes defined in the page have higher priority than those defined in the flow. TransitionRoutes are evalauted in the following order: * TransitionRoutes with intent specified. * TransitionRoutes with only condition specified. TransitionRoutes with intent specified are inherited by pages in the flow.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Flows represents the conversation flows when you build your chatbot agent. A flow consists of many pages connected by the transition routes. Conversations always start with the built-in Start Flow (with an all-0 ID). Transition routes can direct the conversation session from the current flow (parent flow) to another flow (sub flow). When the sub flow is finished, Dialogflow will bring the session back to the parent flow, where the sub flow is started. Usually, when a transition route is followed by a matched intent, the intent will be "consumed". This means the intent won\'t activate more transition routes. However, when the followed transition route moves the conversation session into a different flow, the matched intent can be carried over and to be consumed in the target flow.',
  })

export type GoogleCloudDialogflowCxV3beta1Flow = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FlowSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema = z
  .object({
    flow: GoogleCloudDialogflowCxV3beta1FlowSchema.meta({
      description:
        'Indicates a transition to a Flow. Only some fields such as name and displayname will be set.',
    }).exactOptional(),
    page: GoogleCloudDialogflowCxV3beta1PageSchema.meta({
      description:
        'Indicates a transition to a Page. Only some fields such as name and displayname will be set.',
    }).exactOptional(),
  })
  .meta({ description: 'The source or target of a transition.' })

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNode = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema = z
  .object({
    covered: z
      .boolean()
      .meta({
        description:
          "Whether or not the transition is covered by at least one of the agent's test cases.",
      })
      .exactOptional(),
    eventHandler: GoogleCloudDialogflowCxV3beta1EventHandlerSchema.meta({
      description: 'Event handler.',
    }).exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of a transition in the transition list. Starting from 0.' })
      .exactOptional(),
    source: GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema.meta({
      description: 'The start node of a transition.',
    }).exactOptional(),
    target: GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema.meta({
      description: 'The end node of a transition.',
    }).exactOptional(),
    transitionRoute: GoogleCloudDialogflowCxV3beta1TransitionRouteSchema.meta({
      description: 'Intent route or condition route.',
    }).exactOptional(),
  })
  .meta({ description: 'A transition in a page.' })

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransition = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema = z
  .object({
    coverageScore: z
      .float32()
      .meta({ description: 'The percent of transitions in the agent that are covered.' })
      .exactOptional(),
    transitions: z
      .array(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema)
      .meta({ description: 'The list of Transitions present in the agent.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Transition coverage represents the percentage of all possible page transitions (page-level transition routes and event handlers, excluding transition route groups) present within any of a parent's test cases.",
  })

export type GoogleCloudDialogflowCxV3beta1TransitionCoverage = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema = z
  .object({
    agent: z
      .string()
      .meta({
        description: 'The agent to calculate coverage for. Format: `projects//locations//agents/`.',
      })
      .exactOptional(),
    intentCoverage: GoogleCloudDialogflowCxV3beta1IntentCoverageSchema.meta({
      description: 'Intent coverage.',
    }).exactOptional(),
    routeGroupCoverage: GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema.meta({
      description: 'Transition route group coverage.',
    }).exactOptional(),
    transitionCoverage: GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema.meta({
      description: 'Transition (excluding transition route groups) coverage.',
    }).exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.CalculateCoverage.' })

export type GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ChangelogSchema = z
  .object({
    action: z.string().meta({ description: 'The action of the change.' }).exactOptional(),
    createTime: z.string().meta({ description: 'The timestamp of the change.' }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The affected resource display name of the change.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the changelog. Format: `projects//locations//agents//changelogs/`.',
      })
      .exactOptional(),
    resource: z
      .string()
      .meta({ description: 'The affected resource name of the change.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The affected resource type.' }).exactOptional(),
    userEmail: z
      .string()
      .meta({ description: 'Email address of the authenticated user.' })
      .exactOptional(),
  })
  .meta({ description: 'Changelogs represents a change made to a given agent.' })

export type GoogleCloudDialogflowCxV3beta1Changelog = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ChangelogSchema
>

export const GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          "The language to compare the flow versions for. If not specified, the agent's default language is used. [Many languages](https://cloud.google.com/dialogflow/docs/reference/language) are supported. Note: languages must be enabled in the agent before they can be used.",
      })
      .exactOptional(),
    targetVersion: z
      .string()
      .meta({
        description:
          'Required. Name of the target flow version to compare with the base version. Use version ID `0` to indicate the draft version of the specified flow. Format: `projects//locations//agents//flows//versions/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Versions.CompareVersions.' })

export type GoogleCloudDialogflowCxV3beta1CompareVersionsRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema = z
  .object({
    baseVersionContentJson: z
      .string()
      .meta({ description: 'JSON representation of the base version content.' })
      .exactOptional(),
    compareTime: z
      .string()
      .meta({ description: 'The timestamp when the two version compares.' })
      .exactOptional(),
    targetVersionContentJson: z
      .string()
      .meta({ description: 'JSON representation of the target version content.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Versions.CompareVersions.' })

export type GoogleCloudDialogflowCxV3beta1CompareVersionsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
      })
      .exactOptional(),
    result: z
      .enum(['AGGREGATED_TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED'])
      .meta({
        description:
          'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
      })
      .exactOptional(),
    runTime: z
      .string()
      .meta({ description: 'Time when the continuous testing run starts.' })
      .exactOptional(),
    testCaseResults: z
      .array(z.string())
      .meta({
        description: 'A list of individual test case results names in this continuous test run.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a result from running a test case in an agent environment.' })

export type GoogleCloudDialogflowCxV3beta1ContinuousTestResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema
>

export const GoogleCloudDialogflowCxV3beta1TurnSignalsSchema = z
  .object({
    agentEscalated: z
      .boolean()
      .meta({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' })
      .exactOptional(),
    dtmfUsed: z
      .boolean()
      .meta({ description: 'Whether user was using DTMF input.' })
      .exactOptional(),
    failureReasons: z
      .array(z.enum(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK']))
      .meta({ description: 'Failure reasons of the turn.' })
      .exactOptional(),
    noMatch: z.boolean().meta({ description: 'Whether NLU predicted NO_MATCH.' }).exactOptional(),
    noUserInput: z
      .boolean()
      .meta({ description: 'Whether user provided no input.' })
      .exactOptional(),
    reachedEndPage: z
      .boolean()
      .meta({ description: 'Whether turn resulted in End Session page.' })
      .exactOptional(),
    userEscalated: z
      .boolean()
      .meta({ description: 'Whether user was specifically asking for a live agent.' })
      .exactOptional(),
    webhookStatuses: z
      .array(z.string())
      .meta({ description: 'Human-readable statuses of the webhooks triggered during this turn.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  })

export type GoogleCloudDialogflowCxV3beta1TurnSignals = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TurnSignalsSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema = z
  .object({
    turnSignals: GoogleCloudDialogflowCxV3beta1TurnSignalsSchema.meta({
      description: 'Required. Turn signals for the current turn.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  })

export type GoogleCloudDialogflowCxV3beta1ConversationSignals = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema
>

export const GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema = z
  .object({
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'])
      .meta({
        description: 'Required. Output only. The current state of this operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for CreateDocument operation.' })

export type GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema = z
  .object({
    version: z
      .string()
      .meta({
        description:
          'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata associated with the long running operation for Versions.CreateVersion.',
  })

export type GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for DeleteDocument operation.' })

export type GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema = z
  .object({
    testErrors: z
      .array(GoogleCloudDialogflowCxV3beta1TestErrorSchema)
      .meta({ description: 'Errors of running deployment tests.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata returned for the Environments.DeployFlow long running operation.',
  })

export type GoogleCloudDialogflowCxV3beta1DeployFlowMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema = z
  .object({
    flowVersion: z
      .string()
      .meta({
        description:
          'Required. The flow version to deploy. Format: `projects//locations//agents// flows//versions/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Environments.DeployFlow.' })

export type GoogleCloudDialogflowCxV3beta1DeployFlowRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema = z
  .object({
    enableContinuousRun: z
      .boolean()
      .meta({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
      })
      .exactOptional(),
    enablePredeploymentRun: z
      .boolean()
      .meta({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
      })
      .exactOptional(),
    testCases: z
      .array(z.string())
      .meta({
        description:
          'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for continuous tests.' })

export type GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema = z
  .object({
    version: z
      .string()
      .meta({ description: 'Required. Format: projects//locations//agents//flows//versions/.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the version.' })

export type GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema = z
  .object({
    allowedCaCerts: z
      .array(z.string())
      .meta({
        description:
          'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The password for HTTP Basic authentication.' })
      .exactOptional(),
    requestHeaders: z
      .record(z.string(), z.string())
      .meta({ description: 'The HTTP request headers to send together with webhook requests.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The webhook URI for receiving POST requests. It must use https protocol.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The user name for HTTP Basic authentication.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents configuration for a generic web service.' })

export type GoogleCloudDialogflowCxV3beta1WebhookGenericWebService = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema = z
  .object({
    genericWebService: GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema.meta({
      description: 'Generic Service configuration of this webhook.',
    }).exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
  })

export type GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Indicates whether the webhook is disabled.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the webhook, unique within the agent.',
      })
      .exactOptional(),
    genericWebService: GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema.meta({
      description: 'Configuration for a generic web service.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
      })
      .exactOptional(),
    serviceDirectory: GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema.meta({
      description:
        'Configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
    }).exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
  })

export type GoogleCloudDialogflowCxV3beta1Webhook = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema = z
  .object({
    webhookOverrides: z
      .array(GoogleCloudDialogflowCxV3beta1WebhookSchema)
      .meta({
        description:
          'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for webhooks.' })

export type GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the environment. Format: `projects//locations//agents//environments/`.',
      })
      .exactOptional(),
    testCasesConfig: GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema.meta({
      description: 'The test cases config for continuous tests of this environment.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Update time of this environment.', readOnly: true })
      .exactOptional(),
    versionConfigs: z
      .array(GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema)
      .meta({
        description:
          'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
      })
      .exactOptional(),
    webhookConfig: GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema.meta({
      description: 'The webhook configuration for this environment.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
  })

export type GoogleCloudDialogflowCxV3beta1Environment = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema = z
  .object({
    deployment: z
      .string()
      .meta({
        description:
          'The name of the flow version deployment. Format: `projects//locations//agents// environments//deployments/`.',
      })
      .exactOptional(),
    environment: GoogleCloudDialogflowCxV3beta1EnvironmentSchema.meta({
      description: 'The updated environment where the flow is deployed.',
    }).exactOptional(),
  })
  .meta({ description: 'The response message for Environments.DeployFlow.' })

export type GoogleCloudDialogflowCxV3beta1DeployFlowResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1DeploymentResultSchema = z
  .object({
    deploymentTestResults: z
      .array(z.string())
      .meta({
        description:
          'Results of test cases running before the deployment. Format: `projects//locations//agents//testCases//results/`.',
      })
      .exactOptional(),
    experiment: z
      .string()
      .meta({
        description:
          'The name of the experiment triggered by this deployment. Format: projects//locations//agents//environments//experiments/.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Result of the deployment.' })

export type GoogleCloudDialogflowCxV3beta1DeploymentResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DeploymentResultSchema
>

export const GoogleCloudDialogflowCxV3beta1DeploymentSchema = z
  .object({
    endTime: z.string().meta({ description: 'End time of this deployment.' }).exactOptional(),
    flowVersion: z
      .string()
      .meta({
        description:
          'The name of the flow version for this deployment. Format: projects//locations//agents//flows//versions/.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the deployment. Format: projects//locations//agents//environments//deployments/.',
      })
      .exactOptional(),
    result: GoogleCloudDialogflowCxV3beta1DeploymentResultSchema.meta({
      description: 'Result of the deployment.',
    }).exactOptional(),
    startTime: z.string().meta({ description: 'Start time of this deployment.' }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'The current state of the deployment.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a deployment in an environment. A deployment happens when a flow version configured to be active in the environment. You can configure running pre-deployment steps, e.g. running validation test cases, experiment auto-rollout, etc.',
  })

export type GoogleCloudDialogflowCxV3beta1Deployment = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DeploymentSchema
>

export const GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema = z
  .object({
    audioEncoding: z
      .enum([
        'OUTPUT_AUDIO_ENCODING_UNSPECIFIED',
        'OUTPUT_AUDIO_ENCODING_LINEAR_16',
        'OUTPUT_AUDIO_ENCODING_MP3',
        'OUTPUT_AUDIO_ENCODING_MP3_64_KBPS',
        'OUTPUT_AUDIO_ENCODING_OGG_OPUS',
        'OUTPUT_AUDIO_ENCODING_MULAW',
      ])
      .meta({ description: 'Required. Audio encoding of the synthesized audio content.' })
      .exactOptional(),
    sampleRateHertz: z
      .int32()
      .meta({
        description:
          "Optional. The synthesis sample rate (in hertz) for this audio. If not provided, then the synthesizer will use the default sample rate based on the audio encoding. If this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality).",
      })
      .exactOptional(),
    synthesizeSpeechConfig: GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema.meta({
      description: 'Optional. Configuration of how speech should be synthesized.',
    }).exactOptional(),
  })
  .meta({
    description: 'Instructs the speech synthesizer how to generate the output audio content.',
  })

export type GoogleCloudDialogflowCxV3beta1OutputAudioConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema
>

export const GoogleTypeLatLngSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  })

export type GoogleTypeLatLng = z.infer<typeof GoogleTypeLatLngSchema>

export const GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema = z
  .object({
    synonyms: z
      .array(z.string())
      .meta({
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A canonical value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      })
      .exactOptional(),
  })
  .meta({ description: 'An **entity entry** for an associated entity type.' })

export type GoogleCloudDialogflowCxV3beta1EntityTypeEntity = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema
>

export const GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema = z
  .object({
    entities: z
      .array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema)
      .meta({
        description:
          'Required. The collection of entities to override or supplement the custom entity type.',
      })
      .exactOptional(),
    entityOverrideMode: z
      .enum([
        'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
        'ENTITY_OVERRIDE_MODE_OVERRIDE',
        'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
      ])
      .meta({
        description:
          'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The unique identifier of the session entity type. Format: `projects//locations//agents//sessions//entityTypes/` or `projects//locations//agents//environments//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Session entity types are referred to as **User** entity types and are entities that are built for an individual user such as favorites, preferences, playlists, and so on. You can redefine a session entity type at the session level to extend or replace a custom entity type at the user session level (we refer to the entity types defined at the agent level as "custom entity types"). Note: session entity types apply to all queries, regardless of the language. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
  })

export type GoogleCloudDialogflowCxV3beta1SessionEntityType = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryParametersSchema = z
  .object({
    analyzeQueryTextSentiment: z
      .boolean()
      .meta({
        description:
          'Configures whether sentiment analysis should be performed. If not provided, sentiment analysis is not performed.',
      })
      .exactOptional(),
    channel: z
      .string()
      .meta({
        description:
          'The channel which this query is for. If specified, only the ResponseMessage associated with the channel will be returned. If no ResponseMessage is associated with the channel, it falls back to the ResponseMessage with unspecified channel. If unspecified, the ResponseMessage with unspecified channel will be returned.',
      })
      .exactOptional(),
    currentPage: z
      .string()
      .meta({
        description:
          'The unique identifier of the page to override the current page in the session. Format: `projects//locations//agents//flows//pages/`. If `current_page` is specified, the previous state of the session will be ignored by Dialogflow, including the previous page and the previous session parameters. In most cases, current_page and parameters should be configured together to direct a session to a specific state.',
      })
      .exactOptional(),
    disableWebhook: z
      .boolean()
      .meta({ description: 'Whether to disable webhook calls for this request.' })
      .exactOptional(),
    flowVersions: z
      .array(z.string())
      .meta({
        description:
          'A list of flow versions to override for the request. Format: `projects//locations//agents//flows//versions/`. If version 1 of flow X is included in this list, the traffic of flow X will go through version 1 regardless of the version configuration in the environment. Each flow can have at most one version specified in this list.',
      })
      .exactOptional(),
    geoLocation: GoogleTypeLatLngSchema.meta({
      description: 'The geo location of this conversational query.',
    }).exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "Additional parameters to be put into session parameters. To remove a parameter from the session, clients should explicitly set the parameter value to null. You can reference the session parameters in the agent with the following format: $session.params.parameter-id. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      })
      .exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'This field can be used to pass custom data into the webhook associated with the agent. Arbitrary JSON objects are supported. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: ``` { "telephony": { "caller_id": "+18558363987" } } ```',
      })
      .exactOptional(),
    sessionEntityTypes: z
      .array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema)
      .meta({
        description:
          'Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session of this query.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'The time zone of this conversational query from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris. If not provided, the time zone specified in the agent is used.',
      })
      .exactOptional(),
    webhookHeaders: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This field can be used to pass HTTP headers for a webhook call. These headers will be sent to webhook along with the headers that have been configured through Dialogflow web console. The headers defined within this field will overwrite the headers configured through Dialogflow console if there is a conflict. Header names are case-insensitive. Google\'s specified headers are not allowed. Including: "Host", "Content-Length", "Connection", "From", "User-Agent", "Accept-Encoding", "If-Modified-Since", "If-None-Match", "X-Forwarded-For", etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the parameters of a conversational query.' })

export type GoogleCloudDialogflowCxV3beta1QueryParameters = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1QueryParametersSchema
>

export const GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema = z
  .object({
    outputAudioConfig: GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.meta({
      description: 'Instructs the speech synthesizer how to generate the output audio.',
    }).exactOptional(),
    queryInput: GoogleCloudDialogflowCxV3beta1QueryInputSchema.meta({
      description: 'Required. The input specification.',
    }).exactOptional(),
    queryParams: GoogleCloudDialogflowCxV3beta1QueryParametersSchema.meta({
      description: 'The parameters of this query.',
    }).exactOptional(),
  })
  .meta({ description: "The request to detect user's intent." })

export type GoogleCloudDialogflowCxV3beta1DetectIntentRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'The confidence of this match. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation.',
      })
      .exactOptional(),
    event: z
      .string()
      .meta({
        description:
          'The event that matched the query. Filled for `EVENT`, `NO_MATCH` and `NO_INPUT` match types.',
      })
      .exactOptional(),
    intent: GoogleCloudDialogflowCxV3beta1IntentSchema.meta({
      description:
        'The Intent that matched the query. Some, not all fields are filled in this message, including but not limited to: `name` and `display_name`. Only filled for `INTENT` match type.',
    }).exactOptional(),
    matchType: z
      .enum([
        'MATCH_TYPE_UNSPECIFIED',
        'INTENT',
        'DIRECT_INTENT',
        'PARAMETER_FILLING',
        'NO_MATCH',
        'NO_INPUT',
        'EVENT',
      ])
      .meta({ description: 'Type of this Match.' })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "The collection of parameters extracted from the query. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      })
      .exactOptional(),
    resolvedInput: z
      .string()
      .meta({
        description:
          'Final text input which was matched during MatchIntent. This value can be different from original input sent in request because of spelling correction or other processing.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents one match result of MatchIntent.' })

export type GoogleCloudDialogflowCxV3beta1Match = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1MatchSchema
>

export const GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema = z
  .object({
    magnitude: z
      .float32()
      .meta({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral.",
  })

export type GoogleCloudDialogflowCxV3beta1SentimentAnalysisResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryResultSchema = z
  .object({
    currentPage: GoogleCloudDialogflowCxV3beta1PageSchema.meta({
      description:
        'The current Page. Some, not all fields are filled in this message, including but not limited to `name` and `display_name`.',
    }).exactOptional(),
    diagnosticInfo: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The free-form diagnostic info. For example, this field could contain webhook call latency. The fields of this data can change without notice, so you should not write code that depends on its structure. One of the fields is called "Alternative Matched Intents", which may aid with debugging. The following describes these intent results: - The list is empty if no intent was matched to end-user input. - Only intents that are referenced in the currently active flow are included. - The matched intent is included. - Other intents that could have matched end-user input, but did not match because they are referenced by intent routes that are out of [scope](https://cloud.google.com/dialogflow/cx/docs/concept/handler#scope), are included. - Other intents referenced by intent routes in scope that matched end-user input, but had a lower confidence score.',
      })
      .exactOptional(),
    dtmf: GoogleCloudDialogflowCxV3beta1DtmfInputSchema.meta({
      description:
        'If a DTMF was provided as input, this field will contain a copy of the DtmfInput.',
    }).exactOptional(),
    intent: GoogleCloudDialogflowCxV3beta1IntentSchema.meta({
      description:
        'The Intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name` and `display_name`. This field is deprecated, please use QueryResult.match instead.',
    }).exactOptional(),
    intentDetectionConfidence: z
      .float32()
      .meta({
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. This field is deprecated, please use QueryResult.match instead.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes.',
      })
      .exactOptional(),
    match: GoogleCloudDialogflowCxV3beta1MatchSchema.meta({
      description: 'Intent match result, could be an intent or an event.',
    }).exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "The collected session parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      })
      .exactOptional(),
    responseMessages: z
      .array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema)
      .meta({
        description:
          'The list of rich messages returned to the client. Responses vary from simple text messages to more sophisticated, structured payloads used to drive complex logic.',
      })
      .exactOptional(),
    sentimentAnalysisResult: GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema.meta({
      description:
        'The sentiment analyss result, which depends on `analyze_query_text_sentiment`, specified in the request.',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      })
      .exactOptional(),
    triggerEvent: z
      .string()
      .meta({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      })
      .exactOptional(),
    triggerIntent: z
      .string()
      .meta({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
    webhookPayloads: z
      .array(z.record(z.string(), z.any().meta({ description: 'Properties of the object.' })))
      .meta({
        description:
          "The list of webhook payload in WebhookResponse.payload, in the order of call sequence. If some webhook call fails or doesn't return any payload, an empty `Struct` would be used instead.",
      })
      .exactOptional(),
    webhookStatuses: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'The list of webhook call status in the order of call sequence.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a conversational query.' })

export type GoogleCloudDialogflowCxV3beta1QueryResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1QueryResultSchema
>

export const GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema = z
  .object({
    allowCancellation: z
      .boolean()
      .meta({
        description:
          'Indicates whether the partial response can be cancelled when a later response arrives. e.g. if the agent specified some music as partial response, it can be cancelled.',
      })
      .exactOptional(),
    outputAudio: z
      .string()
      .meta({
        description:
          'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
      })
      .exactOptional(),
    outputAudioConfig: GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.meta({
      description: 'The config used by the speech synthesizer to generate the output audio.',
    }).exactOptional(),
    queryResult: GoogleCloudDialogflowCxV3beta1QueryResultSchema.meta({
      description: 'The result of the conversational query.',
    }).exactOptional(),
    responseId: z
      .string()
      .meta({
        description:
          'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
      })
      .exactOptional(),
    responseType: z
      .enum(['RESPONSE_TYPE_UNSPECIFIED', 'PARTIAL', 'FINAL'])
      .meta({ description: 'Response type.' })
      .exactOptional(),
  })
  .meta({ description: 'The message returned from the DetectIntent method.' })

export type GoogleCloudDialogflowCxV3beta1DetectIntentResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema = z
  .object({
    value: z
      .string()
      .meta({ description: 'Required. The word or phrase to be excluded.' })
      .exactOptional(),
  })
  .meta({ description: 'An excluded entity phrase that should not be matched.' })

export type GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhrase = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema
>

export const GoogleCloudDialogflowCxV3beta1EntityTypeSchema = z
  .object({
    autoExpansionMode: z
      .enum(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT'])
      .meta({ description: 'Indicates whether the entity type can be automatically expanded.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human-readable name of the entity type, unique within the agent.',
      })
      .exactOptional(),
    enableFuzzyExtraction: z
      .boolean()
      .meta({ description: 'Enables fuzzy entity extraction during classification.' })
      .exactOptional(),
    entities: z
      .array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema)
      .meta({ description: 'The collection of entity entries associated with the entity type.' })
      .exactOptional(),
    excludedPhrases: z
      .array(GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema)
      .meta({
        description:
          "Collection of exceptional words and phrases that shouldn't be matched. For example, if you have a size entity type with entry `giant`(an adjective), you might consider adding `giants`(a noun) as an exclusion. If the kind of entity type is `KIND_MAP`, then the phrases specified by entities and excluded phrases should be mutually exclusive.",
      })
      .exactOptional(),
    kind: z
      .enum(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP'])
      .meta({ description: 'Required. Indicates the kind of entity type.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType. Format: `projects//locations//agents//entityTypes/`.',
      })
      .exactOptional(),
    redact: z
      .boolean()
      .meta({
        description:
          'Indicates whether parameters of the entity type should be redacted in log. If redaction is enabled, page parameters and intent parameters referring to the entity type will be replaced by parameter name during logging.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Entities are extracted from user input and represent parameters that are meaningful to your application. For example, a date range, a proper name such as a geographic location or landmark, and so on. Entities represent actionable data for your application. When you define an entity, you can also include synonyms that all map to that entity. For example, "soft drink", "soda", "pop", and so on. There are three types of entities: * **System** - entities that are defined by the Dialogflow API for common data types such as date, time, currency, and so on. A system entity is represented by the `EntityType` type. * **Custom** - entities that are defined by you that represent actionable data that is meaningful to your application. For example, you could define a `pizza.sauce` entity for red or white pizza sauce, a `pizza.cheese` entity for the different types of cheese on a pizza, a `pizza.topping` entity for different toppings, and so on. A custom entity is represented by the `EntityType` type. * **User** - entities that are built for an individual user such as favorites, preferences, playlists, and so on. A user entity is represented by the SessionEntityType type. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
  })

export type GoogleCloudDialogflowCxV3beta1EntityType = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema = z
  .object({
    isControlGroup: z
      .boolean()
      .meta({ description: 'Whether the variant is for the control group.' })
      .exactOptional(),
    trafficAllocation: z
      .float32()
      .meta({
        description:
          'Percentage of the traffic which should be routed to this version of flow. Traffic allocation for a single flow must sum up to 1.0.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The name of the flow version. Format: `projects//locations//agents//flows//versions/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single flow version with specified traffic allocation.' })

export type GoogleCloudDialogflowCxV3beta1VersionVariantsVariant = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionVariantsSchema = z
  .object({
    variants: z
      .array(GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema)
      .meta({ description: 'A list of flow version variants.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of flow version variants.' })

export type GoogleCloudDialogflowCxV3beta1VersionVariants = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema = z
  .object({
    condition: z
      .string()
      .meta({
        description:
          'The condition defines which subset of sessions are selected for this experiment. If not specified, all sessions are eligible. E.g. "query_input.language_code=en" See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      })
      .exactOptional(),
    versionVariants: GoogleCloudDialogflowCxV3beta1VersionVariantsSchema.meta({
      description: 'The flow versions as the variants of this experiment.',
    }).exactOptional(),
  })
  .meta({ description: 'Definition of the experiment.' })

export type GoogleCloudDialogflowCxV3beta1ExperimentDefinition = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema = z
  .object({
    confidenceLevel: z
      .number()
      .meta({
        description:
          'The confidence level used to construct the interval, i.e. there is X% chance that the true value is within this interval.',
      })
      .exactOptional(),
    lowerBound: z.number().meta({ description: 'Lower bound of the interval.' }).exactOptional(),
    ratio: z
      .number()
      .meta({
        description:
          "The percent change between an experiment metric's value and the value for its control.",
      })
      .exactOptional(),
    upperBound: z.number().meta({ description: 'Upper bound of the interval.' }).exactOptional(),
  })
  .meta({
    description:
      'A confidence interval is a range of possible values for the experiment objective you are trying to measure.',
  })

export type GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceInterval = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema = z
  .object({
    confidenceInterval: GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema.meta(
      {
        description:
          'The probability that the treatment is better than all other treatments in the experiment',
      },
    ).exactOptional(),
    count: z.number().meta({ description: 'Count value of a metric.' }).exactOptional(),
    countType: z
      .enum([
        'COUNT_TYPE_UNSPECIFIED',
        'TOTAL_NO_MATCH_COUNT',
        'TOTAL_TURN_COUNT',
        'AVERAGE_TURN_COUNT',
      ])
      .meta({
        description:
          'Count-based metric type. Only one of type or count_type is specified in each Metric.',
      })
      .exactOptional(),
    ratio: z.number().meta({ description: 'Ratio value of a metric.' }).exactOptional(),
    type: z
      .enum([
        'METRIC_UNSPECIFIED',
        'CONTAINED_SESSION_NO_CALLBACK_RATE',
        'LIVE_AGENT_HANDOFF_RATE',
        'CALLBACK_SESSION_RATE',
        'ABANDONED_SESSION_RATE',
        'SESSION_END_RATE',
      ])
      .meta({
        description:
          'Ratio-based metric type. Only one of type or count_type is specified in each Metric.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metric and corresponding confidence intervals.' })

export type GoogleCloudDialogflowCxV3beta1ExperimentResultMetric = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema = z
  .object({
    metrics: z
      .array(GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema)
      .meta({
        description: 'The metrics and corresponding confidence intervals in the inference result.',
      })
      .exactOptional(),
    sessionCount: z
      .int32()
      .meta({ description: 'Number of sessions that were allocated to this version.' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The name of the flow Version. Format: `projects//locations//agents//flows//versions/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Version variant and associated metrics.' })

export type GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetrics = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultSchema = z
  .object({
    lastUpdateTime: z
      .string()
      .meta({
        description:
          "The last time the experiment's stats data was updated. Will have default value if stats have never been computed for this experiment.",
      })
      .exactOptional(),
    versionMetrics: z
      .array(GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema)
      .meta({ description: 'Version variants and metrics.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The inference result which includes an objective metric to optimize and the confidence interval.',
  })

export type GoogleCloudDialogflowCxV3beta1ExperimentResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema = z
  .object({
    displayName: z.string().meta({ description: 'The name of the rollout step;' }).exactOptional(),
    minDuration: z
      .string()
      .meta({
        description:
          'The minimum time that this step should last. Should be longer than 1 hour. If not set, the default minimum duration for each step will be 1 hour.',
      })
      .exactOptional(),
    trafficPercent: z
      .int32()
      .meta({
        description:
          'The percentage of traffic allocated to the flow version of this rollout step. (0%, 100%].',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single rollout step with specified traffic allocation.' })

export type GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStep = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutConfigSchema = z
  .object({
    failureCondition: z
      .string()
      .meta({
        description:
          'The conditions that are used to evaluate the failure of a rollout step. If not specified, no rollout steps will fail. E.g. "containment_rate < 10% OR average_turn_count < 3". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      })
      .exactOptional(),
    rolloutCondition: z
      .string()
      .meta({
        description:
          'The conditions that are used to evaluate the success of a rollout step. If not specified, all rollout steps will proceed to the next one unless failure conditions are met. E.g. "containment_rate > 60% AND callback_rate < 20%". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      })
      .exactOptional(),
    rolloutSteps: z
      .array(GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema)
      .meta({
        description:
          'Steps to roll out a flow version. Steps should be sorted by percentage in ascending order.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for auto rollout.' })

export type GoogleCloudDialogflowCxV3beta1RolloutConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutStateSchema = z
  .object({
    startTime: z.string().meta({ description: 'Start time of the current step.' }).exactOptional(),
    step: z
      .string()
      .meta({ description: 'Display name of the current auto rollout step.' })
      .exactOptional(),
    stepIndex: z
      .int32()
      .meta({ description: 'Index of the current step in the auto rollout steps list.' })
      .exactOptional(),
  })
  .meta({ description: 'State of the auto-rollout process.' })

export type GoogleCloudDialogflowCxV3beta1RolloutState = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RolloutStateSchema
>

export const GoogleCloudDialogflowCxV3beta1VariantsHistorySchema = z
  .object({
    updateTime: z.string().meta({ description: 'Update time of the variants.' }).exactOptional(),
    versionVariants: GoogleCloudDialogflowCxV3beta1VersionVariantsSchema.meta({
      description: 'The flow versions as the variants.',
    }).exactOptional(),
  })
  .meta({ description: 'The history of variants update.' })

export type GoogleCloudDialogflowCxV3beta1VariantsHistory = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1VariantsHistorySchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Creation time of this experiment.' })
      .exactOptional(),
    definition: GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema.meta({
      description: 'The definition of the experiment.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The human-readable description of the experiment.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human-readable name of the experiment (unique in an environment). Limit of 64 characters.',
      })
      .exactOptional(),
    endTime: z.string().meta({ description: 'End time of this experiment.' }).exactOptional(),
    experimentLength: z
      .string()
      .meta({
        description:
          'Maximum number of days to run the experiment. If auto-rollout is not enabled, default value and maximum will be 30 days. If auto-rollout is enabled, default value and maximum will be 6 days.',
      })
      .exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({ description: 'Last update time of this experiment.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the experiment. Format: projects//locations//agents//environments//experiments/..',
      })
      .exactOptional(),
    result: GoogleCloudDialogflowCxV3beta1ExperimentResultSchema.meta({
      description: 'Inference result of the experiment.',
    }).exactOptional(),
    rolloutConfig: GoogleCloudDialogflowCxV3beta1RolloutConfigSchema.meta({
      description:
        'The configuration for auto rollout. If set, there should be exactly two variants in the experiment (control variant being the default version of the flow), the traffic allocation for the non-control variant will gradually increase to 100% when conditions are met, and eventually replace the control variant to become the default version of the flow.',
    }).exactOptional(),
    rolloutFailureReason: z
      .string()
      .meta({
        description:
          'The reason why rollout has failed. Should only be set when state is ROLLOUT_FAILED.',
      })
      .exactOptional(),
    rolloutState: GoogleCloudDialogflowCxV3beta1RolloutStateSchema.meta({
      description: 'State of the auto rollout process.',
    }).exactOptional(),
    startTime: z.string().meta({ description: 'Start time of this experiment.' }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'DRAFT', 'RUNNING', 'DONE', 'ROLLOUT_FAILED'])
      .meta({
        description:
          'The current state of the experiment. Transition triggered by Experiments.StartExperiment: DRAFT->RUNNING. Transition triggered by Experiments.CancelExperiment: DRAFT->DONE or RUNNING->DONE.',
      })
      .exactOptional(),
    variantsHistory: z
      .array(GoogleCloudDialogflowCxV3beta1VariantsHistorySchema)
      .meta({ description: 'The history of updates to the experiment variants.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an experiment in an environment.' })

export type GoogleCloudDialogflowCxV3beta1Experiment = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema = z
  .object({
    agentUri: z
      .string()
      .meta({
        description:
          "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the agent to. The format of this URI must be `gs:///`. If left unspecified, the serialized agent is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      })
      .exactOptional(),
    dataFormat: z
      .enum(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON_PACKAGE'])
      .meta({
        description:
          'Optional. The data format of the exported agent. If not specified, `BLOB` is assumed.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description:
          'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowCxV3beta1ExportAgentRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema = z
  .object({
    agentContent: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for agent.' })
      .exactOptional(),
    agentUri: z
      .string()
      .meta({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowCxV3beta1ExportAgentResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema = z
  .object({
    flowUri: z
      .string()
      .meta({
        description:
          "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the flow to. The format of this URI must be `gs:///`. If left unspecified, the serialized flow is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      })
      .exactOptional(),
    includeReferencedFlows: z
      .boolean()
      .meta({ description: 'Optional. Whether to export flows referenced by the specified flow.' })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Flows.ExportFlow.' })

export type GoogleCloudDialogflowCxV3beta1ExportFlowRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema = z
  .object({
    flowContent: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for flow.' })
      .exactOptional(),
    flowUri: z
      .string()
      .meta({
        description:
          'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Flows.ExportFlow.' })

export type GoogleCloudDialogflowCxV3beta1ExportFlowResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
  })

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema = z
  .object({
    dataFormat: z
      .enum(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON'])
      .meta({
        description:
          'The data format of the exported test cases. If not specified, `BLOB` is assumed.',
      })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'The filter expression used to filter exported test cases, see [API Filtering](https://aip.dev/160). The expression is case insensitive and supports the following syntax: name = [OR name = ] ... For example: * "name = t1 OR name = t2" matches the test case with the exact resource name "t1" or "t2".',
      })
      .exactOptional(),
    gcsUri: z
      .string()
      .meta({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the test cases to. The format of this URI must be `gs:///`. If unspecified, the serialized test cases is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for TestCases.ExportTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for test cases.' })
      .exactOptional(),
    gcsUri: z
      .string()
      .meta({
        description:
          'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.ExportTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema = z
  .object({
    persistParameterChanges: z
      .boolean()
      .meta({ description: 'Persist session parameter changes from `query_params`.' })
      .exactOptional(),
    queryInput: GoogleCloudDialogflowCxV3beta1QueryInputSchema.meta({
      description: 'Required. The input specification.',
    }).exactOptional(),
    queryParams: GoogleCloudDialogflowCxV3beta1QueryParametersSchema.meta({
      description: 'The parameters of this query.',
    }).exactOptional(),
  })
  .meta({ description: 'Request of MatchIntent.' })

export type GoogleCloudDialogflowCxV3beta1MatchIntentRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema = z
  .object({
    match: GoogleCloudDialogflowCxV3beta1MatchSchema.meta({
      description: 'The matched intent/event to fulfill.',
    }).exactOptional(),
    matchIntentRequest: GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema.meta({
      description:
        'Must be same as the corresponding MatchIntent request, otherwise the behavior is undefined.',
    }).exactOptional(),
    outputAudioConfig: GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.meta({
      description: 'Instructs the speech synthesizer how to generate output audio.',
    }).exactOptional(),
  })
  .meta({ description: 'Request of FulfillIntent' })

export type GoogleCloudDialogflowCxV3beta1FulfillIntentRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema = z
  .object({
    outputAudio: z
      .string()
      .meta({
        description:
          'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
      })
      .exactOptional(),
    outputAudioConfig: GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.meta({
      description: 'The config used by the speech synthesizer to generate the output audio.',
    }).exactOptional(),
    queryResult: GoogleCloudDialogflowCxV3beta1QueryResultSchema.meta({
      description: 'The result of the conversational query.',
    }).exactOptional(),
    responseId: z
      .string()
      .meta({
        description:
          'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response of FulfillIntent' })

export type GoogleCloudDialogflowCxV3beta1FulfillIntentResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ImportDocuments operation.' })

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema = z
  .object({
    warnings: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'Includes details about skipped documents or any other warnings.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema = z
  .object({
    flowContent: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for flow.' })
      .exactOptional(),
    flowUri: z
      .string()
      .meta({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import flow from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      })
      .exactOptional(),
    importOption: z
      .enum(['IMPORT_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK'])
      .meta({ description: 'Flow import mode. If not specified, `KEEP` is assumed.' })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Flows.ImportFlow.' })

export type GoogleCloudDialogflowCxV3beta1ImportFlowRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema = z
  .object({
    flow: z
      .string()
      .meta({
        description:
          'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Flows.ImportFlow.' })

export type GoogleCloudDialogflowCxV3beta1ImportFlowResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1TestConfigSchema = z
  .object({
    flow: z
      .string()
      .meta({
        description:
          'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      })
      .exactOptional(),
    page: z
      .string()
      .meta({
        description:
          'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      })
      .exactOptional(),
    trackingParameters: z
      .array(z.string())
      .meta({ description: 'Session parameters to be compared when calculating differences.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents configurations for a test case.' })

export type GoogleCloudDialogflowCxV3beta1TestConfig = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TestConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseSchema = z
  .object({
    creationTime: z
      .string()
      .meta({ description: 'Output only. When the test was created.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
      })
      .exactOptional(),
    lastTestResult: GoogleCloudDialogflowCxV3beta1TestCaseResultSchema.meta({
      description: 'The latest test result.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Additional freeform notes about the test case. Limit of 400 characters.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
      })
      .exactOptional(),
    testCaseConversationTurns: z
      .array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema)
      .meta({
        description:
          'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
      })
      .exactOptional(),
    testConfig: GoogleCloudDialogflowCxV3beta1TestConfigSchema.meta({
      description: 'Config for the test case.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a test case.' })

export type GoogleCloudDialogflowCxV3beta1TestCase = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema = z
  .object({
    status: GoogleRpcStatusSchema.meta({
      description: 'The status associated with the test case.',
    }).exactOptional(),
    testCase: GoogleCloudDialogflowCxV3beta1TestCaseSchema.meta({
      description: 'The test case.',
    }).exactOptional(),
  })
  .meta({ description: 'Error info for importing a test.' })

export type GoogleCloudDialogflowCxV3beta1TestCaseError = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema = z
  .object({
    errors: z
      .array(GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema)
      .meta({ description: 'Errors for failed test cases.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata returned for the TestCases.ImportTestCases long running operation.',
  })

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for test cases.' })
      .exactOptional(),
    gcsUri: z
      .string()
      .meta({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import test cases from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for TestCases.ImportTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.ImportTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema = z
  .object({
    agents: z
      .array(GoogleCloudDialogflowCxV3beta1AgentSchema)
      .meta({
        description:
          'The list of agents. There will be a maximum number of items returned based on the page_size field in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Agents.ListAgents.' })

export type GoogleCloudDialogflowCxV3beta1ListAgentsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema = z
  .object({
    changelogs: z
      .array(GoogleCloudDialogflowCxV3beta1ChangelogSchema)
      .meta({
        description:
          'The list of changelogs. There will be a maximum number of items returned based on the page_size field in the request. The changelogs will be ordered by timestamp.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Changelogs.ListChangelogs.' })

export type GoogleCloudDialogflowCxV3beta1ListChangelogsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema = z
  .object({
    continuousTestResults: z
      .array(GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema)
      .meta({ description: 'The list of continuous test results.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Environments.ListTestCaseResults.' })

export type GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema = z
  .object({
    deployments: z
      .array(GoogleCloudDialogflowCxV3beta1DeploymentSchema)
      .meta({
        description:
          "The list of deployments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Deployments.ListDeployments.' })

export type GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema = z
  .object({
    entityTypes: z
      .array(GoogleCloudDialogflowCxV3beta1EntityTypeSchema)
      .meta({
        description:
          'The list of entity types. There will be a maximum number of items returned based on the page_size field in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for EntityTypes.ListEntityTypes.' })

export type GoogleCloudDialogflowCxV3beta1ListEntityTypesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema = z
  .object({
    environments: z
      .array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema)
      .meta({
        description:
          "The list of environments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Environments.ListEnvironments.' })

export type GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema = z
  .object({
    experiments: z
      .array(GoogleCloudDialogflowCxV3beta1ExperimentSchema)
      .meta({
        description:
          "The list of experiments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Experiments.ListExperiments.' })

export type GoogleCloudDialogflowCxV3beta1ListExperimentsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema = z
  .object({
    flows: z
      .array(GoogleCloudDialogflowCxV3beta1FlowSchema)
      .meta({
        description:
          'The list of flows. There will be a maximum number of items returned based on the page_size field in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Flows.ListFlows.' })

export type GoogleCloudDialogflowCxV3beta1ListFlowsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema = z
  .object({
    intents: z
      .array(GoogleCloudDialogflowCxV3beta1IntentSchema)
      .meta({
        description:
          'The list of intents. There will be a maximum number of items returned based on the page_size field in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Intents.ListIntents.' })

export type GoogleCloudDialogflowCxV3beta1ListIntentsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    pages: z
      .array(GoogleCloudDialogflowCxV3beta1PageSchema)
      .meta({
        description:
          'The list of pages. There will be a maximum number of items returned based on the page_size field in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Pages.ListPages.' })

export type GoogleCloudDialogflowCxV3beta1ListPagesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema = z
  .object({
    audioExportPattern: z
      .string()
      .meta({ description: 'Filename pattern for exported audio.' })
      .exactOptional(),
    audioFormat: z
      .enum(['AUDIO_FORMAT_UNSPECIFIED', 'MULAW', 'MP3', 'OGG'])
      .meta({
        description: 'File format for exported audio file. Currently only in telephony recordings.',
      })
      .exactOptional(),
    enableAudioRedaction: z
      .boolean()
      .meta({ description: 'Enable audio redaction if it is true.' })
      .exactOptional(),
    gcsBucket: z
      .string()
      .meta({
        description:
          'Cloud Storage bucket to export audio record to. Setting this field would grant the Storage Object Creator role to the Dialogflow Service Agent. API caller that tries to modify this field should have the permission of storage.buckets.setIamPolicy.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for exporting audio.' })

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettings = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema = z
  .object({
    enableInsightsExport: z
      .boolean()
      .meta({
        description:
          'If enabled, we will automatically exports conversations to Insights and Insights runs its analyzers.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for exporting conversations to [Insights](https://cloud.google.com/contact-center/insights/docs).',
  })

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettings = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema = z
  .object({
    audioExportSettings:
      GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema.meta({
        description:
          "Controls audio export settings for post-conversation analytics when ingesting audio to conversations via Participants.AnalyzeContent or Participants.StreamingAnalyzeContent. If retention_strategy is set to REMOVE_AFTER_CONVERSATION or audio_export_settings.gcs_bucket is empty, audio export is disabled. If audio export is enabled, audio is recorded and saved to audio_export_settings.gcs_bucket, subject to retention policy of audio_export_settings.gcs_bucket. This setting won't effect audio input for implicit sessions via Sessions.DetectIntent or Sessions.StreamingDetectIntent.",
      }).exactOptional(),
    deidentifyTemplate: z
      .string()
      .meta({
        description:
          "[DLP](https://cloud.google.com/dlp/docs) deidentify template name. Use this template to define de-identification configuration for the content. The `DLP De-identify Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, Dialogflow replaces sensitive info with `[redacted]` text. The template name will have one of the following formats: `projects//locations//deidentifyTemplates/` OR `organizations//locations//deidentifyTemplates/` Note: `deidentify_template` must be located in the same region as the `SecuritySettings`.",
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human-readable name of the security settings, unique within the location.',
      })
      .exactOptional(),
    insightsExportSettings:
      GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema.meta({
        description:
          'Controls conversation exporting settings to Insights after conversation is completed. If retention_strategy is set to REMOVE_AFTER_CONVERSATION, Insights export is disabled no matter what you configure here.',
      }).exactOptional(),
    inspectTemplate: z
      .string()
      .meta({
        description:
          "[DLP](https://cloud.google.com/dlp/docs) inspect template name. Use this template to define inspect base settings. The `DLP Inspect Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, we use the default DLP inspect config. The template name will have one of the following formats: `projects//locations//inspectTemplates/` OR `organizations//locations//inspectTemplates/` Note: `inspect_template` must be located in the same region as the `SecuritySettings`.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the settings. Required for the SecuritySettingsService.UpdateSecuritySettings method. SecuritySettingsService.CreateSecuritySettings populates the name automatically. Format: `projects//locations//securitySettings/`.',
      })
      .exactOptional(),
    purgeDataTypes: z
      .array(z.enum(['PURGE_DATA_TYPE_UNSPECIFIED', 'DIALOGFLOW_HISTORY']))
      .meta({
        description: 'List of types of data to remove when retention settings triggers purge.',
      })
      .exactOptional(),
    redactionScope: z
      .enum(['REDACTION_SCOPE_UNSPECIFIED', 'REDACT_DISK_STORAGE'])
      .meta({
        description:
          'Defines the data for which Dialogflow applies redaction. Dialogflow does not redact data that it does not have access to – for example, Cloud logging.',
      })
      .exactOptional(),
    redactionStrategy: z
      .enum(['REDACTION_STRATEGY_UNSPECIFIED', 'REDACT_WITH_SERVICE'])
      .meta({ description: 'Strategy that defines how we do redaction.' })
      .exactOptional(),
    retentionWindowDays: z
      .int32()
      .meta({
        description:
          "Retains data in interaction logging for the specified number of days. This does not apply to Cloud logging, which is owned by the user - not Dialogflow. User must set a value lower than Dialogflow's default 365d TTL (30 days for Agent Assist traffic), higher value will be ignored and use default. Setting a value higher than that has no effect. A missing value or setting to 0 also means we use default TTL.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the settings related to security issues, such as data redaction and data retention. It may take hours for updates on the settings to propagate to all the related components and take effect.',
  })

export type GoogleCloudDialogflowCxV3beta1SecuritySettings = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    securitySettings: z
      .array(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema)
      .meta({ description: 'The list of security settings.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for SecuritySettings.ListSecuritySettings.' })

export type GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    sessionEntityTypes: z
      .array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema)
      .meta({
        description:
          'The list of session entity types. There will be a maximum number of items returned based on the page_size field in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for SessionEntityTypes.ListSessionEntityTypes.' })

export type GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    testCaseResults: z
      .array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema)
      .meta({ description: 'The list of test case results.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.ListTestCaseResults.' })

export type GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    testCases: z
      .array(GoogleCloudDialogflowCxV3beta1TestCaseSchema)
      .meta({
        description:
          'The list of test cases. There will be a maximum number of items returned based on the page_size field in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.ListTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ListTestCasesResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    transitionRouteGroups: z
      .array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema)
      .meta({
        description:
          "The list of transition route groups. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'The response message for TransitionRouteGroups.ListTransitionRouteGroups.',
  })

export type GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Create time of the version.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the version. The maximum length is 500 characters. If exceeded, the request is rejected.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The human-readable name of the version. Limit of 64 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Format: projects//locations//agents//flows//versions/. Version ID is a self-increasing number generated by Dialogflow upon version creation.',
      })
      .exactOptional(),
    nluSettings: GoogleCloudDialogflowCxV3beta1NluSettingsSchema.meta({
      description: 'Output only. The NLU settings of the flow at version creation.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED'])
      .meta({
        description:
          'Output only. The state of this version. This field is read-only and cannot be set by create and update methods.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a version of a flow.' })

export type GoogleCloudDialogflowCxV3beta1Version = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1VersionSchema
>

export const GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    versions: z
      .array(GoogleCloudDialogflowCxV3beta1VersionSchema)
      .meta({
        description:
          "A list of versions. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Versions.ListVersions.' })

export type GoogleCloudDialogflowCxV3beta1ListVersionsResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    webhooks: z
      .array(GoogleCloudDialogflowCxV3beta1WebhookSchema)
      .meta({
        description:
          'The list of webhooks. There will be a maximum number of items returned based on the page_size field in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Webhooks.ListWebhooks.' })

export type GoogleCloudDialogflowCxV3beta1ListWebhooksResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema = z
  .object({
    allowOverrideAgentResources: z
      .boolean()
      .meta({
        description:
          "This field is used to prevent accidental overwrite of other agent resources, which can potentially impact other flow's behavior. If `allow_override_agent_resources` is false, conflicted agent-level resources will not be overridden (i.e. intents, entities, webhooks).",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Versions.LoadVersion.' })

export type GoogleCloudDialogflowCxV3beta1LoadVersionRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema = z
  .object({
    environments: z
      .array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema)
      .meta({
        description:
          'Represents a list of snapshots for an environment. Time of the snapshots is stored in `update_time`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Environments.LookupEnvironmentHistory.' })

export type GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema = z
  .object({
    currentPage: GoogleCloudDialogflowCxV3beta1PageSchema.meta({
      description:
        'The current Page. Some, not all fields are filled in this message, including but not limited to `name` and `display_name`.',
    }).exactOptional(),
    matches: z
      .array(GoogleCloudDialogflowCxV3beta1MatchSchema)
      .meta({
        description:
          'Match results, if more than one, ordered descendingly by the confidence we have that the particular intent matches the query.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      })
      .exactOptional(),
    triggerEvent: z
      .string()
      .meta({
        description:
          'If an event was provided as input, this field will contain a copy of the event name.',
      })
      .exactOptional(),
    triggerIntent: z
      .string()
      .meta({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response of MatchIntent.' })

export type GoogleCloudDialogflowCxV3beta1MatchIntentResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
      })
      .exactOptional(),
    justCollected: z
      .boolean()
      .meta({
        description:
          'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description:
          'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      })
      .exactOptional(),
    state: z
      .enum(['PARAMETER_STATE_UNSPECIFIED', 'EMPTY', 'INVALID', 'FILLED'])
      .meta({
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
      })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents parameter information.' })

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema = z
  .object({
    parameterInfo: z
      .array(GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema)
      .meta({
        description:
          'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents form information.' })

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoSchema = z
  .object({
    currentPage: z
      .string()
      .meta({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
      })
      .exactOptional(),
    formInfo: GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema.meta({
      description:
        'Optional for both WebhookRequest and WebhookResponse. Information about the form.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents page information communicated to and from the webhook.' })

export type GoogleCloudDialogflowCxV3beta1PageInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ReloadDocument operation.' })

export type GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema = z
  .object({
    agentContent: z
      .string()
      .meta({ description: 'Uncompressed raw byte content for agent.' })
      .exactOptional(),
    agentUri: z
      .string()
      .meta({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to restore agent from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      })
      .exactOptional(),
    restoreOption: z
      .enum(['RESTORE_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK'])
      .meta({ description: 'Agent restore mode. If not specified, `KEEP` is assumed.' })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Agents.RestoreAgent.' })

export type GoogleCloudDialogflowCxV3beta1RestoreAgentRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema = z
  .object({
    errors: z
      .array(GoogleCloudDialogflowCxV3beta1TestErrorSchema)
      .meta({ description: 'The test errors.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata returned for the Environments.RunContinuousTest long running operation.',
  })

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Environments.RunContinuousTest.' })

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema = z
  .object({
    continuousTestResult: GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema.meta({
      description: 'The result for a continuous test run.',
    }).exactOptional(),
  })
  .meta({ description: 'The response message for Environments.RunContinuousTest.' })

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
  })

export type GoogleCloudDialogflowCxV3beta1RunTestCaseMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema = z
  .object({
    environment: z
      .string()
      .meta({
        description:
          'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for TestCases.RunTestCase.' })

export type GoogleCloudDialogflowCxV3beta1RunTestCaseRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema = z
  .object({
    result: GoogleCloudDialogflowCxV3beta1TestCaseResultSchema.meta({
      description: 'The result.',
    }).exactOptional(),
  })
  .meta({ description: 'The response message for TestCases.RunTestCase.' })

export type GoogleCloudDialogflowCxV3beta1RunTestCaseResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1SessionInfoSchema = z
  .object({
    parameters: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
      })
      .exactOptional(),
    session: z
      .string()
      .meta({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents session information communicated to and from the webhook.' })

export type GoogleCloudDialogflowCxV3beta1SessionInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1SessionInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Experiments.StartExperiment.' })

export type GoogleCloudDialogflowCxV3beta1StartExperimentRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Experiments.StopExperiment.' })

export type GoogleCloudDialogflowCxV3beta1StopExperimentRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Flows.TrainFlow.' })

export type GoogleCloudDialogflowCxV3beta1TrainFlowRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for UpdateDocument operation.' })

export type GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({ description: "If not specified, the agent's default language is used." })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Agents.ValidateAgent.' })

export type GoogleCloudDialogflowCxV3beta1ValidateAgentRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({ description: "If not specified, the agent's default language is used." })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Flows.ValidateFlow.' })

export type GoogleCloudDialogflowCxV3beta1ValidateFlowRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema = z
  .object({
    tag: z
      .string()
      .meta({
        description:
          'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents fulfillment information communicated to the webhook.' })

export type GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema = z
  .object({
    originalValue: z
      .string()
      .meta({ description: 'Always present. Original text value extracted from user utterance.' })
      .exactOptional(),
    resolvedValue: z
      .any()
      .meta({
        description:
          'Always present. Structured value for the parameter extracted from user utterance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a value for an intent parameter.' })

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValue = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Always present. The display name of the last matched intent.' })
      .exactOptional(),
    lastMatchedIntent: z
      .string()
      .meta({
        description:
          'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
    parameters: z
      .record(
        z.string(),
        GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema,
      )
      .meta({
        description:
          "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents intent information communicated to the webhook.' })

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfo = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema = z
  .object({
    magnitude: z
      .float32()
      .meta({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of sentiment analysis.' })

export type GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResult = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSchema = z
  .object({
    detectIntentResponseId: z
      .string()
      .meta({
        description:
          'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
      })
      .exactOptional(),
    dtmfDigits: z
      .string()
      .meta({
        description: 'If DTMF was provided as input, this field will contain the DTMF digits.',
      })
      .exactOptional(),
    fulfillmentInfo: GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema.meta({
      description:
        'Always present. Information about the fulfillment that triggered this webhook call.',
    }).exactOptional(),
    intentInfo: GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema.meta({
      description: 'Information about the last matched intent.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'The language code specified in the original request.' })
      .exactOptional(),
    messages: z
      .array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema)
      .meta({
        description:
          'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
      })
      .exactOptional(),
    pageInfo: GoogleCloudDialogflowCxV3beta1PageInfoSchema.meta({
      description: 'Information about page status.',
    }).exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Custom data set in QueryParameters.payload.' })
      .exactOptional(),
    sentimentAnalysisResult:
      GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema.meta({
        description:
          'The sentiment analysis result of the current user request. The field is filled when sentiment analysis is configured to be enabled for the request.',
      }).exactOptional(),
    sessionInfo: GoogleCloudDialogflowCxV3beta1SessionInfoSchema.meta({
      description: 'Information about session status.',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      })
      .exactOptional(),
    triggerEvent: z
      .string()
      .meta({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      })
      .exactOptional(),
    triggerIntent: z
      .string()
      .meta({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
  })

export type GoogleCloudDialogflowCxV3beta1WebhookRequest = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema = z
  .object({
    mergeBehavior: z
      .enum(['MERGE_BEHAVIOR_UNSPECIFIED', 'APPEND', 'REPLACE'])
      .meta({ description: 'Merge behavior for `messages`.' })
      .exactOptional(),
    messages: z
      .array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema)
      .meta({ description: 'The list of rich message responses to present to the user.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a fulfillment response to the user.' })

export type GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookResponseSchema = z
  .object({
    fulfillmentResponse:
      GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema.meta({
        description:
          'The fulfillment response to send to the user. This field can be omitted by the webhook if it does not intend to send any response to the user.',
      }).exactOptional(),
    pageInfo: GoogleCloudDialogflowCxV3beta1PageInfoSchema.meta({
      description:
        'Information about page status. This field can be omitted by the webhook if it does not intend to modify page status.',
    }).exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Value to append directly to QueryResult.webhook_payloads.' })
      .exactOptional(),
    sessionInfo: GoogleCloudDialogflowCxV3beta1SessionInfoSchema.meta({
      description:
        'Information about session status. This field can be omitted by the webhook if it does not intend to modify session status.',
    }).exactOptional(),
    targetFlow: z
      .string()
      .meta({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      })
      .exactOptional(),
    targetPage: z
      .string()
      .meta({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for a webhook call.' })

export type GoogleCloudDialogflowCxV3beta1WebhookResponse = z.infer<
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseSchema
>

export const GoogleCloudDialogflowV2AnnotatedMessagePartSchema = z
  .object({
    entityType: z
      .string()
      .meta({
        description:
          'The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
      })
      .exactOptional(),
    formattedValue: z
      .any()
      .meta({
        description:
          'The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'A part of a message possibly annotated with an entity.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
  })

export type GoogleCloudDialogflowV2AnnotatedMessagePart = z.infer<
  typeof GoogleCloudDialogflowV2AnnotatedMessagePartSchema
>

export const GoogleCloudDialogflowV2ArticleAnswerSchema = z
  .object({
    answerRecord: z
      .string()
      .meta({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          "Article match confidence. The system's confidence score that this article is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      })
      .exactOptional(),
    snippets: z.array(z.string()).meta({ description: 'Article snippets.' }).exactOptional(),
    title: z.string().meta({ description: 'The article title.' }).exactOptional(),
    uri: z.string().meta({ description: 'The article URI.' }).exactOptional(),
  })
  .meta({ description: 'Represents article answer.' })

export type GoogleCloudDialogflowV2ArticleAnswer = z.infer<
  typeof GoogleCloudDialogflowV2ArticleAnswerSchema
>

export const GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema = z
  .object({
    trainingModelType: z
      .enum(['MODEL_TYPE_UNSPECIFIED', 'SMART_REPLY_DUAL_ENCODER_MODEL', 'SMART_REPLY_BERT_MODEL'])
      .meta({
        description:
          'Optional. Type of the article suggestion model. If not provided, model_type is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for article suggestion models.' })

export type GoogleCloudDialogflowV2ArticleSuggestionModelMetadata = z.infer<
  typeof GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema
>

export const GoogleCloudDialogflowV2EntityTypeEntitySchema = z
  .object({
    synonyms: z
      .array(z.string())
      .meta({
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      })
      .exactOptional(),
  })
  .meta({ description: 'An **entity entry** for an associated entity type.' })

export type GoogleCloudDialogflowV2EntityTypeEntity = z.infer<
  typeof GoogleCloudDialogflowV2EntityTypeEntitySchema
>

export const GoogleCloudDialogflowV2EntityTypeSchema = z
  .object({
    autoExpansionMode: z
      .enum(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT'])
      .meta({
        description: 'Optional. Indicates whether the entity type can be automatically expanded.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The name of the entity type.' })
      .exactOptional(),
    enableFuzzyExtraction: z
      .boolean()
      .meta({ description: 'Optional. Enables fuzzy entity extraction during classification.' })
      .exactOptional(),
    entities: z
      .array(GoogleCloudDialogflowV2EntityTypeEntitySchema)
      .meta({
        description: 'Optional. The collection of entity entries associated with the entity type.',
      })
      .exactOptional(),
    kind: z
      .enum(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP'])
      .meta({ description: 'Required. Indicates the kind of entity type.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Format: `projects//agent/entityTypes/`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
  })

export type GoogleCloudDialogflowV2EntityType = z.infer<
  typeof GoogleCloudDialogflowV2EntityTypeSchema
>

export const GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema = z
  .object({
    entityTypes: z
      .array(GoogleCloudDialogflowV2EntityTypeSchema)
      .meta({ description: 'The collection of updated or created entity types.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for EntityTypes.BatchUpdateEntityTypes.' })

export type GoogleCloudDialogflowV2BatchUpdateEntityTypesResponse = z.infer<
  typeof GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema
>

export const GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema = z
  .object({
    followupIntentName: z
      .string()
      .meta({
        description:
          'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
      })
      .exactOptional(),
    parentFollowupIntentName: z
      .string()
      .meta({
        description:
          "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single followup intent in the chain.' })

export type GoogleCloudDialogflowV2IntentFollowupIntentInfo = z.infer<
  typeof GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema = z
  .object({
    uri: z
      .string()
      .meta({ description: 'Required. The HTTP or HTTPS scheme URI.' })
      .exactOptional(),
  })
  .meta({ description: 'Opens the given URI.' })

export type GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriAction = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema = z
  .object({
    openUriAction: GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema.meta({
      description: 'Required. Action to take when a user taps on the button.',
    }).exactOptional(),
    title: z.string().meta({ description: 'Required. The title of the button.' }).exactOptional(),
  })
  .meta({ description: 'The button object that appears at the bottom of a card.' })

export type GoogleCloudDialogflowV2IntentMessageBasicCardButton = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema
>

export const GoogleCloudDialogflowV2IntentMessageImageSchema = z
  .object({
    accessibilityText: z
      .string()
      .meta({
        description:
          'Optional. A text description of the image to be used for accessibility, e.g., screen readers.',
      })
      .exactOptional(),
    imageUri: z
      .string()
      .meta({ description: 'Optional. The public URI to an image file.' })
      .exactOptional(),
  })
  .meta({ description: 'The image response message.' })

export type GoogleCloudDialogflowV2IntentMessageImage = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageImageSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardSchema = z
  .object({
    buttons: z
      .array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema)
      .meta({ description: 'Optional. The collection of card buttons.' })
      .exactOptional(),
    formattedText: z
      .string()
      .meta({ description: 'Required, unless image is present. The body text of the card.' })
      .exactOptional(),
    image: GoogleCloudDialogflowV2IntentMessageImageSchema.meta({
      description: 'Optional. The image for the card.',
    }).exactOptional(),
    subtitle: z
      .string()
      .meta({ description: 'Optional. The subtitle of the card.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Optional. The title of the card.' }).exactOptional(),
  })
  .meta({ description: 'The basic card message. Useful for displaying information.' })

export type GoogleCloudDialogflowV2IntentMessageBasicCard = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  z
    .object({
      url: z.string().meta({ description: 'Required. URL' }).exactOptional(),
      urlTypeHint: z
        .enum(['URL_TYPE_HINT_UNSPECIFIED', 'AMP_ACTION', 'AMP_CONTENT'])
        .meta({
          description:
            'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Actions on Google action to open a given url.' })

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  z.infer<
    typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema
  >

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional. Description of the carousel item. Maximum of four lines of text.',
      })
      .exactOptional(),
    footer: z
      .string()
      .meta({
        description:
          'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
      })
      .exactOptional(),
    image: GoogleCloudDialogflowV2IntentMessageImageSchema.meta({
      description: 'Optional. Hero image for the carousel item.',
    }).exactOptional(),
    openUriAction:
      GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema.meta(
        { description: 'Required. Action to present to the user.' },
      ).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Required. Title of the carousel item. Maximum of two lines of text.' })
      .exactOptional(),
  })
  .meta({ description: 'Browsing carousel tile' })

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItem = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema = z
  .object({
    imageDisplayOptions: z
      .enum(['IMAGE_DISPLAY_OPTIONS_UNSPECIFIED', 'GRAY', 'WHITE', 'CROPPED', 'BLURRED_BACKGROUND'])
      .meta({
        description:
          'Optional. Settings for displaying the image. Applies to every image in items.',
      })
      .exactOptional(),
    items: z
      .array(GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema)
      .meta({
        description:
          'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
  })

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCard = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageCardButtonSchema = z
  .object({
    postback: z
      .string()
      .meta({
        description: 'Optional. The text to send back to the Dialogflow API or a URI to open.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'Optional. The text to show on the button.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a button.' })

export type GoogleCloudDialogflowV2IntentMessageCardButton = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageCardButtonSchema
>

export const GoogleCloudDialogflowV2IntentMessageCardSchema = z
  .object({
    buttons: z
      .array(GoogleCloudDialogflowV2IntentMessageCardButtonSchema)
      .meta({ description: 'Optional. The collection of card buttons.' })
      .exactOptional(),
    imageUri: z
      .string()
      .meta({ description: 'Optional. The public URI to an image file for the card.' })
      .exactOptional(),
    subtitle: z
      .string()
      .meta({ description: 'Optional. The subtitle of the card.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Optional. The title of the card.' }).exactOptional(),
  })
  .meta({ description: 'The card response message.' })

export type GoogleCloudDialogflowV2IntentMessageCard = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'Required. A unique key that will be sent back to the agent if this response is given.',
      })
      .exactOptional(),
    synonyms: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Additional info about the select item for when it is triggered in a dialog.',
  })

export type GoogleCloudDialogflowV2IntentMessageSelectItemInfo = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema
>

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. The body text of the card.' })
      .exactOptional(),
    image: GoogleCloudDialogflowV2IntentMessageImageSchema.meta({
      description: 'Optional. The image to display.',
    }).exactOptional(),
    info: GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema.meta({
      description: 'Required. Additional info about the option item.',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Required. Title of the carousel item.' })
      .exactOptional(),
  })
  .meta({ description: 'An item in the carousel.' })

export type GoogleCloudDialogflowV2IntentMessageCarouselSelectItem = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema = z
  .object({
    items: z
      .array(GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema)
      .meta({ description: 'Required. Carousel items.' })
      .exactOptional(),
  })
  .meta({ description: 'The card for presenting a carousel of options to select from.' })

export type GoogleCloudDialogflowV2IntentMessageCarouselSelect = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema
>

export const GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema = z
  .object({
    destinationName: z
      .string()
      .meta({ description: 'Required. The name of the app or site this chip is linking to.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The URI of the app or site to open when the user taps the suggestion chip.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
  })

export type GoogleCloudDialogflowV2IntentMessageLinkOutSuggestion = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema
>

export const GoogleCloudDialogflowV2IntentMessageListSelectItemSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. The main text describing the item.' })
      .exactOptional(),
    image: GoogleCloudDialogflowV2IntentMessageImageSchema.meta({
      description: 'Optional. The image to display.',
    }).exactOptional(),
    info: GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema.meta({
      description: 'Required. Additional information about this option.',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Required. The title of the list item.' })
      .exactOptional(),
  })
  .meta({ description: 'An item in the list.' })

export type GoogleCloudDialogflowV2IntentMessageListSelectItem = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageListSelectItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageListSelectSchema = z
  .object({
    items: z
      .array(GoogleCloudDialogflowV2IntentMessageListSelectItemSchema)
      .meta({ description: 'Required. List items.' })
      .exactOptional(),
    subtitle: z.string().meta({ description: 'Optional. Subtitle of the list.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Optional. The overall title of the list.' })
      .exactOptional(),
  })
  .meta({ description: 'The card for presenting a list of options to select from.' })

export type GoogleCloudDialogflowV2IntentMessageListSelect = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageListSelectSchema
>

export const GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema = z
  .object({
    contentUrl: z
      .string()
      .meta({ description: 'Required. Url where the media is stored.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of media card.' })
      .exactOptional(),
    icon: GoogleCloudDialogflowV2IntentMessageImageSchema.meta({
      description: 'Optional. Icon to display above media content.',
    }).exactOptional(),
    largeImage: GoogleCloudDialogflowV2IntentMessageImageSchema.meta({
      description: 'Optional. Image to display above media content.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Required. Name of media card.' }).exactOptional(),
  })
  .meta({ description: 'Response media object for media content card.' })

export type GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObject = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema
>

export const GoogleCloudDialogflowV2IntentMessageMediaContentSchema = z
  .object({
    mediaObjects: z
      .array(GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema)
      .meta({ description: 'Required. List of media objects.' })
      .exactOptional(),
    mediaType: z
      .enum(['RESPONSE_MEDIA_TYPE_UNSPECIFIED', 'AUDIO'])
      .meta({ description: 'Optional. What type of media is the content (ie "audio").' })
      .exactOptional(),
  })
  .meta({ description: 'The media content card for Actions on Google.' })

export type GoogleCloudDialogflowV2IntentMessageMediaContent = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentSchema
>

export const GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema = z
  .object({
    quickReplies: z
      .array(z.string())
      .meta({ description: 'Optional. The collection of quick replies.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Optional. The title of the collection of quick replies.' })
      .exactOptional(),
  })
  .meta({ description: 'The quick replies response message.' })

export type GoogleCloudDialogflowV2IntentMessageQuickReplies = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema
>

export const GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema = z
  .object({
    displayText: z.string().meta({ description: 'Optional. The text to display.' }).exactOptional(),
    ssml: z
      .string()
      .meta({
        description:
          'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
      })
      .exactOptional(),
    textToSpeech: z
      .string()
      .meta({
        description:
          'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The simple response message containing speech or text.' })

export type GoogleCloudDialogflowV2IntentMessageSimpleResponse = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema
>

export const GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema = z
  .object({
    simpleResponses: z
      .array(GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema)
      .meta({ description: 'Required. The list of simple responses.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
  })

export type GoogleCloudDialogflowV2IntentMessageSimpleResponses = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema
>

export const GoogleCloudDialogflowV2IntentMessageSuggestionSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'Required. The text shown the in the suggestion chip.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
  })

export type GoogleCloudDialogflowV2IntentMessageSuggestion = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionSchema
>

export const GoogleCloudDialogflowV2IntentMessageSuggestionsSchema = z
  .object({
    suggestions: z
      .array(GoogleCloudDialogflowV2IntentMessageSuggestionSchema)
      .meta({ description: 'Required. The list of suggested replies.' })
      .exactOptional(),
  })
  .meta({ description: 'The collection of suggestions.' })

export type GoogleCloudDialogflowV2IntentMessageSuggestions = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionsSchema
>

export const GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema = z
  .object({
    header: z.string().meta({ description: 'Required. Column heading.' }).exactOptional(),
    horizontalAlignment: z
      .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'LEADING', 'CENTER', 'TRAILING'])
      .meta({ description: 'Optional. Defines text alignment for all cells in this column.' })
      .exactOptional(),
  })
  .meta({ description: 'Column properties for TableCard.' })

export type GoogleCloudDialogflowV2IntentMessageColumnProperties = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardCellSchema = z
  .object({
    text: z.string().meta({ description: 'Required. Text in this cell.' }).exactOptional(),
  })
  .meta({ description: 'Cell of TableCardRow.' })

export type GoogleCloudDialogflowV2IntentMessageTableCardCell = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardCellSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardRowSchema = z
  .object({
    cells: z
      .array(GoogleCloudDialogflowV2IntentMessageTableCardCellSchema)
      .meta({ description: 'Optional. List of cells that make up this row.' })
      .exactOptional(),
    dividerAfter: z
      .boolean()
      .meta({ description: 'Optional. Whether to add a visual divider after this row.' })
      .exactOptional(),
  })
  .meta({ description: 'Row of TableCard.' })

export type GoogleCloudDialogflowV2IntentMessageTableCardRow = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardRowSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardSchema = z
  .object({
    buttons: z
      .array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema)
      .meta({ description: 'Optional. List of buttons for the card.' })
      .exactOptional(),
    columnProperties: z
      .array(GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema)
      .meta({ description: 'Optional. Display properties for the columns in this table.' })
      .exactOptional(),
    image: GoogleCloudDialogflowV2IntentMessageImageSchema.meta({
      description: 'Optional. Image which should be displayed on the card.',
    }).exactOptional(),
    rows: z
      .array(GoogleCloudDialogflowV2IntentMessageTableCardRowSchema)
      .meta({ description: 'Optional. Rows in this table of data.' })
      .exactOptional(),
    subtitle: z.string().meta({ description: 'Optional. Subtitle to the title.' }).exactOptional(),
    title: z.string().meta({ description: 'Required. Title of the card.' }).exactOptional(),
  })
  .meta({ description: 'Table card for Actions on Google.' })

export type GoogleCloudDialogflowV2IntentMessageTableCard = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageTextSchema = z
  .object({
    text: z
      .array(z.string())
      .meta({ description: "Optional. The collection of the agent's responses." })
      .exactOptional(),
  })
  .meta({ description: 'The text response message.' })

export type GoogleCloudDialogflowV2IntentMessageText = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageTextSchema
>

export const GoogleCloudDialogflowV2IntentMessageSchema = z
  .object({
    basicCard: GoogleCloudDialogflowV2IntentMessageBasicCardSchema.meta({
      description: 'The basic card response for Actions on Google.',
    }).exactOptional(),
    browseCarouselCard: GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema.meta({
      description: 'Browse carousel card for Actions on Google.',
    }).exactOptional(),
    card: GoogleCloudDialogflowV2IntentMessageCardSchema.meta({
      description: 'The card response.',
    }).exactOptional(),
    carouselSelect: GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema.meta({
      description: 'The carousel card response for Actions on Google.',
    }).exactOptional(),
    image: GoogleCloudDialogflowV2IntentMessageImageSchema.meta({
      description: 'The image response.',
    }).exactOptional(),
    linkOutSuggestion: GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema.meta({
      description: 'The link out suggestion chip for Actions on Google.',
    }).exactOptional(),
    listSelect: GoogleCloudDialogflowV2IntentMessageListSelectSchema.meta({
      description: 'The list card response for Actions on Google.',
    }).exactOptional(),
    mediaContent: GoogleCloudDialogflowV2IntentMessageMediaContentSchema.meta({
      description: 'The media content card for Actions on Google.',
    }).exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'A custom platform-specific response.' })
      .exactOptional(),
    platform: z
      .enum([
        'PLATFORM_UNSPECIFIED',
        'FACEBOOK',
        'SLACK',
        'TELEGRAM',
        'KIK',
        'SKYPE',
        'LINE',
        'VIBER',
        'ACTIONS_ON_GOOGLE',
        'GOOGLE_HANGOUTS',
      ])
      .meta({ description: 'Optional. The platform that this message is intended for.' })
      .exactOptional(),
    quickReplies: GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema.meta({
      description: 'The quick replies response.',
    }).exactOptional(),
    simpleResponses: GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema.meta({
      description: 'The voice and text-only responses for Actions on Google.',
    }).exactOptional(),
    suggestions: GoogleCloudDialogflowV2IntentMessageSuggestionsSchema.meta({
      description: 'The suggestion chips for Actions on Google.',
    }).exactOptional(),
    tableCard: GoogleCloudDialogflowV2IntentMessageTableCardSchema.meta({
      description: 'Table card for Actions on Google.',
    }).exactOptional(),
    text: GoogleCloudDialogflowV2IntentMessageTextSchema.meta({
      description: 'The text response.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A rich response message. Corresponds to the intent `Response` field in the Dialogflow console. For more information, see [Rich response messages](https://cloud.google.com/dialogflow/docs/intents-rich-messages).',
  })

export type GoogleCloudDialogflowV2IntentMessage = z.infer<
  typeof GoogleCloudDialogflowV2IntentMessageSchema
>

export const GoogleCloudDialogflowV2ContextSchema = z
  .object({
    lifespanCount: z
      .int32()
      .meta({
        description:
          'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The unique identifier of the context. Format: `projects//agent/sessions//contexts/`, or `projects//agent/environments//users//sessions//contexts/`. The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
  })

export type GoogleCloudDialogflowV2Context = z.infer<typeof GoogleCloudDialogflowV2ContextSchema>

export const GoogleCloudDialogflowV2IntentParameterSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description:
          'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The name of the parameter.' })
      .exactOptional(),
    entityTypeDisplayName: z
      .string()
      .meta({
        description:
          'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
      })
      .exactOptional(),
    isList: z
      .boolean()
      .meta({
        description: 'Optional. Indicates whether the parameter represents a list of values.',
      })
      .exactOptional(),
    mandatory: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The unique identifier of this parameter.' })
      .exactOptional(),
    prompts: z
      .array(z.string())
      .meta({
        description:
          'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents intent parameters.' })

export type GoogleCloudDialogflowV2IntentParameter = z.infer<
  typeof GoogleCloudDialogflowV2IntentParameterSchema
>

export const GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema = z
  .object({
    alias: z
      .string()
      .meta({
        description:
          'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
      })
      .exactOptional(),
    entityType: z
      .string()
      .meta({
        description:
          'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'Required. The text for this part.' }).exactOptional(),
    userDefined: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a part of a training phrase.' })

export type GoogleCloudDialogflowV2IntentTrainingPhrasePart = z.infer<
  typeof GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowV2IntentTrainingPhraseSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Output only. The unique identifier of this training phrase.' })
      .exactOptional(),
    parts: z
      .array(GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema)
      .meta({
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
      })
      .exactOptional(),
    timesAddedCount: z
      .int32()
      .meta({
        description:
          'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'EXAMPLE', 'TEMPLATE'])
      .meta({ description: 'Required. The type of the training phrase.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an example that the agent is trained on.' })

export type GoogleCloudDialogflowV2IntentTrainingPhrase = z.infer<
  typeof GoogleCloudDialogflowV2IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowV2IntentSchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
      })
      .exactOptional(),
    defaultResponsePlatforms: z
      .array(
        z.enum([
          'PLATFORM_UNSPECIFIED',
          'FACEBOOK',
          'SLACK',
          'TELEGRAM',
          'KIK',
          'SKYPE',
          'LINE',
          'VIBER',
          'ACTIONS_ON_GOOGLE',
          'GOOGLE_HANGOUTS',
        ]),
      )
      .meta({
        description:
          'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The name of this intent.' })
      .exactOptional(),
    endInteraction: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
        description:
          'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
      })
      .exactOptional(),
    followupIntentInfo: z
      .array(GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema)
      .meta({
        description:
          'Output only. Read-only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
        readOnly: true,
      })
      .exactOptional(),
    inputContextNames: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of context names required for this intent to be triggered. Format: `projects//agent/sessions/-/contexts/`.',
      })
      .exactOptional(),
    isFallback: z
      .boolean()
      .meta({ description: 'Optional. Indicates whether this is a fallback intent.' })
      .exactOptional(),
    liveAgentHandoff: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      })
      .exactOptional(),
    messages: z
      .array(GoogleCloudDialogflowV2IntentMessageSchema)
      .meta({
        description:
          'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
      })
      .exactOptional(),
    mlDisabled: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Format: `projects//agent/intents/`.',
      })
      .exactOptional(),
    outputContexts: z
      .array(GoogleCloudDialogflowV2ContextSchema)
      .meta({
        description:
          'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudDialogflowV2IntentParameterSchema)
      .meta({ description: 'Optional. The collection of parameters associated with the intent.' })
      .exactOptional(),
    parentFollowupIntentName: z
      .string()
      .meta({
        description:
          'Read-only after creation. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
      })
      .exactOptional(),
    priority: z
      .int32()
      .meta({
        description:
          'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      })
      .exactOptional(),
    resetContexts: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
      })
      .exactOptional(),
    rootFollowupIntentName: z
      .string()
      .meta({
        description:
          'Output only. Read-only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. We populate this field only in the output. Format: `projects//agent/intents/`.',
        readOnly: true,
      })
      .exactOptional(),
    trainingPhrases: z
      .array(GoogleCloudDialogflowV2IntentTrainingPhraseSchema)
      .meta({ description: 'Optional. The collection of examples that the agent is trained on.' })
      .exactOptional(),
    webhookState: z
      .enum([
        'WEBHOOK_STATE_UNSPECIFIED',
        'WEBHOOK_STATE_ENABLED',
        'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING',
      ])
      .meta({ description: 'Optional. Indicates whether webhooks are enabled for the intent.' })
      .exactOptional(),
  })
  .meta({
    description:
      "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
  })

export type GoogleCloudDialogflowV2Intent = z.infer<typeof GoogleCloudDialogflowV2IntentSchema>

export const GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema = z
  .object({
    intents: z
      .array(GoogleCloudDialogflowV2IntentSchema)
      .meta({ description: 'The collection of updated or created intents.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Intents.BatchUpdateIntents.' })

export type GoogleCloudDialogflowV2BatchUpdateIntentsResponse = z.infer<
  typeof GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema
>

export const GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema = z
  .object({
    conversationProfile: z
      .string()
      .meta({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      })
      .exactOptional(),
    participantRole: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'])
      .meta({
        description:
          'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
      })
      .exactOptional(),
    suggestionFeatureType: z
      .enum(['TYPE_UNSPECIFIED', 'ARTICLE_SUGGESTION', 'FAQ', 'SMART_REPLY'])
      .meta({ description: 'Required. The type of the suggestion feature to remove.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.',
  })

export type GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2MessageAnnotationSchema = z
  .object({
    containEntities: z
      .boolean()
      .meta({ description: 'Indicates whether the text message contains entities.' })
      .exactOptional(),
    parts: z
      .array(GoogleCloudDialogflowV2AnnotatedMessagePartSchema)
      .meta({
        description:
          'The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of annotation for the message.' })

export type GoogleCloudDialogflowV2MessageAnnotation = z.infer<
  typeof GoogleCloudDialogflowV2MessageAnnotationSchema
>

export const GoogleCloudDialogflowV2SentimentSchema = z
  .object({
    magnitude: z
      .float32()
      .meta({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
  })

export type GoogleCloudDialogflowV2Sentiment = z.infer<
  typeof GoogleCloudDialogflowV2SentimentSchema
>

export const GoogleCloudDialogflowV2SentimentAnalysisResultSchema = z
  .object({
    queryTextSentiment: GoogleCloudDialogflowV2SentimentSchema.meta({
      description: 'The sentiment analysis result for `query_text`.',
    }).exactOptional(),
  })
  .meta({
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
  })

export type GoogleCloudDialogflowV2SentimentAnalysisResult = z.infer<
  typeof GoogleCloudDialogflowV2SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowV2MessageSchema = z
  .object({
    content: z.string().meta({ description: 'Required. The message content.' }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the message was created in Contact Center AI.',
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      })
      .exactOptional(),
    messageAnnotation: GoogleCloudDialogflowV2MessageAnnotationSchema.meta({
      description: 'Output only. The annotation for the message.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
      })
      .exactOptional(),
    participant: z
      .string()
      .meta({
        description: 'Output only. The participant that sends this message.',
        readOnly: true,
      })
      .exactOptional(),
    participantRole: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'])
      .meta({ description: 'Output only. The role of the participant.', readOnly: true })
      .exactOptional(),
    sendTime: z
      .string()
      .meta({ description: 'Optional. The time when the message was sent.' })
      .exactOptional(),
    sentimentAnalysis: GoogleCloudDialogflowV2SentimentAnalysisResultSchema.meta({
      description: 'Output only. The sentiment analysis result for the message.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Represents a message posted into a conversation.' })

export type GoogleCloudDialogflowV2Message = z.infer<typeof GoogleCloudDialogflowV2MessageSchema>

export const GoogleCloudDialogflowV2ConversationEventSchema = z
  .object({
    conversation: z
      .string()
      .meta({
        description:
          'The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
      })
      .exactOptional(),
    errorStatus: GoogleRpcStatusSchema.meta({
      description:
        'More detailed information about an error. Only set for type UNRECOVERABLE_ERROR_IN_PHONE_CALL.',
    }).exactOptional(),
    newMessagePayload: GoogleCloudDialogflowV2MessageSchema.meta({
      description: 'Payload of NEW_MESSAGE event.',
    }).exactOptional(),
    type: z
      .enum([
        'TYPE_UNSPECIFIED',
        'CONVERSATION_STARTED',
        'CONVERSATION_FINISHED',
        'HUMAN_INTERVENTION_NEEDED',
        'NEW_MESSAGE',
        'UNRECOVERABLE_ERROR',
      ])
      .meta({ description: 'The type of the event that this notification refers to.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
  })

export type GoogleCloudDialogflowV2ConversationEvent = z.infer<
  typeof GoogleCloudDialogflowV2ConversationEventSchema
>

export const GoogleCloudDialogflowV2InputDatasetSchema = z
  .object({
    dataset: z
      .string()
      .meta({
        description:
          'Required. ConversationDataset resource name. Format: `projects//locations//conversationDatasets/`',
      })
      .exactOptional(),
  })
  .meta({ description: 'InputDataset used to create model or do evaluation. NextID:5' })

export type GoogleCloudDialogflowV2InputDataset = z.infer<
  typeof GoogleCloudDialogflowV2InputDatasetSchema
>

export const GoogleCloudDialogflowV2SmartReplyModelMetadataSchema = z
  .object({
    trainingModelType: z
      .enum(['MODEL_TYPE_UNSPECIFIED', 'SMART_REPLY_DUAL_ENCODER_MODEL', 'SMART_REPLY_BERT_MODEL'])
      .meta({
        description:
          'Optional. Type of the smart reply model. If not provided, model_type is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for smart reply models.' })

export type GoogleCloudDialogflowV2SmartReplyModelMetadata = z.infer<
  typeof GoogleCloudDialogflowV2SmartReplyModelMetadataSchema
>

export const GoogleCloudDialogflowV2ConversationModelSchema = z
  .object({
    articleSuggestionModelMetadata:
      GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema.meta({
        description: 'Metadata for article suggestion models.',
      }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Creation time of this model.', readOnly: true })
      .exactOptional(),
    datasets: z
      .array(GoogleCloudDialogflowV2InputDatasetSchema)
      .meta({ description: 'Required. Datasets used to create model.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The display name of the model. At most 64 bytes long.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Language code for the conversation model. If not specified, the language is en-US. Language at ConversationModel should be set for all non en-us languages. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'ConversationModel resource name. Format: `projects//conversationModels/`',
      })
      .exactOptional(),
    smartReplyModelMetadata: GoogleCloudDialogflowV2SmartReplyModelMetadataSchema.meta({
      description: 'Metadata for smart reply models.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'UNDEPLOYED',
        'DEPLOYING',
        'DEPLOYED',
        'UNDEPLOYING',
        'DELETING',
        'FAILED',
        'PENDING',
      ])
      .meta({
        description:
          'Output only. State of the model. A model can only serve prediction requests after it gets deployed.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a conversation model.' })

export type GoogleCloudDialogflowV2ConversationModel = z.infer<
  typeof GoogleCloudDialogflowV2ConversationModelSchema
>

export const GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema = z
  .object({
    conversationDataset: z
      .string()
      .meta({
        description:
          'The resource name of the conversation dataset that will be created. Format: `projects//locations//conversationDatasets/`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for ConversationDatasets.' })

export type GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema
>

export const GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema = z
  .object({
    conversationModel: z
      .string()
      .meta({
        description:
          'The resource name of the conversation model. Format: `projects//locations//conversationModels/`',
      })
      .exactOptional(),
    conversationModelEvaluation: z
      .string()
      .meta({
        description:
          'The resource name of the conversation model. Format: `projects//locations//conversationModels//evaluations/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Timestamp when the request to create conversation model was submitted. The time is measured on server side.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'INITIALIZING', 'RUNNING', 'CANCELLED', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'State of CreateConversationModel operation.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata for a ConversationModels.CreateConversationModelEvaluation operation.',
  })

export type GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema
>

export const GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema = z
  .object({
    conversationModel: z
      .string()
      .meta({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Timestamp when the request to create conversation model is submitted. The time is measured on server side.',
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'SUCCEEDED',
        'FAILED',
        'CANCELLED',
        'CANCELLING',
        'TRAINING',
      ])
      .meta({ description: 'State of CreateConversationModel operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a ConversationModels.CreateConversationModel operation.' })

export type GoogleCloudDialogflowV2CreateConversationModelOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for ConversationDatasets.' })

export type GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema = z
  .object({
    conversationModel: z
      .string()
      .meta({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Timestamp when delete conversation model request was created. The time is measured on server side.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a ConversationModels.DeleteConversationModel operation.' })

export type GoogleCloudDialogflowV2DeleteConversationModelOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema = z
  .object({
    conversationModel: z
      .string()
      .meta({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Timestamp when request to deploy conversation model was submitted. The time is measured on server side.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a ConversationModels.DeployConversationModel operation.' })

export type GoogleCloudDialogflowV2DeployConversationModelOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2EventInputSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. The unique identifier of the event.' })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
  })

export type GoogleCloudDialogflowV2EventInput = z.infer<
  typeof GoogleCloudDialogflowV2EventInputSchema
>

export const GoogleCloudDialogflowV2ExportAgentResponseSchema = z
  .object({
    agentContent: z
      .string()
      .meta({ description: 'Zip compressed raw byte content for agent.' })
      .exactOptional(),
    agentUri: z
      .string()
      .meta({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowV2ExportAgentResponse = z.infer<
  typeof GoogleCloudDialogflowV2ExportAgentResponseSchema
>

export const GoogleCloudDialogflowV2GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Google Cloud Storage location for the output.' })

export type GoogleCloudDialogflowV2GcsDestination = z.infer<
  typeof GoogleCloudDialogflowV2GcsDestinationSchema
>

export const GoogleCloudDialogflowV2ExportOperationMetadataSchema = z
  .object({
    exportedGcsDestination: GoogleCloudDialogflowV2GcsDestinationSchema.meta({
      description: 'Cloud Storage file path of the exported data.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata related to the Export Data Operations (e.g. ExportDocument).' })

export type GoogleCloudDialogflowV2ExportOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2ExportOperationMetadataSchema
>

export const GoogleCloudDialogflowV2FaqAnswerSchema = z
  .object({
    answer: z
      .string()
      .meta({ description: 'The piece of text from the `source` knowledge base document.' })
      .exactOptional(),
    answerRecord: z
      .string()
      .meta({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      })
      .exactOptional(),
    question: z.string().meta({ description: 'The corresponding FAQ question.' }).exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents answer from "frequently asked questions".' })

export type GoogleCloudDialogflowV2FaqAnswer = z.infer<
  typeof GoogleCloudDialogflowV2FaqAnswerSchema
>

export const GoogleCloudDialogflowV2SuggestArticlesResponseSchema = z
  .object({
    articleAnswers: z
      .array(GoogleCloudDialogflowV2ArticleAnswerSchema)
      .meta({ description: 'Articles ordered by score in descending order.' })
      .exactOptional(),
    contextSize: z
      .int32()
      .meta({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      })
      .exactOptional(),
    latestMessage: z
      .string()
      .meta({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Participants.SuggestArticles.' })

export type GoogleCloudDialogflowV2SuggestArticlesResponse = z.infer<
  typeof GoogleCloudDialogflowV2SuggestArticlesResponseSchema
>

export const GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema = z
  .object({
    contextSize: z
      .int32()
      .meta({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
      })
      .exactOptional(),
    faqAnswers: z
      .array(GoogleCloudDialogflowV2FaqAnswerSchema)
      .meta({ description: 'Answers extracted from FAQ documents.' })
      .exactOptional(),
    latestMessage: z
      .string()
      .meta({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Participants.SuggestFaqAnswers.' })

export type GoogleCloudDialogflowV2SuggestFaqAnswersResponse = z.infer<
  typeof GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema
>

export const GoogleCloudDialogflowV2SmartReplyAnswerSchema = z
  .object({
    answerRecord: z
      .string()
      .meta({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    reply: z.string().meta({ description: 'The content of the reply.' }).exactOptional(),
  })
  .meta({ description: 'Represents a smart reply answer.' })

export type GoogleCloudDialogflowV2SmartReplyAnswer = z.infer<
  typeof GoogleCloudDialogflowV2SmartReplyAnswerSchema
>

export const GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema = z
  .object({
    contextSize: z
      .int32()
      .meta({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      })
      .exactOptional(),
    latestMessage: z
      .string()
      .meta({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      })
      .exactOptional(),
    smartReplyAnswers: z
      .array(GoogleCloudDialogflowV2SmartReplyAnswerSchema)
      .meta({
        description:
          'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Participants.SuggestSmartReplies.' })

export type GoogleCloudDialogflowV2SuggestSmartRepliesResponse = z.infer<
  typeof GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema
>

export const GoogleCloudDialogflowV2SuggestionResultSchema = z
  .object({
    error: GoogleRpcStatusSchema.meta({
      description: 'Error status if the request failed.',
    }).exactOptional(),
    suggestArticlesResponse: GoogleCloudDialogflowV2SuggestArticlesResponseSchema.meta({
      description: 'SuggestArticlesResponse if request is for ARTICLE_SUGGESTION.',
    }).exactOptional(),
    suggestFaqAnswersResponse: GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema.meta({
      description: 'SuggestFaqAnswersResponse if request is for FAQ_ANSWER.',
    }).exactOptional(),
    suggestSmartRepliesResponse: GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema.meta({
      description: 'SuggestSmartRepliesResponse if request is for SMART_REPLY.',
    }).exactOptional(),
  })
  .meta({
    description:
      'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
  })

export type GoogleCloudDialogflowV2SuggestionResult = z.infer<
  typeof GoogleCloudDialogflowV2SuggestionResultSchema
>

export const GoogleCloudDialogflowV2HumanAgentAssistantEventSchema = z
  .object({
    conversation: z
      .string()
      .meta({
        description:
          'The conversation this notification refers to. Format: `projects//conversations/`.',
      })
      .exactOptional(),
    participant: z
      .string()
      .meta({
        description:
          'The participant that the suggestion is compiled for. Format: `projects//conversations//participants/`. It will not be set in legacy workflow.',
      })
      .exactOptional(),
    suggestionResults: z
      .array(GoogleCloudDialogflowV2SuggestionResultSchema)
      .meta({ description: 'The suggestion results payload that this notification refers to.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a notification sent to Cloud Pub/Sub subscribers for human agent assistant events in a specific conversation.',
  })

export type GoogleCloudDialogflowV2HumanAgentAssistantEvent = z.infer<
  typeof GoogleCloudDialogflowV2HumanAgentAssistantEventSchema
>

export const GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema = z
  .object({
    conversationDataset: z
      .string()
      .meta({
        description:
          'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Timestamp when import conversation data request was created. The time is measured on server side.',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Partial failures are failures that don't fail the whole long running operation, e.g. single files that couldn't be read.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a ConversationDatasets.ImportConversationData operation.' })

export type GoogleCloudDialogflowV2ImportConversationDataOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema
>

export const GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema = z
  .object({
    conversationDataset: z
      .string()
      .meta({
        description:
          'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
      })
      .exactOptional(),
    importCount: z
      .int32()
      .meta({ description: 'Number of conversations imported successfully.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response used for ConversationDatasets.ImportConversationData long running operation.',
  })

export type GoogleCloudDialogflowV2ImportConversationDataOperationResponse = z.infer<
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema
>

export const GoogleCloudDialogflowV2ImportDocumentsResponseSchema = z
  .object({
    warnings: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'Includes details about skipped documents or any other warnings.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowV2ImportDocumentsResponse = z.infer<
  typeof GoogleCloudDialogflowV2ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema = z
  .object({
    exportOperationMetadata: GoogleCloudDialogflowV2ExportOperationMetadataSchema.meta({
      description: 'Metadata for the Export Data Operation such as the destination of export.',
    }).exactOptional(),
    knowledgeBase: z
      .string()
      .meta({ description: 'The name of the knowledge base interacted with during the operation.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'])
      .meta({ description: 'Output only. The current state of this operation.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowV2KnowledgeOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema = z
  .object({
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Optional. The version of the protocol used for this request. This field is AoG-specific.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
  })

export type GoogleCloudDialogflowV2OriginalDetectIntentRequest = z.infer<
  typeof GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema
>

export const GoogleCloudDialogflowV2QueryResultSchema = z
  .object({
    action: z
      .string()
      .meta({ description: 'The action name from the matched intent.' })
      .exactOptional(),
    allRequiredParamsPresent: z
      .boolean()
      .meta({
        description:
          "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
      })
      .exactOptional(),
    cancelsSlotFilling: z
      .boolean()
      .meta({
        description:
          'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
      })
      .exactOptional(),
    diagnosticInfo: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
      })
      .exactOptional(),
    fulfillmentMessages: z
      .array(GoogleCloudDialogflowV2IntentMessageSchema)
      .meta({ description: 'The collection of rich messages to present to the user.' })
      .exactOptional(),
    fulfillmentText: z
      .string()
      .meta({
        description:
          'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
      })
      .exactOptional(),
    intent: GoogleCloudDialogflowV2IntentSchema.meta({
      description:
        'The intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name`, `display_name`, `end_interaction` and `is_fallback`.',
    }).exactOptional(),
    intentDetectionConfidence: z
      .float32()
      .meta({
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
      })
      .exactOptional(),
    outputContexts: z
      .array(GoogleCloudDialogflowV2ContextSchema)
      .meta({
        description:
          'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      })
      .exactOptional(),
    queryText: z
      .string()
      .meta({
        description:
          'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
      })
      .exactOptional(),
    sentimentAnalysisResult: GoogleCloudDialogflowV2SentimentAnalysisResultSchema.meta({
      description:
        'The sentiment analysis result, which depends on the `sentiment_analysis_request_config` specified in the request.',
    }).exactOptional(),
    speechRecognitionConfidence: z
      .float32()
      .meta({
        description:
          "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
      })
      .exactOptional(),
    webhookPayload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
      })
      .exactOptional(),
    webhookSource: z
      .string()
      .meta({
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of conversational query or event processing.' })

export type GoogleCloudDialogflowV2QueryResult = z.infer<
  typeof GoogleCloudDialogflowV2QueryResultSchema
>

export const GoogleCloudDialogflowV2SessionEntityTypeSchema = z
  .object({
    entities: z
      .array(GoogleCloudDialogflowV2EntityTypeEntitySchema)
      .meta({
        description:
          'Required. The collection of entities associated with this session entity type.',
      })
      .exactOptional(),
    entityOverrideMode: z
      .enum([
        'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
        'ENTITY_OVERRIDE_MODE_OVERRIDE',
        'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
      ])
      .meta({
        description:
          'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The unique identifier of this session entity type. Format: `projects//agent/sessions//entityTypes/`, or `projects//agent/environments//users//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
  })

export type GoogleCloudDialogflowV2SessionEntityType = z.infer<
  typeof GoogleCloudDialogflowV2SessionEntityTypeSchema
>

export const GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema = z
  .object({
    conversationProfile: z
      .string()
      .meta({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      })
      .exactOptional(),
    participantRole: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'])
      .meta({
        description:
          'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
      })
      .exactOptional(),
    suggestionFeatureType: z
      .enum(['TYPE_UNSPECIFIED', 'ARTICLE_SUGGESTION', 'FAQ', 'SMART_REPLY'])
      .meta({ description: 'Required. The type of the suggestion feature to add or update.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.' })

export type GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema = z
  .object({
    conversationModel: z
      .string()
      .meta({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Timestamp when the request to undeploy conversation model was submitted. The time is measured on server side.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a ConversationModels.UndeployConversationModel operation.' })

export type GoogleCloudDialogflowV2UndeployConversationModelOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2WebhookRequestSchema = z
  .object({
    originalDetectIntentRequest: GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema.meta({
      description:
        'Optional. The contents of the original request that was passed to `[Streaming]DetectIntent` call.',
    }).exactOptional(),
    queryResult: GoogleCloudDialogflowV2QueryResultSchema.meta({
      description:
        'The result of the conversational query or event processing. Contains the same value as `[Streaming]DetectIntentResponse.query_result`.',
    }).exactOptional(),
    responseId: z
      .string()
      .meta({
        description:
          'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
      })
      .exactOptional(),
    session: z
      .string()
      .meta({
        description:
          'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Format: `projects//agent/sessions/`, or `projects//agent/environments//users//sessions/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for a webhook call.' })

export type GoogleCloudDialogflowV2WebhookRequest = z.infer<
  typeof GoogleCloudDialogflowV2WebhookRequestSchema
>

export const GoogleCloudDialogflowV2WebhookResponseSchema = z
  .object({
    followupEventInput: GoogleCloudDialogflowV2EventInputSchema.meta({
      description:
        'Optional. Invokes the supplied events. When this field is set, Dialogflow ignores the `fulfillment_text`, `fulfillment_messages`, and `payload` fields.',
    }).exactOptional(),
    fulfillmentMessages: z
      .array(GoogleCloudDialogflowV2IntentMessageSchema)
      .meta({
        description:
          'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
      })
      .exactOptional(),
    fulfillmentText: z
      .string()
      .meta({
        description:
          'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
      })
      .exactOptional(),
    outputContexts: z
      .array(GoogleCloudDialogflowV2ContextSchema)
      .meta({
        description:
          'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
      })
      .exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
      })
      .exactOptional(),
    sessionEntityTypes: z
      .array(GoogleCloudDialogflowV2SessionEntityTypeSchema)
      .meta({
        description:
          'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
  })

export type GoogleCloudDialogflowV2WebhookResponse = z.infer<
  typeof GoogleCloudDialogflowV2WebhookResponseSchema
>

export const GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema = z
  .object({
    entityType: z
      .string()
      .meta({
        description:
          'Optional. The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
      })
      .exactOptional(),
    formattedValue: z
      .any()
      .meta({
        description:
          'Optional. The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'Required. A part of a message possibly annotated with an entity.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
  })

export type GoogleCloudDialogflowV2beta1AnnotatedMessagePart = z.infer<
  typeof GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema
>

export const GoogleCloudDialogflowV2beta1ArticleAnswerSchema = z
  .object({
    answerRecord: z
      .string()
      .meta({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      })
      .exactOptional(),
    snippets: z
      .array(z.string())
      .meta({ description: 'Output only. Article snippets.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The article title.' }).exactOptional(),
    uri: z.string().meta({ description: 'The article URI.' }).exactOptional(),
  })
  .meta({ description: 'Represents article answer.' })

export type GoogleCloudDialogflowV2beta1ArticleAnswer = z.infer<
  typeof GoogleCloudDialogflowV2beta1ArticleAnswerSchema
>

export const GoogleCloudDialogflowV2beta1EntityTypeEntitySchema = z
  .object({
    synonyms: z
      .array(z.string())
      .meta({
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      })
      .exactOptional(),
  })
  .meta({ description: 'An **entity entry** for an associated entity type.' })

export type GoogleCloudDialogflowV2beta1EntityTypeEntity = z.infer<
  typeof GoogleCloudDialogflowV2beta1EntityTypeEntitySchema
>

export const GoogleCloudDialogflowV2beta1EntityTypeSchema = z
  .object({
    autoExpansionMode: z
      .enum(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT'])
      .meta({
        description: 'Optional. Indicates whether the entity type can be automatically expanded.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The name of the entity type.' })
      .exactOptional(),
    enableFuzzyExtraction: z
      .boolean()
      .meta({ description: 'Optional. Enables fuzzy entity extraction during classification.' })
      .exactOptional(),
    entities: z
      .array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema)
      .meta({
        description: 'Optional. The collection of entity entries associated with the entity type.',
      })
      .exactOptional(),
    kind: z
      .enum(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP'])
      .meta({ description: 'Required. Indicates the kind of entity type.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Supported formats: - `projects//agent/entityTypes/` - `projects//locations//agent/entityTypes/`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
  })

export type GoogleCloudDialogflowV2beta1EntityType = z.infer<
  typeof GoogleCloudDialogflowV2beta1EntityTypeSchema
>

export const GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema = z
  .object({
    entityTypes: z
      .array(GoogleCloudDialogflowV2beta1EntityTypeSchema)
      .meta({ description: 'The collection of updated or created entity types.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for EntityTypes.BatchUpdateEntityTypes.' })

export type GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema
>

export const GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema = z
  .object({
    followupIntentName: z
      .string()
      .meta({
        description:
          'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
      })
      .exactOptional(),
    parentFollowupIntentName: z
      .string()
      .meta({
        description:
          "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single followup intent in the chain.' })

export type GoogleCloudDialogflowV2beta1IntentFollowupIntentInfo = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema = z
  .object({
    uri: z
      .string()
      .meta({ description: 'Required. The HTTP or HTTPS scheme URI.' })
      .exactOptional(),
  })
  .meta({ description: 'Opens the given URI.' })

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriAction = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema = z
  .object({
    openUriAction: GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema.meta(
      { description: 'Required. Action to take when a user taps on the button.' },
    ).exactOptional(),
    title: z.string().meta({ description: 'Required. The title of the button.' }).exactOptional(),
  })
  .meta({ description: 'The button object that appears at the bottom of a card.' })

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButton = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageImageSchema = z
  .object({
    accessibilityText: z
      .string()
      .meta({
        description:
          'A text description of the image to be used for accessibility, e.g., screen readers. Required if image_uri is set for CarouselSelect.',
      })
      .exactOptional(),
    imageUri: z
      .string()
      .meta({ description: 'Optional. The public URI to an image file.' })
      .exactOptional(),
  })
  .meta({ description: 'The image response message.' })

export type GoogleCloudDialogflowV2beta1IntentMessageImage = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageImageSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema = z
  .object({
    buttons: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema)
      .meta({ description: 'Optional. The collection of card buttons.' })
      .exactOptional(),
    formattedText: z
      .string()
      .meta({ description: 'Required, unless image is present. The body text of the card.' })
      .exactOptional(),
    image: GoogleCloudDialogflowV2beta1IntentMessageImageSchema.meta({
      description: 'Optional. The image for the card.',
    }).exactOptional(),
    subtitle: z
      .string()
      .meta({ description: 'Optional. The subtitle of the card.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Optional. The title of the card.' }).exactOptional(),
  })
  .meta({ description: 'The basic card message. Useful for displaying information.' })

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCard = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  z
    .object({
      url: z.string().meta({ description: 'Required. URL' }).exactOptional(),
      urlTypeHint: z
        .enum(['URL_TYPE_HINT_UNSPECIFIED', 'AMP_ACTION', 'AMP_CONTENT'])
        .meta({
          description:
            'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Actions on Google action to open a given url.' })

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  z.infer<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  z
    .object({
      description: z
        .string()
        .meta({
          description: 'Optional. Description of the carousel item. Maximum of four lines of text.',
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({
          description:
            'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
        })
        .exactOptional(),
      image: GoogleCloudDialogflowV2beta1IntentMessageImageSchema.meta({
        description: 'Optional. Hero image for the carousel item.',
      }).exactOptional(),
      openUriAction:
        GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema.meta(
          { description: 'Required. Action to present to the user.' },
        ).exactOptional(),
      title: z
        .string()
        .meta({
          description: 'Required. Title of the carousel item. Maximum of two lines of text.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Browsing carousel tile' })

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItem =
  z.infer<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema = z
  .object({
    imageDisplayOptions: z
      .enum(['IMAGE_DISPLAY_OPTIONS_UNSPECIFIED', 'GRAY', 'WHITE', 'CROPPED', 'BLURRED_BACKGROUND'])
      .meta({
        description:
          'Optional. Settings for displaying the image. Applies to every image in items.',
      })
      .exactOptional(),
    items: z
      .array(
        GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
      )
      .meta({
        description:
          'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCard = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema = z
  .object({
    postback: z
      .string()
      .meta({
        description: 'Optional. The text to send back to the Dialogflow API or a URI to open.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'Optional. The text to show on the button.' })
      .exactOptional(),
  })
  .meta({ description: 'Optional. Contains information about a button.' })

export type GoogleCloudDialogflowV2beta1IntentMessageCardButton = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCardSchema = z
  .object({
    buttons: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema)
      .meta({ description: 'Optional. The collection of card buttons.' })
      .exactOptional(),
    imageUri: z
      .string()
      .meta({ description: 'Optional. The public URI to an image file for the card.' })
      .exactOptional(),
    subtitle: z
      .string()
      .meta({ description: 'Optional. The subtitle of the card.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Optional. The title of the card.' }).exactOptional(),
  })
  .meta({ description: 'The card response message.' })

export type GoogleCloudDialogflowV2beta1IntentMessageCard = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'Required. A unique key that will be sent back to the agent if this response is given.',
      })
      .exactOptional(),
    synonyms: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Additional info about the select item for when it is triggered in a dialog.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfo = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. The body text of the card.' })
      .exactOptional(),
    image: GoogleCloudDialogflowV2beta1IntentMessageImageSchema.meta({
      description: 'Optional. The image to display.',
    }).exactOptional(),
    info: GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema.meta({
      description: 'Required. Additional info about the option item.',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Required. Title of the carousel item.' })
      .exactOptional(),
  })
  .meta({ description: 'An item in the carousel.' })

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItem = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema = z
  .object({
    items: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema)
      .meta({ description: 'Required. Carousel items.' })
      .exactOptional(),
  })
  .meta({ description: 'The card for presenting a carousel of options to select from.' })

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelect = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema = z
  .object({
    destinationName: z
      .string()
      .meta({ description: 'Required. The name of the app or site this chip is linking to.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The URI of the app or site to open when the user taps the suggestion chip.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestion = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. The main text describing the item.' })
      .exactOptional(),
    image: GoogleCloudDialogflowV2beta1IntentMessageImageSchema.meta({
      description: 'Optional. The image to display.',
    }).exactOptional(),
    info: GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema.meta({
      description: 'Required. Additional information about this option.',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Required. The title of the list item.' })
      .exactOptional(),
  })
  .meta({ description: 'An item in the list.' })

export type GoogleCloudDialogflowV2beta1IntentMessageListSelectItem = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema = z
  .object({
    items: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema)
      .meta({ description: 'Required. List items.' })
      .exactOptional(),
    subtitle: z.string().meta({ description: 'Optional. Subtitle of the list.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Optional. The overall title of the list.' })
      .exactOptional(),
  })
  .meta({ description: 'The card for presenting a list of options to select from.' })

export type GoogleCloudDialogflowV2beta1IntentMessageListSelect = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema = z
  .object({
    contentUrl: z
      .string()
      .meta({ description: 'Required. Url where the media is stored.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of media card.' })
      .exactOptional(),
    icon: GoogleCloudDialogflowV2beta1IntentMessageImageSchema.meta({
      description: 'Optional. Icon to display above media content.',
    }).exactOptional(),
    largeImage: GoogleCloudDialogflowV2beta1IntentMessageImageSchema.meta({
      description: 'Optional. Image to display above media content.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Required. Name of media card.' }).exactOptional(),
  })
  .meta({ description: 'Response media object for media content card.' })

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObject = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema = z
  .object({
    mediaObjects: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema)
      .meta({ description: 'Required. List of media objects.' })
      .exactOptional(),
    mediaType: z
      .enum(['RESPONSE_MEDIA_TYPE_UNSPECIFIED', 'AUDIO'])
      .meta({ description: 'Optional. What type of media is the content (ie "audio").' })
      .exactOptional(),
  })
  .meta({ description: 'The media content card for Actions on Google.' })

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContent = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema = z
  .object({
    quickReplies: z
      .array(z.string())
      .meta({ description: 'Optional. The collection of quick replies.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Optional. The title of the collection of quick replies.' })
      .exactOptional(),
  })
  .meta({ description: 'The quick replies response message.' })

export type GoogleCloudDialogflowV2beta1IntentMessageQuickReplies = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema = z
  .object({
    fileUri: z
      .string()
      .meta({
        description:
          'Required. Publicly reachable URI of the file. The RBM platform determines the MIME type of the file from the content-type field in the HTTP headers when the platform fetches the file. The content-type field must be present and accurate in the HTTP response from the URL.',
      })
      .exactOptional(),
    height: z
      .enum(['HEIGHT_UNSPECIFIED', 'SHORT', 'MEDIUM', 'TALL'])
      .meta({
        description:
          'Required for cards with vertical orientation. The height of the media within a rich card with a vertical layout. For a standalone card with horizontal layout, height is not customizable, and this field is ignored.',
      })
      .exactOptional(),
    thumbnailUri: z
      .string()
      .meta({
        description:
          "Optional. Publicly reachable URI of the thumbnail.If you don't provide a thumbnail URI, the RBM platform displays a blank placeholder thumbnail until the user's device downloads the file. Depending on the user's setting, the file may not download automatically and may require the user to tap a download button.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Rich Business Messaging (RBM) Media displayed in Cards The following media-types are currently supported: Image Types * image/jpeg * image/jpg' * image/gif * image/png Video Types * video/h263 * video/m4v * video/mp4 * video/mpeg * video/mpeg4 * video/webm",
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMedia = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema =
  z
    .object({
      phoneNumber: z
        .string()
        .meta({
          description:
            'Required. The phone number to fill in the default dialer app. This field should be in [E.164](https://en.wikipedia.org/wiki/E.164) format. An example of a correctly formatted phone number: +15556767888.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "Opens the user's default dialer app with the specified phone number but does not dial automatically.",
    })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDial =
  z.infer<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema =
  z
    .object({
      uri: z
        .string()
        .meta({ description: 'Required. The uri to open on the user device' })
        .exactOptional(),
    })
    .meta({
      description:
        "Opens the user's default web browser app to the specified uri If the user has an app installed that is registered as the default handler for the URL, then this app will be opened instead, and its icon will be used in the suggested action UI.",
    })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUri =
  z.infer<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema =
  z
    .object({})
    .meta({
      description:
        "Opens the device's location chooser so the user can pick a location to send back to the agent.",
    })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocation =
  z.infer<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema = z
  .object({
    dial: GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema.meta(
      { description: 'Suggested client side action: Dial a phone number' },
    ).exactOptional(),
    openUrl:
      GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema.meta(
        { description: 'Suggested client side action: Open a URI on device' },
      ).exactOptional(),
    postbackData: z
      .string()
      .meta({
        description:
          'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested action. This data will be also forwarded to webhook to allow performing custom business logic.',
      })
      .exactOptional(),
    shareLocation:
      GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema.meta(
        { description: 'Suggested client side action: Share user location' },
      ).exactOptional(),
    text: z.string().meta({ description: 'Text to display alongside the action.' }).exactOptional(),
  })
  .meta({
    description:
      'Rich Business Messaging (RBM) suggested client-side action that the user can choose from the card.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedAction = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema = z
  .object({
    postbackData: z
      .string()
      .meta({
        description:
          'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested reply. This data will be also forwarded to webhook to allow performing custom business logic.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'Suggested reply text.' }).exactOptional(),
  })
  .meta({
    description:
      'Rich Business Messaging (RBM) suggested reply that the user can click instead of typing in their own response.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReply = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema = z
  .object({
    action: GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema.meta({
      description: 'Predefined client side actions that user can choose',
    }).exactOptional(),
    reply: GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema.meta({
      description: 'Predefined replies for user to select instead of typing',
    }).exactOptional(),
  })
  .meta({
    description:
      'Rich Business Messaging (RBM) suggestion. Suggestions allow user to easily select/click a predefined response or perform an action (like opening a web uri).',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestion = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the card (at most 2000 bytes). At least one of the title, description or media must be set.',
      })
      .exactOptional(),
    media: GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema.meta({
      description:
        'Optional. However at least one of the title, description or media must be set. Media (image, GIF or a video) to include in the card.',
    }).exactOptional(),
    suggestions: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema)
      .meta({ description: 'Optional. List of suggestions to include in the card.' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title of the card (at most 200 bytes). At least one of the title, description or media must be set.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Rich Business Messaging (RBM) Card content' })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContent = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema = z
  .object({
    cardContents: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema)
      .meta({
        description:
          'Required. The cards in the carousel. A carousel must have at least 2 cards and at most 10.',
      })
      .exactOptional(),
    cardWidth: z
      .enum(['CARD_WIDTH_UNSPECIFIED', 'SMALL', 'MEDIUM'])
      .meta({ description: 'Required. The width of the cards in the carousel.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Carousel Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. If you want to show a single card with more control over the layout, please use RbmStandaloneCard instead.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCard = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema = z
  .object({
    cardContent: GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema.meta({
      description: 'Required. Card content.',
    }).exactOptional(),
    cardOrientation: z
      .enum(['CARD_ORIENTATION_UNSPECIFIED', 'HORIZONTAL', 'VERTICAL'])
      .meta({ description: 'Required. Orientation of the card.' })
      .exactOptional(),
    thumbnailImageAlignment: z
      .enum(['THUMBNAIL_IMAGE_ALIGNMENT_UNSPECIFIED', 'LEFT', 'RIGHT'])
      .meta({
        description:
          'Required if orientation is horizontal. Image preview alignment for standalone cards with horizontal layout.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Standalone Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. You can group multiple rich cards into one using RbmCarouselCard but carousel cards will give you less control over the card layout.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCard = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema = z
  .object({
    rbmSuggestion: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema)
      .meta({ description: 'Optional. One or more suggestions to show to the user.' })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'Required. Text sent and displayed to the user.' })
      .exactOptional(),
  })
  .meta({ description: 'Rich Business Messaging (RBM) text response with suggestions.' })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmText = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema = z
  .object({
    displayText: z.string().meta({ description: 'Optional. The text to display.' }).exactOptional(),
    ssml: z
      .string()
      .meta({
        description:
          'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
      })
      .exactOptional(),
    textToSpeech: z
      .string()
      .meta({
        description:
          'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The simple response message containing speech or text.' })

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema = z
  .object({
    simpleResponses: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema)
      .meta({ description: 'Required. The list of simple responses.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponses = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'Required. The text shown the in the suggestion chip.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestion = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema = z
  .object({
    suggestions: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema)
      .meta({ description: 'Required. The list of suggested replies.' })
      .exactOptional(),
  })
  .meta({ description: 'The collection of suggestions.' })

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestions = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema = z
  .object({
    header: z.string().meta({ description: 'Required. Column heading.' }).exactOptional(),
    horizontalAlignment: z
      .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'LEADING', 'CENTER', 'TRAILING'])
      .meta({ description: 'Optional. Defines text alignment for all cells in this column.' })
      .exactOptional(),
  })
  .meta({ description: 'Column properties for TableCard.' })

export type GoogleCloudDialogflowV2beta1IntentMessageColumnProperties = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema = z
  .object({
    text: z.string().meta({ description: 'Required. Text in this cell.' }).exactOptional(),
  })
  .meta({ description: 'Cell of TableCardRow.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardCell = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema = z
  .object({
    cells: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema)
      .meta({ description: 'Optional. List of cells that make up this row.' })
      .exactOptional(),
    dividerAfter: z
      .boolean()
      .meta({ description: 'Optional. Whether to add a visual divider after this row.' })
      .exactOptional(),
  })
  .meta({ description: 'Row of TableCard.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardRow = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema = z
  .object({
    buttons: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema)
      .meta({ description: 'Optional. List of buttons for the card.' })
      .exactOptional(),
    columnProperties: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema)
      .meta({ description: 'Optional. Display properties for the columns in this table.' })
      .exactOptional(),
    image: GoogleCloudDialogflowV2beta1IntentMessageImageSchema.meta({
      description: 'Optional. Image which should be displayed on the card.',
    }).exactOptional(),
    rows: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema)
      .meta({ description: 'Optional. Rows in this table of data.' })
      .exactOptional(),
    subtitle: z.string().meta({ description: 'Optional. Subtitle to the title.' }).exactOptional(),
    title: z.string().meta({ description: 'Required. Title of the card.' }).exactOptional(),
  })
  .meta({ description: 'Table card for Actions on Google.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTableCard = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema = z
  .object({
    audioUri: z
      .string()
      .meta({
        description:
          'Required. URI to a Google Cloud Storage object containing the audio to play, e.g., "gs://bucket/object". The object must contain a single channel (mono) of linear PCM audio (2 bytes / sample) at 8kHz. This object must be readable by the `service-@gcp-sa-dialogflow.iam.gserviceaccount.com` service account where is the number of the Telephony Gateway project (usually the same as the Dialogflow agent project). If the Google Cloud Storage bucket is in the Telephony Gateway project, this permission is added by default when enabling the Dialogflow V2 API. For audio from other sources, consider using the `TelephonySynthesizeSpeech` message with SSML.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Plays audio from a file in Telephony Gateway.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudio = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema = z
  .object({
    ssml: z
      .string()
      .meta({
        description:
          'The SSML to be synthesized. For more information, see [SSML](https://developers.google.com/actions/reference/ssml).',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'The raw text to be synthesized.' }).exactOptional(),
  })
  .meta({
    description:
      'Synthesizes speech and plays back the synthesized audio to the caller in Telephony Gateway. Telephony Gateway takes the synthesizer settings from `DetectIntentResponse.output_audio_config` which can either be set at request-level or can come from the agent-level synthesizer config.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeech = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema = z
  .object({
    phoneNumber: z
      .string()
      .meta({
        description:
          'Required. The phone number to transfer the call to in [E.164 format](https://en.wikipedia.org/wiki/E.164). We currently only allow transferring to US numbers (+1xxxyyyzzzz).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Transfers the call in Telephony Gateway.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCall = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTextSchema = z
  .object({
    text: z
      .array(z.string())
      .meta({ description: "Optional. The collection of the agent's responses." })
      .exactOptional(),
  })
  .meta({ description: 'The text response message.' })

export type GoogleCloudDialogflowV2beta1IntentMessageText = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTextSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSchema = z
  .object({
    basicCard: GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema.meta({
      description: 'Displays a basic card for Actions on Google.',
    }).exactOptional(),
    browseCarouselCard: GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema.meta({
      description: 'Browse carousel card for Actions on Google.',
    }).exactOptional(),
    card: GoogleCloudDialogflowV2beta1IntentMessageCardSchema.meta({
      description: 'Displays a card.',
    }).exactOptional(),
    carouselSelect: GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema.meta({
      description: 'Displays a carousel card for Actions on Google.',
    }).exactOptional(),
    image: GoogleCloudDialogflowV2beta1IntentMessageImageSchema.meta({
      description: 'Displays an image.',
    }).exactOptional(),
    linkOutSuggestion: GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema.meta({
      description: 'Displays a link out suggestion chip for Actions on Google.',
    }).exactOptional(),
    listSelect: GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema.meta({
      description: 'Displays a list card for Actions on Google.',
    }).exactOptional(),
    mediaContent: GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema.meta({
      description: 'The media content card for Actions on Google.',
    }).exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'A custom platform-specific response.' })
      .exactOptional(),
    platform: z
      .enum([
        'PLATFORM_UNSPECIFIED',
        'FACEBOOK',
        'SLACK',
        'TELEGRAM',
        'KIK',
        'SKYPE',
        'LINE',
        'VIBER',
        'ACTIONS_ON_GOOGLE',
        'TELEPHONY',
        'GOOGLE_HANGOUTS',
      ])
      .meta({ description: 'Optional. The platform that this message is intended for.' })
      .exactOptional(),
    quickReplies: GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema.meta({
      description: 'Displays quick replies.',
    }).exactOptional(),
    rbmCarouselRichCard: GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema.meta({
      description: 'Rich Business Messaging (RBM) carousel rich card response.',
    }).exactOptional(),
    rbmStandaloneRichCard: GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema.meta({
      description: 'Standalone Rich Business Messaging (RBM) rich card response.',
    }).exactOptional(),
    rbmText: GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema.meta({
      description:
        'Rich Business Messaging (RBM) text response. RBM allows businesses to send enriched and branded versions of SMS. See https://jibe.google.com/business-messaging.',
    }).exactOptional(),
    simpleResponses: GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema.meta({
      description: 'Returns a voice or text-only response for Actions on Google.',
    }).exactOptional(),
    suggestions: GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema.meta({
      description: 'Displays suggestion chips for Actions on Google.',
    }).exactOptional(),
    tableCard: GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema.meta({
      description: 'Table card for Actions on Google.',
    }).exactOptional(),
    telephonyPlayAudio: GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema.meta({
      description: 'Plays audio from a file in Telephony Gateway.',
    }).exactOptional(),
    telephonySynthesizeSpeech:
      GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema.meta({
        description: 'Synthesizes speech in Telephony Gateway.',
      }).exactOptional(),
    telephonyTransferCall:
      GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema.meta({
        description: 'Transfers the call in Telephony Gateway.',
      }).exactOptional(),
    text: GoogleCloudDialogflowV2beta1IntentMessageTextSchema.meta({
      description: 'Returns a text response.',
    }).exactOptional(),
  })
  .meta({ description: 'Corresponds to the `Response` field in the Dialogflow console.' })

export type GoogleCloudDialogflowV2beta1IntentMessage = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSchema
>

export const GoogleCloudDialogflowV2beta1ContextSchema = z
  .object({
    lifespanCount: z
      .int32()
      .meta({
        description:
          'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The unique identifier of the context. Supported formats: - `projects//agent/sessions//contexts/`, - `projects//locations//agent/sessions//contexts/`, - `projects//agent/environments//users//sessions//contexts/`, - `projects//locations//agent/environments//users//sessions//contexts/`, The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
  })

export type GoogleCloudDialogflowV2beta1Context = z.infer<
  typeof GoogleCloudDialogflowV2beta1ContextSchema
>

export const GoogleCloudDialogflowV2beta1IntentParameterSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description:
          'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The name of the parameter.' })
      .exactOptional(),
    entityTypeDisplayName: z
      .string()
      .meta({
        description:
          'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
      })
      .exactOptional(),
    isList: z
      .boolean()
      .meta({
        description: 'Optional. Indicates whether the parameter represents a list of values.',
      })
      .exactOptional(),
    mandatory: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The unique identifier of this parameter.' })
      .exactOptional(),
    prompts: z
      .array(z.string())
      .meta({
        description:
          'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents intent parameters.' })

export type GoogleCloudDialogflowV2beta1IntentParameter = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentParameterSchema
>

export const GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema = z
  .object({
    alias: z
      .string()
      .meta({
        description:
          'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
      })
      .exactOptional(),
    entityType: z
      .string()
      .meta({
        description:
          'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'Required. The text for this part.' }).exactOptional(),
    userDefined: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a part of a training phrase.' })

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrasePart = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Output only. The unique identifier of this training phrase.' })
      .exactOptional(),
    parts: z
      .array(GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema)
      .meta({
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
      })
      .exactOptional(),
    timesAddedCount: z
      .int32()
      .meta({
        description:
          'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'EXAMPLE', 'TEMPLATE'])
      .meta({ description: 'Required. The type of the training phrase.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an example that the agent is trained on.' })

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrase = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowV2beta1IntentSchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
      })
      .exactOptional(),
    defaultResponsePlatforms: z
      .array(
        z.enum([
          'PLATFORM_UNSPECIFIED',
          'FACEBOOK',
          'SLACK',
          'TELEGRAM',
          'KIK',
          'SKYPE',
          'LINE',
          'VIBER',
          'ACTIONS_ON_GOOGLE',
          'TELEPHONY',
          'GOOGLE_HANGOUTS',
        ]),
      )
      .meta({
        description:
          'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The name of this intent.' })
      .exactOptional(),
    endInteraction: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
        description:
          'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
      })
      .exactOptional(),
    followupIntentInfo: z
      .array(GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema)
      .meta({
        description:
          'Output only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
        readOnly: true,
      })
      .exactOptional(),
    inputContextNames: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of context names required for this intent to be triggered. Formats: - `projects//agent/sessions/-/contexts/` - `projects//locations//agent/sessions/-/contexts/`',
      })
      .exactOptional(),
    isFallback: z
      .boolean()
      .meta({ description: 'Optional. Indicates whether this is a fallback intent.' })
      .exactOptional(),
    liveAgentHandoff: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      })
      .exactOptional(),
    messages: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageSchema)
      .meta({
        description:
          'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
      })
      .exactOptional(),
    mlDisabled: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
      })
      .exactOptional(),
    mlEnabled: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether Machine Learning is enabled for the intent. Note: If `ml_enabled` setting is set to false, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off. DEPRECATED! Please use `ml_disabled` field instead. NOTE: If both `ml_enabled` and `ml_disabled` are either not set or false, then the default value is determined as follows: - Before April 15th, 2018 the default is: ml_enabled = false / ml_disabled = true. - After April 15th, 2018 the default is: ml_enabled = true / ml_disabled = false.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Supported formats: - `projects//agent/intents/` - `projects//locations//agent/intents/`',
      })
      .exactOptional(),
    outputContexts: z
      .array(GoogleCloudDialogflowV2beta1ContextSchema)
      .meta({
        description:
          'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudDialogflowV2beta1IntentParameterSchema)
      .meta({ description: 'Optional. The collection of parameters associated with the intent.' })
      .exactOptional(),
    parentFollowupIntentName: z
      .string()
      .meta({
        description:
          'Optional. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
      })
      .exactOptional(),
    priority: z
      .int32()
      .meta({
        description:
          'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      })
      .exactOptional(),
    resetContexts: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
      })
      .exactOptional(),
    rootFollowupIntentName: z
      .string()
      .meta({
        description:
          'Output only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. Format: `projects//agent/intents/`.',
        readOnly: true,
      })
      .exactOptional(),
    trainingPhrases: z
      .array(GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema)
      .meta({ description: 'Optional. The collection of examples that the agent is trained on.' })
      .exactOptional(),
    webhookState: z
      .enum([
        'WEBHOOK_STATE_UNSPECIFIED',
        'WEBHOOK_STATE_ENABLED',
        'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING',
      ])
      .meta({ description: 'Optional. Indicates whether webhooks are enabled for the intent.' })
      .exactOptional(),
  })
  .meta({
    description:
      "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
  })

export type GoogleCloudDialogflowV2beta1Intent = z.infer<
  typeof GoogleCloudDialogflowV2beta1IntentSchema
>

export const GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema = z
  .object({
    intents: z
      .array(GoogleCloudDialogflowV2beta1IntentSchema)
      .meta({ description: 'The collection of updated or created intents.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Intents.BatchUpdateIntents.' })

export type GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema
>

export const GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema = z
  .object({
    conversationProfile: z
      .string()
      .meta({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      })
      .exactOptional(),
    participantRole: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'])
      .meta({
        description:
          'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
      })
      .exactOptional(),
    suggestionFeatureType: z
      .enum([
        'TYPE_UNSPECIFIED',
        'ARTICLE_SUGGESTION',
        'FAQ',
        'SMART_REPLY',
        'CONVERSATION_SUMMARIZATION',
      ])
      .meta({ description: 'Required. The type of the suggestion feature to remove.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.',
  })

export type GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1MessageAnnotationSchema = z
  .object({
    containEntities: z
      .boolean()
      .meta({ description: 'Required. Indicates whether the text message contains entities.' })
      .exactOptional(),
    parts: z
      .array(GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema)
      .meta({
        description:
          'Optional. The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of annotation for the message.' })

export type GoogleCloudDialogflowV2beta1MessageAnnotation = z.infer<
  typeof GoogleCloudDialogflowV2beta1MessageAnnotationSchema
>

export const GoogleCloudDialogflowV2beta1SentimentSchema = z
  .object({
    magnitude: z
      .float32()
      .meta({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
  })

export type GoogleCloudDialogflowV2beta1Sentiment = z.infer<
  typeof GoogleCloudDialogflowV2beta1SentimentSchema
>

export const GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema = z
  .object({
    queryTextSentiment: GoogleCloudDialogflowV2beta1SentimentSchema.meta({
      description: 'The sentiment analysis result for `query_text`.',
    }).exactOptional(),
  })
  .meta({
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
  })

export type GoogleCloudDialogflowV2beta1SentimentAnalysisResult = z.infer<
  typeof GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowV2beta1MessageSchema = z
  .object({
    content: z.string().meta({ description: 'Required. The message content.' }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the message was created in Contact Center AI.',
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      })
      .exactOptional(),
    messageAnnotation: GoogleCloudDialogflowV2beta1MessageAnnotationSchema.meta({
      description: 'Output only. The annotation for the message.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
      })
      .exactOptional(),
    participant: z
      .string()
      .meta({
        description: 'Output only. The participant that sends this message.',
        readOnly: true,
      })
      .exactOptional(),
    participantRole: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'])
      .meta({ description: 'Output only. The role of the participant.', readOnly: true })
      .exactOptional(),
    sendTime: z
      .string()
      .meta({ description: 'Optional. The time when the message was sent.' })
      .exactOptional(),
    sentimentAnalysis: GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema.meta({
      description: 'Output only. The sentiment analysis result for the message.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Represents a message posted into a conversation.' })

export type GoogleCloudDialogflowV2beta1Message = z.infer<
  typeof GoogleCloudDialogflowV2beta1MessageSchema
>

export const GoogleCloudDialogflowV2beta1ConversationEventSchema = z
  .object({
    conversation: z
      .string()
      .meta({
        description:
          'Required. The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
      })
      .exactOptional(),
    errorStatus: GoogleRpcStatusSchema.meta({
      description:
        'Optional. More detailed information about an error. Only set for type UNRECOVERABLE_ERROR_IN_PHONE_CALL.',
    }).exactOptional(),
    newMessagePayload: GoogleCloudDialogflowV2beta1MessageSchema.meta({
      description: 'Payload of NEW_MESSAGE event.',
    }).exactOptional(),
    type: z
      .enum([
        'TYPE_UNSPECIFIED',
        'CONVERSATION_STARTED',
        'CONVERSATION_FINISHED',
        'HUMAN_INTERVENTION_NEEDED',
        'NEW_MESSAGE',
        'UNRECOVERABLE_ERROR',
      ])
      .meta({ description: 'Required. The type of the event that this notification refers to.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
  })

export type GoogleCloudDialogflowV2beta1ConversationEvent = z.infer<
  typeof GoogleCloudDialogflowV2beta1ConversationEventSchema
>

export const GoogleCloudDialogflowV2beta1EventInputSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. The unique identifier of the event.' })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
  })

export type GoogleCloudDialogflowV2beta1EventInput = z.infer<
  typeof GoogleCloudDialogflowV2beta1EventInputSchema
>

export const GoogleCloudDialogflowV2beta1ExportAgentResponseSchema = z
  .object({
    agentContent: z
      .string()
      .meta({ description: 'Zip compressed raw byte content for agent.' })
      .exactOptional(),
    agentUri: z
      .string()
      .meta({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowV2beta1ExportAgentResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1ExportAgentResponseSchema
>

export const GoogleCloudDialogflowV2beta1GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Required. The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Google Cloud Storage location for the output.' })

export type GoogleCloudDialogflowV2beta1GcsDestination = z.infer<
  typeof GoogleCloudDialogflowV2beta1GcsDestinationSchema
>

export const GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema = z
  .object({
    exportedGcsDestination: GoogleCloudDialogflowV2beta1GcsDestinationSchema.meta({
      description: 'Cloud Storage file path of the exported data.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata related to the Export Data Operations (e.g. ExportDocument).' })

export type GoogleCloudDialogflowV2beta1ExportOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1FaqAnswerSchema = z
  .object({
    answer: z
      .string()
      .meta({ description: 'The piece of text from the `source` knowledge base document.' })
      .exactOptional(),
    answerRecord: z
      .string()
      .meta({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      })
      .exactOptional(),
    question: z.string().meta({ description: 'The corresponding FAQ question.' }).exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents answer from "frequently asked questions".' })

export type GoogleCloudDialogflowV2beta1FaqAnswer = z.infer<
  typeof GoogleCloudDialogflowV2beta1FaqAnswerSchema
>

export const GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema = z
  .object({
    articleAnswers: z
      .array(GoogleCloudDialogflowV2beta1ArticleAnswerSchema)
      .meta({ description: 'Output only. Articles ordered by score in descending order.' })
      .exactOptional(),
    contextSize: z
      .int32()
      .meta({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesResponse.context_size field in the request if there aren't that many messages in the conversation.",
      })
      .exactOptional(),
    latestMessage: z
      .string()
      .meta({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Participants.SuggestArticles.' })

export type GoogleCloudDialogflowV2beta1SuggestArticlesResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema
>

export const GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema = z
  .object({
    contextSize: z
      .int32()
      .meta({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
      })
      .exactOptional(),
    faqAnswers: z
      .array(GoogleCloudDialogflowV2beta1FaqAnswerSchema)
      .meta({ description: 'Output only. Answers extracted from FAQ documents.' })
      .exactOptional(),
    latestMessage: z
      .string()
      .meta({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Participants.SuggestFaqAnswers.' })

export type GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema
>

export const GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema = z
  .object({
    answerRecord: z
      .string()
      .meta({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    reply: z.string().meta({ description: 'The content of the reply.' }).exactOptional(),
  })
  .meta({ description: 'Represents a smart reply answer.' })

export type GoogleCloudDialogflowV2beta1SmartReplyAnswer = z.infer<
  typeof GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema
>

export const GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema = z
  .object({
    contextSize: z
      .int32()
      .meta({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      })
      .exactOptional(),
    latestMessage: z
      .string()
      .meta({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      })
      .exactOptional(),
    smartReplyAnswers: z
      .array(GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema)
      .meta({
        description:
          'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Participants.SuggestSmartReplies.' })

export type GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema
>

export const GoogleCloudDialogflowV2beta1SuggestionResultSchema = z
  .object({
    error: GoogleRpcStatusSchema.meta({
      description: 'Error status if the request failed.',
    }).exactOptional(),
    suggestArticlesResponse: GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema.meta({
      description: 'SuggestArticlesResponse if request is for ARTICLE_SUGGESTION.',
    }).exactOptional(),
    suggestFaqAnswersResponse: GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema.meta({
      description: 'SuggestFaqAnswersResponse if request is for FAQ_ANSWER.',
    }).exactOptional(),
    suggestSmartRepliesResponse: GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema.meta(
      { description: 'SuggestSmartRepliesResponse if request is for SMART_REPLY.' },
    ).exactOptional(),
  })
  .meta({
    description:
      'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
  })

export type GoogleCloudDialogflowV2beta1SuggestionResult = z.infer<
  typeof GoogleCloudDialogflowV2beta1SuggestionResultSchema
>

export const GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema = z
  .object({
    conversation: z
      .string()
      .meta({
        description:
          'The conversation this notification refers to. Format: `projects//conversations/`.',
      })
      .exactOptional(),
    participant: z
      .string()
      .meta({
        description:
          'The participant that the suggestion is compiled for. And This field is used to call Participants.ListSuggestions API. Format: `projects//conversations//participants/`. It will not be set in legacy workflow. HumanAgentAssistantConfig.name for more information.',
      })
      .exactOptional(),
    suggestionResults: z
      .array(GoogleCloudDialogflowV2beta1SuggestionResultSchema)
      .meta({
        description:
          'The suggestion results payload that this notification refers to. It will only be set when HumanAgentAssistantConfig.SuggestionConfig.group_suggestion_responses sets to true.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Output only. Represents a notification sent to Pub/Sub subscribers for agent assistant events in a specific conversation.',
  })

export type GoogleCloudDialogflowV2beta1HumanAgentAssistantEvent = z.infer<
  typeof GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema
>

export const GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema = z
  .object({
    warnings: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'Includes details about skipped documents or any other warnings.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowV2beta1ImportDocumentsResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema = z
  .object({
    answer: z
      .string()
      .meta({
        description:
          'The piece of text from the `source` knowledge base document that answers this conversational query.',
      })
      .exactOptional(),
    faqQuestion: z
      .string()
      .meta({
        description:
          'The corresponding FAQ question if the answer was extracted from a FAQ Document, empty otherwise.',
      })
      .exactOptional(),
    matchConfidence: z
      .float32()
      .meta({
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query. The range is from 0.0 (completely uncertain) to 1.0 (completely certain). Note: The confidence score is likely to vary somewhat (possibly even for identical requests), as the underlying model is under constant improvement. It may be deprecated in the future. We recommend using `match_confidence_level` which should be generally more stable.",
      })
      .exactOptional(),
    matchConfidenceLevel: z
      .enum(['MATCH_CONFIDENCE_LEVEL_UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH'])
      .meta({
        description:
          "The system's confidence level that this knowledge answer is a good match for this conversational query. NOTE: The confidence level for a given `` pair may change without notice, as it depends on models that are constantly being improved. However, it will change less frequently than the confidence score below, and should be preferred for referencing the quality of an answer.",
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//knowledgeBases//documents/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An answer from Knowledge Connector.' })

export type GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswer = z.infer<
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema = z
  .object({
    answers: z
      .array(GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema)
      .meta({ description: 'A list of answers from Knowledge Connector.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of querying a Knowledge base.' })

export type GoogleCloudDialogflowV2beta1KnowledgeAnswers = z.infer<
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema = z
  .object({
    exportOperationMetadata: GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema.meta({
      description: 'Metadata for the Export Data Operation such as the destination of export.',
    }).exactOptional(),
    knowledgeBase: z
      .string()
      .meta({ description: 'The name of the knowledge base interacted with during the operation.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'])
      .meta({
        description: 'Required. Output only. The current state of this operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowV2beta1KnowledgeOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema = z
  .object({
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Optional. The version of the protocol used for this request. This field is AoG-specific.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
  })

export type GoogleCloudDialogflowV2beta1OriginalDetectIntentRequest = z.infer<
  typeof GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema
>

export const GoogleCloudDialogflowV2beta1QueryResultSchema = z
  .object({
    action: z
      .string()
      .meta({ description: 'The action name from the matched intent.' })
      .exactOptional(),
    allRequiredParamsPresent: z
      .boolean()
      .meta({
        description:
          "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
      })
      .exactOptional(),
    cancelsSlotFilling: z
      .boolean()
      .meta({
        description:
          'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
      })
      .exactOptional(),
    diagnosticInfo: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
      })
      .exactOptional(),
    fulfillmentMessages: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageSchema)
      .meta({ description: 'The collection of rich messages to present to the user.' })
      .exactOptional(),
    fulfillmentText: z
      .string()
      .meta({
        description:
          'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
      })
      .exactOptional(),
    intent: GoogleCloudDialogflowV2beta1IntentSchema.meta({
      description:
        'The intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name`, `display_name`, `end_interaction` and `is_fallback`.',
    }).exactOptional(),
    intentDetectionConfidence: z
      .float32()
      .meta({
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
      })
      .exactOptional(),
    knowledgeAnswers: GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema.meta({
      description:
        'The result from Knowledge Connector (if any), ordered by decreasing `KnowledgeAnswers.match_confidence`.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
      })
      .exactOptional(),
    outputContexts: z
      .array(GoogleCloudDialogflowV2beta1ContextSchema)
      .meta({
        description:
          'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      })
      .exactOptional(),
    queryText: z
      .string()
      .meta({
        description:
          'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
      })
      .exactOptional(),
    sentimentAnalysisResult: GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema.meta({
      description:
        'The sentiment analysis result, which depends on the `sentiment_analysis_request_config` specified in the request.',
    }).exactOptional(),
    speechRecognitionConfidence: z
      .float32()
      .meta({
        description:
          "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
      })
      .exactOptional(),
    webhookPayload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
      })
      .exactOptional(),
    webhookSource: z
      .string()
      .meta({
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of conversational query or event processing.' })

export type GoogleCloudDialogflowV2beta1QueryResult = z.infer<
  typeof GoogleCloudDialogflowV2beta1QueryResultSchema
>

export const GoogleCloudDialogflowV2beta1SessionEntityTypeSchema = z
  .object({
    entities: z
      .array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema)
      .meta({
        description:
          'Required. The collection of entities associated with this session entity type.',
      })
      .exactOptional(),
    entityOverrideMode: z
      .enum([
        'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
        'ENTITY_OVERRIDE_MODE_OVERRIDE',
        'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
      ])
      .meta({
        description:
          'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The unique identifier of this session entity type. Supported formats: - `projects//agent/sessions//entityTypes/` - `projects//locations//agent/sessions//entityTypes/` - `projects//agent/environments//users//sessions//entityTypes/` - `projects//locations//agent/environments/ /users//sessions//entityTypes/` If `Location ID` is not specified we assume default 'us' location. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
  })

export type GoogleCloudDialogflowV2beta1SessionEntityType = z.infer<
  typeof GoogleCloudDialogflowV2beta1SessionEntityTypeSchema
>

export const GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema = z
  .object({
    conversationProfile: z
      .string()
      .meta({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      })
      .exactOptional(),
    participantRole: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER'])
      .meta({
        description:
          'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
      })
      .exactOptional(),
    suggestionFeatureType: z
      .enum([
        'TYPE_UNSPECIFIED',
        'ARTICLE_SUGGESTION',
        'FAQ',
        'SMART_REPLY',
        'CONVERSATION_SUMMARIZATION',
      ])
      .meta({ description: 'Required. The type of the suggestion feature to add or update.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.' })

export type GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1WebhookRequestSchema = z
  .object({
    alternativeQueryResults: z
      .array(GoogleCloudDialogflowV2beta1QueryResultSchema)
      .meta({ description: 'Alternative query results from KnowledgeService.' })
      .exactOptional(),
    originalDetectIntentRequest: GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema.meta(
      {
        description:
          'Optional. The contents of the original request that was passed to `[Streaming]DetectIntent` call.',
      },
    ).exactOptional(),
    queryResult: GoogleCloudDialogflowV2beta1QueryResultSchema.meta({
      description:
        'The result of the conversational query or event processing. Contains the same value as `[Streaming]DetectIntentResponse.query_result`.',
    }).exactOptional(),
    responseId: z
      .string()
      .meta({
        description:
          'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
      })
      .exactOptional(),
    session: z
      .string()
      .meta({
        description:
          'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Supported formats: - `projects//agent/sessions/, - `projects//locations//agent/sessions/`, - `projects//agent/environments//users//sessions/`, - `projects//locations//agent/environments//users//sessions/`,',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for a webhook call.' })

export type GoogleCloudDialogflowV2beta1WebhookRequest = z.infer<
  typeof GoogleCloudDialogflowV2beta1WebhookRequestSchema
>

export const GoogleCloudDialogflowV2beta1WebhookResponseSchema = z
  .object({
    endInteraction: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      })
      .exactOptional(),
    followupEventInput: GoogleCloudDialogflowV2beta1EventInputSchema.meta({
      description:
        'Optional. Invokes the supplied events. When this field is set, Dialogflow ignores the `fulfillment_text`, `fulfillment_messages`, and `payload` fields.',
    }).exactOptional(),
    fulfillmentMessages: z
      .array(GoogleCloudDialogflowV2beta1IntentMessageSchema)
      .meta({
        description:
          'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
      })
      .exactOptional(),
    fulfillmentText: z
      .string()
      .meta({
        description:
          'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
      })
      .exactOptional(),
    liveAgentHandoff: z
      .boolean()
      .meta({
        description:
          'Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      })
      .exactOptional(),
    outputContexts: z
      .array(GoogleCloudDialogflowV2beta1ContextSchema)
      .meta({
        description:
          'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
      })
      .exactOptional(),
    payload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
      })
      .exactOptional(),
    sessionEntityTypes: z
      .array(GoogleCloudDialogflowV2beta1SessionEntityTypeSchema)
      .meta({
        description:
          'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
  })

export type GoogleCloudDialogflowV2beta1WebhookResponse = z.infer<
  typeof GoogleCloudDialogflowV2beta1WebhookResponseSchema
>

export const GoogleCloudDialogflowV3alpha1TurnSignalsSchema = z
  .object({
    agentEscalated: z
      .boolean()
      .meta({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' })
      .exactOptional(),
    dtmfUsed: z
      .boolean()
      .meta({ description: 'Whether user was using DTMF input.' })
      .exactOptional(),
    failureReasons: z
      .array(z.enum(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK']))
      .meta({ description: 'Failure reasons of the turn.' })
      .exactOptional(),
    noMatch: z.boolean().meta({ description: 'Whether NLU predicted NO_MATCH.' }).exactOptional(),
    noUserInput: z
      .boolean()
      .meta({ description: 'Whether user provided no input.' })
      .exactOptional(),
    reachedEndPage: z
      .boolean()
      .meta({ description: 'Whether turn resulted in End Session page.' })
      .exactOptional(),
    triggeredAbandonmentEvent: z
      .boolean()
      .meta({
        description:
          'Whether agent has triggered the event corresponding to user abandoning the conversation.',
      })
      .exactOptional(),
    userEscalated: z
      .boolean()
      .meta({ description: 'Whether user was specifically asking for a live agent.' })
      .exactOptional(),
    webhookStatuses: z
      .array(z.string())
      .meta({ description: 'Human-readable statuses of the webhooks triggered during this turn.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  })

export type GoogleCloudDialogflowV3alpha1TurnSignals = z.infer<
  typeof GoogleCloudDialogflowV3alpha1TurnSignalsSchema
>

export const GoogleCloudDialogflowV3alpha1ConversationSignalsSchema = z
  .object({
    turnSignals: GoogleCloudDialogflowV3alpha1TurnSignalsSchema.meta({
      description: 'Required. Turn signals for the current turn.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  })

export type GoogleCloudDialogflowV3alpha1ConversationSignals = z.infer<
  typeof GoogleCloudDialogflowV3alpha1ConversationSignalsSchema
>

export const GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema = z
  .object({
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'])
      .meta({
        description: 'Required. Output only. The current state of this operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for CreateDocument operation.' })

export type GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for DeleteDocument operation.' })

export type GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ImportDocuments operation.' })

export type GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema = z
  .object({
    warnings: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'Includes details about skipped documents or any other warnings.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowV3alpha1ImportDocumentsResponse = z.infer<
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ReloadDocument operation.' })

export type GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema = z
  .object({
    genericMetadata: GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.meta({
      description: 'The generic information of the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for UpdateDocument operation.' })

export type GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudLocationLocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type GoogleCloudLocationLocation = z.infer<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = z
  .object({
    locations: z
      .array(GoogleCloudLocationLocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type GoogleCloudLocationListLocationsResponse = z.infer<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/dialogflow':
          'View, manage and query your Dialogflow agents',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/dialogflow':
          'View, manage and query your Dialogflow agents',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV3beta1AgentTestCasesCalculateCoverageHandler = defineHandler({
  param: z.object({ agent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    type: z
      .enum(['COVERAGE_TYPE_UNSPECIFIED', 'INTENT', 'PAGE_TRANSITION', 'TRANSITION_ROUTE_GROUP'])
      .exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema,
})

export const postV3beta1BaseVersionCompareVersionsHandler = defineHandler({
  param: z.object({ baseVersion: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema,
  response: GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema,
})

export const postV3beta1EnvironmentDeployFlowHandler = defineHandler({
  param: z.object({ environment: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV3beta1EnvironmentRunContinuousTestHandler = defineHandler({
  param: z.object({ environment: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV3beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const deleteV3beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV3beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema,
  response: GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema,
})

export const getV3beta1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudLocationListLocationsResponseSchema,
})

export const getV3beta1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV3beta1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const postV3beta1NameExportHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV3beta1NameLoadHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV3beta1NameLookupEnvironmentHistoryHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema,
})

export const postV3beta1NameRestoreHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV3beta1NameRunHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV3beta1NameStartHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema,
  response: GoogleCloudDialogflowCxV3beta1ExperimentSchema,
})

export const postV3beta1NameStopHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema,
  response: GoogleCloudDialogflowCxV3beta1ExperimentSchema,
})

export const postV3beta1NameTrainHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV3beta1NameValidateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema,
  response: GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema,
})

export const getV3beta1ParentAgentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema,
})

export const postV3beta1ParentAgentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1AgentSchema,
  response: GoogleCloudDialogflowCxV3beta1AgentSchema,
})

export const getV3beta1ParentChangelogsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema,
})

export const getV3beta1ParentContinuousTestResultsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema,
})

export const getV3beta1ParentDeploymentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema,
})

export const getV3beta1ParentEntityTypesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema,
})

export const postV3beta1ParentEntityTypesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema,
  response: GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema,
})

export const getV3beta1ParentEnvironmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema,
})

export const postV3beta1ParentEnvironmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1EnvironmentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV3beta1ParentExperimentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema,
})

export const postV3beta1ParentExperimentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1ExperimentSchema,
  response: GoogleCloudDialogflowCxV3beta1ExperimentSchema,
})

export const getV3beta1ParentFlowsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema,
})

export const postV3beta1ParentFlowsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1FlowSchema,
  response: GoogleCloudDialogflowCxV3beta1FlowSchema,
})

export const postV3beta1ParentFlowsImportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV3beta1ParentIntentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    intentView: z
      .enum(['INTENT_VIEW_UNSPECIFIED', 'INTENT_VIEW_PARTIAL', 'INTENT_VIEW_FULL'])
      .exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema,
})

export const postV3beta1ParentIntentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1IntentSchema,
  response: GoogleCloudDialogflowCxV3beta1IntentSchema,
})

export const getV3beta1ParentPagesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema,
})

export const postV3beta1ParentPagesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1PageSchema,
  response: GoogleCloudDialogflowCxV3beta1PageSchema,
})

export const getV3beta1ParentResultsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema,
})

export const getV3beta1ParentSecuritySettingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema,
})

export const postV3beta1ParentSecuritySettingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema,
  response: GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema,
})

export const getV3beta1ParentTestCasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['TEST_CASE_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema,
})

export const postV3beta1ParentTestCasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1TestCaseSchema,
  response: GoogleCloudDialogflowCxV3beta1TestCaseSchema,
})

export const postV3beta1ParentTestCasesBatchDeleteHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV3beta1ParentTestCasesBatchRunHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV3beta1ParentTestCasesExportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV3beta1ParentTestCasesImportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV3beta1ParentTransitionRouteGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema,
})

export const postV3beta1ParentTransitionRouteGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema,
  response: GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema,
})

export const getV3beta1ParentVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema,
})

export const postV3beta1ParentVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1VersionSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV3beta1ParentWebhooksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema,
})

export const postV3beta1ParentWebhooksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1WebhookSchema,
  response: GoogleCloudDialogflowCxV3beta1WebhookSchema,
})

export const postV3beta1SessionDetectIntentHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema,
  response: GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema,
})

export const postV3beta1SessionFulfillIntentHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema,
  response: GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema,
})

export const postV3beta1SessionMatchIntentHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema,
  response: GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema,
})
