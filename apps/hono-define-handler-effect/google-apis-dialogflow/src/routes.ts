import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudDialogflowCxV3InputAudioConfigSchema = Schema.Struct({
  audioEncoding: Schema.optionalKey(
    Schema.Literals([
      'AUDIO_ENCODING_UNSPECIFIED',
      'AUDIO_ENCODING_LINEAR_16',
      'AUDIO_ENCODING_FLAC',
      'AUDIO_ENCODING_MULAW',
      'AUDIO_ENCODING_AMR',
      'AUDIO_ENCODING_AMR_WB',
      'AUDIO_ENCODING_OGG_OPUS',
      'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE',
    ]).annotate({ description: 'Required. Audio encoding of the audio content to process.' }),
  ),
  enableWordInfo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
    }),
  ),
  modelVariant: Schema.optionalKey(
    Schema.Literals([
      'SPEECH_MODEL_VARIANT_UNSPECIFIED',
      'USE_BEST_AVAILABLE',
      'USE_STANDARD',
      'USE_ENHANCED',
    ]).annotate({ description: 'Optional. Which variant of the Speech model to use.' }),
  ),
  phraseHints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
    }),
  ),
  sampleRateHertz: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
    }),
  ),
  singleUtterance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
    }),
  ),
}).annotate({ description: 'Instructs the speech recognizer on how to process the audio content.' })

export type GoogleCloudDialogflowCxV3InputAudioConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3InputAudioConfigSchema
>

export const GoogleCloudDialogflowCxV3AudioInputSchema = Schema.Struct({
  audio: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
    }),
  ),
  config: Schema.optionalKey(
    GoogleCloudDialogflowCxV3InputAudioConfigSchema.annotate({
      description: 'Required. Instructs the speech recognizer how to process the speech audio.',
    }),
  ),
}).annotate({ description: 'Represents the natural speech audio to be processed.' })

export type GoogleCloudDialogflowCxV3AudioInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3AudioInputSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudDialogflowCxV3TestErrorSchema = Schema.Struct({
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'The status associated with the test.' }),
  ),
  testCase: Schema.optionalKey(
    Schema.String.annotate({ description: 'The test case resource name.' }),
  ),
  testTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the test was completed.' }),
  ),
}).annotate({ description: 'Error info for running a test.' })

export type GoogleCloudDialogflowCxV3TestError = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TestErrorSchema
>

export const GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3TestErrorSchema).annotate({
      description: 'The test errors.',
    }),
  ),
}).annotate({
  description: 'Metadata returned for the TestCases.BatchRunTestCases long running operation.',
})

export type GoogleCloudDialogflowCxV3BatchRunTestCasesMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3DtmfInputSchema = Schema.Struct({
  digits: Schema.optionalKey(Schema.String.annotate({ description: 'The dtmf digits.' })),
  finishDigit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The finish digit (if any).' }),
  ),
}).annotate({ description: 'Represents the input for dtmf event.' })

export type GoogleCloudDialogflowCxV3DtmfInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3DtmfInputSchema
>

export const GoogleCloudDialogflowCxV3EventInputSchema = Schema.Struct({
  event: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the event.' })),
}).annotate({ description: 'Represents the event to trigger.' })

export type GoogleCloudDialogflowCxV3EventInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3EventInputSchema
>

export const GoogleCloudDialogflowCxV3IntentInputSchema = Schema.Struct({
  intent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
    }),
  ),
}).annotate({
  description:
    'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
})

export type GoogleCloudDialogflowCxV3IntentInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3IntentInputSchema
>

export const GoogleCloudDialogflowCxV3TextInputSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
    }),
  ),
}).annotate({ description: 'Represents the natural language text to be processed.' })

export type GoogleCloudDialogflowCxV3TextInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TextInputSchema
>

export const GoogleCloudDialogflowCxV3QueryInputSchema = Schema.Struct({
  audio: Schema.optionalKey(
    GoogleCloudDialogflowCxV3AudioInputSchema.annotate({
      description: 'The natural language speech audio to be processed.',
    }),
  ),
  dtmf: Schema.optionalKey(
    GoogleCloudDialogflowCxV3DtmfInputSchema.annotate({
      description: 'The DTMF event to be handled.',
    }),
  ),
  event: Schema.optionalKey(
    GoogleCloudDialogflowCxV3EventInputSchema.annotate({
      description: 'The event to be triggered.',
    }),
  ),
  intent: Schema.optionalKey(
    GoogleCloudDialogflowCxV3IntentInputSchema.annotate({
      description: 'The intent to be triggered.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
    }),
  ),
  text: Schema.optionalKey(
    GoogleCloudDialogflowCxV3TextInputSchema.annotate({
      description: 'The natural language text to be processed.',
    }),
  ),
}).annotate({
  description:
    'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
})

export type GoogleCloudDialogflowCxV3QueryInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3QueryInputSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema = Schema.Struct({
  enableSentimentAnalysis: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether sentiment analysis is enabled.' }),
  ),
  injectedParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Parameters that need to be injected into the conversation during intent detection.',
    }),
  ),
  input: Schema.optionalKey(
    GoogleCloudDialogflowCxV3QueryInputSchema.annotate({
      description: 'Supports text input, event input, dtmf input in the test case.',
    }),
  ),
  isWebhookEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
    }),
  ),
}).annotate({ description: 'The input from the human user.' })

export type GoogleCloudDialogflowCxV3ConversationTurnUserInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description: "Custom metadata. Dialogflow doesn't impose any structure on this.",
    }),
  ),
}).annotate({
  description:
    "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
})

export type GoogleCloudDialogflowCxV3ResponseMessageConversationSuccess = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema = Schema.Struct(
  {},
).annotate({
  description:
    'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
})

export type GoogleCloudDialogflowCxV3ResponseMessageEndInteraction = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
    }),
  ),
}).annotate({
  description:
    'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
})

export type GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoff = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema = Schema.Struct({
  allowPlaybackInterruption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
      readOnly: true,
    }),
  ),
  audio: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
    }),
  ),
}).annotate({ description: 'Represents one segment of audio.' })

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema = Schema.Struct({
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema).annotate({
      description: 'Segments this audio response is composed of.',
    }),
  ),
}).annotate({
  description:
    'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
})

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudio = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema = Schema.Struct({
  allowPlaybackInterruption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
      readOnly: true,
    }),
  ),
  ssml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The raw text to be synthesized.' }),
  ),
}).annotate({
  description:
    'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
})

export type GoogleCloudDialogflowCxV3ResponseMessageOutputAudioText = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema = Schema.Struct({
  allowPlaybackInterruption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
      readOnly: true,
    }),
  ),
  audioUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
    }),
  ),
}).annotate({
  description: 'Specifies an audio clip to be played by the client as part of the response.',
})

export type GoogleCloudDialogflowCxV3ResponseMessagePlayAudio = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema = Schema.Struct({
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
    }),
  ),
}).annotate({
  description:
    'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
})

export type GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCall = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageTextSchema = Schema.Struct({
  allowPlaybackInterruption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
      readOnly: true,
    }),
  ),
  text: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. A collection of text responses.',
    }),
  ),
}).annotate({ description: 'The text response message.' })

export type GoogleCloudDialogflowCxV3ResponseMessageText = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageTextSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
    }),
  ),
  conversationSuccess: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema.annotate({
      description: 'Indicates that the conversation succeeded.',
    }),
  ),
  endInteraction: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema.annotate({
      description:
        "Output only. A signal that indicates the interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only when the conversation reaches `END_SESSION` page. It is not supposed to be defined by the user. It's guaranteed that there is at most one such message in each response.",
      readOnly: true,
    }),
  ),
  liveAgentHandoff: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema.annotate({
      description: 'Hands off conversation to a human agent.',
    }),
  ),
  mixedAudio: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema.annotate({
      description:
        'Output only. An audio response message composed of both the synthesized Dialogflow agent responses and responses defined via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
      readOnly: true,
    }),
  ),
  outputAudioText: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema.annotate({
      description:
        'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description: 'Returns a response containing a custom, platform-specific payload.',
    }),
  ),
  playAudio: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema.annotate({
      description:
        'Signal that the client should play an audio clip hosted at a client-specific URI. Dialogflow uses this to construct mixed_audio. However, Dialogflow itself does not try to read or process the URI in any way.',
    }),
  ),
  telephonyTransferCall: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema.annotate({
      description:
        'A signal that the client should transfer the phone call connected to this agent to a third-party endpoint.',
    }),
  ),
  text: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessageTextSchema.annotate({
      description: 'Returns a text response.',
    }),
  ),
}).annotate({
  description:
    'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
})

export type GoogleCloudDialogflowCxV3ResponseMessage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ResponseMessageSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesType = {
  cases?: readonly Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema
  >[]
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: Schema.Codec<
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesType,
  unknown
> = Schema.Struct({
  cases: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(() => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema),
    ).annotate({ description: 'A list of cascading if-else conditions.' }),
  ),
}).annotate({
  description:
    'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
})

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCases = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseType = {
  caseContent?: readonly Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema
  >[]
  condition?: string
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: Schema.Codec<
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseType,
  unknown
> = Schema.Struct({
  caseContent: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        () => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema,
      ),
    ).annotate({ description: 'A list of case content.' }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
    }),
  ),
}).annotate({
  description:
    'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
})

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentType = {
  additionalCases?: Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema
  >
  message?: Schema.Schema.Type<typeof GoogleCloudDialogflowCxV3ResponseMessageSchema>
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: Schema.Codec<
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentType,
  unknown
> = Schema.Struct({
  additionalCases: Schema.optionalKey(
    Schema.suspend(() => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema).annotate({
      description: 'Additional cases to be evaluated.',
    }),
  ),
  message: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ResponseMessageSchema.annotate({ description: 'Returned message.' }),
  ),
}).annotate({ description: 'The list of messages or conditional cases to activate for this case.' })

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema
  >

export const GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema = Schema.Struct({
  parameter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the parameter.' }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The new value of the parameter. A null value clears the parameter.',
    }),
  ),
}).annotate({ description: 'Setting a parameter value.' })

export type GoogleCloudDialogflowCxV3FulfillmentSetParameterAction = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentSchema = Schema.Struct({
  conditionalCases: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema).annotate({
      description: 'Conditional cases for this fulfillment.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema).annotate({
      description: 'The list of rich message responses to present to the user.',
    }),
  ),
  returnPartialResponses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
    }),
  ),
  setParameterActions: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema).annotate({
      description: 'Set parameter values before executing the webhook.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
    }),
  ),
  webhook: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
    }),
  ),
}).annotate({
  description:
    "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
})

export type GoogleCloudDialogflowCxV3Fulfillment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3FulfillmentSchema
>

export const GoogleCloudDialogflowCxV3EventHandlerSchema = Schema.Struct({
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the event to handle.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier of this event handler.',
      readOnly: true,
    }),
  ),
  targetFlow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
    }),
  ),
  targetPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
  triggerFulfillment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3FulfillmentSchema.annotate({
      description:
        'The fulfillment to call when the event occurs. Handling webhook errors with a fulfillment enabled with webhook could cause infinite loop. It is invalid to specify such fulfillment for a handler handling webhooks.',
    }),
  ),
}).annotate({
  description:
    'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
})

export type GoogleCloudDialogflowCxV3EventHandler = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3EventHandlerSchema
>

export const GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema = Schema.Struct({
  initialPromptFulfillment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3FulfillmentSchema.annotate({
      description:
        'Required. The fulfillment to provide the initial prompt that the agent can present to the user in order to fill the parameter.',
    }),
  ),
  repromptEventHandlers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3EventHandlerSchema).annotate({
      description:
        "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
    }),
  ),
}).annotate({ description: 'Configuration for how the filling of a parameter should be handled.' })

export type GoogleCloudDialogflowCxV3FormParameterFillBehavior = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema
>

export const GoogleCloudDialogflowCxV3FormParameterSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the parameter, unique within the form.',
    }),
  ),
  entityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
    }),
  ),
  fillBehavior: Schema.optionalKey(
    GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema.annotate({
      description: 'Required. Defines fill behavior for the parameter.',
    }),
  ),
  isList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the parameter represents a list of values.',
    }),
  ),
  redact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
    }),
  ),
}).annotate({ description: 'Represents a form parameter.' })

export type GoogleCloudDialogflowCxV3FormParameter = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3FormParameterSchema
>

export const GoogleCloudDialogflowCxV3FormSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3FormParameterSchema).annotate({
      description: 'Parameters to collect from the user.',
    }),
  ),
}).annotate({
  description:
    'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
})

export type GoogleCloudDialogflowCxV3Form = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3FormSchema
>

export const GoogleCloudDialogflowCxV3TransitionRouteSchema = Schema.Struct({
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
    }),
  ),
  intent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier of this transition route.',
      readOnly: true,
    }),
  ),
  targetFlow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
    }),
  ),
  targetPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
  triggerFulfillment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3FulfillmentSchema.annotate({
      description:
        'The fulfillment to call when the condition is satisfied. At least one of `trigger_fulfillment` and `target` must be specified. When both are defined, `trigger_fulfillment` is executed first.',
    }),
  ),
}).annotate({
  description:
    'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
})

export type GoogleCloudDialogflowCxV3TransitionRoute = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TransitionRouteSchema
>

export const GoogleCloudDialogflowCxV3PageSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the page, unique within the flow.',
    }),
  ),
  entryFulfillment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3FulfillmentSchema.annotate({
      description: 'The fulfillment to call when the session is entering the page.',
    }),
  ),
  eventHandlers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3EventHandlerSchema).annotate({
      description:
        'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
    }),
  ),
  form: Schema.optionalKey(
    GoogleCloudDialogflowCxV3FormSchema.annotate({
      description:
        'The form associated with the page, used for collecting parameters relevant to the page.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
  transitionRouteGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
    }),
  ),
  transitionRoutes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3TransitionRouteSchema).annotate({
      description:
        'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
    }),
  ),
}).annotate({
  description:
    'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
})

export type GoogleCloudDialogflowCxV3Page = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3PageSchema
>

export const GoogleCloudDialogflowCxV3TestRunDifferenceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the diff, showing the actual output vs expected output.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'DIFF_TYPE_UNSPECIFIED',
      'INTENT',
      'PAGE',
      'PARAMETERS',
      'UTTERANCE',
    ]).annotate({ description: 'The type of diff.' }),
  ),
}).annotate({
  description: 'The description of differences between original and replayed agent output.',
})

export type GoogleCloudDialogflowCxV3TestRunDifference = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TestRunDifferenceSchema
>

export const GoogleCloudDialogflowCxV3IntentParameterSchema = Schema.Struct({
  entityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
    }),
  ),
  isList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the parameter represents a list of values.',
    }),
  ),
  redact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
    }),
  ),
}).annotate({ description: 'Represents an intent parameter.' })

export type GoogleCloudDialogflowCxV3IntentParameter = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3IntentParameterSchema
>

export const GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema = Schema.Struct({
  parameterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The text for this part.' }),
  ),
}).annotate({ description: 'Represents a part of a training phrase.' })

export type GoogleCloudDialogflowCxV3IntentTrainingPhrasePart = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier of the training phrase.',
    }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema).annotate({
      description:
        'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
    }),
  ),
  repeatCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates how many times this example was added to the intent.',
    }),
  ),
}).annotate({
  description: 'Represents an example that the agent is trained on to identify the intent.',
})

export type GoogleCloudDialogflowCxV3IntentTrainingPhrase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowCxV3IntentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the intent, unique within the agent.',
    }),
  ),
  isFallback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys.contextual" means the intent is a contextual intent.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3IntentParameterSchema).annotate({
      description: 'The collection of parameters associated with the intent.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
    }),
  ),
  trainingPhrases: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema).annotate({
      description:
        'The collection of training phrases the agent is trained on to identify the intent.',
    }),
  ),
}).annotate({
  description:
    "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent. Next ID: 15",
})

export type GoogleCloudDialogflowCxV3Intent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3IntentSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema = Schema.Struct({
  currentPage: Schema.optionalKey(
    GoogleCloudDialogflowCxV3PageSchema.annotate({
      description:
        'The Page on which the utterance was spoken. Only name and displayName will be set.',
    }),
  ),
  diagnosticInfo: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
    }),
  ),
  differences: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3TestRunDifferenceSchema).annotate({
      description:
        'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
      readOnly: true,
    }),
  ),
  sessionParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The session parameters available to the bot at this point.' }),
  ),
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'Response error from the agent in the test result. If set, other output is empty.',
    }),
  ),
  textResponses: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3ResponseMessageTextSchema).annotate({
      description: 'The text responses from the agent for the turn.',
    }),
  ),
  triggeredIntent: Schema.optionalKey(
    GoogleCloudDialogflowCxV3IntentSchema.annotate({
      description: 'The Intent that triggered the response. Only name and displayName will be set.',
    }),
  ),
}).annotate({ description: 'The output from the virtual agent.' })

export type GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnSchema = Schema.Struct({
  userInput: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema.annotate({
      description: 'The user input.',
    }),
  ),
  virtualAgentOutput: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema.annotate({
      description: 'The virtual agent output.',
    }),
  ),
}).annotate({
  description:
    'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
})

export type GoogleCloudDialogflowCxV3ConversationTurn = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ConversationTurnSchema
>

export const GoogleCloudDialogflowCxV3TestCaseResultSchema = Schema.Struct({
  conversationTurns: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3ConversationTurnSchema).annotate({
      description:
        'The conversation turns uttered during the test case replay in chronological order.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Environment where the test was run. If not set, it indicates the draft environment.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
    }),
  ),
  testResult: Schema.optionalKey(
    Schema.Literals(['TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED']).annotate({
      description: 'Whether the test case passed in the agent environment.',
    }),
  ),
  testTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time that the test was run.' }),
  ),
}).annotate({
  description: 'Represents a result from running a test case in an agent environment.',
})

export type GoogleCloudDialogflowCxV3TestCaseResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TestCaseResultSchema
>

export const GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3TestCaseResultSchema).annotate({
      description:
        'The test case results. The detailed conversation turns are empty in this response.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.BatchRunTestCases.' })

export type GoogleCloudDialogflowCxV3BatchRunTestCasesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3ContinuousTestResultSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Literals(['AGGREGATED_TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED']).annotate({
      description:
        'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
    }),
  ),
  runTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the continuous testing run starts.' }),
  ),
  testCaseResults: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of individual test case results names in this continuous test run.',
    }),
  ),
}).annotate({
  description: 'Represents a result from running a test case in an agent environment.',
})

export type GoogleCloudDialogflowCxV3ContinuousTestResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ContinuousTestResultSchema
>

export const GoogleCloudDialogflowCxV3TurnSignalsSchema = Schema.Struct({
  agentEscalated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether agent responded with LiveAgentHandoff fulfillment.',
    }),
  ),
  dtmfUsed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user was using DTMF input.' }),
  ),
  failureReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK']),
    ).annotate({ description: 'Failure reasons of the turn.' }),
  ),
  noMatch: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether NLU predicted NO_MATCH.' }),
  ),
  noUserInput: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user provided no input.' }),
  ),
  reachedEndPage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether turn resulted in End Session page.' }),
  ),
  userEscalated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether user was specifically asking for a live agent.',
    }),
  ),
  webhookStatuses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Human-readable statuses of the webhooks triggered during this turn.',
    }),
  ),
}).annotate({
  description:
    'Collection of all signals that were extracted for a single turn of the conversation.',
})

export type GoogleCloudDialogflowCxV3TurnSignals = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TurnSignalsSchema
>

export const GoogleCloudDialogflowCxV3ConversationSignalsSchema = Schema.Struct({
  turnSignals: Schema.optionalKey(
    GoogleCloudDialogflowCxV3TurnSignalsSchema.annotate({
      description: 'Required. Turn signals for the current turn.',
    }),
  ),
}).annotate({
  description:
    'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
})

export type GoogleCloudDialogflowCxV3ConversationSignals = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ConversationSignalsSchema
>

export const GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']).annotate({
      description: 'Required. Output only. The current state of this operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for CreateDocument operation.' })

export type GoogleCloudDialogflowCxV3CreateDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
    }),
  ),
}).annotate({
  description: 'Metadata associated with the long running operation for Versions.CreateVersion.',
})

export type GoogleCloudDialogflowCxV3CreateVersionOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for DeleteDocument operation.' })

export type GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3DeployFlowMetadataSchema = Schema.Struct({
  testErrors: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3TestErrorSchema).annotate({
      description: 'Errors of running deployment tests.',
    }),
  ),
}).annotate({
  description: 'Metadata returned for the Environments.DeployFlow long running operation.',
})

export type GoogleCloudDialogflowCxV3DeployFlowMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3DeployFlowMetadataSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema = Schema.Struct({
  enableContinuousRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
    }),
  ),
  enablePredeploymentRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
    }),
  ),
  testCases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
    }),
  ),
}).annotate({ description: 'The configuration for continuous tests.' })

export type GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Format: projects//locations//agents//flows//versions/.',
    }),
  ),
}).annotate({ description: 'Configuration for the version.' })

export type GoogleCloudDialogflowCxV3EnvironmentVersionConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema
>

export const GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema = Schema.Struct({
  allowedCaCerts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password for HTTP Basic authentication.' }),
  ),
  requestHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The HTTP request headers to send together with webhook requests.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The webhook URI for receiving POST requests. It must use https protocol.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user name for HTTP Basic authentication.' }),
  ),
}).annotate({ description: 'Represents configuration for a generic web service.' })

export type GoogleCloudDialogflowCxV3WebhookGenericWebService = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema
>

export const GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema = Schema.Struct({
  genericWebService: Schema.optionalKey(
    GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema.annotate({
      description: 'Generic Service configuration of this webhook.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
    }),
  ),
}).annotate({
  description:
    'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
})

export type GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema
>

export const GoogleCloudDialogflowCxV3WebhookSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the webhook is disabled.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the webhook, unique within the agent.',
    }),
  ),
  genericWebService: Schema.optionalKey(
    GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema.annotate({
      description: 'Configuration for a generic web service.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
    }),
  ),
  serviceDirectory: Schema.optionalKey(
    GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema.annotate({
      description:
        'Configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
    }),
  ),
}).annotate({
  description:
    "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
})

export type GoogleCloudDialogflowCxV3Webhook = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema = Schema.Struct({
  webhookOverrides: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3WebhookSchema).annotate({
      description:
        'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
    }),
  ),
}).annotate({ description: 'Configuration for webhooks.' })

export type GoogleCloudDialogflowCxV3EnvironmentWebhookConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the environment. Format: `projects//locations//agents//environments/`.',
    }),
  ),
  testCasesConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema.annotate({
      description: 'The test cases config for continuous tests of this environment.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Update time of this environment.',
      readOnly: true,
    }),
  ),
  versionConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema).annotate({
      description:
        'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
    }),
  ),
  webhookConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema.annotate({
      description: 'The webhook configuration for this environment.',
    }),
  ),
}).annotate({
  description:
    'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
})

export type GoogleCloudDialogflowCxV3Environment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3EnvironmentSchema
>

export const GoogleCloudDialogflowCxV3DeployFlowResponseSchema = Schema.Struct({
  deployment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the flow version Deployment. Format: `projects//locations//agents// environments//deployments/`.',
    }),
  ),
  environment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3EnvironmentSchema.annotate({
      description: 'The updated environment where the flow is deployed.',
    }),
  ),
}).annotate({ description: 'The response message for Environments.DeployFlow.' })

export type GoogleCloudDialogflowCxV3DeployFlowResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3DeployFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportAgentResponseSchema = Schema.Struct({
  agentContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for agent.' }),
  ),
  agentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
    }),
  ),
}).annotate({ description: 'The response message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowCxV3ExportAgentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ExportAgentResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportFlowResponseSchema = Schema.Struct({
  flowContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for flow.' }),
  ),
  flowUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
    }),
  ),
}).annotate({ description: 'The response message for Flows.ExportFlow.' })

export type GoogleCloudDialogflowCxV3ExportFlowResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ExportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema = Schema.Struct({}).annotate({
  description:
    'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
})

export type GoogleCloudDialogflowCxV3ExportTestCasesMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for test cases.' }),
  ),
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.ExportTestCases.' })

export type GoogleCloudDialogflowCxV3ExportTestCasesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for ImportDocuments operation.' })

export type GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema = Schema.Struct({
  warnings: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'Includes details about skipped documents or any other warnings.',
    }),
  ),
}).annotate({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowCxV3ImportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowCxV3ImportFlowResponseSchema = Schema.Struct({
  flow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
    }),
  ),
}).annotate({ description: 'The response message for Flows.ImportFlow.' })

export type GoogleCloudDialogflowCxV3ImportFlowResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ImportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3TestConfigSchema = Schema.Struct({
  flow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
    }),
  ),
  trackingParameters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Session parameters to be compared when calculating differences.',
    }),
  ),
}).annotate({ description: 'Represents configurations for a test case.' })

export type GoogleCloudDialogflowCxV3TestConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TestConfigSchema
>

export const GoogleCloudDialogflowCxV3TestCaseSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When the test was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
    }),
  ),
  lastTestResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3TestCaseResultSchema.annotate({
      description: 'The latest test result.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional freeform notes about the test case. Limit of 400 characters.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
    }),
  ),
  testCaseConversationTurns: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3ConversationTurnSchema).annotate({
      description:
        'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
    }),
  ),
  testConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3TestConfigSchema.annotate({
      description: 'Config for the test case.',
    }),
  ),
}).annotate({ description: 'Represents a test case.' })

export type GoogleCloudDialogflowCxV3TestCase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TestCaseSchema
>

export const GoogleCloudDialogflowCxV3TestCaseErrorSchema = Schema.Struct({
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'The status associated with the test case.' }),
  ),
  testCase: Schema.optionalKey(
    GoogleCloudDialogflowCxV3TestCaseSchema.annotate({ description: 'The test case.' }),
  ),
}).annotate({ description: 'Error info for importing a test.' })

export type GoogleCloudDialogflowCxV3TestCaseError = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3TestCaseErrorSchema
>

export const GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3TestCaseErrorSchema).annotate({
      description: 'Errors for failed test cases.',
    }),
  ),
}).annotate({
  description: 'Metadata returned for the TestCases.ImportTestCases long running operation.',
})

export type GoogleCloudDialogflowCxV3ImportTestCasesMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.ImportTestCases.' })

export type GoogleCloudDialogflowCxV3ImportTestCasesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
    }),
  ),
  justCollected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['PARAMETER_STATE_UNSPECIFIED', 'EMPTY', 'INVALID', 'FILLED']).annotate({
      description:
        'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
    }),
  ),
}).annotate({ description: 'Represents parameter information.' })

export type GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema
>

export const GoogleCloudDialogflowCxV3PageInfoFormInfoSchema = Schema.Struct({
  parameterInfo: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema).annotate({
      description:
        'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
    }),
  ),
}).annotate({ description: 'Represents form information.' })

export type GoogleCloudDialogflowCxV3PageInfoFormInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoSchema
>

export const GoogleCloudDialogflowCxV3PageInfoSchema = Schema.Struct({
  currentPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
    }),
  ),
  formInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3PageInfoFormInfoSchema.annotate({
      description:
        'Optional for both WebhookRequest and WebhookResponse. Information about the form.',
    }),
  ),
}).annotate({ description: 'Represents page information communicated to and from the webhook.' })

export type GoogleCloudDialogflowCxV3PageInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3PageInfoSchema
>

export const GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for ReloadDocument operation.' })

export type GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3TestErrorSchema).annotate({
      description: 'The test errors.',
    }),
  ),
}).annotate({
  description: 'Metadata returned for the Environments.RunContinuousTest long running operation.',
})

export type GoogleCloudDialogflowCxV3RunContinuousTestMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema = Schema.Struct({
  continuousTestResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3ContinuousTestResultSchema.annotate({
      description: 'The result for a continuous test run.',
    }),
  ),
}).annotate({ description: 'The response message for Environments.RunContinuousTest.' })

export type GoogleCloudDialogflowCxV3RunContinuousTestResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema
>

export const GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema = Schema.Struct({}).annotate({
  description:
    'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
})

export type GoogleCloudDialogflowCxV3RunTestCaseMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunTestCaseResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    GoogleCloudDialogflowCxV3TestCaseResultSchema.annotate({ description: 'The result.' }),
  ),
}).annotate({ description: 'The response message for TestCases.RunTestCase.' })

export type GoogleCloudDialogflowCxV3RunTestCaseResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3RunTestCaseResponseSchema
>

export const GoogleCloudDialogflowCxV3SessionInfoSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
    }),
  ),
  session: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
    }),
  ),
}).annotate({ description: 'Represents session information communicated to and from the webhook.' })

export type GoogleCloudDialogflowCxV3SessionInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3SessionInfoSchema
>

export const GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for UpdateDocument operation.' })

export type GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema = Schema.Struct({
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
    }),
  ),
}).annotate({ description: 'Represents fulfillment information communicated to the webhook.' })

export type GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema =
  Schema.Struct({
    originalValue: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Always present. Original text value extracted from user utterance.',
      }),
    ),
    resolvedValue: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Always present. Structured value for the parameter extracted from user utterance.',
      }),
    ),
  }).annotate({ description: 'Represents a value for an intent parameter.' })

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValue =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema
  >

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Always present. The display name of the last matched intent.',
    }),
  ),
  lastMatchedIntent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema,
    ).annotate({
      description:
        "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
    }),
  ),
}).annotate({ description: 'Represents intent information communicated to the webhook.' })

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema = Schema.Struct({
  magnitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
    }),
  ),
}).annotate({ description: 'Represents the result of sentiment analysis.' })

export type GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestSchema = Schema.Struct({
  detectIntentResponseId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
    }),
  ),
  dtmfDigits: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If DTMF was provided as input, this field will contain the DTMF digits.',
    }),
  ),
  fulfillmentInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema.annotate({
      description:
        'Always present. Information about the fulfillment that triggered this webhook call.',
    }),
  ),
  intentInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema.annotate({
      description: 'Information about the last matched intent.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language code specified in the original request.' }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema).annotate({
      description:
        'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
    }),
  ),
  pageInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3PageInfoSchema.annotate({
      description: 'Information about page status.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Custom data set in QueryParameters.payload.' }),
  ),
  sentimentAnalysisResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema.annotate({
      description:
        'The sentiment analysis result of the current user request. The field is filled when sentiment analysis is configured to be enabled for the request.',
    }),
  ),
  sessionInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3SessionInfoSchema.annotate({
      description: 'Information about session status.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If natural language text was provided as input, this field will contain a copy of the text.',
    }),
  ),
  transcript: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
    }),
  ),
  triggerEvent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an event was provided as input, this field will contain the name of the event.',
    }),
  ),
  triggerIntent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
    }),
  ),
}).annotate({
  description:
    'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
})

export type GoogleCloudDialogflowCxV3WebhookRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookRequestSchema
>

export const GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema = Schema.Struct({
  mergeBehavior: Schema.optionalKey(
    Schema.Literals(['MERGE_BEHAVIOR_UNSPECIFIED', 'APPEND', 'REPLACE']).annotate({
      description: 'Merge behavior for `messages`.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema).annotate({
      description: 'The list of rich message responses to present to the user.',
    }),
  ),
}).annotate({ description: 'Represents a fulfillment response to the user.' })

export type GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema
>

export const GoogleCloudDialogflowCxV3WebhookResponseSchema = Schema.Struct({
  fulfillmentResponse: Schema.optionalKey(
    GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema.annotate({
      description:
        'The fulfillment response to send to the user. This field can be omitted by the webhook if it does not intend to send any response to the user.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3PageInfoSchema.annotate({
      description:
        'Information about page status. This field can be omitted by the webhook if it does not intend to modify page status.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Value to append directly to QueryResult.webhook_payloads.' }),
  ),
  sessionInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3SessionInfoSchema.annotate({
      description:
        'Information about session status. This field can be omitted by the webhook if it does not intend to modify session status.',
    }),
  ),
  targetFlow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
    }),
  ),
  targetPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
}).annotate({ description: 'The response message for a webhook call.' })

export type GoogleCloudDialogflowCxV3WebhookResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3WebhookResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Google Cloud Storage URI for the exported objects. A URI is of the form: gs://bucket/object-name-or-prefix Whether a full object name, or just a prefix, its usage depends on the Dialogflow operation.',
    }),
  ),
}).annotate({
  description:
    'Google Cloud Storage location for a Dialogflow operation that writes or exports objects (e.g. exported agent or transcripts) outside of Dialogflow.',
})

export type GoogleCloudDialogflowCxV3beta1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1GcsDestinationSchema
>

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema = Schema.Struct({
  enableInteractionLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, DF Interaction logging is currently enabled.',
    }),
  ),
  enableStackdriverLogging: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, StackDriver logging is currently enabled.' }),
  ),
}).annotate({ description: 'Define behaviors on logging.' })

export type GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettings = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema = Schema.Struct({
  audioExportGcsDestination: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1GcsDestinationSchema.annotate({
      description:
        'If present, incoming audio is exported by Dialogflow to the configured Google Cloud Storage destination. Exposed at the following levels: - Agent level - Flow level',
    }),
  ),
  loggingSettings: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema.annotate({
      description:
        'Settings for logging. Settings for Dialogflow History, Contact Center messages, StackDriver logs, and speech logging. Exposed at the following levels: - Agent level.',
    }),
  ),
}).annotate({
  description:
    'Hierarchical advanced settings for agent/flow/page/fulfillment/parameter. Settings exposed at lower level overrides the settings exposed at higher level. Overriding occurs at the sub-setting level. For example, the playback_interruption_settings at fulfillment level only overrides the playback_interruption_settings at the agent level, leaving other settings at the agent level unchanged. DTMF settings does not override each other. DTMF settings set at different levels define DTMF detections running in parallel. Hierarchy: Agent->Flow->Page->Fulfillment/Parameter.',
})

export type GoogleCloudDialogflowCxV3beta1AdvancedSettings = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema = Schema.Struct({
  enableSpeechAdaptation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use speech adaptation for speech recognition.',
    }),
  ),
}).annotate({ description: 'Settings related to speech recognition.' })

export type GoogleCloudDialogflowCxV3beta1SpeechToTextSettings = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and ssml_gender. For the list of available voices, please refer to [Supported voices and languages](https://cloud.google.com/text-to-speech/docs/voices).',
    }),
  ),
  ssmlGender: Schema.optionalKey(
    Schema.Literals([
      'SSML_VOICE_GENDER_UNSPECIFIED',
      'SSML_VOICE_GENDER_MALE',
      'SSML_VOICE_GENDER_FEMALE',
      'SSML_VOICE_GENDER_NEUTRAL',
    ]).annotate({
      description:
        'Optional. The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement. If a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
    }),
  ),
}).annotate({ description: 'Description of which voice to use for speech synthesis.' })

export type GoogleCloudDialogflowCxV3beta1VoiceSelectionParams = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema
>

export const GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema = Schema.Struct({
  effectsProfileId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given.",
    }),
  ),
  pitch: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
    }),
  ),
  speakingRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
    }),
  ),
  voice: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema.annotate({
      description: 'Optional. The desired voice of the synthesized audio.',
    }),
  ),
  volumeGainDb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Optional. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. We strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
    }),
  ),
}).annotate({ description: 'Configuration of how speech should be synthesized.' })

export type GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema = Schema.Struct({
  synthesizeSpeechConfigs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema,
    ).annotate({
      description:
        'Configuration of how speech should be synthesized, mapping from language (https://dialogflow.com/docs/reference/language) to SynthesizeSpeechConfig.',
    }),
  ),
}).annotate({ description: 'Settings related to speech generating.' })

export type GoogleCloudDialogflowCxV3beta1TextToSpeechSettings = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1AgentSchema = Schema.Struct({
  advancedSettings: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema.annotate({
      description:
        'Hierarchical advanced settings for this agent. The settings exposed at the lower level overrides the settings exposed at the higher level.',
    }),
  ),
  avatarUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URI of the agent's avatar. Avatars are used throughout the Dialogflow console and in the self-hosted [Web Demo](https://cloud.google.com/dialogflow/docs/integrations/web-demo) integration.",
    }),
  ),
  defaultLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The default language of the agent as a language tag. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. This field cannot be set by the Agents.UpdateAgent method.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the agent. The maximum length is 500 characters. If exceeded, the request is rejected.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the agent, unique within the location.',
    }),
  ),
  enableSpellCorrection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if automatic spell correction is enabled in detect intent requests.',
    }),
  ),
  enableStackdriverLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if stackdriver logging is enabled for the agent. Please use agent.advanced_settings instead.',
    }),
  ),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the agent is locked for changes. If the agent is locked, modifications to the agent will be rejected except for RestoreAgent.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the agent. Required for the Agents.UpdateAgent method. Agents.CreateAgent populates the name automatically. Format: `projects//locations//agents/`.',
    }),
  ),
  securitySettings: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the SecuritySettings reference for the agent. Format: `projects//locations//securitySettings/`.',
    }),
  ),
  speechToTextSettings: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema.annotate({
      description: 'Speech recognition related settings.',
    }),
  ),
  startFlow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Name of the start flow in this agent. A start flow will be automatically created when the agent is created, and can only be deleted by deleting the agent. Format: `projects//locations//agents//flows/`.',
    }),
  ),
  supportedLanguageCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of all languages supported by the agent (except for the `default_language_code`).',
    }),
  ),
  textToSpeechSettings: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema.annotate({
      description:
        'Settings on instructing the speech synthesizer on how to generate the output audio content.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The time zone of the agent from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris.',
    }),
  ),
}).annotate({
  description:
    'Agents are best described as Natural Language Understanding (NLU) modules that transform user requests into actionable data. You can include agents in your app, product, or service to determine user intent and respond to the user in a natural way. After you create an agent, you can add Intents, Entity Types, Flows, Fulfillments, Webhooks, and so on to manage the conversation flows..',
})

export type GoogleCloudDialogflowCxV3beta1Agent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1AgentSchema
>

export const GoogleCloudDialogflowCxV3beta1ResourceNameSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'Display name.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
}).annotate({ description: 'Resource name and display name.' })

export type GoogleCloudDialogflowCxV3beta1ResourceName = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResourceNameSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidationMessageSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String.annotate({ description: 'The message detail.' })),
  resourceNames: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ResourceNameSchema).annotate({
      description: 'The resource names of the resources where the message is found.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the resources where the message is found.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The names of the resources where the message is found.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR']).annotate({
      description: 'Indicates the severity of the message.',
    }),
  ),
}).annotate({ description: 'Agent/flow validation message.' })

export type GoogleCloudDialogflowCxV3beta1ValidationMessage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ValidationMessageSchema
>

export const GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the flow validation result. Format: `projects//locations//agents//flows//validationResult`.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last time the flow was validated.' }),
  ),
  validationMessages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ValidationMessageSchema).annotate({
      description: 'Contains all validation messages.',
    }),
  ),
}).annotate({ description: 'The response message for Flows.GetFlowValidationResult.' })

export type GoogleCloudDialogflowCxV3beta1FlowValidationResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema
>

export const GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema = Schema.Struct({
  flowValidationResults: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema).annotate({
      description: 'Contains all flow validation results.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the agent validation result. Format: `projects//locations//agents//validationResult`.',
    }),
  ),
}).annotate({ description: 'The response message for Agents.GetAgentValidationResult.' })

export type GoogleCloudDialogflowCxV3beta1AgentValidationResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema
>

export const GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema = Schema.Struct({
  audioEncoding: Schema.optionalKey(
    Schema.Literals([
      'AUDIO_ENCODING_UNSPECIFIED',
      'AUDIO_ENCODING_LINEAR_16',
      'AUDIO_ENCODING_FLAC',
      'AUDIO_ENCODING_MULAW',
      'AUDIO_ENCODING_AMR',
      'AUDIO_ENCODING_AMR_WB',
      'AUDIO_ENCODING_OGG_OPUS',
      'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE',
    ]).annotate({ description: 'Required. Audio encoding of the audio content to process.' }),
  ),
  enableWordInfo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
    }),
  ),
  modelVariant: Schema.optionalKey(
    Schema.Literals([
      'SPEECH_MODEL_VARIANT_UNSPECIFIED',
      'USE_BEST_AVAILABLE',
      'USE_STANDARD',
      'USE_ENHANCED',
    ]).annotate({ description: 'Optional. Which variant of the Speech model to use.' }),
  ),
  phraseHints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
    }),
  ),
  sampleRateHertz: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
    }),
  ),
  singleUtterance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
    }),
  ),
}).annotate({ description: 'Instructs the speech recognizer on how to process the audio content.' })

export type GoogleCloudDialogflowCxV3beta1InputAudioConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1AudioInputSchema = Schema.Struct({
  audio: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
    }),
  ),
  config: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema.annotate({
      description: 'Required. Instructs the speech recognizer how to process the speech audio.',
    }),
  ),
}).annotate({ description: 'Represents the natural speech audio to be processed.' })

export type GoogleCloudDialogflowCxV3beta1AudioInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1AudioInputSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Format of test case names: `projects//locations/ /agents//testCases/`.',
    }),
  ),
}).annotate({ description: 'The request message for TestCases.BatchDeleteTestCases.' })

export type GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1TestErrorSchema = Schema.Struct({
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'The status associated with the test.' }),
  ),
  testCase: Schema.optionalKey(
    Schema.String.annotate({ description: 'The test case resource name.' }),
  ),
  testTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the test was completed.' }),
  ),
}).annotate({ description: 'Error info for running a test.' })

export type GoogleCloudDialogflowCxV3beta1TestError = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TestErrorSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema).annotate({
      description: 'The test errors.',
    }),
  ),
}).annotate({
  description: 'Metadata returned for the TestCases.BatchRunTestCases long running operation.',
})

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema = Schema.Struct({
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
    }),
  ),
  testCases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. Format: `projects//locations//agents//testCases/`.',
    }),
  ),
}).annotate({ description: 'The request message for TestCases.BatchRunTestCases.' })

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1DtmfInputSchema = Schema.Struct({
  digits: Schema.optionalKey(Schema.String.annotate({ description: 'The dtmf digits.' })),
  finishDigit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The finish digit (if any).' }),
  ),
}).annotate({ description: 'Represents the input for dtmf event.' })

export type GoogleCloudDialogflowCxV3beta1DtmfInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DtmfInputSchema
>

export const GoogleCloudDialogflowCxV3beta1EventInputSchema = Schema.Struct({
  event: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the event.' })),
}).annotate({ description: 'Represents the event to trigger.' })

export type GoogleCloudDialogflowCxV3beta1EventInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EventInputSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentInputSchema = Schema.Struct({
  intent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
    }),
  ),
}).annotate({
  description:
    'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
})

export type GoogleCloudDialogflowCxV3beta1IntentInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1IntentInputSchema
>

export const GoogleCloudDialogflowCxV3beta1TextInputSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
    }),
  ),
}).annotate({ description: 'Represents the natural language text to be processed.' })

export type GoogleCloudDialogflowCxV3beta1TextInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TextInputSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryInputSchema = Schema.Struct({
  audio: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1AudioInputSchema.annotate({
      description: 'The natural language speech audio to be processed.',
    }),
  ),
  dtmf: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1DtmfInputSchema.annotate({
      description: 'The DTMF event to be handled.',
    }),
  ),
  event: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1EventInputSchema.annotate({
      description: 'The event to be triggered.',
    }),
  ),
  intent: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1IntentInputSchema.annotate({
      description: 'The intent to be triggered.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
    }),
  ),
  text: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TextInputSchema.annotate({
      description: 'The natural language text to be processed.',
    }),
  ),
}).annotate({
  description:
    'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
})

export type GoogleCloudDialogflowCxV3beta1QueryInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1QueryInputSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema = Schema.Struct({
  enableSentimentAnalysis: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether sentiment analysis is enabled.' }),
  ),
  injectedParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Parameters that need to be injected into the conversation during intent detection.',
    }),
  ),
  input: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1QueryInputSchema.annotate({
      description: 'Supports text input, event input, dtmf input in the test case.',
    }),
  ),
  isWebhookEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
    }),
  ),
}).annotate({ description: 'The input from the human user.' })

export type GoogleCloudDialogflowCxV3beta1ConversationTurnUserInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema = Schema.Struct(
  {
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ).annotate({
        description: "Custom metadata. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
).annotate({
  description:
    "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
})

export type GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccess = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema = Schema.Struct(
  {},
).annotate({
  description:
    'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
})

export type GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteraction = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
    }),
  ),
}).annotate({
  description:
    'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
})

export type GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoff = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema = Schema.Struct({
  allowPlaybackInterruption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
      readOnly: true,
    }),
  ),
  audio: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
    }),
  ),
}).annotate({ description: 'Represents one segment of audio.' })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema = Schema.Struct({
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema).annotate({
      description: 'Segments this audio response is composed of.',
    }),
  ),
}).annotate({
  description:
    'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
})

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudio = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema = Schema.Struct({
  allowPlaybackInterruption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
      readOnly: true,
    }),
  ),
  ssml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The raw text to be synthesized.' }),
  ),
}).annotate({
  description:
    'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
})

export type GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioText = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema = Schema.Struct({
  allowPlaybackInterruption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
      readOnly: true,
    }),
  ),
  audioUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
    }),
  ),
}).annotate({
  description: 'Specifies an audio clip to be played by the client as part of the response.',
})

export type GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudio = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema =
  Schema.Struct({
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
      }),
    ),
  }).annotate({
    description:
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
  })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCall = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema = Schema.Struct({
  allowPlaybackInterruption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
      readOnly: true,
    }),
  ),
  text: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. A collection of text responses.',
    }),
  ),
}).annotate({ description: 'The text response message.' })

export type GoogleCloudDialogflowCxV3beta1ResponseMessageText = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
    }),
  ),
  conversationSuccess: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema.annotate({
      description: 'Indicates that the conversation succeeded.',
    }),
  ),
  endInteraction: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema.annotate({
      description:
        "Output only. A signal that indicates the interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only when the conversation reaches `END_SESSION` page. It is not supposed to be defined by the user. It's guaranteed that there is at most one such message in each response.",
      readOnly: true,
    }),
  ),
  liveAgentHandoff: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema.annotate({
      description: 'Hands off conversation to a human agent.',
    }),
  ),
  mixedAudio: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema.annotate({
      description:
        'Output only. An audio response message composed of both the synthesized Dialogflow agent responses and responses defined via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
      readOnly: true,
    }),
  ),
  outputAudioText: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema.annotate({
      description:
        'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description: 'Returns a response containing a custom, platform-specific payload.',
    }),
  ),
  playAudio: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema.annotate({
      description:
        'Signal that the client should play an audio clip hosted at a client-specific URI. Dialogflow uses this to construct mixed_audio. However, Dialogflow itself does not try to read or process the URI in any way.',
    }),
  ),
  telephonyTransferCall: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema.annotate({
      description:
        'A signal that the client should transfer the phone call connected to this agent to a third-party endpoint.',
    }),
  ),
  text: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema.annotate({
      description: 'Returns a text response.',
    }),
  ),
}).annotate({
  description:
    'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
})

export type GoogleCloudDialogflowCxV3beta1ResponseMessage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesType = {
  cases?: readonly Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema
  >[]
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: Schema.Codec<
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesType,
  unknown
> = Schema.Struct({
  cases: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(() => GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema),
    ).annotate({ description: 'A list of cascading if-else conditions.' }),
  ),
}).annotate({
  description:
    'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
})

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseType = {
  caseContent?: readonly Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema
  >[]
  condition?: string
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: Schema.Codec<
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseType,
  unknown
> = Schema.Struct({
  caseContent: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        () => GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema,
      ),
    ).annotate({ description: 'A list of case content.' }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
    }),
  ),
}).annotate({
  description:
    'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
})

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentType = {
  additionalCases?: Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema
  >
  message?: Schema.Schema.Type<typeof GoogleCloudDialogflowCxV3beta1ResponseMessageSchema>
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: Schema.Codec<
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentType,
  unknown
> = Schema.Struct({
  additionalCases: Schema.optionalKey(
    Schema.suspend(() => GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema).annotate({
      description: 'Additional cases to be evaluated.',
    }),
  ),
  message: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ResponseMessageSchema.annotate({
      description: 'Returned message.',
    }),
  ),
}).annotate({ description: 'The list of messages or conditional cases to activate for this case.' })

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema
  >

export const GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema = Schema.Struct({
  parameter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the parameter.' }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The new value of the parameter. A null value clears the parameter.',
    }),
  ),
}).annotate({ description: 'Setting a parameter value.' })

export type GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterAction = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentSchema = Schema.Struct({
  conditionalCases: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema).annotate({
      description: 'Conditional cases for this fulfillment.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema).annotate({
      description: 'The list of rich message responses to present to the user.',
    }),
  ),
  returnPartialResponses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
    }),
  ),
  setParameterActions: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema).annotate({
      description: 'Set parameter values before executing the webhook.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
    }),
  ),
  webhook: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
    }),
  ),
}).annotate({
  description:
    "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
})

export type GoogleCloudDialogflowCxV3beta1Fulfillment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSchema
>

export const GoogleCloudDialogflowCxV3beta1EventHandlerSchema = Schema.Struct({
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the event to handle.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier of this event handler.',
      readOnly: true,
    }),
  ),
  targetFlow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
    }),
  ),
  targetPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
  triggerFulfillment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1FulfillmentSchema.annotate({
      description:
        'The fulfillment to call when the event occurs. Handling webhook errors with a fulfillment enabled with webhook could cause infinite loop. It is invalid to specify such fulfillment for a handler handling webhooks.',
    }),
  ),
}).annotate({
  description:
    'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
})

export type GoogleCloudDialogflowCxV3beta1EventHandler = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EventHandlerSchema
>

export const GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema = Schema.Struct({
  initialPromptFulfillment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1FulfillmentSchema.annotate({
      description:
        'Required. The fulfillment to provide the initial prompt that the agent can present to the user in order to fill the parameter.',
    }),
  ),
  repromptEventHandlers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema).annotate({
      description:
        "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
    }),
  ),
}).annotate({ description: 'Configuration for how the filling of a parameter should be handled.' })

export type GoogleCloudDialogflowCxV3beta1FormParameterFillBehavior = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema
>

export const GoogleCloudDialogflowCxV3beta1FormParameterSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the parameter, unique within the form.',
    }),
  ),
  entityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
    }),
  ),
  fillBehavior: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema.annotate({
      description: 'Required. Defines fill behavior for the parameter.',
    }),
  ),
  isList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the parameter represents a list of values.',
    }),
  ),
  redact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
    }),
  ),
}).annotate({ description: 'Represents a form parameter.' })

export type GoogleCloudDialogflowCxV3beta1FormParameter = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FormParameterSchema
>

export const GoogleCloudDialogflowCxV3beta1FormSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1FormParameterSchema).annotate({
      description: 'Parameters to collect from the user.',
    }),
  ),
}).annotate({
  description:
    'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
})

export type GoogleCloudDialogflowCxV3beta1Form = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FormSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteSchema = Schema.Struct({
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
    }),
  ),
  intent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier of this transition route.',
      readOnly: true,
    }),
  ),
  targetFlow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
    }),
  ),
  targetPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
  triggerFulfillment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1FulfillmentSchema.annotate({
      description:
        'The fulfillment to call when the condition is satisfied. At least one of `trigger_fulfillment` and `target` must be specified. When both are defined, `trigger_fulfillment` is executed first.',
    }),
  ),
}).annotate({
  description:
    'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
})

export type GoogleCloudDialogflowCxV3beta1TransitionRoute = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteSchema
>

export const GoogleCloudDialogflowCxV3beta1PageSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the page, unique within the flow.',
    }),
  ),
  entryFulfillment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1FulfillmentSchema.annotate({
      description: 'The fulfillment to call when the session is entering the page.',
    }),
  ),
  eventHandlers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema).annotate({
      description:
        'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
    }),
  ),
  form: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1FormSchema.annotate({
      description:
        'The form associated with the page, used for collecting parameters relevant to the page.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
  transitionRouteGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
    }),
  ),
  transitionRoutes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema).annotate({
      description:
        'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
    }),
  ),
}).annotate({
  description:
    'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
})

export type GoogleCloudDialogflowCxV3beta1Page = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1PageSchema
>

export const GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the diff, showing the actual output vs expected output.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'DIFF_TYPE_UNSPECIFIED',
      'INTENT',
      'PAGE',
      'PARAMETERS',
      'UTTERANCE',
    ]).annotate({ description: 'The type of diff.' }),
  ),
}).annotate({
  description: 'The description of differences between original and replayed agent output.',
})

export type GoogleCloudDialogflowCxV3beta1TestRunDifference = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentParameterSchema = Schema.Struct({
  entityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
    }),
  ),
  isList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the parameter represents a list of values.',
    }),
  ),
  redact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
    }),
  ),
}).annotate({ description: 'Represents an intent parameter.' })

export type GoogleCloudDialogflowCxV3beta1IntentParameter = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1IntentParameterSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema = Schema.Struct({
  parameterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The text for this part.' }),
  ),
}).annotate({ description: 'Represents a part of a training phrase.' })

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePart = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier of the training phrase.',
    }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema).annotate({
      description:
        'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
    }),
  ),
  repeatCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates how many times this example was added to the intent.',
    }),
  ),
}).annotate({
  description:
    'Represents an example that the agent is trained on to identify the intent. Next ID: 15',
})

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the intent, unique within the agent.',
    }),
  ),
  isFallback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys-contextual" means the intent is a contextual intent.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1IntentParameterSchema).annotate({
      description: 'The collection of parameters associated with the intent.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
    }),
  ),
  trainingPhrases: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema).annotate({
      description:
        'The collection of training phrases the agent is trained on to identify the intent.',
    }),
  ),
}).annotate({
  description:
    "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent.",
})

export type GoogleCloudDialogflowCxV3beta1Intent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1IntentSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema = Schema.Struct(
  {
    currentPage: Schema.optionalKey(
      GoogleCloudDialogflowCxV3beta1PageSchema.annotate({
        description:
          'The Page on which the utterance was spoken. Only name and displayName will be set.',
      }),
    ),
    diagnosticInfo: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ).annotate({
        description:
          'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
      }),
    ),
    differences: Schema.optionalKey(
      Schema.Array(GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema).annotate({
        description:
          'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
        readOnly: true,
      }),
    ),
    sessionParameters: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ).annotate({ description: 'The session parameters available to the bot at this point.' }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({
        description:
          'Response error from the agent in the test result. If set, other output is empty.',
      }),
    ),
    textResponses: Schema.optionalKey(
      Schema.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema).annotate({
        description: 'The text responses from the agent for the turn.',
      }),
    ),
    triggeredIntent: Schema.optionalKey(
      GoogleCloudDialogflowCxV3beta1IntentSchema.annotate({
        description:
          'The Intent that triggered the response. Only name and displayName will be set.',
      }),
    ),
  },
).annotate({ description: 'The output from the virtual agent.' })

export type GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnSchema = Schema.Struct({
  userInput: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema.annotate({
      description: 'The user input.',
    }),
  ),
  virtualAgentOutput: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema.annotate({
      description: 'The virtual agent output.',
    }),
  ),
}).annotate({
  description:
    'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
})

export type GoogleCloudDialogflowCxV3beta1ConversationTurn = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseResultSchema = Schema.Struct({
  conversationTurns: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema).annotate({
      description:
        'The conversation turns uttered during the test case replay in chronological order.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Environment where the test was run. If not set, it indicates the draft environment.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
    }),
  ),
  testResult: Schema.optionalKey(
    Schema.Literals(['TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED']).annotate({
      description: 'Whether the test case passed in the agent environment.',
    }),
  ),
  testTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time that the test was run.' }),
  ),
}).annotate({
  description: 'Represents a result from running a test case in an agent environment.',
})

export type GoogleCloudDialogflowCxV3beta1TestCaseResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseResultSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema).annotate({
      description:
        'The test case results. The detailed conversation turns are empty in this response.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.BatchRunTestCases.' })

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema = Schema.Struct({
  covered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not the intent is covered by at least one of the agent's test cases.",
    }),
  ),
  intent: Schema.optionalKey(
    Schema.String.annotate({ description: 'The intent full resource name' }),
  ),
}).annotate({ description: "The agent's intent." })

export type GoogleCloudDialogflowCxV3beta1IntentCoverageIntent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentCoverageSchema = Schema.Struct({
  coverageScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The percent of intents in the agent that are covered.' }),
  ),
  intents: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema).annotate({
      description: 'The list of Intents present in the agent',
    }),
  ),
}).annotate({
  description:
    "Intent coverage represents the percentage of all possible intents in the agent that are triggered in any of a parent's test cases.",
})

export type GoogleCloudDialogflowCxV3beta1IntentCoverage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The human-readable name of the transition route group, unique within the flow. The display name can be no longer than 30 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the transition route group. TransitionRouteGroups.CreateTransitionRouteGroup populates the name automatically. Format: `projects//locations//agents//flows//transitionRouteGroups/`.',
    }),
  ),
  transitionRoutes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema).annotate({
      description: 'Transition routes associated with the TransitionRouteGroup.',
    }),
  ),
}).annotate({
  description:
    'An TransitionRouteGroup represents a group of `TransitionRoutes` to be used by a Page.',
})

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroup = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema =
  Schema.Struct({
    covered: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether or not the transition route is covered by at least one of the agent's test cases.",
      }),
    ),
    transitionRoute: Schema.optionalKey(
      GoogleCloudDialogflowCxV3beta1TransitionRouteSchema.annotate({
        description: 'Intent route or condition route.',
      }),
    ),
  }).annotate({ description: 'A transition coverage in a transition route group.' })

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransition =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema
  >

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema =
  Schema.Struct({
    coverageScore: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'The percent of transition routes in the transition route group that are covered.',
      }),
    ),
    routeGroup: Schema.optionalKey(
      GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema.annotate({
        description: 'Transition route group metadata. Only name and displayName will be set.',
      }),
    ),
    transitions: Schema.optionalKey(
      Schema.Array(
        GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema,
      ).annotate({
        description: 'The list of transition routes and coverage in the transition route group.',
      }),
    ),
  }).annotate({ description: 'Coverage result message for one transition route group.' })

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema = Schema.Struct({
  coverageScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The percent of transition routes in all the transition route groups that are covered.',
    }),
  ),
  coverages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema).annotate(
      { description: 'Transition route group coverages.' },
    ),
  ),
}).annotate({
  description:
    "Transition route group coverage represents the percentage of all possible transition routes present within any of a parent's test cases. The results are grouped by the transition route group.",
})

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1NluSettingsSchema = Schema.Struct({
  classificationThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'To filter out false positive results and still get variety in matched natural language inputs for your agent, you can tune the machine learning classification threshold. If the returned score value is less than the threshold value, then a no-match event will be triggered. The score values range from 0.0 (completely uncertain) to 1.0 (completely certain). If set to 0.0, the default of 0.3 is used.',
    }),
  ),
  modelTrainingMode: Schema.optionalKey(
    Schema.Literals([
      'MODEL_TRAINING_MODE_UNSPECIFIED',
      'MODEL_TRAINING_MODE_AUTOMATIC',
      'MODEL_TRAINING_MODE_MANUAL',
    ]).annotate({ description: 'Indicates NLU model training mode.' }),
  ),
  modelType: Schema.optionalKey(
    Schema.Literals([
      'MODEL_TYPE_UNSPECIFIED',
      'MODEL_TYPE_STANDARD',
      'MODEL_TYPE_ADVANCED',
    ]).annotate({ description: 'Indicates the type of NLU model.' }),
  ),
}).annotate({ description: 'Settings related to NLU.' })

export type GoogleCloudDialogflowCxV3beta1NluSettings = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1NluSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1FlowSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the flow. The maximum length is 500 characters. If exceeded, the request is rejected.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The human-readable name of the flow.' }),
  ),
  eventHandlers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema).annotate({
      description:
        "A flow's event handlers serve two purposes: * They are responsible for handling events (e.g. no match, webhook errors) in the flow. * They are inherited by every page's event handlers, which can be used to handle common events regardless of the current page. Event handlers defined in the page have higher priority than those defined in the flow. Unlike transition_routes, these handlers are evaluated on a first-match basis. The first one that matches the event get executed, with the rest being ignored.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the flow. Format: `projects//locations//agents//flows/`.',
    }),
  ),
  nluSettings: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1NluSettingsSchema.annotate({
      description: 'NLU related settings of the flow.',
    }),
  ),
  transitionRouteGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A flow's transition route group serve two purposes: * They are responsible for matching the user's first utterances in the flow. * They are inherited by every page's transition route groups. Transition route groups defined in the page have higher priority than those defined in the flow. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
    }),
  ),
  transitionRoutes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema).annotate({
      description:
        'A flow\'s transition routes serve two purposes: * They are responsible for matching the user\'s first utterances in the flow. * They are inherited by every page\'s transition routes and can support use cases such as the user saying "help" or "can I talk to a human?", which can be handled in a common way regardless of the current page. Transition routes defined in the page have higher priority than those defined in the flow. TransitionRoutes are evalauted in the following order: * TransitionRoutes with intent specified. * TransitionRoutes with only condition specified. TransitionRoutes with intent specified are inherited by pages in the flow.',
    }),
  ),
}).annotate({
  description:
    'Flows represents the conversation flows when you build your chatbot agent. A flow consists of many pages connected by the transition routes. Conversations always start with the built-in Start Flow (with an all-0 ID). Transition routes can direct the conversation session from the current flow (parent flow) to another flow (sub flow). When the sub flow is finished, Dialogflow will bring the session back to the parent flow, where the sub flow is started. Usually, when a transition route is followed by a matched intent, the intent will be "consumed". This means the intent won\'t activate more transition routes. However, when the followed transition route moves the conversation session into a different flow, the matched intent can be carried over and to be consumed in the target flow.',
})

export type GoogleCloudDialogflowCxV3beta1Flow = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FlowSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema = Schema.Struct({
  flow: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1FlowSchema.annotate({
      description:
        'Indicates a transition to a Flow. Only some fields such as name and displayname will be set.',
    }),
  ),
  page: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1PageSchema.annotate({
      description:
        'Indicates a transition to a Page. Only some fields such as name and displayname will be set.',
    }),
  ),
}).annotate({ description: 'The source or target of a transition.' })

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNode = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema = Schema.Struct({
  covered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not the transition is covered by at least one of the agent's test cases.",
    }),
  ),
  eventHandler: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1EventHandlerSchema.annotate({ description: 'Event handler.' }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The index of a transition in the transition list. Starting from 0.',
    }),
  ),
  source: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema.annotate({
      description: 'The start node of a transition.',
    }),
  ),
  target: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema.annotate({
      description: 'The end node of a transition.',
    }),
  ),
  transitionRoute: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TransitionRouteSchema.annotate({
      description: 'Intent route or condition route.',
    }),
  ),
}).annotate({ description: 'A transition in a page.' })

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransition = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema = Schema.Struct({
  coverageScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The percent of transitions in the agent that are covered.' }),
  ),
  transitions: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema).annotate({
      description: 'The list of Transitions present in the agent.',
    }),
  ),
}).annotate({
  description:
    "Transition coverage represents the percentage of all possible page transitions (page-level transition routes and event handlers, excluding transition route groups) present within any of a parent's test cases.",
})

export type GoogleCloudDialogflowCxV3beta1TransitionCoverage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema = Schema.Struct({
  agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The agent to calculate coverage for. Format: `projects//locations//agents/`.',
    }),
  ),
  intentCoverage: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1IntentCoverageSchema.annotate({
      description: 'Intent coverage.',
    }),
  ),
  routeGroupCoverage: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema.annotate({
      description: 'Transition route group coverage.',
    }),
  ),
  transitionCoverage: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema.annotate({
      description: 'Transition (excluding transition route groups) coverage.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.CalculateCoverage.' })

export type GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ChangelogSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String.annotate({ description: 'The action of the change.' })),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the change.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The affected resource display name of the change.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the changelog. Format: `projects//locations//agents//changelogs/`.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({ description: 'The affected resource name of the change.' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The affected resource type.' })),
  userEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the authenticated user.' }),
  ),
}).annotate({ description: 'Changelogs represents a change made to a given agent.' })

export type GoogleCloudDialogflowCxV3beta1Changelog = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ChangelogSchema
>

export const GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language to compare the flow versions for. If not specified, the agent's default language is used. [Many languages](https://cloud.google.com/dialogflow/docs/reference/language) are supported. Note: languages must be enabled in the agent before they can be used.",
    }),
  ),
  targetVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the target flow version to compare with the base version. Use version ID `0` to indicate the draft version of the specified flow. Format: `projects//locations//agents//flows//versions/`.',
    }),
  ),
}).annotate({ description: 'The request message for Versions.CompareVersions.' })

export type GoogleCloudDialogflowCxV3beta1CompareVersionsRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema = Schema.Struct({
  baseVersionContentJson: Schema.optionalKey(
    Schema.String.annotate({ description: 'JSON representation of the base version content.' }),
  ),
  compareTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the two version compares.' }),
  ),
  targetVersionContentJson: Schema.optionalKey(
    Schema.String.annotate({ description: 'JSON representation of the target version content.' }),
  ),
}).annotate({ description: 'The response message for Versions.CompareVersions.' })

export type GoogleCloudDialogflowCxV3beta1CompareVersionsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Literals(['AGGREGATED_TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED']).annotate({
      description:
        'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
    }),
  ),
  runTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the continuous testing run starts.' }),
  ),
  testCaseResults: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of individual test case results names in this continuous test run.',
    }),
  ),
}).annotate({
  description: 'Represents a result from running a test case in an agent environment.',
})

export type GoogleCloudDialogflowCxV3beta1ContinuousTestResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema
>

export const GoogleCloudDialogflowCxV3beta1TurnSignalsSchema = Schema.Struct({
  agentEscalated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether agent responded with LiveAgentHandoff fulfillment.',
    }),
  ),
  dtmfUsed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user was using DTMF input.' }),
  ),
  failureReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK']),
    ).annotate({ description: 'Failure reasons of the turn.' }),
  ),
  noMatch: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether NLU predicted NO_MATCH.' }),
  ),
  noUserInput: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user provided no input.' }),
  ),
  reachedEndPage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether turn resulted in End Session page.' }),
  ),
  userEscalated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether user was specifically asking for a live agent.',
    }),
  ),
  webhookStatuses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Human-readable statuses of the webhooks triggered during this turn.',
    }),
  ),
}).annotate({
  description:
    'Collection of all signals that were extracted for a single turn of the conversation.',
})

export type GoogleCloudDialogflowCxV3beta1TurnSignals = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TurnSignalsSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema = Schema.Struct({
  turnSignals: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TurnSignalsSchema.annotate({
      description: 'Required. Turn signals for the current turn.',
    }),
  ),
}).annotate({
  description:
    'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
})

export type GoogleCloudDialogflowCxV3beta1ConversationSignals = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema
>

export const GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']).annotate({
      description: 'Required. Output only. The current state of this operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for CreateDocument operation.' })

export type GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
    }),
  ),
}).annotate({
  description: 'Metadata associated with the long running operation for Versions.CreateVersion.',
})

export type GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for DeleteDocument operation.' })

export type GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema = Schema.Struct({
  testErrors: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema).annotate({
      description: 'Errors of running deployment tests.',
    }),
  ),
}).annotate({
  description: 'Metadata returned for the Environments.DeployFlow long running operation.',
})

export type GoogleCloudDialogflowCxV3beta1DeployFlowMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema = Schema.Struct({
  flowVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The flow version to deploy. Format: `projects//locations//agents// flows//versions/`.',
    }),
  ),
}).annotate({ description: 'The request message for Environments.DeployFlow.' })

export type GoogleCloudDialogflowCxV3beta1DeployFlowRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema = Schema.Struct({
  enableContinuousRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
    }),
  ),
  enablePredeploymentRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
    }),
  ),
  testCases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
    }),
  ),
}).annotate({ description: 'The configuration for continuous tests.' })

export type GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Format: projects//locations//agents//flows//versions/.',
    }),
  ),
}).annotate({ description: 'Configuration for the version.' })

export type GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema = Schema.Struct({
  allowedCaCerts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password for HTTP Basic authentication.' }),
  ),
  requestHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The HTTP request headers to send together with webhook requests.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The webhook URI for receiving POST requests. It must use https protocol.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user name for HTTP Basic authentication.' }),
  ),
}).annotate({ description: 'Represents configuration for a generic web service.' })

export type GoogleCloudDialogflowCxV3beta1WebhookGenericWebService = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema = Schema.Struct({
  genericWebService: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema.annotate({
      description: 'Generic Service configuration of this webhook.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
    }),
  ),
}).annotate({
  description:
    'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
})

export type GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the webhook is disabled.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the webhook, unique within the agent.',
    }),
  ),
  genericWebService: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema.annotate({
      description: 'Configuration for a generic web service.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
    }),
  ),
  serviceDirectory: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema.annotate({
      description:
        'Configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
    }),
  ),
}).annotate({
  description:
    "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
})

export type GoogleCloudDialogflowCxV3beta1Webhook = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1WebhookSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema = Schema.Struct({
  webhookOverrides: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1WebhookSchema).annotate({
      description:
        'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
    }),
  ),
}).annotate({ description: 'Configuration for webhooks.' })

export type GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the environment. Format: `projects//locations//agents//environments/`.',
    }),
  ),
  testCasesConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema.annotate({
      description: 'The test cases config for continuous tests of this environment.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Update time of this environment.',
      readOnly: true,
    }),
  ),
  versionConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema).annotate({
      description:
        'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
    }),
  ),
  webhookConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema.annotate({
      description: 'The webhook configuration for this environment.',
    }),
  ),
}).annotate({
  description:
    'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
})

export type GoogleCloudDialogflowCxV3beta1Environment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema = Schema.Struct({
  deployment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the flow version deployment. Format: `projects//locations//agents// environments//deployments/`.',
    }),
  ),
  environment: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1EnvironmentSchema.annotate({
      description: 'The updated environment where the flow is deployed.',
    }),
  ),
}).annotate({ description: 'The response message for Environments.DeployFlow.' })

export type GoogleCloudDialogflowCxV3beta1DeployFlowResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1DeploymentResultSchema = Schema.Struct({
  deploymentTestResults: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Results of test cases running before the deployment. Format: `projects//locations//agents//testCases//results/`.',
    }),
  ),
  experiment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the experiment triggered by this deployment. Format: projects//locations//agents//environments//experiments/.',
    }),
  ),
}).annotate({ description: 'Result of the deployment.' })

export type GoogleCloudDialogflowCxV3beta1DeploymentResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DeploymentResultSchema
>

export const GoogleCloudDialogflowCxV3beta1DeploymentSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'End time of this deployment.' }),
  ),
  flowVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the flow version for this deployment. Format: projects//locations//agents//flows//versions/.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the deployment. Format: projects//locations//agents//environments//deployments/.',
    }),
  ),
  result: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1DeploymentResultSchema.annotate({
      description: 'Result of the deployment.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start time of this deployment.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED']).annotate({
      description: 'The current state of the deployment.',
    }),
  ),
}).annotate({
  description:
    'Represents a deployment in an environment. A deployment happens when a flow version configured to be active in the environment. You can configure running pre-deployment steps, e.g. running validation test cases, experiment auto-rollout, etc.',
})

export type GoogleCloudDialogflowCxV3beta1Deployment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DeploymentSchema
>

export const GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema = Schema.Struct({
  audioEncoding: Schema.optionalKey(
    Schema.Literals([
      'OUTPUT_AUDIO_ENCODING_UNSPECIFIED',
      'OUTPUT_AUDIO_ENCODING_LINEAR_16',
      'OUTPUT_AUDIO_ENCODING_MP3',
      'OUTPUT_AUDIO_ENCODING_MP3_64_KBPS',
      'OUTPUT_AUDIO_ENCODING_OGG_OPUS',
      'OUTPUT_AUDIO_ENCODING_MULAW',
    ]).annotate({ description: 'Required. Audio encoding of the synthesized audio content.' }),
  ),
  sampleRateHertz: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Optional. The synthesis sample rate (in hertz) for this audio. If not provided, then the synthesizer will use the default sample rate based on the audio encoding. If this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality).",
    }),
  ),
  synthesizeSpeechConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema.annotate({
      description: 'Optional. Configuration of how speech should be synthesized.',
    }),
  ),
}).annotate({
  description: 'Instructs the speech synthesizer how to generate the output audio content.',
})

export type GoogleCloudDialogflowCxV3beta1OutputAudioConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema
>

export const GoogleTypeLatLngSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
    }),
  ),
}).annotate({
  description:
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
})

export type GoogleTypeLatLng = Schema.Schema.Type<typeof GoogleTypeLatLngSchema>

export const GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema = Schema.Struct({
  synonyms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A canonical value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
    }),
  ),
}).annotate({ description: 'An **entity entry** for an associated entity type.' })

export type GoogleCloudDialogflowCxV3beta1EntityTypeEntity = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema
>

export const GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema = Schema.Struct({
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema).annotate({
      description:
        'Required. The collection of entities to override or supplement the custom entity type.',
    }),
  ),
  entityOverrideMode: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
      'ENTITY_OVERRIDE_MODE_OVERRIDE',
      'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
    ]).annotate({
      description:
        'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier of the session entity type. Format: `projects//locations//agents//sessions//entityTypes/` or `projects//locations//agents//environments//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment.",
    }),
  ),
}).annotate({
  description:
    'Session entity types are referred to as **User** entity types and are entities that are built for an individual user such as favorites, preferences, playlists, and so on. You can redefine a session entity type at the session level to extend or replace a custom entity type at the user session level (we refer to the entity types defined at the agent level as "custom entity types"). Note: session entity types apply to all queries, regardless of the language. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
})

export type GoogleCloudDialogflowCxV3beta1SessionEntityType = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryParametersSchema = Schema.Struct({
  analyzeQueryTextSentiment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Configures whether sentiment analysis should be performed. If not provided, sentiment analysis is not performed.',
    }),
  ),
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The channel which this query is for. If specified, only the ResponseMessage associated with the channel will be returned. If no ResponseMessage is associated with the channel, it falls back to the ResponseMessage with unspecified channel. If unspecified, the ResponseMessage with unspecified channel will be returned.',
    }),
  ),
  currentPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the page to override the current page in the session. Format: `projects//locations//agents//flows//pages/`. If `current_page` is specified, the previous state of the session will be ignored by Dialogflow, including the previous page and the previous session parameters. In most cases, current_page and parameters should be configured together to direct a session to a specific state.',
    }),
  ),
  disableWebhook: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to disable webhook calls for this request.' }),
  ),
  flowVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of flow versions to override for the request. Format: `projects//locations//agents//flows//versions/`. If version 1 of flow X is included in this list, the traffic of flow X will go through version 1 regardless of the version configuration in the environment. Each flow can have at most one version specified in this list.',
    }),
  ),
  geoLocation: Schema.optionalKey(
    GoogleTypeLatLngSchema.annotate({
      description: 'The geo location of this conversational query.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "Additional parameters to be put into session parameters. To remove a parameter from the session, clients should explicitly set the parameter value to null. You can reference the session parameters in the agent with the following format: $session.params.parameter-id. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'This field can be used to pass custom data into the webhook associated with the agent. Arbitrary JSON objects are supported. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: ``` { "telephony": { "caller_id": "+18558363987" } } ```',
    }),
  ),
  sessionEntityTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema).annotate({
      description:
        'Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session of this query.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone of this conversational query from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris. If not provided, the time zone specified in the agent is used.',
    }),
  ),
  webhookHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'This field can be used to pass HTTP headers for a webhook call. These headers will be sent to webhook along with the headers that have been configured through Dialogflow web console. The headers defined within this field will overwrite the headers configured through Dialogflow console if there is a conflict. Header names are case-insensitive. Google\'s specified headers are not allowed. Including: "Host", "Content-Length", "Connection", "From", "User-Agent", "Accept-Encoding", "If-Modified-Since", "If-None-Match", "X-Forwarded-For", etc.',
    }),
  ),
}).annotate({ description: 'Represents the parameters of a conversational query.' })

export type GoogleCloudDialogflowCxV3beta1QueryParameters = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1QueryParametersSchema
>

export const GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema = Schema.Struct({
  outputAudioConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.annotate({
      description: 'Instructs the speech synthesizer how to generate the output audio.',
    }),
  ),
  queryInput: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1QueryInputSchema.annotate({
      description: 'Required. The input specification.',
    }),
  ),
  queryParams: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1QueryParametersSchema.annotate({
      description: 'The parameters of this query.',
    }),
  ),
}).annotate({ description: "The request to detect user's intent." })

export type GoogleCloudDialogflowCxV3beta1DetectIntentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The confidence of this match. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation.',
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event that matched the query. Filled for `EVENT`, `NO_MATCH` and `NO_INPUT` match types.',
    }),
  ),
  intent: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1IntentSchema.annotate({
      description:
        'The Intent that matched the query. Some, not all fields are filled in this message, including but not limited to: `name` and `display_name`. Only filled for `INTENT` match type.',
    }),
  ),
  matchType: Schema.optionalKey(
    Schema.Literals([
      'MATCH_TYPE_UNSPECIFIED',
      'INTENT',
      'DIRECT_INTENT',
      'PARAMETER_FILLING',
      'NO_MATCH',
      'NO_INPUT',
      'EVENT',
    ]).annotate({ description: 'Type of this Match.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "The collection of parameters extracted from the query. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
    }),
  ),
  resolvedInput: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Final text input which was matched during MatchIntent. This value can be different from original input sent in request because of spelling correction or other processing.',
    }),
  ),
}).annotate({ description: 'Represents one match result of MatchIntent.' })

export type GoogleCloudDialogflowCxV3beta1Match = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1MatchSchema
>

export const GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema = Schema.Struct({
  magnitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
    }),
  ),
}).annotate({
  description:
    "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral.",
})

export type GoogleCloudDialogflowCxV3beta1SentimentAnalysisResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryResultSchema = Schema.Struct({
  currentPage: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1PageSchema.annotate({
      description:
        'The current Page. Some, not all fields are filled in this message, including but not limited to `name` and `display_name`.',
    }),
  ),
  diagnosticInfo: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The free-form diagnostic info. For example, this field could contain webhook call latency. The fields of this data can change without notice, so you should not write code that depends on its structure. One of the fields is called "Alternative Matched Intents", which may aid with debugging. The following describes these intent results: - The list is empty if no intent was matched to end-user input. - Only intents that are referenced in the currently active flow are included. - The matched intent is included. - Other intents that could have matched end-user input, but did not match because they are referenced by intent routes that are out of [scope](https://cloud.google.com/dialogflow/cx/docs/concept/handler#scope), are included. - Other intents referenced by intent routes in scope that matched end-user input, but had a lower confidence score.',
    }),
  ),
  dtmf: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1DtmfInputSchema.annotate({
      description:
        'If a DTMF was provided as input, this field will contain a copy of the DtmfInput.',
    }),
  ),
  intent: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1IntentSchema.annotate({
      description:
        'The Intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name` and `display_name`. This field is deprecated, please use QueryResult.match instead.',
    }),
  ),
  intentDetectionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. This field is deprecated, please use QueryResult.match instead.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes.',
    }),
  ),
  match: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1MatchSchema.annotate({
      description: 'Intent match result, could be an intent or an event.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "The collected session parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
    }),
  ),
  responseMessages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema).annotate({
      description:
        'The list of rich messages returned to the client. Responses vary from simple text messages to more sophisticated, structured payloads used to drive complex logic.',
    }),
  ),
  sentimentAnalysisResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema.annotate({
      description:
        'The sentiment analyss result, which depends on `analyze_query_text_sentiment`, specified in the request.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If natural language text was provided as input, this field will contain a copy of the text.',
    }),
  ),
  transcript: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
    }),
  ),
  triggerEvent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an event was provided as input, this field will contain the name of the event.',
    }),
  ),
  triggerIntent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
    }),
  ),
  webhookPayloads: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ),
    ).annotate({
      description:
        "The list of webhook payload in WebhookResponse.payload, in the order of call sequence. If some webhook call fails or doesn't return any payload, an empty `Struct` would be used instead.",
    }),
  ),
  webhookStatuses: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'The list of webhook call status in the order of call sequence.',
    }),
  ),
}).annotate({ description: 'Represents the result of a conversational query.' })

export type GoogleCloudDialogflowCxV3beta1QueryResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1QueryResultSchema
>

export const GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema = Schema.Struct({
  allowCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the partial response can be cancelled when a later response arrives. e.g. if the agent specified some music as partial response, it can be cancelled.',
    }),
  ),
  outputAudio: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
    }),
  ),
  outputAudioConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.annotate({
      description: 'The config used by the speech synthesizer to generate the output audio.',
    }),
  ),
  queryResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1QueryResultSchema.annotate({
      description: 'The result of the conversational query.',
    }),
  ),
  responseId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
    }),
  ),
  responseType: Schema.optionalKey(
    Schema.Literals(['RESPONSE_TYPE_UNSPECIFIED', 'PARTIAL', 'FINAL']).annotate({
      description: 'Response type.',
    }),
  ),
}).annotate({ description: 'The message returned from the DetectIntent method.' })

export type GoogleCloudDialogflowCxV3beta1DetectIntentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The word or phrase to be excluded.' }),
  ),
}).annotate({ description: 'An excluded entity phrase that should not be matched.' })

export type GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhrase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema
>

export const GoogleCloudDialogflowCxV3beta1EntityTypeSchema = Schema.Struct({
  autoExpansionMode: Schema.optionalKey(
    Schema.Literals(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT']).annotate({
      description: 'Indicates whether the entity type can be automatically expanded.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the entity type, unique within the agent.',
    }),
  ),
  enableFuzzyExtraction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enables fuzzy entity extraction during classification.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema).annotate({
      description: 'The collection of entity entries associated with the entity type.',
    }),
  ),
  excludedPhrases: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema).annotate({
      description:
        "Collection of exceptional words and phrases that shouldn't be matched. For example, if you have a size entity type with entry `giant`(an adjective), you might consider adding `giants`(a noun) as an exclusion. If the kind of entity type is `KIND_MAP`, then the phrases specified by entities and excluded phrases should be mutually exclusive.",
    }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP']).annotate({
      description: 'Required. Indicates the kind of entity type.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType. Format: `projects//locations//agents//entityTypes/`.',
    }),
  ),
  redact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether parameters of the entity type should be redacted in log. If redaction is enabled, page parameters and intent parameters referring to the entity type will be replaced by parameter name during logging.',
    }),
  ),
}).annotate({
  description:
    'Entities are extracted from user input and represent parameters that are meaningful to your application. For example, a date range, a proper name such as a geographic location or landmark, and so on. Entities represent actionable data for your application. When you define an entity, you can also include synonyms that all map to that entity. For example, "soft drink", "soda", "pop", and so on. There are three types of entities: * **System** - entities that are defined by the Dialogflow API for common data types such as date, time, currency, and so on. A system entity is represented by the `EntityType` type. * **Custom** - entities that are defined by you that represent actionable data that is meaningful to your application. For example, you could define a `pizza.sauce` entity for red or white pizza sauce, a `pizza.cheese` entity for the different types of cheese on a pizza, a `pizza.topping` entity for different toppings, and so on. A custom entity is represented by the `EntityType` type. * **User** - entities that are built for an individual user such as favorites, preferences, playlists, and so on. A user entity is represented by the SessionEntityType type. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
})

export type GoogleCloudDialogflowCxV3beta1EntityType = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema = Schema.Struct({
  isControlGroup: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the variant is for the control group.' }),
  ),
  trafficAllocation: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Percentage of the traffic which should be routed to this version of flow. Traffic allocation for a single flow must sum up to 1.0.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the flow version. Format: `projects//locations//agents//flows//versions/`.',
    }),
  ),
}).annotate({ description: 'A single flow version with specified traffic allocation.' })

export type GoogleCloudDialogflowCxV3beta1VersionVariantsVariant = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionVariantsSchema = Schema.Struct({
  variants: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema).annotate({
      description: 'A list of flow version variants.',
    }),
  ),
}).annotate({ description: 'A list of flow version variants.' })

export type GoogleCloudDialogflowCxV3beta1VersionVariants = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema = Schema.Struct({
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The condition defines which subset of sessions are selected for this experiment. If not specified, all sessions are eligible. E.g. "query_input.language_code=en" See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
    }),
  ),
  versionVariants: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1VersionVariantsSchema.annotate({
      description: 'The flow versions as the variants of this experiment.',
    }),
  ),
}).annotate({ description: 'Definition of the experiment.' })

export type GoogleCloudDialogflowCxV3beta1ExperimentDefinition = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema = Schema.Struct(
  {
    confidenceLevel: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The confidence level used to construct the interval, i.e. there is X% chance that the true value is within this interval.',
      }),
    ),
    lowerBound: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Lower bound of the interval.' }),
    ),
    ratio: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The percent change between an experiment metric's value and the value for its control.",
      }),
    ),
    upperBound: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Upper bound of the interval.' }),
    ),
  },
).annotate({
  description:
    'A confidence interval is a range of possible values for the experiment objective you are trying to measure.',
})

export type GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceInterval = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema = Schema.Struct({
  confidenceInterval: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema.annotate({
      description:
        'The probability that the treatment is better than all other treatments in the experiment',
    }),
  ),
  count: Schema.optionalKey(Schema.Number.annotate({ description: 'Count value of a metric.' })),
  countType: Schema.optionalKey(
    Schema.Literals([
      'COUNT_TYPE_UNSPECIFIED',
      'TOTAL_NO_MATCH_COUNT',
      'TOTAL_TURN_COUNT',
      'AVERAGE_TURN_COUNT',
    ]).annotate({
      description:
        'Count-based metric type. Only one of type or count_type is specified in each Metric.',
    }),
  ),
  ratio: Schema.optionalKey(Schema.Number.annotate({ description: 'Ratio value of a metric.' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'METRIC_UNSPECIFIED',
      'CONTAINED_SESSION_NO_CALLBACK_RATE',
      'LIVE_AGENT_HANDOFF_RATE',
      'CALLBACK_SESSION_RATE',
      'ABANDONED_SESSION_RATE',
      'SESSION_END_RATE',
    ]).annotate({
      description:
        'Ratio-based metric type. Only one of type or count_type is specified in each Metric.',
    }),
  ),
}).annotate({ description: 'Metric and corresponding confidence intervals.' })

export type GoogleCloudDialogflowCxV3beta1ExperimentResultMetric = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema = Schema.Struct({
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema).annotate({
      description: 'The metrics and corresponding confidence intervals in the inference result.',
    }),
  ),
  sessionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of sessions that were allocated to this version.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the flow Version. Format: `projects//locations//agents//flows//versions/`.',
    }),
  ),
}).annotate({ description: 'Version variant and associated metrics.' })

export type GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetrics = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultSchema = Schema.Struct({
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The last time the experiment's stats data was updated. Will have default value if stats have never been computed for this experiment.",
    }),
  ),
  versionMetrics: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema).annotate({
      description: 'Version variants and metrics.',
    }),
  ),
}).annotate({
  description:
    'The inference result which includes an objective metric to optimize and the confidence interval.',
})

export type GoogleCloudDialogflowCxV3beta1ExperimentResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the rollout step;' }),
  ),
  minDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum time that this step should last. Should be longer than 1 hour. If not set, the default minimum duration for each step will be 1 hour.',
    }),
  ),
  trafficPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage of traffic allocated to the flow version of this rollout step. (0%, 100%].',
    }),
  ),
}).annotate({ description: 'A single rollout step with specified traffic allocation.' })

export type GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStep = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutConfigSchema = Schema.Struct({
  failureCondition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The conditions that are used to evaluate the failure of a rollout step. If not specified, no rollout steps will fail. E.g. "containment_rate < 10% OR average_turn_count < 3". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
    }),
  ),
  rolloutCondition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The conditions that are used to evaluate the success of a rollout step. If not specified, all rollout steps will proceed to the next one unless failure conditions are met. E.g. "containment_rate > 60% AND callback_rate < 20%". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
    }),
  ),
  rolloutSteps: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema).annotate({
      description:
        'Steps to roll out a flow version. Steps should be sorted by percentage in ascending order.',
    }),
  ),
}).annotate({ description: 'The configuration for auto rollout.' })

export type GoogleCloudDialogflowCxV3beta1RolloutConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutStateSchema = Schema.Struct({
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start time of the current step.' }),
  ),
  step: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the current auto rollout step.' }),
  ),
  stepIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the current step in the auto rollout steps list.',
    }),
  ),
}).annotate({ description: 'State of the auto-rollout process.' })

export type GoogleCloudDialogflowCxV3beta1RolloutState = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RolloutStateSchema
>

export const GoogleCloudDialogflowCxV3beta1VariantsHistorySchema = Schema.Struct({
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Update time of the variants.' }),
  ),
  versionVariants: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1VersionVariantsSchema.annotate({
      description: 'The flow versions as the variants.',
    }),
  ),
}).annotate({ description: 'The history of variants update.' })

export type GoogleCloudDialogflowCxV3beta1VariantsHistory = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1VariantsHistorySchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation time of this experiment.' }),
  ),
  definition: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema.annotate({
      description: 'The definition of the experiment.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable description of the experiment.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The human-readable name of the experiment (unique in an environment). Limit of 64 characters.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'End time of this experiment.' }),
  ),
  experimentLength: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum number of days to run the experiment. If auto-rollout is not enabled, default value and maximum will be 30 days. If auto-rollout is enabled, default value and maximum will be 6 days.',
    }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last update time of this experiment.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the experiment. Format: projects//locations//agents//environments//experiments/..',
    }),
  ),
  result: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ExperimentResultSchema.annotate({
      description: 'Inference result of the experiment.',
    }),
  ),
  rolloutConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1RolloutConfigSchema.annotate({
      description:
        'The configuration for auto rollout. If set, there should be exactly two variants in the experiment (control variant being the default version of the flow), the traffic allocation for the non-control variant will gradually increase to 100% when conditions are met, and eventually replace the control variant to become the default version of the flow.',
    }),
  ),
  rolloutFailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason why rollout has failed. Should only be set when state is ROLLOUT_FAILED.',
    }),
  ),
  rolloutState: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1RolloutStateSchema.annotate({
      description: 'State of the auto rollout process.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start time of this experiment.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'DRAFT', 'RUNNING', 'DONE', 'ROLLOUT_FAILED']).annotate({
      description:
        'The current state of the experiment. Transition triggered by Experiments.StartExperiment: DRAFT->RUNNING. Transition triggered by Experiments.CancelExperiment: DRAFT->DONE or RUNNING->DONE.',
    }),
  ),
  variantsHistory: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1VariantsHistorySchema).annotate({
      description: 'The history of updates to the experiment variants.',
    }),
  ),
}).annotate({ description: 'Represents an experiment in an environment.' })

export type GoogleCloudDialogflowCxV3beta1Experiment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema = Schema.Struct({
  agentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the agent to. The format of this URI must be `gs:///`. If left unspecified, the serialized agent is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
    }),
  ),
  dataFormat: Schema.optionalKey(
    Schema.Literals(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON_PACKAGE']).annotate({
      description:
        'Optional. The data format of the exported agent. If not specified, `BLOB` is assumed.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
    }),
  ),
}).annotate({ description: 'The request message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowCxV3beta1ExportAgentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema = Schema.Struct({
  agentContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for agent.' }),
  ),
  agentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
    }),
  ),
}).annotate({ description: 'The response message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowCxV3beta1ExportAgentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema = Schema.Struct({
  flowUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the flow to. The format of this URI must be `gs:///`. If left unspecified, the serialized flow is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
    }),
  ),
  includeReferencedFlows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether to export flows referenced by the specified flow.',
    }),
  ),
}).annotate({ description: 'The request message for Flows.ExportFlow.' })

export type GoogleCloudDialogflowCxV3beta1ExportFlowRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema = Schema.Struct({
  flowContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for flow.' }),
  ),
  flowUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
    }),
  ),
}).annotate({ description: 'The response message for Flows.ExportFlow.' })

export type GoogleCloudDialogflowCxV3beta1ExportFlowResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema = Schema.Struct(
  {},
).annotate({
  description:
    'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
})

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema = Schema.Struct({
  dataFormat: Schema.optionalKey(
    Schema.Literals(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON']).annotate({
      description:
        'The data format of the exported test cases. If not specified, `BLOB` is assumed.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filter expression used to filter exported test cases, see [API Filtering](https://aip.dev/160). The expression is case insensitive and supports the following syntax: name = [OR name = ] ... For example: * "name = t1 OR name = t2" matches the test case with the exact resource name "t1" or "t2".',
    }),
  ),
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the test cases to. The format of this URI must be `gs:///`. If unspecified, the serialized test cases is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
    }),
  ),
}).annotate({ description: 'The request message for TestCases.ExportTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for test cases.' }),
  ),
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.ExportTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema = Schema.Struct({
  persistParameterChanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Persist session parameter changes from `query_params`.',
    }),
  ),
  queryInput: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1QueryInputSchema.annotate({
      description: 'Required. The input specification.',
    }),
  ),
  queryParams: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1QueryParametersSchema.annotate({
      description: 'The parameters of this query.',
    }),
  ),
}).annotate({ description: 'Request of MatchIntent.' })

export type GoogleCloudDialogflowCxV3beta1MatchIntentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema = Schema.Struct({
  match: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1MatchSchema.annotate({
      description: 'The matched intent/event to fulfill.',
    }),
  ),
  matchIntentRequest: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema.annotate({
      description:
        'Must be same as the corresponding MatchIntent request, otherwise the behavior is undefined.',
    }),
  ),
  outputAudioConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.annotate({
      description: 'Instructs the speech synthesizer how to generate output audio.',
    }),
  ),
}).annotate({ description: 'Request of FulfillIntent' })

export type GoogleCloudDialogflowCxV3beta1FulfillIntentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema = Schema.Struct({
  outputAudio: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
    }),
  ),
  outputAudioConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.annotate({
      description: 'The config used by the speech synthesizer to generate the output audio.',
    }),
  ),
  queryResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1QueryResultSchema.annotate({
      description: 'The result of the conversational query.',
    }),
  ),
  responseId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
    }),
  ),
}).annotate({ description: 'Response of FulfillIntent' })

export type GoogleCloudDialogflowCxV3beta1FulfillIntentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for ImportDocuments operation.' })

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema = Schema.Struct({
  warnings: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'Includes details about skipped documents or any other warnings.',
    }),
  ),
}).annotate({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema = Schema.Struct({
  flowContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for flow.' }),
  ),
  flowUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import flow from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
    }),
  ),
  importOption: Schema.optionalKey(
    Schema.Literals(['IMPORT_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK']).annotate({
      description: 'Flow import mode. If not specified, `KEEP` is assumed.',
    }),
  ),
}).annotate({ description: 'The request message for Flows.ImportFlow.' })

export type GoogleCloudDialogflowCxV3beta1ImportFlowRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema = Schema.Struct({
  flow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
    }),
  ),
}).annotate({ description: 'The response message for Flows.ImportFlow.' })

export type GoogleCloudDialogflowCxV3beta1ImportFlowResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1TestConfigSchema = Schema.Struct({
  flow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
    }),
  ),
  trackingParameters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Session parameters to be compared when calculating differences.',
    }),
  ),
}).annotate({ description: 'Represents configurations for a test case.' })

export type GoogleCloudDialogflowCxV3beta1TestConfig = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TestConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When the test was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
    }),
  ),
  lastTestResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TestCaseResultSchema.annotate({
      description: 'The latest test result.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional freeform notes about the test case. Limit of 400 characters.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
    }),
  ),
  testCaseConversationTurns: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema).annotate({
      description:
        'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
    }),
  ),
  testConfig: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TestConfigSchema.annotate({
      description: 'Config for the test case.',
    }),
  ),
}).annotate({ description: 'Represents a test case.' })

export type GoogleCloudDialogflowCxV3beta1TestCase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema = Schema.Struct({
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'The status associated with the test case.' }),
  ),
  testCase: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TestCaseSchema.annotate({ description: 'The test case.' }),
  ),
}).annotate({ description: 'Error info for importing a test.' })

export type GoogleCloudDialogflowCxV3beta1TestCaseError = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema).annotate({
      description: 'Errors for failed test cases.',
    }),
  ),
}).annotate({
  description: 'Metadata returned for the TestCases.ImportTestCases long running operation.',
})

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for test cases.' }),
  ),
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import test cases from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
    }),
  ),
}).annotate({ description: 'The request message for TestCases.ImportTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.ImportTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema = Schema.Struct({
  agents: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1AgentSchema).annotate({
      description:
        'The list of agents. There will be a maximum number of items returned based on the page_size field in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Agents.ListAgents.' })

export type GoogleCloudDialogflowCxV3beta1ListAgentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema = Schema.Struct({
  changelogs: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ChangelogSchema).annotate({
      description:
        'The list of changelogs. There will be a maximum number of items returned based on the page_size field in the request. The changelogs will be ordered by timestamp.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Changelogs.ListChangelogs.' })

export type GoogleCloudDialogflowCxV3beta1ListChangelogsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema = Schema.Struct({
  continuousTestResults: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema).annotate({
      description: 'The list of continuous test results.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Environments.ListTestCaseResults.' })

export type GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema = Schema.Struct({
  deployments: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1DeploymentSchema).annotate({
      description:
        "The list of deployments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Deployments.ListDeployments.' })

export type GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema = Schema.Struct({
  entityTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EntityTypeSchema).annotate({
      description:
        'The list of entity types. There will be a maximum number of items returned based on the page_size field in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for EntityTypes.ListEntityTypes.' })

export type GoogleCloudDialogflowCxV3beta1ListEntityTypesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema = Schema.Struct({
  environments: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema).annotate({
      description:
        "The list of environments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Environments.ListEnvironments.' })

export type GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema = Schema.Struct({
  experiments: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ExperimentSchema).annotate({
      description:
        "The list of experiments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Experiments.ListExperiments.' })

export type GoogleCloudDialogflowCxV3beta1ListExperimentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema = Schema.Struct({
  flows: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1FlowSchema).annotate({
      description:
        'The list of flows. There will be a maximum number of items returned based on the page_size field in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Flows.ListFlows.' })

export type GoogleCloudDialogflowCxV3beta1ListFlowsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema = Schema.Struct({
  intents: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1IntentSchema).annotate({
      description:
        'The list of intents. There will be a maximum number of items returned based on the page_size field in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Intents.ListIntents.' })

export type GoogleCloudDialogflowCxV3beta1ListIntentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1PageSchema).annotate({
      description:
        'The list of pages. There will be a maximum number of items returned based on the page_size field in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Pages.ListPages.' })

export type GoogleCloudDialogflowCxV3beta1ListPagesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema =
  Schema.Struct({
    audioExportPattern: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filename pattern for exported audio.' }),
    ),
    audioFormat: Schema.optionalKey(
      Schema.Literals(['AUDIO_FORMAT_UNSPECIFIED', 'MULAW', 'MP3', 'OGG']).annotate({
        description: 'File format for exported audio file. Currently only in telephony recordings.',
      }),
    ),
    enableAudioRedaction: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable audio redaction if it is true.' }),
    ),
    gcsBucket: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cloud Storage bucket to export audio record to. Setting this field would grant the Storage Object Creator role to the Dialogflow Service Agent. API caller that tries to modify this field should have the permission of storage.buckets.setIamPolicy.',
      }),
    ),
  }).annotate({ description: 'Settings for exporting audio.' })

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettings = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema =
  Schema.Struct({
    enableInsightsExport: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If enabled, we will automatically exports conversations to Insights and Insights runs its analyzers.',
      }),
    ),
  }).annotate({
    description:
      'Settings for exporting conversations to [Insights](https://cloud.google.com/contact-center/insights/docs).',
  })

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettings =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema
  >

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema = Schema.Struct({
  audioExportSettings: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema.annotate({
      description:
        "Controls audio export settings for post-conversation analytics when ingesting audio to conversations via Participants.AnalyzeContent or Participants.StreamingAnalyzeContent. If retention_strategy is set to REMOVE_AFTER_CONVERSATION or audio_export_settings.gcs_bucket is empty, audio export is disabled. If audio export is enabled, audio is recorded and saved to audio_export_settings.gcs_bucket, subject to retention policy of audio_export_settings.gcs_bucket. This setting won't effect audio input for implicit sessions via Sessions.DetectIntent or Sessions.StreamingDetectIntent.",
    }),
  ),
  deidentifyTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[DLP](https://cloud.google.com/dlp/docs) deidentify template name. Use this template to define de-identification configuration for the content. The `DLP De-identify Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, Dialogflow replaces sensitive info with `[redacted]` text. The template name will have one of the following formats: `projects//locations//deidentifyTemplates/` OR `organizations//locations//deidentifyTemplates/` Note: `deidentify_template` must be located in the same region as the `SecuritySettings`.",
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The human-readable name of the security settings, unique within the location.',
    }),
  ),
  insightsExportSettings: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema.annotate({
      description:
        'Controls conversation exporting settings to Insights after conversation is completed. If retention_strategy is set to REMOVE_AFTER_CONVERSATION, Insights export is disabled no matter what you configure here.',
    }),
  ),
  inspectTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[DLP](https://cloud.google.com/dlp/docs) inspect template name. Use this template to define inspect base settings. The `DLP Inspect Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, we use the default DLP inspect config. The template name will have one of the following formats: `projects//locations//inspectTemplates/` OR `organizations//locations//inspectTemplates/` Note: `inspect_template` must be located in the same region as the `SecuritySettings`.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the settings. Required for the SecuritySettingsService.UpdateSecuritySettings method. SecuritySettingsService.CreateSecuritySettings populates the name automatically. Format: `projects//locations//securitySettings/`.',
    }),
  ),
  purgeDataTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['PURGE_DATA_TYPE_UNSPECIFIED', 'DIALOGFLOW_HISTORY'])).annotate({
      description: 'List of types of data to remove when retention settings triggers purge.',
    }),
  ),
  redactionScope: Schema.optionalKey(
    Schema.Literals(['REDACTION_SCOPE_UNSPECIFIED', 'REDACT_DISK_STORAGE']).annotate({
      description:
        'Defines the data for which Dialogflow applies redaction. Dialogflow does not redact data that it does not have access to – for example, Cloud logging.',
    }),
  ),
  redactionStrategy: Schema.optionalKey(
    Schema.Literals(['REDACTION_STRATEGY_UNSPECIFIED', 'REDACT_WITH_SERVICE']).annotate({
      description: 'Strategy that defines how we do redaction.',
    }),
  ),
  retentionWindowDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Retains data in interaction logging for the specified number of days. This does not apply to Cloud logging, which is owned by the user - not Dialogflow. User must set a value lower than Dialogflow's default 365d TTL (30 days for Agent Assist traffic), higher value will be ignored and use default. Setting a value higher than that has no effect. A missing value or setting to 0 also means we use default TTL.",
    }),
  ),
}).annotate({
  description:
    'Represents the settings related to security issues, such as data redaction and data retention. It may take hours for updates on the settings to propagate to all the related components and take effect.',
})

export type GoogleCloudDialogflowCxV3beta1SecuritySettings = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  securitySettings: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema).annotate({
      description: 'The list of security settings.',
    }),
  ),
}).annotate({ description: 'The response message for SecuritySettings.ListSecuritySettings.' })

export type GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  sessionEntityTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema).annotate({
      description:
        'The list of session entity types. There will be a maximum number of items returned based on the page_size field in the request.',
    }),
  ),
}).annotate({ description: 'The response message for SessionEntityTypes.ListSessionEntityTypes.' })

export type GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  testCaseResults: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema).annotate({
      description: 'The list of test case results.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.ListTestCaseResults.' })

export type GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  testCases: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TestCaseSchema).annotate({
      description:
        'The list of test cases. There will be a maximum number of items returned based on the page_size field in the request.',
    }),
  ),
}).annotate({ description: 'The response message for TestCases.ListTestCases.' })

export type GoogleCloudDialogflowCxV3beta1ListTestCasesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  transitionRouteGroups: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema).annotate({
      description:
        "The list of transition route groups. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    }),
  ),
}).annotate({
  description: 'The response message for TransitionRouteGroups.ListTransitionRouteGroups.',
})

export type GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Create time of the version.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the version. The maximum length is 500 characters. If exceeded, the request is rejected.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The human-readable name of the version. Limit of 64 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Format: projects//locations//agents//flows//versions/. Version ID is a self-increasing number generated by Dialogflow upon version creation.',
    }),
  ),
  nluSettings: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1NluSettingsSchema.annotate({
      description: 'Output only. The NLU settings of the flow at version creation.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED']).annotate({
      description:
        'Output only. The state of this version. This field is read-only and cannot be set by create and update methods.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a version of a flow.' })

export type GoogleCloudDialogflowCxV3beta1Version = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1VersionSchema
>

export const GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1VersionSchema).annotate({
      description:
        "A list of versions. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    }),
  ),
}).annotate({ description: 'The response message for Versions.ListVersions.' })

export type GoogleCloudDialogflowCxV3beta1ListVersionsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  webhooks: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1WebhookSchema).annotate({
      description:
        'The list of webhooks. There will be a maximum number of items returned based on the page_size field in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Webhooks.ListWebhooks.' })

export type GoogleCloudDialogflowCxV3beta1ListWebhooksResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema = Schema.Struct({
  allowOverrideAgentResources: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field is used to prevent accidental overwrite of other agent resources, which can potentially impact other flow's behavior. If `allow_override_agent_resources` is false, conflicted agent-level resources will not be overridden (i.e. intents, entities, webhooks).",
    }),
  ),
}).annotate({ description: 'The request message for Versions.LoadVersion.' })

export type GoogleCloudDialogflowCxV3beta1LoadVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema = Schema.Struct({
  environments: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema).annotate({
      description:
        'Represents a list of snapshots for an environment. Time of the snapshots is stored in `update_time`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'The response message for Environments.LookupEnvironmentHistory.' })

export type GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema = Schema.Struct({
  currentPage: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1PageSchema.annotate({
      description:
        'The current Page. Some, not all fields are filled in this message, including but not limited to `name` and `display_name`.',
    }),
  ),
  matches: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1MatchSchema).annotate({
      description:
        'Match results, if more than one, ordered descendingly by the confidence we have that the particular intent matches the query.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If natural language text was provided as input, this field will contain a copy of the text.',
    }),
  ),
  transcript: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
    }),
  ),
  triggerEvent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an event was provided as input, this field will contain a copy of the event name.',
    }),
  ),
  triggerIntent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
    }),
  ),
}).annotate({ description: 'Response of MatchIntent.' })

export type GoogleCloudDialogflowCxV3beta1MatchIntentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
    }),
  ),
  justCollected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['PARAMETER_STATE_UNSPECIFIED', 'EMPTY', 'INVALID', 'FILLED']).annotate({
      description:
        'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
    }),
  ),
}).annotate({ description: 'Represents parameter information.' })

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema = Schema.Struct({
  parameterInfo: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema).annotate({
      description:
        'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
    }),
  ),
}).annotate({ description: 'Represents form information.' })

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoSchema = Schema.Struct({
  currentPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
    }),
  ),
  formInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema.annotate({
      description:
        'Optional for both WebhookRequest and WebhookResponse. Information about the form.',
    }),
  ),
}).annotate({ description: 'Represents page information communicated to and from the webhook.' })

export type GoogleCloudDialogflowCxV3beta1PageInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for ReloadDocument operation.' })

export type GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema = Schema.Struct({
  agentContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Uncompressed raw byte content for agent.' }),
  ),
  agentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to restore agent from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
    }),
  ),
  restoreOption: Schema.optionalKey(
    Schema.Literals(['RESTORE_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK']).annotate({
      description: 'Agent restore mode. If not specified, `KEEP` is assumed.',
    }),
  ),
}).annotate({ description: 'The request message for Agents.RestoreAgent.' })

export type GoogleCloudDialogflowCxV3beta1RestoreAgentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema).annotate({
      description: 'The test errors.',
    }),
  ),
}).annotate({
  description: 'Metadata returned for the Environments.RunContinuousTest long running operation.',
})

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'The request message for Environments.RunContinuousTest.' })

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema = Schema.Struct({
  continuousTestResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema.annotate({
      description: 'The result for a continuous test run.',
    }),
  ),
}).annotate({ description: 'The response message for Environments.RunContinuousTest.' })

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema = Schema.Struct({}).annotate({
  description:
    'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
})

export type GoogleCloudDialogflowCxV3beta1RunTestCaseMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema = Schema.Struct({
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
    }),
  ),
}).annotate({ description: 'The request message for TestCases.RunTestCase.' })

export type GoogleCloudDialogflowCxV3beta1RunTestCaseRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1TestCaseResultSchema.annotate({ description: 'The result.' }),
  ),
}).annotate({ description: 'The response message for TestCases.RunTestCase.' })

export type GoogleCloudDialogflowCxV3beta1RunTestCaseResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1SessionInfoSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
    }),
  ),
  session: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
    }),
  ),
}).annotate({ description: 'Represents session information communicated to and from the webhook.' })

export type GoogleCloudDialogflowCxV3beta1SessionInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1SessionInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'The request message for Experiments.StartExperiment.' })

export type GoogleCloudDialogflowCxV3beta1StartExperimentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema = Schema.Struct({}).annotate(
  { description: 'The request message for Experiments.StopExperiment.' },
)

export type GoogleCloudDialogflowCxV3beta1StopExperimentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Flows.TrainFlow.',
})

export type GoogleCloudDialogflowCxV3beta1TrainFlowRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for UpdateDocument operation.' })

export type GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "If not specified, the agent's default language is used.",
    }),
  ),
}).annotate({ description: 'The request message for Agents.ValidateAgent.' })

export type GoogleCloudDialogflowCxV3beta1ValidateAgentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "If not specified, the agent's default language is used.",
    }),
  ),
}).annotate({ description: 'The request message for Flows.ValidateFlow.' })

export type GoogleCloudDialogflowCxV3beta1ValidateFlowRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema = Schema.Struct({
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
    }),
  ),
}).annotate({ description: 'Represents fulfillment information communicated to the webhook.' })

export type GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema =
  Schema.Struct({
    originalValue: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Always present. Original text value extracted from user utterance.',
      }),
    ),
    resolvedValue: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Always present. Structured value for the parameter extracted from user utterance.',
      }),
    ),
  }).annotate({ description: 'Represents a value for an intent parameter.' })

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValue =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema
  >

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Always present. The display name of the last matched intent.',
    }),
  ),
  lastMatchedIntent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema,
    ).annotate({
      description:
        "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
    }),
  ),
}).annotate({ description: 'Represents intent information communicated to the webhook.' })

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema =
  Schema.Struct({
    magnitude: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  }).annotate({ description: 'Represents the result of sentiment analysis.' })

export type GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResult =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema
  >

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSchema = Schema.Struct({
  detectIntentResponseId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
    }),
  ),
  dtmfDigits: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If DTMF was provided as input, this field will contain the DTMF digits.',
    }),
  ),
  fulfillmentInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema.annotate({
      description:
        'Always present. Information about the fulfillment that triggered this webhook call.',
    }),
  ),
  intentInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema.annotate({
      description: 'Information about the last matched intent.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language code specified in the original request.' }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema).annotate({
      description:
        'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
    }),
  ),
  pageInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1PageInfoSchema.annotate({
      description: 'Information about page status.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Custom data set in QueryParameters.payload.' }),
  ),
  sentimentAnalysisResult: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema.annotate({
      description:
        'The sentiment analysis result of the current user request. The field is filled when sentiment analysis is configured to be enabled for the request.',
    }),
  ),
  sessionInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1SessionInfoSchema.annotate({
      description: 'Information about session status.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If natural language text was provided as input, this field will contain a copy of the text.',
    }),
  ),
  transcript: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
    }),
  ),
  triggerEvent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an event was provided as input, this field will contain the name of the event.',
    }),
  ),
  triggerIntent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
    }),
  ),
}).annotate({
  description:
    'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
})

export type GoogleCloudDialogflowCxV3beta1WebhookRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema = Schema.Struct(
  {
    mergeBehavior: Schema.optionalKey(
      Schema.Literals(['MERGE_BEHAVIOR_UNSPECIFIED', 'APPEND', 'REPLACE']).annotate({
        description: 'Merge behavior for `messages`.',
      }),
    ),
    messages: Schema.optionalKey(
      Schema.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema).annotate({
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
  },
).annotate({ description: 'Represents a fulfillment response to the user.' })

export type GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookResponseSchema = Schema.Struct({
  fulfillmentResponse: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema.annotate({
      description:
        'The fulfillment response to send to the user. This field can be omitted by the webhook if it does not intend to send any response to the user.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1PageInfoSchema.annotate({
      description:
        'Information about page status. This field can be omitted by the webhook if it does not intend to modify page status.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Value to append directly to QueryResult.webhook_payloads.' }),
  ),
  sessionInfo: Schema.optionalKey(
    GoogleCloudDialogflowCxV3beta1SessionInfoSchema.annotate({
      description:
        'Information about session status. This field can be omitted by the webhook if it does not intend to modify session status.',
    }),
  ),
  targetFlow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
    }),
  ),
  targetPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
    }),
  ),
}).annotate({ description: 'The response message for a webhook call.' })

export type GoogleCloudDialogflowCxV3beta1WebhookResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseSchema
>

export const GoogleCloudDialogflowV2AnnotatedMessagePartSchema = Schema.Struct({
  entityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
    }),
  ),
  formattedValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A part of a message possibly annotated with an entity.',
    }),
  ),
}).annotate({
  description:
    'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
})

export type GoogleCloudDialogflowV2AnnotatedMessagePart = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2AnnotatedMessagePartSchema
>

export const GoogleCloudDialogflowV2ArticleAnswerSchema = Schema.Struct({
  answerRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of answer record, in the format of "projects//locations//answerRecords/"',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Article match confidence. The system's confidence score that this article is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map that contains metadata about the answer and the document from which it originates.',
    }),
  ),
  snippets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Article snippets.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The article title.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'The article URI.' })),
}).annotate({ description: 'Represents article answer.' })

export type GoogleCloudDialogflowV2ArticleAnswer = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ArticleAnswerSchema
>

export const GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema = Schema.Struct({
  trainingModelType: Schema.optionalKey(
    Schema.Literals([
      'MODEL_TYPE_UNSPECIFIED',
      'SMART_REPLY_DUAL_ENCODER_MODEL',
      'SMART_REPLY_BERT_MODEL',
    ]).annotate({
      description:
        'Optional. Type of the article suggestion model. If not provided, model_type is used.',
    }),
  ),
}).annotate({ description: 'Metadata for article suggestion models.' })

export type GoogleCloudDialogflowV2ArticleSuggestionModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema
>

export const GoogleCloudDialogflowV2EntityTypeEntitySchema = Schema.Struct({
  synonyms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
    }),
  ),
}).annotate({ description: 'An **entity entry** for an associated entity type.' })

export type GoogleCloudDialogflowV2EntityTypeEntity = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2EntityTypeEntitySchema
>

export const GoogleCloudDialogflowV2EntityTypeSchema = Schema.Struct({
  autoExpansionMode: Schema.optionalKey(
    Schema.Literals(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT']).annotate({
      description: 'Optional. Indicates whether the entity type can be automatically expanded.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the entity type.' }),
  ),
  enableFuzzyExtraction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Enables fuzzy entity extraction during classification.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2EntityTypeEntitySchema).annotate({
      description: 'Optional. The collection of entity entries associated with the entity type.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP']).annotate({
      description: 'Required. Indicates the kind of entity type.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Format: `projects//agent/entityTypes/`.',
    }),
  ),
}).annotate({
  description:
    'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
})

export type GoogleCloudDialogflowV2EntityType = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2EntityTypeSchema
>

export const GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema = Schema.Struct({
  entityTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2EntityTypeSchema).annotate({
      description: 'The collection of updated or created entity types.',
    }),
  ),
}).annotate({ description: 'The response message for EntityTypes.BatchUpdateEntityTypes.' })

export type GoogleCloudDialogflowV2BatchUpdateEntityTypesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema
>

export const GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema = Schema.Struct({
  followupIntentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
    }),
  ),
  parentFollowupIntentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
    }),
  ),
}).annotate({ description: 'Represents a single followup intent in the chain.' })

export type GoogleCloudDialogflowV2IntentFollowupIntentInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema = Schema.Struct(
  {
    uri: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The HTTP or HTTPS scheme URI.' }),
    ),
  },
).annotate({ description: 'Opens the given URI.' })

export type GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriAction = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema = Schema.Struct({
  openUriAction: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema.annotate({
      description: 'Required. Action to take when a user taps on the button.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The title of the button.' }),
  ),
}).annotate({ description: 'The button object that appears at the bottom of a card.' })

export type GoogleCloudDialogflowV2IntentMessageBasicCardButton = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema
>

export const GoogleCloudDialogflowV2IntentMessageImageSchema = Schema.Struct({
  accessibilityText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A text description of the image to be used for accessibility, e.g., screen readers.',
    }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The public URI to an image file.' }),
  ),
}).annotate({ description: 'The image response message.' })

export type GoogleCloudDialogflowV2IntentMessageImage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageImageSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardSchema = Schema.Struct({
  buttons: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema).annotate({
      description: 'Optional. The collection of card buttons.',
    }),
  ),
  formattedText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required, unless image is present. The body text of the card.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageImageSchema.annotate({
      description: 'Optional. The image for the card.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The subtitle of the card.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The title of the card.' }),
  ),
}).annotate({ description: 'The basic card message. Useful for displaying information.' })

export type GoogleCloudDialogflowV2IntentMessageBasicCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  Schema.Struct({
    url: Schema.optionalKey(Schema.String.annotate({ description: 'Required. URL' })),
    urlTypeHint: Schema.optionalKey(
      Schema.Literals(['URL_TYPE_HINT_UNSPECIFIED', 'AMP_ACTION', 'AMP_CONTENT']).annotate({
        description:
          'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
      }),
    ),
  }).annotate({ description: 'Actions on Google action to open a given url.' })

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema
  >

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional. Description of the carousel item. Maximum of four lines of text.',
      }),
    ),
    footer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
      }),
    ),
    image: Schema.optionalKey(
      GoogleCloudDialogflowV2IntentMessageImageSchema.annotate({
        description: 'Optional. Hero image for the carousel item.',
      }),
    ),
    openUriAction: Schema.optionalKey(
      GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema.annotate(
        { description: 'Required. Action to present to the user.' },
      ),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. Title of the carousel item. Maximum of two lines of text.',
      }),
    ),
  }).annotate({ description: 'Browsing carousel tile' })

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItem =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema
  >

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema = Schema.Struct({
  imageDisplayOptions: Schema.optionalKey(
    Schema.Literals([
      'IMAGE_DISPLAY_OPTIONS_UNSPECIFIED',
      'GRAY',
      'WHITE',
      'CROPPED',
      'BLURRED_BACKGROUND',
    ]).annotate({
      description: 'Optional. Settings for displaying the image. Applies to every image in items.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
    ).annotate({
      description:
        'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
    }),
  ),
}).annotate({
  description:
    'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
})

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageCardButtonSchema = Schema.Struct({
  postback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The text to send back to the Dialogflow API or a URI to open.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The text to show on the button.' }),
  ),
}).annotate({ description: 'Contains information about a button.' })

export type GoogleCloudDialogflowV2IntentMessageCardButton = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageCardButtonSchema
>

export const GoogleCloudDialogflowV2IntentMessageCardSchema = Schema.Struct({
  buttons: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageCardButtonSchema).annotate({
      description: 'Optional. The collection of card buttons.',
    }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The public URI to an image file for the card.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The subtitle of the card.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The title of the card.' }),
  ),
}).annotate({ description: 'The card response message.' })

export type GoogleCloudDialogflowV2IntentMessageCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A unique key that will be sent back to the agent if this response is given.',
    }),
  ),
  synonyms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
    }),
  ),
}).annotate({
  description: 'Additional info about the select item for when it is triggered in a dialog.',
})

export type GoogleCloudDialogflowV2IntentMessageSelectItemInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema
>

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The body text of the card.' }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageImageSchema.annotate({
      description: 'Optional. The image to display.',
    }),
  ),
  info: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema.annotate({
      description: 'Required. Additional info about the option item.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Title of the carousel item.' }),
  ),
}).annotate({ description: 'An item in the carousel.' })

export type GoogleCloudDialogflowV2IntentMessageCarouselSelectItem = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema).annotate({
      description: 'Required. Carousel items.',
    }),
  ),
}).annotate({ description: 'The card for presenting a carousel of options to select from.' })

export type GoogleCloudDialogflowV2IntentMessageCarouselSelect = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema
>

export const GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema = Schema.Struct({
  destinationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the app or site this chip is linking to.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The URI of the app or site to open when the user taps the suggestion chip.',
    }),
  ),
}).annotate({
  description:
    'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
})

export type GoogleCloudDialogflowV2IntentMessageLinkOutSuggestion = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema
>

export const GoogleCloudDialogflowV2IntentMessageListSelectItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The main text describing the item.' }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageImageSchema.annotate({
      description: 'Optional. The image to display.',
    }),
  ),
  info: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema.annotate({
      description: 'Required. Additional information about this option.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The title of the list item.' }),
  ),
}).annotate({ description: 'An item in the list.' })

export type GoogleCloudDialogflowV2IntentMessageListSelectItem = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageListSelectItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageListSelectSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageListSelectItemSchema).annotate({
      description: 'Required. List items.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Subtitle of the list.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The overall title of the list.' }),
  ),
}).annotate({ description: 'The card for presenting a list of options to select from.' })

export type GoogleCloudDialogflowV2IntentMessageListSelect = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageListSelectSchema
>

export const GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema =
  Schema.Struct({
    contentUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. Url where the media is stored.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional. Description of media card.' }),
    ),
    icon: Schema.optionalKey(
      GoogleCloudDialogflowV2IntentMessageImageSchema.annotate({
        description: 'Optional. Icon to display above media content.',
      }),
    ),
    largeImage: Schema.optionalKey(
      GoogleCloudDialogflowV2IntentMessageImageSchema.annotate({
        description: 'Optional. Image to display above media content.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. Name of media card.' }),
    ),
  }).annotate({ description: 'Response media object for media content card.' })

export type GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObject =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema
  >

export const GoogleCloudDialogflowV2IntentMessageMediaContentSchema = Schema.Struct({
  mediaObjects: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema,
    ).annotate({ description: 'Required. List of media objects.' }),
  ),
  mediaType: Schema.optionalKey(
    Schema.Literals(['RESPONSE_MEDIA_TYPE_UNSPECIFIED', 'AUDIO']).annotate({
      description: 'Optional. What type of media is the content (ie "audio").',
    }),
  ),
}).annotate({ description: 'The media content card for Actions on Google.' })

export type GoogleCloudDialogflowV2IntentMessageMediaContent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentSchema
>

export const GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema = Schema.Struct({
  quickReplies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. The collection of quick replies.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The title of the collection of quick replies.',
    }),
  ),
}).annotate({ description: 'The quick replies response message.' })

export type GoogleCloudDialogflowV2IntentMessageQuickReplies = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema
>

export const GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema = Schema.Struct({
  displayText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The text to display.' }),
  ),
  ssml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
    }),
  ),
  textToSpeech: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
    }),
  ),
}).annotate({ description: 'The simple response message containing speech or text.' })

export type GoogleCloudDialogflowV2IntentMessageSimpleResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema
>

export const GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema = Schema.Struct({
  simpleResponses: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema).annotate({
      description: 'Required. The list of simple responses.',
    }),
  ),
}).annotate({
  description:
    'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
})

export type GoogleCloudDialogflowV2IntentMessageSimpleResponses = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema
>

export const GoogleCloudDialogflowV2IntentMessageSuggestionSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The text shown the in the suggestion chip.' }),
  ),
}).annotate({
  description:
    'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
})

export type GoogleCloudDialogflowV2IntentMessageSuggestion = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionSchema
>

export const GoogleCloudDialogflowV2IntentMessageSuggestionsSchema = Schema.Struct({
  suggestions: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageSuggestionSchema).annotate({
      description: 'Required. The list of suggested replies.',
    }),
  ),
}).annotate({ description: 'The collection of suggestions.' })

export type GoogleCloudDialogflowV2IntentMessageSuggestions = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionsSchema
>

export const GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema = Schema.Struct({
  header: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Column heading.' })),
  horizontalAlignment: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'LEADING', 'CENTER', 'TRAILING']).annotate(
      { description: 'Optional. Defines text alignment for all cells in this column.' },
    ),
  ),
}).annotate({ description: 'Column properties for TableCard.' })

export type GoogleCloudDialogflowV2IntentMessageColumnProperties = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardCellSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Text in this cell.' })),
}).annotate({ description: 'Cell of TableCardRow.' })

export type GoogleCloudDialogflowV2IntentMessageTableCardCell = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardCellSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardRowSchema = Schema.Struct({
  cells: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageTableCardCellSchema).annotate({
      description: 'Optional. List of cells that make up this row.',
    }),
  ),
  dividerAfter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether to add a visual divider after this row.',
    }),
  ),
}).annotate({ description: 'Row of TableCard.' })

export type GoogleCloudDialogflowV2IntentMessageTableCardRow = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardRowSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardSchema = Schema.Struct({
  buttons: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema).annotate({
      description: 'Optional. List of buttons for the card.',
    }),
  ),
  columnProperties: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema).annotate({
      description: 'Optional. Display properties for the columns in this table.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageImageSchema.annotate({
      description: 'Optional. Image which should be displayed on the card.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageTableCardRowSchema).annotate({
      description: 'Optional. Rows in this table of data.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Subtitle to the title.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Title of the card.' }),
  ),
}).annotate({ description: 'Table card for Actions on Google.' })

export type GoogleCloudDialogflowV2IntentMessageTableCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageTextSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Optional. The collection of the agent's responses.",
    }),
  ),
}).annotate({ description: 'The text response message.' })

export type GoogleCloudDialogflowV2IntentMessageText = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageTextSchema
>

export const GoogleCloudDialogflowV2IntentMessageSchema = Schema.Struct({
  basicCard: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageBasicCardSchema.annotate({
      description: 'The basic card response for Actions on Google.',
    }),
  ),
  browseCarouselCard: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema.annotate({
      description: 'Browse carousel card for Actions on Google.',
    }),
  ),
  card: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageCardSchema.annotate({ description: 'The card response.' }),
  ),
  carouselSelect: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema.annotate({
      description: 'The carousel card response for Actions on Google.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageImageSchema.annotate({
      description: 'The image response.',
    }),
  ),
  linkOutSuggestion: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema.annotate({
      description: 'The link out suggestion chip for Actions on Google.',
    }),
  ),
  listSelect: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageListSelectSchema.annotate({
      description: 'The list card response for Actions on Google.',
    }),
  ),
  mediaContent: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageMediaContentSchema.annotate({
      description: 'The media content card for Actions on Google.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'A custom platform-specific response.' }),
  ),
  platform: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Optional. The platform that this message is intended for.' }),
  ),
  quickReplies: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema.annotate({
      description: 'The quick replies response.',
    }),
  ),
  simpleResponses: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema.annotate({
      description: 'The voice and text-only responses for Actions on Google.',
    }),
  ),
  suggestions: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageSuggestionsSchema.annotate({
      description: 'The suggestion chips for Actions on Google.',
    }),
  ),
  tableCard: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageTableCardSchema.annotate({
      description: 'Table card for Actions on Google.',
    }),
  ),
  text: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentMessageTextSchema.annotate({ description: 'The text response.' }),
  ),
}).annotate({
  description:
    'A rich response message. Corresponds to the intent `Response` field in the Dialogflow console. For more information, see [Rich response messages](https://cloud.google.com/dialogflow/docs/intents-rich-messages).',
})

export type GoogleCloudDialogflowV2IntentMessage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentMessageSchema
>

export const GoogleCloudDialogflowV2ContextSchema = Schema.Struct({
  lifespanCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier of the context. Format: `projects//agent/sessions//contexts/`, or `projects//agent/environments//users//sessions//contexts/`. The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
    }),
  ),
}).annotate({
  description:
    'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
})

export type GoogleCloudDialogflowV2Context = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ContextSchema
>

export const GoogleCloudDialogflowV2IntentParameterSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the parameter.' }),
  ),
  entityTypeDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
    }),
  ),
  isList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Indicates whether the parameter represents a list of values.',
    }),
  ),
  mandatory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of this parameter.' }),
  ),
  prompts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
    }),
  ),
}).annotate({ description: 'Represents intent parameters.' })

export type GoogleCloudDialogflowV2IntentParameter = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentParameterSchema
>

export const GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
    }),
  ),
  entityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The text for this part.' }),
  ),
  userDefined: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
    }),
  ),
}).annotate({ description: 'Represents a part of a training phrase.' })

export type GoogleCloudDialogflowV2IntentTrainingPhrasePart = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowV2IntentTrainingPhraseSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier of this training phrase.',
    }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema).annotate({
      description:
        'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
    }),
  ),
  timesAddedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'EXAMPLE', 'TEMPLATE']).annotate({
      description: 'Required. The type of the training phrase.',
    }),
  ),
}).annotate({ description: 'Represents an example that the agent is trained on.' })

export type GoogleCloudDialogflowV2IntentTrainingPhrase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowV2IntentSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
    }),
  ),
  defaultResponsePlatforms: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of this intent.' }),
  ),
  endInteraction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
    }),
  ),
  followupIntentInfo: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema).annotate({
      description:
        'Output only. Read-only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
      readOnly: true,
    }),
  ),
  inputContextNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of context names required for this intent to be triggered. Format: `projects//agent/sessions/-/contexts/`.',
    }),
  ),
  isFallback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Indicates whether this is a fallback intent.',
    }),
  ),
  liveAgentHandoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageSchema).annotate({
      description:
        'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
    }),
  ),
  mlDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Format: `projects//agent/intents/`.',
    }),
  ),
  outputContexts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2ContextSchema).annotate({
      description:
        'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentParameterSchema).annotate({
      description: 'Optional. The collection of parameters associated with the intent.',
    }),
  ),
  parentFollowupIntentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Read-only after creation. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
    }),
  ),
  resetContexts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
    }),
  ),
  rootFollowupIntentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Read-only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. We populate this field only in the output. Format: `projects//agent/intents/`.',
      readOnly: true,
    }),
  ),
  trainingPhrases: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentTrainingPhraseSchema).annotate({
      description: 'Optional. The collection of examples that the agent is trained on.',
    }),
  ),
  webhookState: Schema.optionalKey(
    Schema.Literals([
      'WEBHOOK_STATE_UNSPECIFIED',
      'WEBHOOK_STATE_ENABLED',
      'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING',
    ]).annotate({
      description: 'Optional. Indicates whether webhooks are enabled for the intent.',
    }),
  ),
}).annotate({
  description:
    "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
})

export type GoogleCloudDialogflowV2Intent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2IntentSchema
>

export const GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema = Schema.Struct({
  intents: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentSchema).annotate({
      description: 'The collection of updated or created intents.',
    }),
  ),
}).annotate({ description: 'The response message for Intents.BatchUpdateIntents.' })

export type GoogleCloudDialogflowV2BatchUpdateIntentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema
>

export const GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema =
  Schema.Struct({
    conversationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      }),
    ),
    participantRole: Schema.optionalKey(
      Schema.Literals(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']).annotate({
        description:
          'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
      }),
    ),
    suggestionFeatureType: Schema.optionalKey(
      Schema.Literals(['TYPE_UNSPECIFIED', 'ARTICLE_SUGGESTION', 'FAQ', 'SMART_REPLY']).annotate({
        description: 'Required. The type of the suggestion feature to remove.',
      }),
    ),
  }).annotate({
    description: 'Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.',
  })

export type GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema
  >

export const GoogleCloudDialogflowV2MessageAnnotationSchema = Schema.Struct({
  containEntities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the text message contains entities.',
    }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2AnnotatedMessagePartSchema).annotate({
      description:
        'The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
    }),
  ),
}).annotate({ description: 'Represents the result of annotation for the message.' })

export type GoogleCloudDialogflowV2MessageAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2MessageAnnotationSchema
>

export const GoogleCloudDialogflowV2SentimentSchema = Schema.Struct({
  magnitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
    }),
  ),
}).annotate({
  description:
    'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
})

export type GoogleCloudDialogflowV2Sentiment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SentimentSchema
>

export const GoogleCloudDialogflowV2SentimentAnalysisResultSchema = Schema.Struct({
  queryTextSentiment: Schema.optionalKey(
    GoogleCloudDialogflowV2SentimentSchema.annotate({
      description: 'The sentiment analysis result for `query_text`.',
    }),
  ),
}).annotate({
  description:
    "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
})

export type GoogleCloudDialogflowV2SentimentAnalysisResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowV2MessageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The message content.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the message was created in Contact Center AI.',
      readOnly: true,
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
    }),
  ),
  messageAnnotation: Schema.optionalKey(
    GoogleCloudDialogflowV2MessageAnnotationSchema.annotate({
      description: 'Output only. The annotation for the message.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
    }),
  ),
  participant: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The participant that sends this message.',
      readOnly: true,
    }),
  ),
  participantRole: Schema.optionalKey(
    Schema.Literals(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']).annotate({
      description: 'Output only. The role of the participant.',
      readOnly: true,
    }),
  ),
  sendTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The time when the message was sent.' }),
  ),
  sentimentAnalysis: Schema.optionalKey(
    GoogleCloudDialogflowV2SentimentAnalysisResultSchema.annotate({
      description: 'Output only. The sentiment analysis result for the message.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a message posted into a conversation.' })

export type GoogleCloudDialogflowV2Message = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2MessageSchema
>

export const GoogleCloudDialogflowV2ConversationEventSchema = Schema.Struct({
  conversation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
    }),
  ),
  errorStatus: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'More detailed information about an error. Only set for type UNRECOVERABLE_ERROR_IN_PHONE_CALL.',
    }),
  ),
  newMessagePayload: Schema.optionalKey(
    GoogleCloudDialogflowV2MessageSchema.annotate({ description: 'Payload of NEW_MESSAGE event.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'CONVERSATION_STARTED',
      'CONVERSATION_FINISHED',
      'HUMAN_INTERVENTION_NEEDED',
      'NEW_MESSAGE',
      'UNRECOVERABLE_ERROR',
    ]).annotate({ description: 'The type of the event that this notification refers to.' }),
  ),
}).annotate({
  description:
    'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
})

export type GoogleCloudDialogflowV2ConversationEvent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ConversationEventSchema
>

export const GoogleCloudDialogflowV2InputDatasetSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ConversationDataset resource name. Format: `projects//locations//conversationDatasets/`',
    }),
  ),
}).annotate({ description: 'InputDataset used to create model or do evaluation. NextID:5' })

export type GoogleCloudDialogflowV2InputDataset = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2InputDatasetSchema
>

export const GoogleCloudDialogflowV2SmartReplyModelMetadataSchema = Schema.Struct({
  trainingModelType: Schema.optionalKey(
    Schema.Literals([
      'MODEL_TYPE_UNSPECIFIED',
      'SMART_REPLY_DUAL_ENCODER_MODEL',
      'SMART_REPLY_BERT_MODEL',
    ]).annotate({
      description: 'Optional. Type of the smart reply model. If not provided, model_type is used.',
    }),
  ),
}).annotate({ description: 'Metadata for smart reply models.' })

export type GoogleCloudDialogflowV2SmartReplyModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SmartReplyModelMetadataSchema
>

export const GoogleCloudDialogflowV2ConversationModelSchema = Schema.Struct({
  articleSuggestionModelMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema.annotate({
      description: 'Metadata for article suggestion models.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Creation time of this model.',
      readOnly: true,
    }),
  ),
  datasets: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2InputDatasetSchema).annotate({
      description: 'Required. Datasets used to create model.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The display name of the model. At most 64 bytes long.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Language code for the conversation model. If not specified, the language is en-US. Language at ConversationModel should be set for all non en-us languages. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ConversationModel resource name. Format: `projects//conversationModels/`',
    }),
  ),
  smartReplyModelMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV2SmartReplyModelMetadataSchema.annotate({
      description: 'Metadata for smart reply models.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'UNDEPLOYED',
      'DEPLOYING',
      'DEPLOYED',
      'UNDEPLOYING',
      'DELETING',
      'FAILED',
      'PENDING',
    ]).annotate({
      description:
        'Output only. State of the model. A model can only serve prediction requests after it gets deployed.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a conversation model.' })

export type GoogleCloudDialogflowV2ConversationModel = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ConversationModelSchema
>

export const GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema =
  Schema.Struct({
    conversationDataset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The resource name of the conversation dataset that will be created. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
  }).annotate({ description: 'Metadata for ConversationDatasets.' })

export type GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema
>

export const GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema =
  Schema.Struct({
    conversationModel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The resource name of the conversation model. Format: `projects//locations//conversationModels/`',
      }),
    ),
    conversationModelEvaluation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The resource name of the conversation model. Format: `projects//locations//conversationModels//evaluations/`',
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Timestamp when the request to create conversation model was submitted. The time is measured on server side.',
      }),
    ),
    state: Schema.optionalKey(
      Schema.Literals([
        'STATE_UNSPECIFIED',
        'INITIALIZING',
        'RUNNING',
        'CANCELLED',
        'SUCCEEDED',
        'FAILED',
      ]).annotate({ description: 'State of CreateConversationModel operation.' }),
    ),
  }).annotate({
    description: 'Metadata for a ConversationModels.CreateConversationModelEvaluation operation.',
  })

export type GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema
  >

export const GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema = Schema.Struct({
  conversationModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the conversation model. Format: `projects//conversationModels/`',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp when the request to create conversation model is submitted. The time is measured on server side.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLED',
      'CANCELLING',
      'TRAINING',
    ]).annotate({ description: 'State of CreateConversationModel operation.' }),
  ),
}).annotate({ description: 'Metadata for a ConversationModels.CreateConversationModel operation.' })

export type GoogleCloudDialogflowV2CreateConversationModelOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema =
  Schema.Struct({}).annotate({ description: 'Metadata for ConversationDatasets.' })

export type GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema = Schema.Struct({
  conversationModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the conversation model. Format: `projects//conversationModels/`',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp when delete conversation model request was created. The time is measured on server side.',
    }),
  ),
}).annotate({ description: 'Metadata for a ConversationModels.DeleteConversationModel operation.' })

export type GoogleCloudDialogflowV2DeleteConversationModelOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema = Schema.Struct({
  conversationModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the conversation model. Format: `projects//conversationModels/`',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp when request to deploy conversation model was submitted. The time is measured on server side.',
    }),
  ),
}).annotate({ description: 'Metadata for a ConversationModels.DeployConversationModel operation.' })

export type GoogleCloudDialogflowV2DeployConversationModelOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2EventInputSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The unique identifier of the event.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
    }),
  ),
}).annotate({
  description:
    'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
})

export type GoogleCloudDialogflowV2EventInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2EventInputSchema
>

export const GoogleCloudDialogflowV2ExportAgentResponseSchema = Schema.Struct({
  agentContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Zip compressed raw byte content for agent.' }),
  ),
  agentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
    }),
  ),
}).annotate({ description: 'The response message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowV2ExportAgentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ExportAgentResponseSchema
>

export const GoogleCloudDialogflowV2GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
    }),
  ),
}).annotate({ description: 'Google Cloud Storage location for the output.' })

export type GoogleCloudDialogflowV2GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2GcsDestinationSchema
>

export const GoogleCloudDialogflowV2ExportOperationMetadataSchema = Schema.Struct({
  exportedGcsDestination: Schema.optionalKey(
    GoogleCloudDialogflowV2GcsDestinationSchema.annotate({
      description: 'Cloud Storage file path of the exported data.',
    }),
  ),
}).annotate({
  description: 'Metadata related to the Export Data Operations (e.g. ExportDocument).',
})

export type GoogleCloudDialogflowV2ExportOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ExportOperationMetadataSchema
>

export const GoogleCloudDialogflowV2FaqAnswerSchema = Schema.Struct({
  answer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The piece of text from the `source` knowledge base document.',
    }),
  ),
  answerRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of answer record, in the format of "projects//locations//answerRecords/"',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map that contains metadata about the answer and the document from which it originates.',
    }),
  ),
  question: Schema.optionalKey(
    Schema.String.annotate({ description: 'The corresponding FAQ question.' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
    }),
  ),
}).annotate({ description: 'Represents answer from "frequently asked questions".' })

export type GoogleCloudDialogflowV2FaqAnswer = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2FaqAnswerSchema
>

export const GoogleCloudDialogflowV2SuggestArticlesResponseSchema = Schema.Struct({
  articleAnswers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2ArticleAnswerSchema).annotate({
      description: 'Articles ordered by score in descending order.',
    }),
  ),
  contextSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesRequest.context_size field in the request if there aren't that many messages in the conversation.",
    }),
  ),
  latestMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
    }),
  ),
}).annotate({ description: 'The response message for Participants.SuggestArticles.' })

export type GoogleCloudDialogflowV2SuggestArticlesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SuggestArticlesResponseSchema
>

export const GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema = Schema.Struct({
  contextSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
    }),
  ),
  faqAnswers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2FaqAnswerSchema).annotate({
      description: 'Answers extracted from FAQ documents.',
    }),
  ),
  latestMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
    }),
  ),
}).annotate({ description: 'The request message for Participants.SuggestFaqAnswers.' })

export type GoogleCloudDialogflowV2SuggestFaqAnswersResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema
>

export const GoogleCloudDialogflowV2SmartReplyAnswerSchema = Schema.Struct({
  answerRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of answer record, in the format of "projects//locations//answerRecords/"',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  reply: Schema.optionalKey(Schema.String.annotate({ description: 'The content of the reply.' })),
}).annotate({ description: 'Represents a smart reply answer.' })

export type GoogleCloudDialogflowV2SmartReplyAnswer = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SmartReplyAnswerSchema
>

export const GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema = Schema.Struct({
  contextSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
    }),
  ),
  latestMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
    }),
  ),
  smartReplyAnswers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2SmartReplyAnswerSchema).annotate({
      description:
        'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The response message for Participants.SuggestSmartReplies.' })

export type GoogleCloudDialogflowV2SuggestSmartRepliesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema
>

export const GoogleCloudDialogflowV2SuggestionResultSchema = Schema.Struct({
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'Error status if the request failed.' }),
  ),
  suggestArticlesResponse: Schema.optionalKey(
    GoogleCloudDialogflowV2SuggestArticlesResponseSchema.annotate({
      description: 'SuggestArticlesResponse if request is for ARTICLE_SUGGESTION.',
    }),
  ),
  suggestFaqAnswersResponse: Schema.optionalKey(
    GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema.annotate({
      description: 'SuggestFaqAnswersResponse if request is for FAQ_ANSWER.',
    }),
  ),
  suggestSmartRepliesResponse: Schema.optionalKey(
    GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema.annotate({
      description: 'SuggestSmartRepliesResponse if request is for SMART_REPLY.',
    }),
  ),
}).annotate({
  description:
    'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
})

export type GoogleCloudDialogflowV2SuggestionResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SuggestionResultSchema
>

export const GoogleCloudDialogflowV2HumanAgentAssistantEventSchema = Schema.Struct({
  conversation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The conversation this notification refers to. Format: `projects//conversations/`.',
    }),
  ),
  participant: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The participant that the suggestion is compiled for. Format: `projects//conversations//participants/`. It will not be set in legacy workflow.',
    }),
  ),
  suggestionResults: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2SuggestionResultSchema).annotate({
      description: 'The suggestion results payload that this notification refers to.',
    }),
  ),
}).annotate({
  description:
    'Represents a notification sent to Cloud Pub/Sub subscribers for human agent assistant events in a specific conversation.',
})

export type GoogleCloudDialogflowV2HumanAgentAssistantEvent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2HumanAgentAssistantEventSchema
>

export const GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema = Schema.Struct({
  conversationDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp when import conversation data request was created. The time is measured on server side.',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Partial failures are failures that don't fail the whole long running operation, e.g. single files that couldn't be read.",
    }),
  ),
}).annotate({
  description: 'Metadata for a ConversationDatasets.ImportConversationData operation.',
})

export type GoogleCloudDialogflowV2ImportConversationDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema
>

export const GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema = Schema.Struct({
  conversationDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
    }),
  ),
  importCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of conversations imported successfully.',
    }),
  ),
}).annotate({
  description:
    'Response used for ConversationDatasets.ImportConversationData long running operation.',
})

export type GoogleCloudDialogflowV2ImportConversationDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema
>

export const GoogleCloudDialogflowV2ImportDocumentsResponseSchema = Schema.Struct({
  warnings: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'Includes details about skipped documents or any other warnings.',
    }),
  ),
}).annotate({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowV2ImportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema = Schema.Struct({
  exportOperationMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV2ExportOperationMetadataSchema.annotate({
      description: 'Metadata for the Export Data Operation such as the destination of export.',
    }),
  ),
  knowledgeBase: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the knowledge base interacted with during the operation.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']).annotate({
      description: 'Output only. The current state of this operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowV2KnowledgeOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The version of the protocol used for this request. This field is AoG-specific.',
    }),
  ),
}).annotate({
  description:
    'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
})

export type GoogleCloudDialogflowV2OriginalDetectIntentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema
>

export const GoogleCloudDialogflowV2QueryResultSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'The action name from the matched intent.' }),
  ),
  allRequiredParamsPresent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
    }),
  ),
  cancelsSlotFilling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
    }),
  ),
  diagnosticInfo: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
    }),
  ),
  fulfillmentMessages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageSchema).annotate({
      description: 'The collection of rich messages to present to the user.',
    }),
  ),
  fulfillmentText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
    }),
  ),
  intent: Schema.optionalKey(
    GoogleCloudDialogflowV2IntentSchema.annotate({
      description:
        'The intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name`, `display_name`, `end_interaction` and `is_fallback`.',
    }),
  ),
  intentDetectionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
    }),
  ),
  outputContexts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2ContextSchema).annotate({
      description:
        'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
    }),
  ),
  queryText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
    }),
  ),
  sentimentAnalysisResult: Schema.optionalKey(
    GoogleCloudDialogflowV2SentimentAnalysisResultSchema.annotate({
      description:
        'The sentiment analysis result, which depends on the `sentiment_analysis_request_config` specified in the request.',
    }),
  ),
  speechRecognitionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
    }),
  ),
  webhookPayload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
    }),
  ),
  webhookSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
    }),
  ),
}).annotate({ description: 'Represents the result of conversational query or event processing.' })

export type GoogleCloudDialogflowV2QueryResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2QueryResultSchema
>

export const GoogleCloudDialogflowV2SessionEntityTypeSchema = Schema.Struct({
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2EntityTypeEntitySchema).annotate({
      description: 'Required. The collection of entities associated with this session entity type.',
    }),
  ),
  entityOverrideMode: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
      'ENTITY_OVERRIDE_MODE_OVERRIDE',
      'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
    ]).annotate({
      description:
        'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier of this session entity type. Format: `projects//agent/sessions//entityTypes/`, or `projects//agent/environments//users//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
    }),
  ),
}).annotate({
  description:
    'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
})

export type GoogleCloudDialogflowV2SessionEntityType = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SessionEntityTypeSchema
>

export const GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema =
  Schema.Struct({
    conversationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      }),
    ),
    participantRole: Schema.optionalKey(
      Schema.Literals(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']).annotate({
        description:
          'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
      }),
    ),
    suggestionFeatureType: Schema.optionalKey(
      Schema.Literals(['TYPE_UNSPECIFIED', 'ARTICLE_SUGGESTION', 'FAQ', 'SMART_REPLY']).annotate({
        description: 'Required. The type of the suggestion feature to add or update.',
      }),
    ),
  }).annotate({
    description: 'Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.',
  })

export type GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema =
  Schema.Struct({
    conversationModel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Timestamp when the request to undeploy conversation model was submitted. The time is measured on server side.',
      }),
    ),
  }).annotate({
    description: 'Metadata for a ConversationModels.UndeployConversationModel operation.',
  })

export type GoogleCloudDialogflowV2UndeployConversationModelOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2WebhookRequestSchema = Schema.Struct({
  originalDetectIntentRequest: Schema.optionalKey(
    GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema.annotate({
      description:
        'Optional. The contents of the original request that was passed to `[Streaming]DetectIntent` call.',
    }),
  ),
  queryResult: Schema.optionalKey(
    GoogleCloudDialogflowV2QueryResultSchema.annotate({
      description:
        'The result of the conversational query or event processing. Contains the same value as `[Streaming]DetectIntentResponse.query_result`.',
    }),
  ),
  responseId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
    }),
  ),
  session: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Format: `projects//agent/sessions/`, or `projects//agent/environments//users//sessions/`.',
    }),
  ),
}).annotate({ description: 'The request message for a webhook call.' })

export type GoogleCloudDialogflowV2WebhookRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2WebhookRequestSchema
>

export const GoogleCloudDialogflowV2WebhookResponseSchema = Schema.Struct({
  followupEventInput: Schema.optionalKey(
    GoogleCloudDialogflowV2EventInputSchema.annotate({
      description:
        'Optional. Invokes the supplied events. When this field is set, Dialogflow ignores the `fulfillment_text`, `fulfillment_messages`, and `payload` fields.',
    }),
  ),
  fulfillmentMessages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2IntentMessageSchema).annotate({
      description:
        'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
    }),
  ),
  fulfillmentText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
    }),
  ),
  outputContexts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2ContextSchema).annotate({
      description:
        'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
    }),
  ),
  sessionEntityTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2SessionEntityTypeSchema).annotate({
      description:
        'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
    }),
  ),
}).annotate({
  description:
    'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
})

export type GoogleCloudDialogflowV2WebhookResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2WebhookResponseSchema
>

export const GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema = Schema.Struct({
  entityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
    }),
  ),
  formattedValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Optional. The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. A part of a message possibly annotated with an entity.',
    }),
  ),
}).annotate({
  description:
    'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
})

export type GoogleCloudDialogflowV2beta1AnnotatedMessagePart = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema
>

export const GoogleCloudDialogflowV2beta1ArticleAnswerSchema = Schema.Struct({
  answerRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of answer record, in the format of "projects//locations//answerRecords/"',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map that contains metadata about the answer and the document from which it originates.',
    }),
  ),
  snippets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Output only. Article snippets.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The article title.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'The article URI.' })),
}).annotate({ description: 'Represents article answer.' })

export type GoogleCloudDialogflowV2beta1ArticleAnswer = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1ArticleAnswerSchema
>

export const GoogleCloudDialogflowV2beta1EntityTypeEntitySchema = Schema.Struct({
  synonyms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
    }),
  ),
}).annotate({ description: 'An **entity entry** for an associated entity type.' })

export type GoogleCloudDialogflowV2beta1EntityTypeEntity = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1EntityTypeEntitySchema
>

export const GoogleCloudDialogflowV2beta1EntityTypeSchema = Schema.Struct({
  autoExpansionMode: Schema.optionalKey(
    Schema.Literals(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT']).annotate({
      description: 'Optional. Indicates whether the entity type can be automatically expanded.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the entity type.' }),
  ),
  enableFuzzyExtraction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Enables fuzzy entity extraction during classification.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema).annotate({
      description: 'Optional. The collection of entity entries associated with the entity type.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP']).annotate({
      description: 'Required. Indicates the kind of entity type.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Supported formats: - `projects//agent/entityTypes/` - `projects//locations//agent/entityTypes/`',
    }),
  ),
}).annotate({
  description:
    'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
})

export type GoogleCloudDialogflowV2beta1EntityType = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1EntityTypeSchema
>

export const GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema = Schema.Struct({
  entityTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1EntityTypeSchema).annotate({
      description: 'The collection of updated or created entity types.',
    }),
  ),
}).annotate({ description: 'The response message for EntityTypes.BatchUpdateEntityTypes.' })

export type GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema
>

export const GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema = Schema.Struct({
  followupIntentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
    }),
  ),
  parentFollowupIntentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
    }),
  ),
}).annotate({ description: 'Represents a single followup intent in the chain.' })

export type GoogleCloudDialogflowV2beta1IntentFollowupIntentInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema =
  Schema.Struct({
    uri: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The HTTP or HTTPS scheme URI.' }),
    ),
  }).annotate({ description: 'Opens the given URI.' })

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriAction =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema = Schema.Struct({
  openUriAction: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema.annotate({
      description: 'Required. Action to take when a user taps on the button.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The title of the button.' }),
  ),
}).annotate({ description: 'The button object that appears at the bottom of a card.' })

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButton = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageImageSchema = Schema.Struct({
  accessibilityText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A text description of the image to be used for accessibility, e.g., screen readers. Required if image_uri is set for CarouselSelect.',
    }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The public URI to an image file.' }),
  ),
}).annotate({ description: 'The image response message.' })

export type GoogleCloudDialogflowV2beta1IntentMessageImage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageImageSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema = Schema.Struct({
  buttons: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema).annotate({
      description: 'Optional. The collection of card buttons.',
    }),
  ),
  formattedText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required, unless image is present. The body text of the card.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageImageSchema.annotate({
      description: 'Optional. The image for the card.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The subtitle of the card.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The title of the card.' }),
  ),
}).annotate({ description: 'The basic card message. Useful for displaying information.' })

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  Schema.Struct({
    url: Schema.optionalKey(Schema.String.annotate({ description: 'Required. URL' })),
    urlTypeHint: Schema.optionalKey(
      Schema.Literals(['URL_TYPE_HINT_UNSPECIFIED', 'AMP_ACTION', 'AMP_CONTENT']).annotate({
        description:
          'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
      }),
    ),
  }).annotate({ description: 'Actions on Google action to open a given url.' })

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional. Description of the carousel item. Maximum of four lines of text.',
      }),
    ),
    footer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
      }),
    ),
    image: Schema.optionalKey(
      GoogleCloudDialogflowV2beta1IntentMessageImageSchema.annotate({
        description: 'Optional. Hero image for the carousel item.',
      }),
    ),
    openUriAction: Schema.optionalKey(
      GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema.annotate(
        { description: 'Required. Action to present to the user.' },
      ),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. Title of the carousel item. Maximum of two lines of text.',
      }),
    ),
  }).annotate({ description: 'Browsing carousel tile' })

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItem =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema = Schema.Struct({
  imageDisplayOptions: Schema.optionalKey(
    Schema.Literals([
      'IMAGE_DISPLAY_OPTIONS_UNSPECIFIED',
      'GRAY',
      'WHITE',
      'CROPPED',
      'BLURRED_BACKGROUND',
    ]).annotate({
      description: 'Optional. Settings for displaying the image. Applies to every image in items.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
    ).annotate({
      description:
        'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
    }),
  ),
}).annotate({
  description:
    'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
})

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema = Schema.Struct({
  postback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The text to send back to the Dialogflow API or a URI to open.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The text to show on the button.' }),
  ),
}).annotate({ description: 'Optional. Contains information about a button.' })

export type GoogleCloudDialogflowV2beta1IntentMessageCardButton = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCardSchema = Schema.Struct({
  buttons: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema).annotate({
      description: 'Optional. The collection of card buttons.',
    }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The public URI to an image file for the card.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The subtitle of the card.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The title of the card.' }),
  ),
}).annotate({ description: 'The card response message.' })

export type GoogleCloudDialogflowV2beta1IntentMessageCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A unique key that will be sent back to the agent if this response is given.',
    }),
  ),
  synonyms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
    }),
  ),
}).annotate({
  description: 'Additional info about the select item for when it is triggered in a dialog.',
})

export type GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfo = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The body text of the card.' }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageImageSchema.annotate({
      description: 'Optional. The image to display.',
    }),
  ),
  info: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema.annotate({
      description: 'Required. Additional info about the option item.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Title of the carousel item.' }),
  ),
}).annotate({ description: 'An item in the carousel.' })

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItem = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema).annotate({
      description: 'Required. Carousel items.',
    }),
  ),
}).annotate({ description: 'The card for presenting a carousel of options to select from.' })

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelect = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema = Schema.Struct({
  destinationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the app or site this chip is linking to.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The URI of the app or site to open when the user taps the suggestion chip.',
    }),
  ),
}).annotate({
  description:
    'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
})

export type GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestion = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The main text describing the item.' }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageImageSchema.annotate({
      description: 'Optional. The image to display.',
    }),
  ),
  info: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema.annotate({
      description: 'Required. Additional information about this option.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The title of the list item.' }),
  ),
}).annotate({ description: 'An item in the list.' })

export type GoogleCloudDialogflowV2beta1IntentMessageListSelectItem = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema).annotate({
      description: 'Required. List items.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Subtitle of the list.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The overall title of the list.' }),
  ),
}).annotate({ description: 'The card for presenting a list of options to select from.' })

export type GoogleCloudDialogflowV2beta1IntentMessageListSelect = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema =
  Schema.Struct({
    contentUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. Url where the media is stored.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional. Description of media card.' }),
    ),
    icon: Schema.optionalKey(
      GoogleCloudDialogflowV2beta1IntentMessageImageSchema.annotate({
        description: 'Optional. Icon to display above media content.',
      }),
    ),
    largeImage: Schema.optionalKey(
      GoogleCloudDialogflowV2beta1IntentMessageImageSchema.annotate({
        description: 'Optional. Image to display above media content.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. Name of media card.' }),
    ),
  }).annotate({ description: 'Response media object for media content card.' })

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObject =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema = Schema.Struct({
  mediaObjects: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema,
    ).annotate({ description: 'Required. List of media objects.' }),
  ),
  mediaType: Schema.optionalKey(
    Schema.Literals(['RESPONSE_MEDIA_TYPE_UNSPECIFIED', 'AUDIO']).annotate({
      description: 'Optional. What type of media is the content (ie "audio").',
    }),
  ),
}).annotate({ description: 'The media content card for Actions on Google.' })

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema = Schema.Struct({
  quickReplies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. The collection of quick replies.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The title of the collection of quick replies.',
    }),
  ),
}).annotate({ description: 'The quick replies response message.' })

export type GoogleCloudDialogflowV2beta1IntentMessageQuickReplies = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema = Schema.Struct({
  fileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Publicly reachable URI of the file. The RBM platform determines the MIME type of the file from the content-type field in the HTTP headers when the platform fetches the file. The content-type field must be present and accurate in the HTTP response from the URL.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Literals(['HEIGHT_UNSPECIFIED', 'SHORT', 'MEDIUM', 'TALL']).annotate({
      description:
        'Required for cards with vertical orientation. The height of the media within a rich card with a vertical layout. For a standalone card with horizontal layout, height is not customizable, and this field is ignored.',
    }),
  ),
  thumbnailUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Publicly reachable URI of the thumbnail.If you don't provide a thumbnail URI, the RBM platform displays a blank placeholder thumbnail until the user's device downloads the file. Depending on the user's setting, the file may not download automatically and may require the user to tap a download button.",
    }),
  ),
}).annotate({
  description:
    "Rich Business Messaging (RBM) Media displayed in Cards The following media-types are currently supported: Image Types * image/jpeg * image/jpg' * image/gif * image/png Video Types * video/h263 * video/m4v * video/mp4 * video/mpeg * video/mpeg4 * video/webm",
})

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMedia = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema =
  Schema.Struct({
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required. The phone number to fill in the default dialer app. This field should be in [E.164](https://en.wikipedia.org/wiki/E.164) format. An example of a correctly formatted phone number: +15556767888.',
      }),
    ),
  }).annotate({
    description:
      "Opens the user's default dialer app with the specified phone number but does not dial automatically.",
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDial =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema =
  Schema.Struct({
    uri: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The uri to open on the user device' }),
    ),
  }).annotate({
    description:
      "Opens the user's default web browser app to the specified uri If the user has an app installed that is registered as the default handler for the URL, then this app will be opened instead, and its icon will be used in the suggested action UI.",
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUri =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema =
  Schema.Struct({}).annotate({
    description:
      "Opens the device's location chooser so the user can pick a location to send back to the agent.",
  })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocation =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema = Schema.Struct({
  dial: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema.annotate(
      { description: 'Suggested client side action: Dial a phone number' },
    ),
  ),
  openUrl: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema.annotate(
      { description: 'Suggested client side action: Open a URI on device' },
    ),
  ),
  postbackData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested action. This data will be also forwarded to webhook to allow performing custom business logic.',
    }),
  ),
  shareLocation: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema.annotate(
      { description: 'Suggested client side action: Share user location' },
    ),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Text to display alongside the action.' }),
  ),
}).annotate({
  description:
    'Rich Business Messaging (RBM) suggested client-side action that the user can choose from the card.',
})

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedAction = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema = Schema.Struct({
  postbackData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested reply. This data will be also forwarded to webhook to allow performing custom business logic.',
    }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'Suggested reply text.' })),
}).annotate({
  description:
    'Rich Business Messaging (RBM) suggested reply that the user can click instead of typing in their own response.',
})

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReply = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema = Schema.Struct({
  action: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema.annotate({
      description: 'Predefined client side actions that user can choose',
    }),
  ),
  reply: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema.annotate({
      description: 'Predefined replies for user to select instead of typing',
    }),
  ),
}).annotate({
  description:
    'Rich Business Messaging (RBM) suggestion. Suggestions allow user to easily select/click a predefined response or perform an action (like opening a web uri).',
})

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestion = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the card (at most 2000 bytes). At least one of the title, description or media must be set.',
    }),
  ),
  media: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema.annotate({
      description:
        'Optional. However at least one of the title, description or media must be set. Media (image, GIF or a video) to include in the card.',
    }),
  ),
  suggestions: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema).annotate({
      description: 'Optional. List of suggestions to include in the card.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title of the card (at most 200 bytes). At least one of the title, description or media must be set.',
    }),
  ),
}).annotate({ description: 'Rich Business Messaging (RBM) Card content' })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema = Schema.Struct({
  cardContents: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema).annotate({
      description:
        'Required. The cards in the carousel. A carousel must have at least 2 cards and at most 10.',
    }),
  ),
  cardWidth: Schema.optionalKey(
    Schema.Literals(['CARD_WIDTH_UNSPECIFIED', 'SMALL', 'MEDIUM']).annotate({
      description: 'Required. The width of the cards in the carousel.',
    }),
  ),
}).annotate({
  description:
    'Carousel Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. If you want to show a single card with more control over the layout, please use RbmStandaloneCard instead.',
})

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema = Schema.Struct({
  cardContent: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema.annotate({
      description: 'Required. Card content.',
    }),
  ),
  cardOrientation: Schema.optionalKey(
    Schema.Literals(['CARD_ORIENTATION_UNSPECIFIED', 'HORIZONTAL', 'VERTICAL']).annotate({
      description: 'Required. Orientation of the card.',
    }),
  ),
  thumbnailImageAlignment: Schema.optionalKey(
    Schema.Literals(['THUMBNAIL_IMAGE_ALIGNMENT_UNSPECIFIED', 'LEFT', 'RIGHT']).annotate({
      description:
        'Required if orientation is horizontal. Image preview alignment for standalone cards with horizontal layout.',
    }),
  ),
}).annotate({
  description:
    'Standalone Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. You can group multiple rich cards into one using RbmCarouselCard but carousel cards will give you less control over the card layout.',
})

export type GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema = Schema.Struct({
  rbmSuggestion: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema).annotate({
      description: 'Optional. One or more suggestions to show to the user.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Text sent and displayed to the user.' }),
  ),
}).annotate({ description: 'Rich Business Messaging (RBM) text response with suggestions.' })

export type GoogleCloudDialogflowV2beta1IntentMessageRbmText = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema = Schema.Struct({
  displayText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The text to display.' }),
  ),
  ssml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
    }),
  ),
  textToSpeech: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
    }),
  ),
}).annotate({ description: 'The simple response message containing speech or text.' })

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema = Schema.Struct({
  simpleResponses: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema).annotate({
      description: 'Required. The list of simple responses.',
    }),
  ),
}).annotate({
  description:
    'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
})

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponses = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The text shown the in the suggestion chip.' }),
  ),
}).annotate({
  description:
    'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
})

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestion = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema = Schema.Struct({
  suggestions: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema).annotate({
      description: 'Required. The list of suggested replies.',
    }),
  ),
}).annotate({ description: 'The collection of suggestions.' })

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestions = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema = Schema.Struct({
  header: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Column heading.' })),
  horizontalAlignment: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'LEADING', 'CENTER', 'TRAILING']).annotate(
      { description: 'Optional. Defines text alignment for all cells in this column.' },
    ),
  ),
}).annotate({ description: 'Column properties for TableCard.' })

export type GoogleCloudDialogflowV2beta1IntentMessageColumnProperties = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Text in this cell.' })),
}).annotate({ description: 'Cell of TableCardRow.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardCell = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema = Schema.Struct({
  cells: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema).annotate({
      description: 'Optional. List of cells that make up this row.',
    }),
  ),
  dividerAfter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether to add a visual divider after this row.',
    }),
  ),
}).annotate({ description: 'Row of TableCard.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardRow = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema = Schema.Struct({
  buttons: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema).annotate({
      description: 'Optional. List of buttons for the card.',
    }),
  ),
  columnProperties: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema).annotate({
      description: 'Optional. Display properties for the columns in this table.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageImageSchema.annotate({
      description: 'Optional. Image which should be displayed on the card.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema).annotate({
      description: 'Optional. Rows in this table of data.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Subtitle to the title.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Title of the card.' }),
  ),
}).annotate({ description: 'Table card for Actions on Google.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTableCard = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema = Schema.Struct({
  audioUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. URI to a Google Cloud Storage object containing the audio to play, e.g., "gs://bucket/object". The object must contain a single channel (mono) of linear PCM audio (2 bytes / sample) at 8kHz. This object must be readable by the `service-@gcp-sa-dialogflow.iam.gserviceaccount.com` service account where is the number of the Telephony Gateway project (usually the same as the Dialogflow agent project). If the Google Cloud Storage bucket is in the Telephony Gateway project, this permission is added by default when enabling the Dialogflow V2 API. For audio from other sources, consider using the `TelephonySynthesizeSpeech` message with SSML.',
    }),
  ),
}).annotate({ description: 'Plays audio from a file in Telephony Gateway.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudio = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema =
  Schema.Struct({
    ssml: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The SSML to be synthesized. For more information, see [SSML](https://developers.google.com/actions/reference/ssml).',
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({ description: 'The raw text to be synthesized.' }),
    ),
  }).annotate({
    description:
      'Synthesizes speech and plays back the synthesized audio to the caller in Telephony Gateway. Telephony Gateway takes the synthesizer settings from `DetectIntentResponse.output_audio_config` which can either be set at request-level or can come from the agent-level synthesizer config.',
  })

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeech = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema = Schema.Struct({
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The phone number to transfer the call to in [E.164 format](https://en.wikipedia.org/wiki/E.164). We currently only allow transferring to US numbers (+1xxxyyyzzzz).',
    }),
  ),
}).annotate({ description: 'Transfers the call in Telephony Gateway.' })

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCall = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTextSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Optional. The collection of the agent's responses.",
    }),
  ),
}).annotate({ description: 'The text response message.' })

export type GoogleCloudDialogflowV2beta1IntentMessageText = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTextSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSchema = Schema.Struct({
  basicCard: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema.annotate({
      description: 'Displays a basic card for Actions on Google.',
    }),
  ),
  browseCarouselCard: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema.annotate({
      description: 'Browse carousel card for Actions on Google.',
    }),
  ),
  card: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageCardSchema.annotate({
      description: 'Displays a card.',
    }),
  ),
  carouselSelect: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema.annotate({
      description: 'Displays a carousel card for Actions on Google.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageImageSchema.annotate({
      description: 'Displays an image.',
    }),
  ),
  linkOutSuggestion: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema.annotate({
      description: 'Displays a link out suggestion chip for Actions on Google.',
    }),
  ),
  listSelect: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema.annotate({
      description: 'Displays a list card for Actions on Google.',
    }),
  ),
  mediaContent: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema.annotate({
      description: 'The media content card for Actions on Google.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'A custom platform-specific response.' }),
  ),
  platform: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Optional. The platform that this message is intended for.' }),
  ),
  quickReplies: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema.annotate({
      description: 'Displays quick replies.',
    }),
  ),
  rbmCarouselRichCard: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema.annotate({
      description: 'Rich Business Messaging (RBM) carousel rich card response.',
    }),
  ),
  rbmStandaloneRichCard: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema.annotate({
      description: 'Standalone Rich Business Messaging (RBM) rich card response.',
    }),
  ),
  rbmText: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema.annotate({
      description:
        'Rich Business Messaging (RBM) text response. RBM allows businesses to send enriched and branded versions of SMS. See https://jibe.google.com/business-messaging.',
    }),
  ),
  simpleResponses: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema.annotate({
      description: 'Returns a voice or text-only response for Actions on Google.',
    }),
  ),
  suggestions: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema.annotate({
      description: 'Displays suggestion chips for Actions on Google.',
    }),
  ),
  tableCard: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema.annotate({
      description: 'Table card for Actions on Google.',
    }),
  ),
  telephonyPlayAudio: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema.annotate({
      description: 'Plays audio from a file in Telephony Gateway.',
    }),
  ),
  telephonySynthesizeSpeech: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema.annotate({
      description: 'Synthesizes speech in Telephony Gateway.',
    }),
  ),
  telephonyTransferCall: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema.annotate({
      description: 'Transfers the call in Telephony Gateway.',
    }),
  ),
  text: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentMessageTextSchema.annotate({
      description: 'Returns a text response.',
    }),
  ),
}).annotate({ description: 'Corresponds to the `Response` field in the Dialogflow console.' })

export type GoogleCloudDialogflowV2beta1IntentMessage = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSchema
>

export const GoogleCloudDialogflowV2beta1ContextSchema = Schema.Struct({
  lifespanCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier of the context. Supported formats: - `projects//agent/sessions//contexts/`, - `projects//locations//agent/sessions//contexts/`, - `projects//agent/environments//users//sessions//contexts/`, - `projects//locations//agent/environments//users//sessions//contexts/`, The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
    }),
  ),
}).annotate({
  description:
    'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
})

export type GoogleCloudDialogflowV2beta1Context = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1ContextSchema
>

export const GoogleCloudDialogflowV2beta1IntentParameterSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the parameter.' }),
  ),
  entityTypeDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
    }),
  ),
  isList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Indicates whether the parameter represents a list of values.',
    }),
  ),
  mandatory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of this parameter.' }),
  ),
  prompts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
    }),
  ),
}).annotate({ description: 'Represents intent parameters.' })

export type GoogleCloudDialogflowV2beta1IntentParameter = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentParameterSchema
>

export const GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
    }),
  ),
  entityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The text for this part.' }),
  ),
  userDefined: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
    }),
  ),
}).annotate({ description: 'Represents a part of a training phrase.' })

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrasePart = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier of this training phrase.',
    }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema).annotate({
      description:
        'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
    }),
  ),
  timesAddedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'EXAMPLE', 'TEMPLATE']).annotate({
      description: 'Required. The type of the training phrase.',
    }),
  ),
}).annotate({ description: 'Represents an example that the agent is trained on.' })

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrase = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowV2beta1IntentSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
    }),
  ),
  defaultResponsePlatforms: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of this intent.' }),
  ),
  endInteraction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
    }),
  ),
  followupIntentInfo: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema).annotate({
      description:
        'Output only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
      readOnly: true,
    }),
  ),
  inputContextNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of context names required for this intent to be triggered. Formats: - `projects//agent/sessions/-/contexts/` - `projects//locations//agent/sessions/-/contexts/`',
    }),
  ),
  isFallback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Indicates whether this is a fallback intent.',
    }),
  ),
  liveAgentHandoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema).annotate({
      description:
        'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
    }),
  ),
  mlDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
    }),
  ),
  mlEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether Machine Learning is enabled for the intent. Note: If `ml_enabled` setting is set to false, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off. DEPRECATED! Please use `ml_disabled` field instead. NOTE: If both `ml_enabled` and `ml_disabled` are either not set or false, then the default value is determined as follows: - Before April 15th, 2018 the default is: ml_enabled = false / ml_disabled = true. - After April 15th, 2018 the default is: ml_enabled = true / ml_disabled = false.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Supported formats: - `projects//agent/intents/` - `projects//locations//agent/intents/`',
    }),
  ),
  outputContexts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1ContextSchema).annotate({
      description:
        'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentParameterSchema).annotate({
      description: 'Optional. The collection of parameters associated with the intent.',
    }),
  ),
  parentFollowupIntentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
    }),
  ),
  resetContexts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
    }),
  ),
  rootFollowupIntentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. Format: `projects//agent/intents/`.',
      readOnly: true,
    }),
  ),
  trainingPhrases: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema).annotate({
      description: 'Optional. The collection of examples that the agent is trained on.',
    }),
  ),
  webhookState: Schema.optionalKey(
    Schema.Literals([
      'WEBHOOK_STATE_UNSPECIFIED',
      'WEBHOOK_STATE_ENABLED',
      'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING',
    ]).annotate({
      description: 'Optional. Indicates whether webhooks are enabled for the intent.',
    }),
  ),
}).annotate({
  description:
    "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
})

export type GoogleCloudDialogflowV2beta1Intent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1IntentSchema
>

export const GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema = Schema.Struct({
  intents: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentSchema).annotate({
      description: 'The collection of updated or created intents.',
    }),
  ),
}).annotate({ description: 'The response message for Intents.BatchUpdateIntents.' })

export type GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema
>

export const GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema =
  Schema.Struct({
    conversationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      }),
    ),
    participantRole: Schema.optionalKey(
      Schema.Literals(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']).annotate({
        description:
          'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
      }),
    ),
    suggestionFeatureType: Schema.optionalKey(
      Schema.Literals([
        'TYPE_UNSPECIFIED',
        'ARTICLE_SUGGESTION',
        'FAQ',
        'SMART_REPLY',
        'CONVERSATION_SUMMARIZATION',
      ]).annotate({ description: 'Required. The type of the suggestion feature to remove.' }),
    ),
  }).annotate({
    description: 'Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.',
  })

export type GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema
  >

export const GoogleCloudDialogflowV2beta1MessageAnnotationSchema = Schema.Struct({
  containEntities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Required. Indicates whether the text message contains entities.',
    }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema).annotate({
      description:
        'Optional. The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
    }),
  ),
}).annotate({ description: 'Represents the result of annotation for the message.' })

export type GoogleCloudDialogflowV2beta1MessageAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1MessageAnnotationSchema
>

export const GoogleCloudDialogflowV2beta1SentimentSchema = Schema.Struct({
  magnitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
    }),
  ),
}).annotate({
  description:
    'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
})

export type GoogleCloudDialogflowV2beta1Sentiment = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1SentimentSchema
>

export const GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema = Schema.Struct({
  queryTextSentiment: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1SentimentSchema.annotate({
      description: 'The sentiment analysis result for `query_text`.',
    }),
  ),
}).annotate({
  description:
    "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
})

export type GoogleCloudDialogflowV2beta1SentimentAnalysisResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowV2beta1MessageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The message content.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the message was created in Contact Center AI.',
      readOnly: true,
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
    }),
  ),
  messageAnnotation: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1MessageAnnotationSchema.annotate({
      description: 'Output only. The annotation for the message.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
    }),
  ),
  participant: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The participant that sends this message.',
      readOnly: true,
    }),
  ),
  participantRole: Schema.optionalKey(
    Schema.Literals(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']).annotate({
      description: 'Output only. The role of the participant.',
      readOnly: true,
    }),
  ),
  sendTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The time when the message was sent.' }),
  ),
  sentimentAnalysis: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema.annotate({
      description: 'Output only. The sentiment analysis result for the message.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a message posted into a conversation.' })

export type GoogleCloudDialogflowV2beta1Message = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1MessageSchema
>

export const GoogleCloudDialogflowV2beta1ConversationEventSchema = Schema.Struct({
  conversation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
    }),
  ),
  errorStatus: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'Optional. More detailed information about an error. Only set for type UNRECOVERABLE_ERROR_IN_PHONE_CALL.',
    }),
  ),
  newMessagePayload: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1MessageSchema.annotate({
      description: 'Payload of NEW_MESSAGE event.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'CONVERSATION_STARTED',
      'CONVERSATION_FINISHED',
      'HUMAN_INTERVENTION_NEEDED',
      'NEW_MESSAGE',
      'UNRECOVERABLE_ERROR',
    ]).annotate({
      description: 'Required. The type of the event that this notification refers to.',
    }),
  ),
}).annotate({
  description:
    'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
})

export type GoogleCloudDialogflowV2beta1ConversationEvent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1ConversationEventSchema
>

export const GoogleCloudDialogflowV2beta1EventInputSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The unique identifier of the event.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
    }),
  ),
}).annotate({
  description:
    'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
})

export type GoogleCloudDialogflowV2beta1EventInput = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1EventInputSchema
>

export const GoogleCloudDialogflowV2beta1ExportAgentResponseSchema = Schema.Struct({
  agentContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Zip compressed raw byte content for agent.' }),
  ),
  agentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
    }),
  ),
}).annotate({ description: 'The response message for Agents.ExportAgent.' })

export type GoogleCloudDialogflowV2beta1ExportAgentResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1ExportAgentResponseSchema
>

export const GoogleCloudDialogflowV2beta1GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
    }),
  ),
}).annotate({ description: 'Google Cloud Storage location for the output.' })

export type GoogleCloudDialogflowV2beta1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1GcsDestinationSchema
>

export const GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema = Schema.Struct({
  exportedGcsDestination: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1GcsDestinationSchema.annotate({
      description: 'Cloud Storage file path of the exported data.',
    }),
  ),
}).annotate({
  description: 'Metadata related to the Export Data Operations (e.g. ExportDocument).',
})

export type GoogleCloudDialogflowV2beta1ExportOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1FaqAnswerSchema = Schema.Struct({
  answer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The piece of text from the `source` knowledge base document.',
    }),
  ),
  answerRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of answer record, in the format of "projects//locations//answerRecords/"',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map that contains metadata about the answer and the document from which it originates.',
    }),
  ),
  question: Schema.optionalKey(
    Schema.String.annotate({ description: 'The corresponding FAQ question.' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
    }),
  ),
}).annotate({ description: 'Represents answer from "frequently asked questions".' })

export type GoogleCloudDialogflowV2beta1FaqAnswer = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1FaqAnswerSchema
>

export const GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema = Schema.Struct({
  articleAnswers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1ArticleAnswerSchema).annotate({
      description: 'Output only. Articles ordered by score in descending order.',
    }),
  ),
  contextSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesResponse.context_size field in the request if there aren't that many messages in the conversation.",
    }),
  ),
  latestMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
    }),
  ),
}).annotate({ description: 'The response message for Participants.SuggestArticles.' })

export type GoogleCloudDialogflowV2beta1SuggestArticlesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema
>

export const GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema = Schema.Struct({
  contextSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
    }),
  ),
  faqAnswers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1FaqAnswerSchema).annotate({
      description: 'Output only. Answers extracted from FAQ documents.',
    }),
  ),
  latestMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
    }),
  ),
}).annotate({ description: 'The request message for Participants.SuggestFaqAnswers.' })

export type GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema
>

export const GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema = Schema.Struct({
  answerRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of answer record, in the format of "projects//locations//answerRecords/"',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  reply: Schema.optionalKey(Schema.String.annotate({ description: 'The content of the reply.' })),
}).annotate({ description: 'Represents a smart reply answer.' })

export type GoogleCloudDialogflowV2beta1SmartReplyAnswer = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema
>

export const GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema = Schema.Struct({
  contextSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
    }),
  ),
  latestMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
    }),
  ),
  smartReplyAnswers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema).annotate({
      description:
        'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
    }),
  ),
}).annotate({ description: 'The response message for Participants.SuggestSmartReplies.' })

export type GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema
>

export const GoogleCloudDialogflowV2beta1SuggestionResultSchema = Schema.Struct({
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'Error status if the request failed.' }),
  ),
  suggestArticlesResponse: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema.annotate({
      description: 'SuggestArticlesResponse if request is for ARTICLE_SUGGESTION.',
    }),
  ),
  suggestFaqAnswersResponse: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema.annotate({
      description: 'SuggestFaqAnswersResponse if request is for FAQ_ANSWER.',
    }),
  ),
  suggestSmartRepliesResponse: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema.annotate({
      description: 'SuggestSmartRepliesResponse if request is for SMART_REPLY.',
    }),
  ),
}).annotate({
  description:
    'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
})

export type GoogleCloudDialogflowV2beta1SuggestionResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1SuggestionResultSchema
>

export const GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema = Schema.Struct({
  conversation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The conversation this notification refers to. Format: `projects//conversations/`.',
    }),
  ),
  participant: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The participant that the suggestion is compiled for. And This field is used to call Participants.ListSuggestions API. Format: `projects//conversations//participants/`. It will not be set in legacy workflow. HumanAgentAssistantConfig.name for more information.',
    }),
  ),
  suggestionResults: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1SuggestionResultSchema).annotate({
      description:
        'The suggestion results payload that this notification refers to. It will only be set when HumanAgentAssistantConfig.SuggestionConfig.group_suggestion_responses sets to true.',
    }),
  ),
}).annotate({
  description:
    'Output only. Represents a notification sent to Pub/Sub subscribers for agent assistant events in a specific conversation.',
})

export type GoogleCloudDialogflowV2beta1HumanAgentAssistantEvent = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema
>

export const GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema = Schema.Struct({
  warnings: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'Includes details about skipped documents or any other warnings.',
    }),
  ),
}).annotate({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowV2beta1ImportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema = Schema.Struct({
  answer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The piece of text from the `source` knowledge base document that answers this conversational query.',
    }),
  ),
  faqQuestion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The corresponding FAQ question if the answer was extracted from a FAQ Document, empty otherwise.',
    }),
  ),
  matchConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The system's confidence score that this Knowledge answer is a good match for this conversational query. The range is from 0.0 (completely uncertain) to 1.0 (completely certain). Note: The confidence score is likely to vary somewhat (possibly even for identical requests), as the underlying model is under constant improvement. It may be deprecated in the future. We recommend using `match_confidence_level` which should be generally more stable.",
    }),
  ),
  matchConfidenceLevel: Schema.optionalKey(
    Schema.Literals(['MATCH_CONFIDENCE_LEVEL_UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH']).annotate({
      description:
        "The system's confidence level that this knowledge answer is a good match for this conversational query. NOTE: The confidence level for a given `` pair may change without notice, as it depends on models that are constantly being improved. However, it will change less frequently than the confidence score below, and should be preferred for referencing the quality of an answer.",
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates which Knowledge Document this answer was extracted from. Format: `projects//knowledgeBases//documents/`.',
    }),
  ),
}).annotate({ description: 'An answer from Knowledge Connector.' })

export type GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswer = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema = Schema.Struct({
  answers: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema).annotate({
      description: 'A list of answers from Knowledge Connector.',
    }),
  ),
}).annotate({ description: 'Represents the result of querying a Knowledge base.' })

export type GoogleCloudDialogflowV2beta1KnowledgeAnswers = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema = Schema.Struct({
  exportOperationMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema.annotate({
      description: 'Metadata for the Export Data Operation such as the destination of export.',
    }),
  ),
  knowledgeBase: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the knowledge base interacted with during the operation.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']).annotate({
      description: 'Required. Output only. The current state of this operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowV2beta1KnowledgeOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The version of the protocol used for this request. This field is AoG-specific.',
    }),
  ),
}).annotate({
  description:
    'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
})

export type GoogleCloudDialogflowV2beta1OriginalDetectIntentRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema
>

export const GoogleCloudDialogflowV2beta1QueryResultSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'The action name from the matched intent.' }),
  ),
  allRequiredParamsPresent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
    }),
  ),
  cancelsSlotFilling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
    }),
  ),
  diagnosticInfo: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
    }),
  ),
  fulfillmentMessages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema).annotate({
      description: 'The collection of rich messages to present to the user.',
    }),
  ),
  fulfillmentText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
    }),
  ),
  intent: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1IntentSchema.annotate({
      description:
        'The intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name`, `display_name`, `end_interaction` and `is_fallback`.',
    }),
  ),
  intentDetectionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
    }),
  ),
  knowledgeAnswers: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema.annotate({
      description:
        'The result from Knowledge Connector (if any), ordered by decreasing `KnowledgeAnswers.match_confidence`.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
    }),
  ),
  outputContexts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1ContextSchema).annotate({
      description:
        'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
    }),
  ),
  queryText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
    }),
  ),
  sentimentAnalysisResult: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema.annotate({
      description:
        'The sentiment analysis result, which depends on the `sentiment_analysis_request_config` specified in the request.',
    }),
  ),
  speechRecognitionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
    }),
  ),
  webhookPayload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
    }),
  ),
  webhookSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
    }),
  ),
}).annotate({ description: 'Represents the result of conversational query or event processing.' })

export type GoogleCloudDialogflowV2beta1QueryResult = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1QueryResultSchema
>

export const GoogleCloudDialogflowV2beta1SessionEntityTypeSchema = Schema.Struct({
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema).annotate({
      description: 'Required. The collection of entities associated with this session entity type.',
    }),
  ),
  entityOverrideMode: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
      'ENTITY_OVERRIDE_MODE_OVERRIDE',
      'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
    ]).annotate({
      description:
        'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier of this session entity type. Supported formats: - `projects//agent/sessions//entityTypes/` - `projects//locations//agent/sessions//entityTypes/` - `projects//agent/environments//users//sessions//entityTypes/` - `projects//locations//agent/environments/ /users//sessions//entityTypes/` If `Location ID` is not specified we assume default 'us' location. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
    }),
  ),
}).annotate({
  description:
    'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
})

export type GoogleCloudDialogflowV2beta1SessionEntityType = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1SessionEntityTypeSchema
>

export const GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema =
  Schema.Struct({
    conversationProfile: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      }),
    ),
    participantRole: Schema.optionalKey(
      Schema.Literals(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']).annotate({
        description:
          'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
      }),
    ),
    suggestionFeatureType: Schema.optionalKey(
      Schema.Literals([
        'TYPE_UNSPECIFIED',
        'ARTICLE_SUGGESTION',
        'FAQ',
        'SMART_REPLY',
        'CONVERSATION_SUMMARIZATION',
      ]).annotate({
        description: 'Required. The type of the suggestion feature to add or update.',
      }),
    ),
  }).annotate({
    description: 'Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.',
  })

export type GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema
  >

export const GoogleCloudDialogflowV2beta1WebhookRequestSchema = Schema.Struct({
  alternativeQueryResults: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1QueryResultSchema).annotate({
      description: 'Alternative query results from KnowledgeService.',
    }),
  ),
  originalDetectIntentRequest: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema.annotate({
      description:
        'Optional. The contents of the original request that was passed to `[Streaming]DetectIntent` call.',
    }),
  ),
  queryResult: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1QueryResultSchema.annotate({
      description:
        'The result of the conversational query or event processing. Contains the same value as `[Streaming]DetectIntentResponse.query_result`.',
    }),
  ),
  responseId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
    }),
  ),
  session: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Supported formats: - `projects//agent/sessions/, - `projects//locations//agent/sessions/`, - `projects//agent/environments//users//sessions/`, - `projects//locations//agent/environments//users//sessions/`,',
    }),
  ),
}).annotate({ description: 'The request message for a webhook call.' })

export type GoogleCloudDialogflowV2beta1WebhookRequest = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1WebhookRequestSchema
>

export const GoogleCloudDialogflowV2beta1WebhookResponseSchema = Schema.Struct({
  endInteraction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
    }),
  ),
  followupEventInput: Schema.optionalKey(
    GoogleCloudDialogflowV2beta1EventInputSchema.annotate({
      description:
        'Optional. Invokes the supplied events. When this field is set, Dialogflow ignores the `fulfillment_text`, `fulfillment_messages`, and `payload` fields.',
    }),
  ),
  fulfillmentMessages: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema).annotate({
      description:
        'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
    }),
  ),
  fulfillmentText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
    }),
  ),
  liveAgentHandoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
    }),
  ),
  outputContexts: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1ContextSchema).annotate({
      description:
        'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
    }),
  ),
  sessionEntityTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDialogflowV2beta1SessionEntityTypeSchema).annotate({
      description:
        'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
    }),
  ),
}).annotate({
  description:
    'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
})

export type GoogleCloudDialogflowV2beta1WebhookResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV2beta1WebhookResponseSchema
>

export const GoogleCloudDialogflowV3alpha1TurnSignalsSchema = Schema.Struct({
  agentEscalated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether agent responded with LiveAgentHandoff fulfillment.',
    }),
  ),
  dtmfUsed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user was using DTMF input.' }),
  ),
  failureReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK']),
    ).annotate({ description: 'Failure reasons of the turn.' }),
  ),
  noMatch: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether NLU predicted NO_MATCH.' }),
  ),
  noUserInput: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user provided no input.' }),
  ),
  reachedEndPage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether turn resulted in End Session page.' }),
  ),
  triggeredAbandonmentEvent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether agent has triggered the event corresponding to user abandoning the conversation.',
    }),
  ),
  userEscalated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether user was specifically asking for a live agent.',
    }),
  ),
  webhookStatuses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Human-readable statuses of the webhooks triggered during this turn.',
    }),
  ),
}).annotate({
  description:
    'Collection of all signals that were extracted for a single turn of the conversation.',
})

export type GoogleCloudDialogflowV3alpha1TurnSignals = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1TurnSignalsSchema
>

export const GoogleCloudDialogflowV3alpha1ConversationSignalsSchema = Schema.Struct({
  turnSignals: Schema.optionalKey(
    GoogleCloudDialogflowV3alpha1TurnSignalsSchema.annotate({
      description: 'Required. Turn signals for the current turn.',
    }),
  ),
}).annotate({
  description:
    'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
})

export type GoogleCloudDialogflowV3alpha1ConversationSignals = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1ConversationSignalsSchema
>

export const GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']).annotate({
      description: 'Required. Output only. The current state of this operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata in google::longrunning::Operation for Knowledge operations.' })

export type GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for CreateDocument operation.' })

export type GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for DeleteDocument operation.' })

export type GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for ImportDocuments operation.' })

export type GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema = Schema.Struct({
  warnings: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'Includes details about skipped documents or any other warnings.',
    }),
  ),
}).annotate({ description: 'Response message for Documents.ImportDocuments.' })

export type GoogleCloudDialogflowV3alpha1ImportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for ReloadDocument operation.' })

export type GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema = Schema.Struct({
  genericMetadata: Schema.optionalKey(
    GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.annotate({
      description: 'The generic information of the operation.',
    }),
  ),
}).annotate({ description: 'Metadata for UpdateDocument operation.' })

export type GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudLocationLocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type GoogleCloudLocationLocation = Schema.Schema.Type<
  typeof GoogleCloudLocationLocationSchema
>

export const GoogleCloudLocationListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(GoogleCloudLocationLocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type GoogleCloudLocationListLocationsResponse = Schema.Schema.Type<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Literals([
          'COVERAGE_TYPE_UNSPECIFIED',
          'INTENT',
          'PAGE_TRANSITION',
          'TRANSITION_ROUTE_GROUP',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema,
  ),
})

export const postV3beta1BaseVersionCompareVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ baseVersion: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema),
})

export const postV3beta1EnvironmentDeployFlowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV3beta1EnvironmentRunContinuousTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV3beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const deleteV3beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV3beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema),
})

export const getV3beta1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudLocationListLocationsResponseSchema),
})

export const getV3beta1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV3beta1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV3beta1NameExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV3beta1NameLoadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV3beta1NameLookupEnvironmentHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema,
  ),
})

export const postV3beta1NameRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV3beta1NameRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV3beta1NameStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ExperimentSchema),
})

export const postV3beta1NameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ExperimentSchema),
})

export const postV3beta1NameTrainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV3beta1NameValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema),
})

export const getV3beta1ParentAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema),
})

export const postV3beta1ParentAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1AgentSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1AgentSchema),
})

export const getV3beta1ParentChangelogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema),
})

export const getV3beta1ParentContinuousTestResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema,
  ),
})

export const getV3beta1ParentDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema),
})

export const getV3beta1ParentEntityTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema,
  ),
})

export const postV3beta1ParentEntityTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema),
})

export const getV3beta1ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema),
})

export const postV3beta1ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1EnvironmentSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV3beta1ParentExperimentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema),
})

export const postV3beta1ParentExperimentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ExperimentSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ExperimentSchema),
})

export const getV3beta1ParentFlowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema),
})

export const postV3beta1ParentFlowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1FlowSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1FlowSchema),
})

export const postV3beta1ParentFlowsImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV3beta1ParentIntentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      intentView: Schema.optionalKey(
        Schema.Literals(['INTENT_VIEW_UNSPECIFIED', 'INTENT_VIEW_PARTIAL', 'INTENT_VIEW_FULL']),
      ),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema),
})

export const postV3beta1ParentIntentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1IntentSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1IntentSchema),
})

export const getV3beta1ParentPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema),
})

export const postV3beta1ParentPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1PageSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1PageSchema),
})

export const getV3beta1ParentResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema,
  ),
})

export const getV3beta1ParentSecuritySettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema,
  ),
})

export const postV3beta1ParentSecuritySettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema),
})

export const getV3beta1ParentTestCasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['TEST_CASE_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema),
})

export const postV3beta1ParentTestCasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1TestCaseSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1TestCaseSchema),
})

export const postV3beta1ParentTestCasesBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV3beta1ParentTestCasesBatchRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV3beta1ParentTestCasesExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV3beta1ParentTestCasesImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV3beta1ParentTransitionRouteGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema,
  ),
})

export const postV3beta1ParentTransitionRouteGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema),
})

export const getV3beta1ParentVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema),
})

export const postV3beta1ParentVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1VersionSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV3beta1ParentWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema),
})

export const postV3beta1ParentWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1WebhookSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1WebhookSchema),
})

export const postV3beta1SessionDetectIntentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema),
})

export const postV3beta1SessionFulfillIntentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema),
})

export const postV3beta1SessionMatchIntentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema),
})
