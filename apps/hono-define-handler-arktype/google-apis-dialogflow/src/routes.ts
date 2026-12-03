import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const GoogleCloudDialogflowCxV3InputAudioConfigSchema = type({
  'audioEncoding?': type(
    "'AUDIO_ENCODING_UNSPECIFIED' | 'AUDIO_ENCODING_LINEAR_16' | 'AUDIO_ENCODING_FLAC' | 'AUDIO_ENCODING_MULAW' | 'AUDIO_ENCODING_AMR' | 'AUDIO_ENCODING_AMR_WB' | 'AUDIO_ENCODING_OGG_OPUS' | 'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE'",
  ).describe('Required. Audio encoding of the audio content to process.'),
  'enableWordInfo?': type('boolean').describe(
    "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
  ),
  'model?': type('string').describe(
    'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
  ),
  'modelVariant?': type(
    "'SPEECH_MODEL_VARIANT_UNSPECIFIED' | 'USE_BEST_AVAILABLE' | 'USE_STANDARD' | 'USE_ENHANCED'",
  ).describe('Optional. Which variant of the Speech model to use.'),
  'phraseHints?': type('string[]').describe(
    'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
  ),
  'sampleRateHertz?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
  ),
  'singleUtterance?': type('boolean').describe(
    "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
  ),
}).describe('Instructs the speech recognizer on how to process the audio content.')

export type GoogleCloudDialogflowCxV3InputAudioConfig =
  typeof GoogleCloudDialogflowCxV3InputAudioConfigSchema.infer

export const GoogleCloudDialogflowCxV3AudioInputSchema = type({
  'audio?': type('string').describe(
    'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
  ),
  'config?': GoogleCloudDialogflowCxV3InputAudioConfigSchema.describe(
    'Required. Instructs the speech recognizer how to process the speech audio.',
  ),
}).describe('Represents the natural speech audio to be processed.')

export type GoogleCloudDialogflowCxV3AudioInput =
  typeof GoogleCloudDialogflowCxV3AudioInputSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudDialogflowCxV3TestErrorSchema = type({
  'status?': GoogleRpcStatusSchema.describe('The status associated with the test.'),
  'testCase?': type('string').describe('The test case resource name.'),
  'testTime?': type('string').describe('The timestamp when the test was completed.'),
}).describe('Error info for running a test.')

export type GoogleCloudDialogflowCxV3TestError =
  typeof GoogleCloudDialogflowCxV3TestErrorSchema.infer

export const GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema = type({
  'errors?': type(GoogleCloudDialogflowCxV3TestErrorSchema).array().describe('The test errors.'),
}).describe('Metadata returned for the TestCases.BatchRunTestCases long running operation.')

export type GoogleCloudDialogflowCxV3BatchRunTestCasesMetadata =
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema.infer

export const GoogleCloudDialogflowCxV3DtmfInputSchema = type({
  'digits?': type('string').describe('The dtmf digits.'),
  'finishDigit?': type('string').describe('The finish digit (if any).'),
}).describe('Represents the input for dtmf event.')

export type GoogleCloudDialogflowCxV3DtmfInput =
  typeof GoogleCloudDialogflowCxV3DtmfInputSchema.infer

export const GoogleCloudDialogflowCxV3EventInputSchema = type({
  'event?': type('string').describe('Name of the event.'),
}).describe('Represents the event to trigger.')

export type GoogleCloudDialogflowCxV3EventInput =
  typeof GoogleCloudDialogflowCxV3EventInputSchema.infer

export const GoogleCloudDialogflowCxV3IntentInputSchema = type({
  'intent?': type('string').describe(
    'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
  ),
}).describe(
  'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
)

export type GoogleCloudDialogflowCxV3IntentInput =
  typeof GoogleCloudDialogflowCxV3IntentInputSchema.infer

export const GoogleCloudDialogflowCxV3TextInputSchema = type({
  'text?': type('string').describe(
    'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
  ),
}).describe('Represents the natural language text to be processed.')

export type GoogleCloudDialogflowCxV3TextInput =
  typeof GoogleCloudDialogflowCxV3TextInputSchema.infer

export const GoogleCloudDialogflowCxV3QueryInputSchema = type({
  'audio?': GoogleCloudDialogflowCxV3AudioInputSchema.describe(
    'The natural language speech audio to be processed.',
  ),
  'dtmf?': GoogleCloudDialogflowCxV3DtmfInputSchema.describe('The DTMF event to be handled.'),
  'event?': GoogleCloudDialogflowCxV3EventInputSchema.describe('The event to be triggered.'),
  'intent?': GoogleCloudDialogflowCxV3IntentInputSchema.describe('The intent to be triggered.'),
  'languageCode?': type('string').describe(
    'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
  ),
  'text?': GoogleCloudDialogflowCxV3TextInputSchema.describe(
    'The natural language text to be processed.',
  ),
}).describe(
  'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
)

export type GoogleCloudDialogflowCxV3QueryInput =
  typeof GoogleCloudDialogflowCxV3QueryInputSchema.infer

export const GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema = type({
  'enableSentimentAnalysis?': type('boolean').describe('Whether sentiment analysis is enabled.'),
  'injectedParameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Parameters that need to be injected into the conversation during intent detection.'),
  'input?': GoogleCloudDialogflowCxV3QueryInputSchema.describe(
    'Supports text input, event input, dtmf input in the test case.',
  ),
  'isWebhookEnabled?': type('boolean').describe(
    'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
  ),
}).describe('The input from the human user.')

export type GoogleCloudDialogflowCxV3ConversationTurnUserInput =
  typeof GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema = type({
  'metadata?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    "Custom metadata. Dialogflow doesn't impose any structure on this.",
  ),
}).describe(
  "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
)

export type GoogleCloudDialogflowCxV3ResponseMessageConversationSuccess =
  typeof GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema = type({}).describe(
  'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
)

export type GoogleCloudDialogflowCxV3ResponseMessageEndInteraction =
  typeof GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema = type({
  'metadata?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
  ),
}).describe(
  'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
)

export type GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoff =
  typeof GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema = type({
  'allowPlaybackInterruption?': type('boolean').describe(
    "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
  ),
  'audio?': type('string').describe(
    "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
  ),
  'uri?': type('string').describe(
    'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
  ),
}).describe('Represents one segment of audio.')

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegment =
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema = type({
  'segments?': type(GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema)
    .array()
    .describe('Segments this audio response is composed of.'),
}).describe(
  'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
)

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudio =
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema = type({
  'allowPlaybackInterruption?': type('boolean').describe(
    "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
  ),
  'ssml?': type('string').describe(
    'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
  ),
  'text?': type('string').describe('The raw text to be synthesized.'),
}).describe(
  'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
)

export type GoogleCloudDialogflowCxV3ResponseMessageOutputAudioText =
  typeof GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema = type({
  'allowPlaybackInterruption?': type('boolean').describe(
    "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
  ),
  'audioUri?': type('string').describe(
    'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
  ),
}).describe('Specifies an audio clip to be played by the client as part of the response.')

export type GoogleCloudDialogflowCxV3ResponseMessagePlayAudio =
  typeof GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema = type({
  'phoneNumber?': type('string').describe(
    'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
  ),
}).describe(
  'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
)

export type GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCall =
  typeof GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageTextSchema = type({
  'allowPlaybackInterruption?': type('boolean').describe(
    "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
  ),
  'text?': type('string[]').describe('Required. A collection of text responses.'),
}).describe('The text response message.')

export type GoogleCloudDialogflowCxV3ResponseMessageText =
  typeof GoogleCloudDialogflowCxV3ResponseMessageTextSchema.infer

export const GoogleCloudDialogflowCxV3ResponseMessageSchema = type({
  'channel?': type('string').describe(
    'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
  ),
  'conversationSuccess?':
    GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema.describe(
      'Indicates that the conversation succeeded.',
    ),
  'endInteraction?': GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema.describe(
    "Output only. A signal that indicates the interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only when the conversation reaches `END_SESSION` page. It is not supposed to be defined by the user. It's guaranteed that there is at most one such message in each response.",
  ),
  'liveAgentHandoff?': GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema.describe(
    'Hands off conversation to a human agent.',
  ),
  'mixedAudio?': GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema.describe(
    'Output only. An audio response message composed of both the synthesized Dialogflow agent responses and responses defined via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  ),
  'outputAudioText?': GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema.describe(
    'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
  ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Returns a response containing a custom, platform-specific payload.',
  ),
  'playAudio?': GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema.describe(
    'Signal that the client should play an audio clip hosted at a client-specific URI. Dialogflow uses this to construct mixed_audio. However, Dialogflow itself does not try to read or process the URI in any way.',
  ),
  'telephonyTransferCall?':
    GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema.describe(
      'A signal that the client should transfer the phone call connected to this agent to a third-party endpoint.',
    ),
  'text?': GoogleCloudDialogflowCxV3ResponseMessageTextSchema.describe('Returns a text response.'),
}).describe(
  'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
)

export type GoogleCloudDialogflowCxV3ResponseMessage =
  typeof GoogleCloudDialogflowCxV3ResponseMessageSchema.infer

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema = scope({
  GoogleCloudDialogflowCxV3ResponseMessageSchema: GoogleCloudDialogflowCxV3ResponseMessageSchema,
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: [
    {
      'caseContent?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema[]',
        '@',
        'A list of case content.',
      ],
      'condition?': [
        'string',
        '@',
        'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      ],
    },
    '@',
    'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
  ],
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: [
    {
      'cases?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema[]',
        '@',
        'A list of cascading if-else conditions.',
      ],
    },
    '@',
    'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
  ],
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: [
    {
      'additionalCases?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema',
        '@',
        'Additional cases to be evaluated.',
      ],
      'message?': ['GoogleCloudDialogflowCxV3ResponseMessageSchema', '@', 'Returned message.'],
    },
    '@',
    'The list of messages or conditional cases to activate for this case.',
  ],
}).export().GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCases =
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema.infer

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema = scope({
  GoogleCloudDialogflowCxV3ResponseMessageSchema: GoogleCloudDialogflowCxV3ResponseMessageSchema,
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: [
    {
      'caseContent?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema[]',
        '@',
        'A list of case content.',
      ],
      'condition?': [
        'string',
        '@',
        'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      ],
    },
    '@',
    'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
  ],
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: [
    {
      'cases?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema[]',
        '@',
        'A list of cascading if-else conditions.',
      ],
    },
    '@',
    'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
  ],
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: [
    {
      'additionalCases?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema',
        '@',
        'Additional cases to be evaluated.',
      ],
      'message?': ['GoogleCloudDialogflowCxV3ResponseMessageSchema', '@', 'Returned message.'],
    },
    '@',
    'The list of messages or conditional cases to activate for this case.',
  ],
}).export().GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase =
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema.infer

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema = scope({
  GoogleCloudDialogflowCxV3ResponseMessageSchema: GoogleCloudDialogflowCxV3ResponseMessageSchema,
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: [
    {
      'caseContent?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema[]',
        '@',
        'A list of case content.',
      ],
      'condition?': [
        'string',
        '@',
        'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      ],
    },
    '@',
    'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
  ],
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: [
    {
      'cases?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema[]',
        '@',
        'A list of cascading if-else conditions.',
      ],
    },
    '@',
    'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
  ],
  GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: [
    {
      'additionalCases?': [
        'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema',
        '@',
        'Additional cases to be evaluated.',
      ],
      'message?': ['GoogleCloudDialogflowCxV3ResponseMessageSchema', '@', 'Returned message.'],
    },
    '@',
    'The list of messages or conditional cases to activate for this case.',
  ],
}).export().GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent =
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema.infer

export const GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema = type({
  'parameter?': type('string').describe('Display name of the parameter.'),
  'value?': type('unknown').describe(
    'The new value of the parameter. A null value clears the parameter.',
  ),
}).describe('Setting a parameter value.')

export type GoogleCloudDialogflowCxV3FulfillmentSetParameterAction =
  typeof GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema.infer

export const GoogleCloudDialogflowCxV3FulfillmentSchema = type({
  'conditionalCases?': type(GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema)
    .array()
    .describe('Conditional cases for this fulfillment.'),
  'messages?': type(GoogleCloudDialogflowCxV3ResponseMessageSchema)
    .array()
    .describe('The list of rich message responses to present to the user.'),
  'returnPartialResponses?': type('boolean').describe(
    'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
  ),
  'setParameterActions?': type(GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema)
    .array()
    .describe('Set parameter values before executing the webhook.'),
  'tag?': type('string').describe(
    'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
  ),
  'webhook?': type('string').describe(
    'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
  ),
}).describe(
  "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
)

export type GoogleCloudDialogflowCxV3Fulfillment =
  typeof GoogleCloudDialogflowCxV3FulfillmentSchema.infer

export const GoogleCloudDialogflowCxV3EventHandlerSchema = type({
  'event?': type('string').describe('Required. The name of the event to handle.'),
  'name?': type('string').describe('Output only. The unique identifier of this event handler.'),
  'targetFlow?': type('string').describe(
    'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
  ),
  'targetPage?': type('string').describe(
    'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
  ),
  'triggerFulfillment?': GoogleCloudDialogflowCxV3FulfillmentSchema.describe(
    'The fulfillment to call when the event occurs. Handling webhook errors with a fulfillment enabled with webhook could cause infinite loop. It is invalid to specify such fulfillment for a handler handling webhooks.',
  ),
}).describe(
  'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
)

export type GoogleCloudDialogflowCxV3EventHandler =
  typeof GoogleCloudDialogflowCxV3EventHandlerSchema.infer

export const GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema = type({
  'initialPromptFulfillment?': GoogleCloudDialogflowCxV3FulfillmentSchema.describe(
    'Required. The fulfillment to provide the initial prompt that the agent can present to the user in order to fill the parameter.',
  ),
  'repromptEventHandlers?': type(GoogleCloudDialogflowCxV3EventHandlerSchema)
    .array()
    .describe(
      "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
    ),
}).describe('Configuration for how the filling of a parameter should be handled.')

export type GoogleCloudDialogflowCxV3FormParameterFillBehavior =
  typeof GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema.infer

export const GoogleCloudDialogflowCxV3FormParameterSchema = type({
  'defaultValue?': type('unknown').describe(
    'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the parameter, unique within the form.',
  ),
  'entityType?': type('string').describe(
    'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
  ),
  'fillBehavior?': GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema.describe(
    'Required. Defines fill behavior for the parameter.',
  ),
  'isList?': type('boolean').describe(
    'Indicates whether the parameter represents a list of values.',
  ),
  'redact?': type('boolean').describe(
    'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
  ),
  'required?': type('boolean').describe(
    'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
  ),
}).describe('Represents a form parameter.')

export type GoogleCloudDialogflowCxV3FormParameter =
  typeof GoogleCloudDialogflowCxV3FormParameterSchema.infer

export const GoogleCloudDialogflowCxV3FormSchema = type({
  'parameters?': type(GoogleCloudDialogflowCxV3FormParameterSchema)
    .array()
    .describe('Parameters to collect from the user.'),
}).describe(
  'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
)

export type GoogleCloudDialogflowCxV3Form = typeof GoogleCloudDialogflowCxV3FormSchema.infer

export const GoogleCloudDialogflowCxV3TransitionRouteSchema = type({
  'condition?': type('string').describe(
    'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
  ),
  'intent?': type('string').describe(
    'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
  ),
  'name?': type('string').describe('Output only. The unique identifier of this transition route.'),
  'targetFlow?': type('string').describe(
    'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
  ),
  'targetPage?': type('string').describe(
    'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
  ),
  'triggerFulfillment?': GoogleCloudDialogflowCxV3FulfillmentSchema.describe(
    'The fulfillment to call when the condition is satisfied. At least one of `trigger_fulfillment` and `target` must be specified. When both are defined, `trigger_fulfillment` is executed first.',
  ),
}).describe(
  'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
)

export type GoogleCloudDialogflowCxV3TransitionRoute =
  typeof GoogleCloudDialogflowCxV3TransitionRouteSchema.infer

export const GoogleCloudDialogflowCxV3PageSchema = type({
  'displayName?': type('string').describe(
    'Required. The human-readable name of the page, unique within the flow.',
  ),
  'entryFulfillment?': GoogleCloudDialogflowCxV3FulfillmentSchema.describe(
    'The fulfillment to call when the session is entering the page.',
  ),
  'eventHandlers?': type(GoogleCloudDialogflowCxV3EventHandlerSchema)
    .array()
    .describe(
      'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
    ),
  'form?': GoogleCloudDialogflowCxV3FormSchema.describe(
    'The form associated with the page, used for collecting parameters relevant to the page.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
  ),
  'transitionRouteGroups?': type('string[]').describe(
    "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
  ),
  'transitionRoutes?': type(GoogleCloudDialogflowCxV3TransitionRouteSchema)
    .array()
    .describe(
      'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
    ),
}).describe(
  'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
)

export type GoogleCloudDialogflowCxV3Page = typeof GoogleCloudDialogflowCxV3PageSchema.infer

export const GoogleCloudDialogflowCxV3TestRunDifferenceSchema = type({
  'description?': type('string').describe(
    'A description of the diff, showing the actual output vs expected output.',
  ),
  'type?': type(
    "'DIFF_TYPE_UNSPECIFIED' | 'INTENT' | 'PAGE' | 'PARAMETERS' | 'UTTERANCE'",
  ).describe('The type of diff.'),
}).describe('The description of differences between original and replayed agent output.')

export type GoogleCloudDialogflowCxV3TestRunDifference =
  typeof GoogleCloudDialogflowCxV3TestRunDifferenceSchema.infer

export const GoogleCloudDialogflowCxV3IntentParameterSchema = type({
  'entityType?': type('string').describe(
    'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
  ),
  'id?': type('string').describe(
    'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
  ),
  'isList?': type('boolean').describe(
    'Indicates whether the parameter represents a list of values.',
  ),
  'redact?': type('boolean').describe(
    'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
  ),
}).describe('Represents an intent parameter.')

export type GoogleCloudDialogflowCxV3IntentParameter =
  typeof GoogleCloudDialogflowCxV3IntentParameterSchema.infer

export const GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema = type({
  'parameterId?': type('string').describe(
    'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
  ),
  'text?': type('string').describe('Required. The text for this part.'),
}).describe('Represents a part of a training phrase.')

export type GoogleCloudDialogflowCxV3IntentTrainingPhrasePart =
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema.infer

export const GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema = type({
  'id?': type('string').describe('Output only. The unique identifier of the training phrase.'),
  'parts?': type(GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema)
    .array()
    .describe(
      'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
    ),
  'repeatCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicates how many times this example was added to the intent.',
  ),
}).describe('Represents an example that the agent is trained on to identify the intent.')

export type GoogleCloudDialogflowCxV3IntentTrainingPhrase =
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema.infer

export const GoogleCloudDialogflowCxV3IntentSchema = type({
  'description?': type('string').describe(
    'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the intent, unique within the agent.',
  ),
  'isFallback?': type('boolean').describe(
    'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys.contextual" means the intent is a contextual intent.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
  ),
  'parameters?': type(GoogleCloudDialogflowCxV3IntentParameterSchema)
    .array()
    .describe('The collection of parameters associated with the intent.'),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
  ),
  'trainingPhrases?': type(GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema)
    .array()
    .describe('The collection of training phrases the agent is trained on to identify the intent.'),
}).describe(
  "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent. Next ID: 15",
)

export type GoogleCloudDialogflowCxV3Intent = typeof GoogleCloudDialogflowCxV3IntentSchema.infer

export const GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema = type({
  'currentPage?': GoogleCloudDialogflowCxV3PageSchema.describe(
    'The Page on which the utterance was spoken. Only name and displayName will be set.',
  ),
  'diagnosticInfo?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
  ),
  'differences?': type(GoogleCloudDialogflowCxV3TestRunDifferenceSchema)
    .array()
    .describe(
      'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
    ),
  'sessionParameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('The session parameters available to the bot at this point.'),
  'status?': GoogleRpcStatusSchema.describe(
    'Response error from the agent in the test result. If set, other output is empty.',
  ),
  'textResponses?': type(GoogleCloudDialogflowCxV3ResponseMessageTextSchema)
    .array()
    .describe('The text responses from the agent for the turn.'),
  'triggeredIntent?': GoogleCloudDialogflowCxV3IntentSchema.describe(
    'The Intent that triggered the response. Only name and displayName will be set.',
  ),
}).describe('The output from the virtual agent.')

export type GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutput =
  typeof GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema.infer

export const GoogleCloudDialogflowCxV3ConversationTurnSchema = type({
  'userInput?':
    GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema.describe('The user input.'),
  'virtualAgentOutput?': GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema.describe(
    'The virtual agent output.',
  ),
}).describe(
  'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
)

export type GoogleCloudDialogflowCxV3ConversationTurn =
  typeof GoogleCloudDialogflowCxV3ConversationTurnSchema.infer

export const GoogleCloudDialogflowCxV3TestCaseResultSchema = type({
  'conversationTurns?': type(GoogleCloudDialogflowCxV3ConversationTurnSchema)
    .array()
    .describe('The conversation turns uttered during the test case replay in chronological order.'),
  'environment?': type('string').describe(
    'Environment where the test was run. If not set, it indicates the draft environment.',
  ),
  'name?': type('string').describe(
    'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
  ),
  'testResult?': type("'TEST_RESULT_UNSPECIFIED' | 'PASSED' | 'FAILED'").describe(
    'Whether the test case passed in the agent environment.',
  ),
  'testTime?': type('string').describe('The time that the test was run.'),
}).describe('Represents a result from running a test case in an agent environment.')

export type GoogleCloudDialogflowCxV3TestCaseResult =
  typeof GoogleCloudDialogflowCxV3TestCaseResultSchema.infer

export const GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema = type({
  'results?': type(GoogleCloudDialogflowCxV3TestCaseResultSchema)
    .array()
    .describe('The test case results. The detailed conversation turns are empty in this response.'),
}).describe('The response message for TestCases.BatchRunTestCases.')

export type GoogleCloudDialogflowCxV3BatchRunTestCasesResponse =
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema.infer

export const GoogleCloudDialogflowCxV3ContinuousTestResultSchema = type({
  'name?': type('string').describe(
    'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
  ),
  'result?': type("'AGGREGATED_TEST_RESULT_UNSPECIFIED' | 'PASSED' | 'FAILED'").describe(
    'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
  ),
  'runTime?': type('string').describe('Time when the continuous testing run starts.'),
  'testCaseResults?': type('string[]').describe(
    'A list of individual test case results names in this continuous test run.',
  ),
}).describe('Represents a result from running a test case in an agent environment.')

export type GoogleCloudDialogflowCxV3ContinuousTestResult =
  typeof GoogleCloudDialogflowCxV3ContinuousTestResultSchema.infer

export const GoogleCloudDialogflowCxV3TurnSignalsSchema = type({
  'agentEscalated?': type('boolean').describe(
    'Whether agent responded with LiveAgentHandoff fulfillment.',
  ),
  'dtmfUsed?': type('boolean').describe('Whether user was using DTMF input.'),
  'failureReasons?': type("'FAILURE_REASON_UNSPECIFIED' | 'FAILED_INTENT' | 'FAILED_WEBHOOK'")
    .array()
    .describe('Failure reasons of the turn.'),
  'noMatch?': type('boolean').describe('Whether NLU predicted NO_MATCH.'),
  'noUserInput?': type('boolean').describe('Whether user provided no input.'),
  'reachedEndPage?': type('boolean').describe('Whether turn resulted in End Session page.'),
  'userEscalated?': type('boolean').describe(
    'Whether user was specifically asking for a live agent.',
  ),
  'webhookStatuses?': type('string[]').describe(
    'Human-readable statuses of the webhooks triggered during this turn.',
  ),
}).describe('Collection of all signals that were extracted for a single turn of the conversation.')

export type GoogleCloudDialogflowCxV3TurnSignals =
  typeof GoogleCloudDialogflowCxV3TurnSignalsSchema.infer

export const GoogleCloudDialogflowCxV3ConversationSignalsSchema = type({
  'turnSignals?': GoogleCloudDialogflowCxV3TurnSignalsSchema.describe(
    'Required. Turn signals for the current turn.',
  ),
}).describe(
  'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
)

export type GoogleCloudDialogflowCxV3ConversationSignals =
  typeof GoogleCloudDialogflowCxV3ConversationSignalsSchema.infer

export const GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema = type({
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE'").describe(
    'Required. Output only. The current state of this operation.',
  ),
}).describe('Metadata in google::longrunning::Operation for Knowledge operations.')

export type GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadata =
  typeof GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for CreateDocument operation.')

export type GoogleCloudDialogflowCxV3CreateDocumentOperationMetadata =
  typeof GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema = type({
  'version?': type('string').describe(
    'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
  ),
}).describe('Metadata associated with the long running operation for Versions.CreateVersion.')

export type GoogleCloudDialogflowCxV3CreateVersionOperationMetadata =
  typeof GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for DeleteDocument operation.')

export type GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadata =
  typeof GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3DeployFlowMetadataSchema = type({
  'testErrors?': type(GoogleCloudDialogflowCxV3TestErrorSchema)
    .array()
    .describe('Errors of running deployment tests.'),
}).describe('Metadata returned for the Environments.DeployFlow long running operation.')

export type GoogleCloudDialogflowCxV3DeployFlowMetadata =
  typeof GoogleCloudDialogflowCxV3DeployFlowMetadataSchema.infer

export const GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema = type({
  'enableContinuousRun?': type('boolean').describe(
    'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
  ),
  'enablePredeploymentRun?': type('boolean').describe(
    'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
  ),
  'testCases?': type('string[]').describe(
    'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
  ),
}).describe('The configuration for continuous tests.')

export type GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig =
  typeof GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema.infer

export const GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema = type({
  'version?': type('string').describe(
    'Required. Format: projects//locations//agents//flows//versions/.',
  ),
}).describe('Configuration for the version.')

export type GoogleCloudDialogflowCxV3EnvironmentVersionConfig =
  typeof GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema.infer

export const GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema = type({
  'allowedCaCerts?': type('string[]').describe(
    'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
  ),
  'password?': type('string').describe('The password for HTTP Basic authentication.'),
  'requestHeaders?': type({ '[string]': 'string' }).describe(
    'The HTTP request headers to send together with webhook requests.',
  ),
  'uri?': type('string').describe(
    'Required. The webhook URI for receiving POST requests. It must use https protocol.',
  ),
  'username?': type('string').describe('The user name for HTTP Basic authentication.'),
}).describe('Represents configuration for a generic web service.')

export type GoogleCloudDialogflowCxV3WebhookGenericWebService =
  typeof GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema.infer

export const GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema = type({
  'genericWebService?': GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema.describe(
    'Generic Service configuration of this webhook.',
  ),
  'service?': type('string').describe(
    'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
  ),
}).describe(
  'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
)

export type GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig =
  typeof GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema.infer

export const GoogleCloudDialogflowCxV3WebhookSchema = type({
  'disabled?': type('boolean').describe('Indicates whether the webhook is disabled.'),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the webhook, unique within the agent.',
  ),
  'genericWebService?': GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema.describe(
    'Configuration for a generic web service.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
  ),
  'serviceDirectory?': GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema.describe(
    'Configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
  ),
  'timeout?': type('string').describe(
    "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
  ),
}).describe(
  "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
)

export type GoogleCloudDialogflowCxV3Webhook = typeof GoogleCloudDialogflowCxV3WebhookSchema.infer

export const GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema = type({
  'webhookOverrides?': type(GoogleCloudDialogflowCxV3WebhookSchema)
    .array()
    .describe(
      'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
    ),
}).describe('Configuration for webhooks.')

export type GoogleCloudDialogflowCxV3EnvironmentWebhookConfig =
  typeof GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema.infer

export const GoogleCloudDialogflowCxV3EnvironmentSchema = type({
  'description?': type('string').describe(
    'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
  ),
  'name?': type('string').describe(
    'The name of the environment. Format: `projects//locations//agents//environments/`.',
  ),
  'testCasesConfig?': GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema.describe(
    'The test cases config for continuous tests of this environment.',
  ),
  'updateTime?': type('string').describe('Output only. Update time of this environment.'),
  'versionConfigs?': type(GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema)
    .array()
    .describe(
      'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
    ),
  'webhookConfig?': GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema.describe(
    'The webhook configuration for this environment.',
  ),
}).describe(
  'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
)

export type GoogleCloudDialogflowCxV3Environment =
  typeof GoogleCloudDialogflowCxV3EnvironmentSchema.infer

export const GoogleCloudDialogflowCxV3DeployFlowResponseSchema = type({
  'deployment?': type('string').describe(
    'The name of the flow version Deployment. Format: `projects//locations//agents// environments//deployments/`.',
  ),
  'environment?': GoogleCloudDialogflowCxV3EnvironmentSchema.describe(
    'The updated environment where the flow is deployed.',
  ),
}).describe('The response message for Environments.DeployFlow.')

export type GoogleCloudDialogflowCxV3DeployFlowResponse =
  typeof GoogleCloudDialogflowCxV3DeployFlowResponseSchema.infer

export const GoogleCloudDialogflowCxV3ExportAgentResponseSchema = type({
  'agentContent?': type('string').describe('Uncompressed raw byte content for agent.'),
  'agentUri?': type('string').describe(
    'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
  ),
}).describe('The response message for Agents.ExportAgent.')

export type GoogleCloudDialogflowCxV3ExportAgentResponse =
  typeof GoogleCloudDialogflowCxV3ExportAgentResponseSchema.infer

export const GoogleCloudDialogflowCxV3ExportFlowResponseSchema = type({
  'flowContent?': type('string').describe('Uncompressed raw byte content for flow.'),
  'flowUri?': type('string').describe(
    'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
  ),
}).describe('The response message for Flows.ExportFlow.')

export type GoogleCloudDialogflowCxV3ExportFlowResponse =
  typeof GoogleCloudDialogflowCxV3ExportFlowResponseSchema.infer

export const GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema = type({}).describe(
  'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
)

export type GoogleCloudDialogflowCxV3ExportTestCasesMetadata =
  typeof GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema.infer

export const GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema = type({
  'content?': type('string').describe('Uncompressed raw byte content for test cases.'),
  'gcsUri?': type('string').describe(
    'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
  ),
}).describe('The response message for TestCases.ExportTestCases.')

export type GoogleCloudDialogflowCxV3ExportTestCasesResponse =
  typeof GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema.infer

export const GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for ImportDocuments operation.')

export type GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadata =
  typeof GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema = type({
  'warnings?': type(GoogleRpcStatusSchema)
    .array()
    .describe('Includes details about skipped documents or any other warnings.'),
}).describe('Response message for Documents.ImportDocuments.')

export type GoogleCloudDialogflowCxV3ImportDocumentsResponse =
  typeof GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema.infer

export const GoogleCloudDialogflowCxV3ImportFlowResponseSchema = type({
  'flow?': type('string').describe(
    'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
  ),
}).describe('The response message for Flows.ImportFlow.')

export type GoogleCloudDialogflowCxV3ImportFlowResponse =
  typeof GoogleCloudDialogflowCxV3ImportFlowResponseSchema.infer

export const GoogleCloudDialogflowCxV3TestConfigSchema = type({
  'flow?': type('string').describe(
    'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
  ),
  'page?': type('string').describe(
    'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
  ),
  'trackingParameters?': type('string[]').describe(
    'Session parameters to be compared when calculating differences.',
  ),
}).describe('Represents configurations for a test case.')

export type GoogleCloudDialogflowCxV3TestConfig =
  typeof GoogleCloudDialogflowCxV3TestConfigSchema.infer

export const GoogleCloudDialogflowCxV3TestCaseSchema = type({
  'creationTime?': type('string').describe('Output only. When the test was created.'),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
  ),
  'lastTestResult?':
    GoogleCloudDialogflowCxV3TestCaseResultSchema.describe('The latest test result.'),
  'name?': type('string').describe(
    'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
  ),
  'notes?': type('string').describe(
    'Additional freeform notes about the test case. Limit of 400 characters.',
  ),
  'tags?': type('string[]').describe(
    'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
  ),
  'testCaseConversationTurns?': type(GoogleCloudDialogflowCxV3ConversationTurnSchema)
    .array()
    .describe(
      'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
    ),
  'testConfig?': GoogleCloudDialogflowCxV3TestConfigSchema.describe('Config for the test case.'),
}).describe('Represents a test case.')

export type GoogleCloudDialogflowCxV3TestCase = typeof GoogleCloudDialogflowCxV3TestCaseSchema.infer

export const GoogleCloudDialogflowCxV3TestCaseErrorSchema = type({
  'status?': GoogleRpcStatusSchema.describe('The status associated with the test case.'),
  'testCase?': GoogleCloudDialogflowCxV3TestCaseSchema.describe('The test case.'),
}).describe('Error info for importing a test.')

export type GoogleCloudDialogflowCxV3TestCaseError =
  typeof GoogleCloudDialogflowCxV3TestCaseErrorSchema.infer

export const GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema = type({
  'errors?': type(GoogleCloudDialogflowCxV3TestCaseErrorSchema)
    .array()
    .describe('Errors for failed test cases.'),
}).describe('Metadata returned for the TestCases.ImportTestCases long running operation.')

export type GoogleCloudDialogflowCxV3ImportTestCasesMetadata =
  typeof GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema.infer

export const GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema = type({
  'names?': type('string[]').describe(
    'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
  ),
}).describe('The response message for TestCases.ImportTestCases.')

export type GoogleCloudDialogflowCxV3ImportTestCasesResponse =
  typeof GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema.infer

export const GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema = type({
  'displayName?': type('string').describe(
    'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
  ),
  'justCollected?': type('boolean').describe(
    'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
  ),
  'required?': type('boolean').describe(
    'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
  ),
  'state?': type("'PARAMETER_STATE_UNSPECIFIED' | 'EMPTY' | 'INVALID' | 'FILLED'").describe(
    'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
  ),
  'value?': type('unknown').describe(
    'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
  ),
}).describe('Represents parameter information.')

export type GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfo =
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema.infer

export const GoogleCloudDialogflowCxV3PageInfoFormInfoSchema = type({
  'parameterInfo?': type(GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema)
    .array()
    .describe(
      'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
    ),
}).describe('Represents form information.')

export type GoogleCloudDialogflowCxV3PageInfoFormInfo =
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoSchema.infer

export const GoogleCloudDialogflowCxV3PageInfoSchema = type({
  'currentPage?': type('string').describe(
    'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
  ),
  'displayName?': type('string').describe(
    'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
  ),
  'formInfo?': GoogleCloudDialogflowCxV3PageInfoFormInfoSchema.describe(
    'Optional for both WebhookRequest and WebhookResponse. Information about the form.',
  ),
}).describe('Represents page information communicated to and from the webhook.')

export type GoogleCloudDialogflowCxV3PageInfo = typeof GoogleCloudDialogflowCxV3PageInfoSchema.infer

export const GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for ReloadDocument operation.')

export type GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadata =
  typeof GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema = type({
  'errors?': type(GoogleCloudDialogflowCxV3TestErrorSchema).array().describe('The test errors.'),
}).describe('Metadata returned for the Environments.RunContinuousTest long running operation.')

export type GoogleCloudDialogflowCxV3RunContinuousTestMetadata =
  typeof GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema.infer

export const GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema = type({
  'continuousTestResult?': GoogleCloudDialogflowCxV3ContinuousTestResultSchema.describe(
    'The result for a continuous test run.',
  ),
}).describe('The response message for Environments.RunContinuousTest.')

export type GoogleCloudDialogflowCxV3RunContinuousTestResponse =
  typeof GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema.infer

export const GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema = type({}).describe(
  'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
)

export type GoogleCloudDialogflowCxV3RunTestCaseMetadata =
  typeof GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema.infer

export const GoogleCloudDialogflowCxV3RunTestCaseResponseSchema = type({
  'result?': GoogleCloudDialogflowCxV3TestCaseResultSchema.describe('The result.'),
}).describe('The response message for TestCases.RunTestCase.')

export type GoogleCloudDialogflowCxV3RunTestCaseResponse =
  typeof GoogleCloudDialogflowCxV3RunTestCaseResponseSchema.infer

export const GoogleCloudDialogflowCxV3SessionInfoSchema = type({
  'parameters?': type({ '[string]': 'unknown' }).describe(
    "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
  ),
  'session?': type('string').describe(
    'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
  ),
}).describe('Represents session information communicated to and from the webhook.')

export type GoogleCloudDialogflowCxV3SessionInfo =
  typeof GoogleCloudDialogflowCxV3SessionInfoSchema.infer

export const GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for UpdateDocument operation.')

export type GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadata =
  typeof GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema = type({
  'tag?': type('string').describe(
    'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
  ),
}).describe('Represents fulfillment information communicated to the webhook.')

export type GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfo =
  typeof GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema.infer

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema = type({
  'originalValue?': type('string').describe(
    'Always present. Original text value extracted from user utterance.',
  ),
  'resolvedValue?': type('unknown').describe(
    'Always present. Structured value for the parameter extracted from user utterance.',
  ),
}).describe('Represents a value for an intent parameter.')

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValue =
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema.infer

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
    ),
  'displayName?': type('string').describe(
    'Always present. The display name of the last matched intent.',
  ),
  'lastMatchedIntent?': type('string').describe(
    'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
  ),
  'parameters?': type({
    '[string]': GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema,
  }).describe(
    "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
  ),
}).describe('Represents intent information communicated to the webhook.')

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfo =
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema.infer

export const GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema = type({
  'magnitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).'),
}).describe('Represents the result of sentiment analysis.')

export type GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResult =
  typeof GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema.infer

export const GoogleCloudDialogflowCxV3WebhookRequestSchema = type({
  'detectIntentResponseId?': type('string').describe(
    'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
  ),
  'dtmfDigits?': type('string').describe(
    'If DTMF was provided as input, this field will contain the DTMF digits.',
  ),
  'fulfillmentInfo?': GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema.describe(
    'Always present. Information about the fulfillment that triggered this webhook call.',
  ),
  'intentInfo?': GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema.describe(
    'Information about the last matched intent.',
  ),
  'languageCode?': type('string').describe('The language code specified in the original request.'),
  'messages?': type(GoogleCloudDialogflowCxV3ResponseMessageSchema)
    .array()
    .describe(
      'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
    ),
  'pageInfo?': GoogleCloudDialogflowCxV3PageInfoSchema.describe('Information about page status.'),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Custom data set in QueryParameters.payload.',
  ),
  'sentimentAnalysisResult?':
    GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema.describe(
      'The sentiment analysis result of the current user request. The field is filled when sentiment analysis is configured to be enabled for the request.',
    ),
  'sessionInfo?': GoogleCloudDialogflowCxV3SessionInfoSchema.describe(
    'Information about session status.',
  ),
  'text?': type('string').describe(
    'If natural language text was provided as input, this field will contain a copy of the text.',
  ),
  'transcript?': type('string').describe(
    'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
  ),
  'triggerEvent?': type('string').describe(
    'If an event was provided as input, this field will contain the name of the event.',
  ),
  'triggerIntent?': type('string').describe(
    'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
  ),
}).describe(
  'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
)

export type GoogleCloudDialogflowCxV3WebhookRequest =
  typeof GoogleCloudDialogflowCxV3WebhookRequestSchema.infer

export const GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema = type({
  'mergeBehavior?': type("'MERGE_BEHAVIOR_UNSPECIFIED' | 'APPEND' | 'REPLACE'").describe(
    'Merge behavior for `messages`.',
  ),
  'messages?': type(GoogleCloudDialogflowCxV3ResponseMessageSchema)
    .array()
    .describe('The list of rich message responses to present to the user.'),
}).describe('Represents a fulfillment response to the user.')

export type GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponse =
  typeof GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema.infer

export const GoogleCloudDialogflowCxV3WebhookResponseSchema = type({
  'fulfillmentResponse?':
    GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema.describe(
      'The fulfillment response to send to the user. This field can be omitted by the webhook if it does not intend to send any response to the user.',
    ),
  'pageInfo?': GoogleCloudDialogflowCxV3PageInfoSchema.describe(
    'Information about page status. This field can be omitted by the webhook if it does not intend to modify page status.',
  ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Value to append directly to QueryResult.webhook_payloads.',
  ),
  'sessionInfo?': GoogleCloudDialogflowCxV3SessionInfoSchema.describe(
    'Information about session status. This field can be omitted by the webhook if it does not intend to modify session status.',
  ),
  'targetFlow?': type('string').describe(
    'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
  ),
  'targetPage?': type('string').describe(
    'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
  ),
}).describe('The response message for a webhook call.')

export type GoogleCloudDialogflowCxV3WebhookResponse =
  typeof GoogleCloudDialogflowCxV3WebhookResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1GcsDestinationSchema = type({
  'uri?': type('string').describe(
    'Required. The Google Cloud Storage URI for the exported objects. A URI is of the form: gs://bucket/object-name-or-prefix Whether a full object name, or just a prefix, its usage depends on the Dialogflow operation.',
  ),
}).describe(
  'Google Cloud Storage location for a Dialogflow operation that writes or exports objects (e.g. exported agent or transcripts) outside of Dialogflow.',
)

export type GoogleCloudDialogflowCxV3beta1GcsDestination =
  typeof GoogleCloudDialogflowCxV3beta1GcsDestinationSchema.infer

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema = type({
  'enableInteractionLogging?': type('boolean').describe(
    'If true, DF Interaction logging is currently enabled.',
  ),
  'enableStackdriverLogging?': type('boolean').describe(
    'If true, StackDriver logging is currently enabled.',
  ),
}).describe('Define behaviors on logging.')

export type GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettings =
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema.infer

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema = type({
  'audioExportGcsDestination?': GoogleCloudDialogflowCxV3beta1GcsDestinationSchema.describe(
    'If present, incoming audio is exported by Dialogflow to the configured Google Cloud Storage destination. Exposed at the following levels: - Agent level - Flow level',
  ),
  'loggingSettings?': GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema.describe(
    'Settings for logging. Settings for Dialogflow History, Contact Center messages, StackDriver logs, and speech logging. Exposed at the following levels: - Agent level.',
  ),
}).describe(
  'Hierarchical advanced settings for agent/flow/page/fulfillment/parameter. Settings exposed at lower level overrides the settings exposed at higher level. Overriding occurs at the sub-setting level. For example, the playback_interruption_settings at fulfillment level only overrides the playback_interruption_settings at the agent level, leaving other settings at the agent level unchanged. DTMF settings does not override each other. DTMF settings set at different levels define DTMF detections running in parallel. Hierarchy: Agent->Flow->Page->Fulfillment/Parameter.',
)

export type GoogleCloudDialogflowCxV3beta1AdvancedSettings =
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema.infer

export const GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema = type({
  'enableSpeechAdaptation?': type('boolean').describe(
    'Whether to use speech adaptation for speech recognition.',
  ),
}).describe('Settings related to speech recognition.')

export type GoogleCloudDialogflowCxV3beta1SpeechToTextSettings =
  typeof GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema.infer

export const GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema = type({
  'name?': type('string').describe(
    'Optional. The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and ssml_gender. For the list of available voices, please refer to [Supported voices and languages](https://cloud.google.com/text-to-speech/docs/voices).',
  ),
  'ssmlGender?': type(
    "'SSML_VOICE_GENDER_UNSPECIFIED' | 'SSML_VOICE_GENDER_MALE' | 'SSML_VOICE_GENDER_FEMALE' | 'SSML_VOICE_GENDER_NEUTRAL'",
  ).describe(
    'Optional. The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement. If a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
  ),
}).describe('Description of which voice to use for speech synthesis.')

export type GoogleCloudDialogflowCxV3beta1VoiceSelectionParams =
  typeof GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema.infer

export const GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema = type({
  'effectsProfileId?': type('string[]').describe(
    "Optional. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given.",
  ),
  'pitch?': type('number').describe(
    'Optional. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
  ),
  'speakingRate?': type('number').describe(
    'Optional. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
  ),
  'voice?': GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema.describe(
    'Optional. The desired voice of the synthesized audio.',
  ),
  'volumeGainDb?': type('number').describe(
    "Optional. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. We strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
  ),
}).describe('Configuration of how speech should be synthesized.')

export type GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfig =
  typeof GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema.infer

export const GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema = type({
  'synthesizeSpeechConfigs?': type({
    '[string]': GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema,
  }).describe(
    'Configuration of how speech should be synthesized, mapping from language (https://dialogflow.com/docs/reference/language) to SynthesizeSpeechConfig.',
  ),
}).describe('Settings related to speech generating.')

export type GoogleCloudDialogflowCxV3beta1TextToSpeechSettings =
  typeof GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema.infer

export const GoogleCloudDialogflowCxV3beta1AgentSchema = type({
  'advancedSettings?': GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema.describe(
    'Hierarchical advanced settings for this agent. The settings exposed at the lower level overrides the settings exposed at the higher level.',
  ),
  'avatarUri?': type('string').describe(
    "The URI of the agent's avatar. Avatars are used throughout the Dialogflow console and in the self-hosted [Web Demo](https://cloud.google.com/dialogflow/docs/integrations/web-demo) integration.",
  ),
  'defaultLanguageCode?': type('string').describe(
    'Required. Immutable. The default language of the agent as a language tag. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. This field cannot be set by the Agents.UpdateAgent method.',
  ),
  'description?': type('string').describe(
    'The description of the agent. The maximum length is 500 characters. If exceeded, the request is rejected.',
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the agent, unique within the location.',
  ),
  'enableSpellCorrection?': type('boolean').describe(
    'Indicates if automatic spell correction is enabled in detect intent requests.',
  ),
  'enableStackdriverLogging?': type('boolean').describe(
    'Indicates if stackdriver logging is enabled for the agent. Please use agent.advanced_settings instead.',
  ),
  'locked?': type('boolean').describe(
    'Indicates whether the agent is locked for changes. If the agent is locked, modifications to the agent will be rejected except for RestoreAgent.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the agent. Required for the Agents.UpdateAgent method. Agents.CreateAgent populates the name automatically. Format: `projects//locations//agents/`.',
  ),
  'securitySettings?': type('string').describe(
    'Name of the SecuritySettings reference for the agent. Format: `projects//locations//securitySettings/`.',
  ),
  'speechToTextSettings?': GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema.describe(
    'Speech recognition related settings.',
  ),
  'startFlow?': type('string').describe(
    'Immutable. Name of the start flow in this agent. A start flow will be automatically created when the agent is created, and can only be deleted by deleting the agent. Format: `projects//locations//agents//flows/`.',
  ),
  'supportedLanguageCodes?': type('string[]').describe(
    'The list of all languages supported by the agent (except for the `default_language_code`).',
  ),
  'textToSpeechSettings?': GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema.describe(
    'Settings on instructing the speech synthesizer on how to generate the output audio content.',
  ),
  'timeZone?': type('string').describe(
    'Required. The time zone of the agent from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris.',
  ),
}).describe(
  'Agents are best described as Natural Language Understanding (NLU) modules that transform user requests into actionable data. You can include agents in your app, product, or service to determine user intent and respond to the user in a natural way. After you create an agent, you can add Intents, Entity Types, Flows, Fulfillments, Webhooks, and so on to manage the conversation flows..',
)

export type GoogleCloudDialogflowCxV3beta1Agent =
  typeof GoogleCloudDialogflowCxV3beta1AgentSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResourceNameSchema = type({
  'displayName?': type('string').describe('Display name.'),
  'name?': type('string').describe('Name.'),
}).describe('Resource name and display name.')

export type GoogleCloudDialogflowCxV3beta1ResourceName =
  typeof GoogleCloudDialogflowCxV3beta1ResourceNameSchema.infer

export const GoogleCloudDialogflowCxV3beta1ValidationMessageSchema = type({
  'detail?': type('string').describe('The message detail.'),
  'resourceNames?': type(GoogleCloudDialogflowCxV3beta1ResourceNameSchema)
    .array()
    .describe('The resource names of the resources where the message is found.'),
  'resourceType?': type(
    "'RESOURCE_TYPE_UNSPECIFIED' | 'AGENT' | 'INTENT' | 'INTENT_TRAINING_PHRASE' | 'INTENT_PARAMETER' | 'INTENTS' | 'INTENT_TRAINING_PHRASES' | 'ENTITY_TYPE' | 'ENTITY_TYPES' | 'WEBHOOK' | 'FLOW' | 'PAGE' | 'PAGES' | 'TRANSITION_ROUTE_GROUP'",
  ).describe('The type of the resources where the message is found.'),
  'resources?': type('string[]').describe('The names of the resources where the message is found.'),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'INFO' | 'WARNING' | 'ERROR'").describe(
    'Indicates the severity of the message.',
  ),
}).describe('Agent/flow validation message.')

export type GoogleCloudDialogflowCxV3beta1ValidationMessage =
  typeof GoogleCloudDialogflowCxV3beta1ValidationMessageSchema.infer

export const GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema = type({
  'name?': type('string').describe(
    'The unique identifier of the flow validation result. Format: `projects//locations//agents//flows//validationResult`.',
  ),
  'updateTime?': type('string').describe('Last time the flow was validated.'),
  'validationMessages?': type(GoogleCloudDialogflowCxV3beta1ValidationMessageSchema)
    .array()
    .describe('Contains all validation messages.'),
}).describe('The response message for Flows.GetFlowValidationResult.')

export type GoogleCloudDialogflowCxV3beta1FlowValidationResult =
  typeof GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema = type({
  'flowValidationResults?': type(GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema)
    .array()
    .describe('Contains all flow validation results.'),
  'name?': type('string').describe(
    'The unique identifier of the agent validation result. Format: `projects//locations//agents//validationResult`.',
  ),
}).describe('The response message for Agents.GetAgentValidationResult.')

export type GoogleCloudDialogflowCxV3beta1AgentValidationResult =
  typeof GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema = type({
  'audioEncoding?': type(
    "'AUDIO_ENCODING_UNSPECIFIED' | 'AUDIO_ENCODING_LINEAR_16' | 'AUDIO_ENCODING_FLAC' | 'AUDIO_ENCODING_MULAW' | 'AUDIO_ENCODING_AMR' | 'AUDIO_ENCODING_AMR_WB' | 'AUDIO_ENCODING_OGG_OPUS' | 'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE'",
  ).describe('Required. Audio encoding of the audio content to process.'),
  'enableWordInfo?': type('boolean').describe(
    "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
  ),
  'model?': type('string').describe(
    'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
  ),
  'modelVariant?': type(
    "'SPEECH_MODEL_VARIANT_UNSPECIFIED' | 'USE_BEST_AVAILABLE' | 'USE_STANDARD' | 'USE_ENHANCED'",
  ).describe('Optional. Which variant of the Speech model to use.'),
  'phraseHints?': type('string[]').describe(
    'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
  ),
  'sampleRateHertz?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
  ),
  'singleUtterance?': type('boolean').describe(
    "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
  ),
}).describe('Instructs the speech recognizer on how to process the audio content.')

export type GoogleCloudDialogflowCxV3beta1InputAudioConfig =
  typeof GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema.infer

export const GoogleCloudDialogflowCxV3beta1AudioInputSchema = type({
  'audio?': type('string').describe(
    'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
  ),
  'config?': GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema.describe(
    'Required. Instructs the speech recognizer how to process the speech audio.',
  ),
}).describe('Represents the natural speech audio to be processed.')

export type GoogleCloudDialogflowCxV3beta1AudioInput =
  typeof GoogleCloudDialogflowCxV3beta1AudioInputSchema.infer

export const GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema = type({
  'names?': type('string[]').describe(
    'Required. Format of test case names: `projects//locations/ /agents//testCases/`.',
  ),
}).describe('The request message for TestCases.BatchDeleteTestCases.')

export type GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest =
  typeof GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1TestErrorSchema = type({
  'status?': GoogleRpcStatusSchema.describe('The status associated with the test.'),
  'testCase?': type('string').describe('The test case resource name.'),
  'testTime?': type('string').describe('The timestamp when the test was completed.'),
}).describe('Error info for running a test.')

export type GoogleCloudDialogflowCxV3beta1TestError =
  typeof GoogleCloudDialogflowCxV3beta1TestErrorSchema.infer

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema = type({
  'errors?': type(GoogleCloudDialogflowCxV3beta1TestErrorSchema)
    .array()
    .describe('The test errors.'),
}).describe('Metadata returned for the TestCases.BatchRunTestCases long running operation.')

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadata =
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema = type({
  'environment?': type('string').describe(
    'Optional. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
  ),
  'testCases?': type('string[]').describe(
    'Required. Format: `projects//locations//agents//testCases/`.',
  ),
}).describe('The request message for TestCases.BatchRunTestCases.')

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest =
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1DtmfInputSchema = type({
  'digits?': type('string').describe('The dtmf digits.'),
  'finishDigit?': type('string').describe('The finish digit (if any).'),
}).describe('Represents the input for dtmf event.')

export type GoogleCloudDialogflowCxV3beta1DtmfInput =
  typeof GoogleCloudDialogflowCxV3beta1DtmfInputSchema.infer

export const GoogleCloudDialogflowCxV3beta1EventInputSchema = type({
  'event?': type('string').describe('Name of the event.'),
}).describe('Represents the event to trigger.')

export type GoogleCloudDialogflowCxV3beta1EventInput =
  typeof GoogleCloudDialogflowCxV3beta1EventInputSchema.infer

export const GoogleCloudDialogflowCxV3beta1IntentInputSchema = type({
  'intent?': type('string').describe(
    'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
  ),
}).describe(
  'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
)

export type GoogleCloudDialogflowCxV3beta1IntentInput =
  typeof GoogleCloudDialogflowCxV3beta1IntentInputSchema.infer

export const GoogleCloudDialogflowCxV3beta1TextInputSchema = type({
  'text?': type('string').describe(
    'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
  ),
}).describe('Represents the natural language text to be processed.')

export type GoogleCloudDialogflowCxV3beta1TextInput =
  typeof GoogleCloudDialogflowCxV3beta1TextInputSchema.infer

export const GoogleCloudDialogflowCxV3beta1QueryInputSchema = type({
  'audio?': GoogleCloudDialogflowCxV3beta1AudioInputSchema.describe(
    'The natural language speech audio to be processed.',
  ),
  'dtmf?': GoogleCloudDialogflowCxV3beta1DtmfInputSchema.describe('The DTMF event to be handled.'),
  'event?': GoogleCloudDialogflowCxV3beta1EventInputSchema.describe('The event to be triggered.'),
  'intent?': GoogleCloudDialogflowCxV3beta1IntentInputSchema.describe(
    'The intent to be triggered.',
  ),
  'languageCode?': type('string').describe(
    'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
  ),
  'text?': GoogleCloudDialogflowCxV3beta1TextInputSchema.describe(
    'The natural language text to be processed.',
  ),
}).describe(
  'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
)

export type GoogleCloudDialogflowCxV3beta1QueryInput =
  typeof GoogleCloudDialogflowCxV3beta1QueryInputSchema.infer

export const GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema = type({
  'enableSentimentAnalysis?': type('boolean').describe('Whether sentiment analysis is enabled.'),
  'injectedParameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Parameters that need to be injected into the conversation during intent detection.'),
  'input?': GoogleCloudDialogflowCxV3beta1QueryInputSchema.describe(
    'Supports text input, event input, dtmf input in the test case.',
  ),
  'isWebhookEnabled?': type('boolean').describe(
    'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
  ),
}).describe('The input from the human user.')

export type GoogleCloudDialogflowCxV3beta1ConversationTurnUserInput =
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema = type({
  'metadata?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    "Custom metadata. Dialogflow doesn't impose any structure on this.",
  ),
}).describe(
  "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccess =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema = type({}).describe(
  'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteraction =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema = type({
  'metadata?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
  ),
}).describe(
  'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoff =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema = type({
  'allowPlaybackInterruption?': type('boolean').describe(
    "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
  ),
  'audio?': type('string').describe(
    "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
  ),
  'uri?': type('string').describe(
    'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
  ),
}).describe('Represents one segment of audio.')

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegment =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema = type({
  'segments?': type(GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema)
    .array()
    .describe('Segments this audio response is composed of.'),
}).describe(
  'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudio =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema = type({
  'allowPlaybackInterruption?': type('boolean').describe(
    "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
  ),
  'ssml?': type('string').describe(
    'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
  ),
  'text?': type('string').describe('The raw text to be synthesized.'),
}).describe(
  'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioText =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema = type({
  'allowPlaybackInterruption?': type('boolean').describe(
    "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
  ),
  'audioUri?': type('string').describe(
    'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
  ),
}).describe('Specifies an audio clip to be played by the client as part of the response.')

export type GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudio =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema = type({
  'phoneNumber?': type('string').describe(
    'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
  ),
}).describe(
  'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCall =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema = type({
  'allowPlaybackInterruption?': type('boolean').describe(
    "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
  ),
  'text?': type('string[]').describe('Required. A collection of text responses.'),
}).describe('The text response message.')

export type GoogleCloudDialogflowCxV3beta1ResponseMessageText =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema.infer

export const GoogleCloudDialogflowCxV3beta1ResponseMessageSchema = type({
  'channel?': type('string').describe(
    'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
  ),
  'conversationSuccess?':
    GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema.describe(
      'Indicates that the conversation succeeded.',
    ),
  'endInteraction?': GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema.describe(
    "Output only. A signal that indicates the interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only when the conversation reaches `END_SESSION` page. It is not supposed to be defined by the user. It's guaranteed that there is at most one such message in each response.",
  ),
  'liveAgentHandoff?': GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema.describe(
    'Hands off conversation to a human agent.',
  ),
  'mixedAudio?': GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema.describe(
    'Output only. An audio response message composed of both the synthesized Dialogflow agent responses and responses defined via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  ),
  'outputAudioText?': GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema.describe(
    'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
  ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Returns a response containing a custom, platform-specific payload.',
  ),
  'playAudio?': GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema.describe(
    'Signal that the client should play an audio clip hosted at a client-specific URI. Dialogflow uses this to construct mixed_audio. However, Dialogflow itself does not try to read or process the URI in any way.',
  ),
  'telephonyTransferCall?':
    GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema.describe(
      'A signal that the client should transfer the phone call connected to this agent to a third-party endpoint.',
    ),
  'text?': GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema.describe(
    'Returns a text response.',
  ),
}).describe(
  'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessage =
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageSchema.infer

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema = scope({
  GoogleCloudDialogflowCxV3beta1ResponseMessageSchema:
    GoogleCloudDialogflowCxV3beta1ResponseMessageSchema,
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: [
    {
      'caseContent?': [
        'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema[]',
        '@',
        'A list of case content.',
      ],
      'condition?': [
        'string',
        '@',
        'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      ],
    },
    '@',
    'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
  ],
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: [
    {
      'cases?': [
        'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema[]',
        '@',
        'A list of cascading if-else conditions.',
      ],
    },
    '@',
    'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
  ],
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: [
    {
      'additionalCases?': [
        'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema',
        '@',
        'Additional cases to be evaluated.',
      ],
      'message?': ['GoogleCloudDialogflowCxV3beta1ResponseMessageSchema', '@', 'Returned message.'],
    },
    '@',
    'The list of messages or conditional cases to activate for this case.',
  ],
}).export().GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases =
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema.infer

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema = scope({
  GoogleCloudDialogflowCxV3beta1ResponseMessageSchema:
    GoogleCloudDialogflowCxV3beta1ResponseMessageSchema,
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: [
    {
      'caseContent?': [
        'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema[]',
        '@',
        'A list of case content.',
      ],
      'condition?': [
        'string',
        '@',
        'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      ],
    },
    '@',
    'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
  ],
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: [
    {
      'cases?': [
        'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema[]',
        '@',
        'A list of cascading if-else conditions.',
      ],
    },
    '@',
    'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
  ],
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: [
    {
      'additionalCases?': [
        'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema',
        '@',
        'Additional cases to be evaluated.',
      ],
      'message?': ['GoogleCloudDialogflowCxV3beta1ResponseMessageSchema', '@', 'Returned message.'],
    },
    '@',
    'The list of messages or conditional cases to activate for this case.',
  ],
}).export().GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase =
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema.infer

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema = scope(
  {
    GoogleCloudDialogflowCxV3beta1ResponseMessageSchema:
      GoogleCloudDialogflowCxV3beta1ResponseMessageSchema,
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: [
      {
        'caseContent?': [
          'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema[]',
          '@',
          'A list of case content.',
        ],
        'condition?': [
          'string',
          '@',
          'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
        ],
      },
      '@',
      'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
    ],
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: [
      {
        'cases?': [
          'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema[]',
          '@',
          'A list of cascading if-else conditions.',
        ],
      },
      '@',
      'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
    ],
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: [
      {
        'additionalCases?': [
          'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema',
          '@',
          'Additional cases to be evaluated.',
        ],
        'message?': [
          'GoogleCloudDialogflowCxV3beta1ResponseMessageSchema',
          '@',
          'Returned message.',
        ],
      },
      '@',
      'The list of messages or conditional cases to activate for this case.',
    ],
  },
).export().GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent =
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema.infer

export const GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema = type({
  'parameter?': type('string').describe('Display name of the parameter.'),
  'value?': type('unknown').describe(
    'The new value of the parameter. A null value clears the parameter.',
  ),
}).describe('Setting a parameter value.')

export type GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterAction =
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema.infer

export const GoogleCloudDialogflowCxV3beta1FulfillmentSchema = type({
  'conditionalCases?': type(GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema)
    .array()
    .describe('Conditional cases for this fulfillment.'),
  'messages?': type(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema)
    .array()
    .describe('The list of rich message responses to present to the user.'),
  'returnPartialResponses?': type('boolean').describe(
    'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
  ),
  'setParameterActions?': type(GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema)
    .array()
    .describe('Set parameter values before executing the webhook.'),
  'tag?': type('string').describe(
    'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
  ),
  'webhook?': type('string').describe(
    'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
  ),
}).describe(
  "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
)

export type GoogleCloudDialogflowCxV3beta1Fulfillment =
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSchema.infer

export const GoogleCloudDialogflowCxV3beta1EventHandlerSchema = type({
  'event?': type('string').describe('Required. The name of the event to handle.'),
  'name?': type('string').describe('Output only. The unique identifier of this event handler.'),
  'targetFlow?': type('string').describe(
    'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
  ),
  'targetPage?': type('string').describe(
    'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
  ),
  'triggerFulfillment?': GoogleCloudDialogflowCxV3beta1FulfillmentSchema.describe(
    'The fulfillment to call when the event occurs. Handling webhook errors with a fulfillment enabled with webhook could cause infinite loop. It is invalid to specify such fulfillment for a handler handling webhooks.',
  ),
}).describe(
  'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
)

export type GoogleCloudDialogflowCxV3beta1EventHandler =
  typeof GoogleCloudDialogflowCxV3beta1EventHandlerSchema.infer

export const GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema = type({
  'initialPromptFulfillment?': GoogleCloudDialogflowCxV3beta1FulfillmentSchema.describe(
    'Required. The fulfillment to provide the initial prompt that the agent can present to the user in order to fill the parameter.',
  ),
  'repromptEventHandlers?': type(GoogleCloudDialogflowCxV3beta1EventHandlerSchema)
    .array()
    .describe(
      "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
    ),
}).describe('Configuration for how the filling of a parameter should be handled.')

export type GoogleCloudDialogflowCxV3beta1FormParameterFillBehavior =
  typeof GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema.infer

export const GoogleCloudDialogflowCxV3beta1FormParameterSchema = type({
  'defaultValue?': type('unknown').describe(
    'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the parameter, unique within the form.',
  ),
  'entityType?': type('string').describe(
    'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
  ),
  'fillBehavior?': GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema.describe(
    'Required. Defines fill behavior for the parameter.',
  ),
  'isList?': type('boolean').describe(
    'Indicates whether the parameter represents a list of values.',
  ),
  'redact?': type('boolean').describe(
    'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
  ),
  'required?': type('boolean').describe(
    'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
  ),
}).describe('Represents a form parameter.')

export type GoogleCloudDialogflowCxV3beta1FormParameter =
  typeof GoogleCloudDialogflowCxV3beta1FormParameterSchema.infer

export const GoogleCloudDialogflowCxV3beta1FormSchema = type({
  'parameters?': type(GoogleCloudDialogflowCxV3beta1FormParameterSchema)
    .array()
    .describe('Parameters to collect from the user.'),
}).describe(
  'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
)

export type GoogleCloudDialogflowCxV3beta1Form =
  typeof GoogleCloudDialogflowCxV3beta1FormSchema.infer

export const GoogleCloudDialogflowCxV3beta1TransitionRouteSchema = type({
  'condition?': type('string').describe(
    'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
  ),
  'intent?': type('string').describe(
    'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
  ),
  'name?': type('string').describe('Output only. The unique identifier of this transition route.'),
  'targetFlow?': type('string').describe(
    'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
  ),
  'targetPage?': type('string').describe(
    'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
  ),
  'triggerFulfillment?': GoogleCloudDialogflowCxV3beta1FulfillmentSchema.describe(
    'The fulfillment to call when the condition is satisfied. At least one of `trigger_fulfillment` and `target` must be specified. When both are defined, `trigger_fulfillment` is executed first.',
  ),
}).describe(
  'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
)

export type GoogleCloudDialogflowCxV3beta1TransitionRoute =
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteSchema.infer

export const GoogleCloudDialogflowCxV3beta1PageSchema = type({
  'displayName?': type('string').describe(
    'Required. The human-readable name of the page, unique within the flow.',
  ),
  'entryFulfillment?': GoogleCloudDialogflowCxV3beta1FulfillmentSchema.describe(
    'The fulfillment to call when the session is entering the page.',
  ),
  'eventHandlers?': type(GoogleCloudDialogflowCxV3beta1EventHandlerSchema)
    .array()
    .describe(
      'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
    ),
  'form?': GoogleCloudDialogflowCxV3beta1FormSchema.describe(
    'The form associated with the page, used for collecting parameters relevant to the page.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
  ),
  'transitionRouteGroups?': type('string[]').describe(
    "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
  ),
  'transitionRoutes?': type(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema)
    .array()
    .describe(
      'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
    ),
}).describe(
  'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
)

export type GoogleCloudDialogflowCxV3beta1Page =
  typeof GoogleCloudDialogflowCxV3beta1PageSchema.infer

export const GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema = type({
  'description?': type('string').describe(
    'A description of the diff, showing the actual output vs expected output.',
  ),
  'type?': type(
    "'DIFF_TYPE_UNSPECIFIED' | 'INTENT' | 'PAGE' | 'PARAMETERS' | 'UTTERANCE'",
  ).describe('The type of diff.'),
}).describe('The description of differences between original and replayed agent output.')

export type GoogleCloudDialogflowCxV3beta1TestRunDifference =
  typeof GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema.infer

export const GoogleCloudDialogflowCxV3beta1IntentParameterSchema = type({
  'entityType?': type('string').describe(
    'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
  ),
  'id?': type('string').describe(
    'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
  ),
  'isList?': type('boolean').describe(
    'Indicates whether the parameter represents a list of values.',
  ),
  'redact?': type('boolean').describe(
    'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
  ),
}).describe('Represents an intent parameter.')

export type GoogleCloudDialogflowCxV3beta1IntentParameter =
  typeof GoogleCloudDialogflowCxV3beta1IntentParameterSchema.infer

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema = type({
  'parameterId?': type('string').describe(
    'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
  ),
  'text?': type('string').describe('Required. The text for this part.'),
}).describe('Represents a part of a training phrase.')

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePart =
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema.infer

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema = type({
  'id?': type('string').describe('Output only. The unique identifier of the training phrase.'),
  'parts?': type(GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema)
    .array()
    .describe(
      'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
    ),
  'repeatCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicates how many times this example was added to the intent.',
  ),
}).describe(
  'Represents an example that the agent is trained on to identify the intent. Next ID: 15',
)

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrase =
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema.infer

export const GoogleCloudDialogflowCxV3beta1IntentSchema = type({
  'description?': type('string').describe(
    'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the intent, unique within the agent.',
  ),
  'isFallback?': type('boolean').describe(
    'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys-contextual" means the intent is a contextual intent.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
  ),
  'parameters?': type(GoogleCloudDialogflowCxV3beta1IntentParameterSchema)
    .array()
    .describe('The collection of parameters associated with the intent.'),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
  ),
  'trainingPhrases?': type(GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema)
    .array()
    .describe('The collection of training phrases the agent is trained on to identify the intent.'),
}).describe(
  "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent.",
)

export type GoogleCloudDialogflowCxV3beta1Intent =
  typeof GoogleCloudDialogflowCxV3beta1IntentSchema.infer

export const GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema = type({
  'currentPage?': GoogleCloudDialogflowCxV3beta1PageSchema.describe(
    'The Page on which the utterance was spoken. Only name and displayName will be set.',
  ),
  'diagnosticInfo?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
  ),
  'differences?': type(GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema)
    .array()
    .describe(
      'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
    ),
  'sessionParameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('The session parameters available to the bot at this point.'),
  'status?': GoogleRpcStatusSchema.describe(
    'Response error from the agent in the test result. If set, other output is empty.',
  ),
  'textResponses?': type(GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema)
    .array()
    .describe('The text responses from the agent for the turn.'),
  'triggeredIntent?': GoogleCloudDialogflowCxV3beta1IntentSchema.describe(
    'The Intent that triggered the response. Only name and displayName will be set.',
  ),
}).describe('The output from the virtual agent.')

export type GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutput =
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema.infer

export const GoogleCloudDialogflowCxV3beta1ConversationTurnSchema = type({
  'userInput?':
    GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema.describe('The user input.'),
  'virtualAgentOutput?':
    GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema.describe(
      'The virtual agent output.',
    ),
}).describe(
  'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
)

export type GoogleCloudDialogflowCxV3beta1ConversationTurn =
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnSchema.infer

export const GoogleCloudDialogflowCxV3beta1TestCaseResultSchema = type({
  'conversationTurns?': type(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema)
    .array()
    .describe('The conversation turns uttered during the test case replay in chronological order.'),
  'environment?': type('string').describe(
    'Environment where the test was run. If not set, it indicates the draft environment.',
  ),
  'name?': type('string').describe(
    'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
  ),
  'testResult?': type("'TEST_RESULT_UNSPECIFIED' | 'PASSED' | 'FAILED'").describe(
    'Whether the test case passed in the agent environment.',
  ),
  'testTime?': type('string').describe('The time that the test was run.'),
}).describe('Represents a result from running a test case in an agent environment.')

export type GoogleCloudDialogflowCxV3beta1TestCaseResult =
  typeof GoogleCloudDialogflowCxV3beta1TestCaseResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema = type({
  'results?': type(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema)
    .array()
    .describe('The test case results. The detailed conversation turns are empty in this response.'),
}).describe('The response message for TestCases.BatchRunTestCases.')

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponse =
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema = type({
  'covered?': type('boolean').describe(
    "Whether or not the intent is covered by at least one of the agent's test cases.",
  ),
  'intent?': type('string').describe('The intent full resource name'),
}).describe("The agent's intent.")

export type GoogleCloudDialogflowCxV3beta1IntentCoverageIntent =
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema.infer

export const GoogleCloudDialogflowCxV3beta1IntentCoverageSchema = type({
  'coverageScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The percent of intents in the agent that are covered.'),
  'intents?': type(GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema)
    .array()
    .describe('The list of Intents present in the agent'),
}).describe(
  "Intent coverage represents the percentage of all possible intents in the agent that are triggered in any of a parent's test cases.",
)

export type GoogleCloudDialogflowCxV3beta1IntentCoverage =
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageSchema.infer

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema = type({
  'displayName?': type('string').describe(
    'Required. The human-readable name of the transition route group, unique within the flow. The display name can be no longer than 30 characters.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the transition route group. TransitionRouteGroups.CreateTransitionRouteGroup populates the name automatically. Format: `projects//locations//agents//flows//transitionRouteGroups/`.',
  ),
  'transitionRoutes?': type(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema)
    .array()
    .describe('Transition routes associated with the TransitionRouteGroup.'),
}).describe(
  'An TransitionRouteGroup represents a group of `TransitionRoutes` to be used by a Page.',
)

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroup =
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema.infer

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema =
  type({
    'covered?': type('boolean').describe(
      "Whether or not the transition route is covered by at least one of the agent's test cases.",
    ),
    'transitionRoute?': GoogleCloudDialogflowCxV3beta1TransitionRouteSchema.describe(
      'Intent route or condition route.',
    ),
  }).describe('A transition coverage in a transition route group.')

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransition =
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema.infer

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema = type({
  'coverageScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The percent of transition routes in the transition route group that are covered.'),
  'routeGroup?': GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema.describe(
    'Transition route group metadata. Only name and displayName will be set.',
  ),
  'transitions?': type(
    GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema,
  )
    .array()
    .describe('The list of transition routes and coverage in the transition route group.'),
}).describe('Coverage result message for one transition route group.')

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverage =
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema.infer

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema = type({
  'coverageScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The percent of transition routes in all the transition route groups that are covered.',
    ),
  'coverages?': type(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema)
    .array()
    .describe('Transition route group coverages.'),
}).describe(
  "Transition route group coverage represents the percentage of all possible transition routes present within any of a parent's test cases. The results are grouped by the transition route group.",
)

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverage =
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema.infer

export const GoogleCloudDialogflowCxV3beta1NluSettingsSchema = type({
  'classificationThreshold?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'To filter out false positive results and still get variety in matched natural language inputs for your agent, you can tune the machine learning classification threshold. If the returned score value is less than the threshold value, then a no-match event will be triggered. The score values range from 0.0 (completely uncertain) to 1.0 (completely certain). If set to 0.0, the default of 0.3 is used.',
    ),
  'modelTrainingMode?': type(
    "'MODEL_TRAINING_MODE_UNSPECIFIED' | 'MODEL_TRAINING_MODE_AUTOMATIC' | 'MODEL_TRAINING_MODE_MANUAL'",
  ).describe('Indicates NLU model training mode.'),
  'modelType?': type(
    "'MODEL_TYPE_UNSPECIFIED' | 'MODEL_TYPE_STANDARD' | 'MODEL_TYPE_ADVANCED'",
  ).describe('Indicates the type of NLU model.'),
}).describe('Settings related to NLU.')

export type GoogleCloudDialogflowCxV3beta1NluSettings =
  typeof GoogleCloudDialogflowCxV3beta1NluSettingsSchema.infer

export const GoogleCloudDialogflowCxV3beta1FlowSchema = type({
  'description?': type('string').describe(
    'The description of the flow. The maximum length is 500 characters. If exceeded, the request is rejected.',
  ),
  'displayName?': type('string').describe('Required. The human-readable name of the flow.'),
  'eventHandlers?': type(GoogleCloudDialogflowCxV3beta1EventHandlerSchema)
    .array()
    .describe(
      "A flow's event handlers serve two purposes: * They are responsible for handling events (e.g. no match, webhook errors) in the flow. * They are inherited by every page's event handlers, which can be used to handle common events regardless of the current page. Event handlers defined in the page have higher priority than those defined in the flow. Unlike transition_routes, these handlers are evaluated on a first-match basis. The first one that matches the event get executed, with the rest being ignored.",
    ),
  'name?': type('string').describe(
    'The unique identifier of the flow. Format: `projects//locations//agents//flows/`.',
  ),
  'nluSettings?': GoogleCloudDialogflowCxV3beta1NluSettingsSchema.describe(
    'NLU related settings of the flow.',
  ),
  'transitionRouteGroups?': type('string[]').describe(
    "A flow's transition route group serve two purposes: * They are responsible for matching the user's first utterances in the flow. * They are inherited by every page's transition route groups. Transition route groups defined in the page have higher priority than those defined in the flow. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
  ),
  'transitionRoutes?': type(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema)
    .array()
    .describe(
      'A flow\'s transition routes serve two purposes: * They are responsible for matching the user\'s first utterances in the flow. * They are inherited by every page\'s transition routes and can support use cases such as the user saying "help" or "can I talk to a human?", which can be handled in a common way regardless of the current page. Transition routes defined in the page have higher priority than those defined in the flow. TransitionRoutes are evalauted in the following order: * TransitionRoutes with intent specified. * TransitionRoutes with only condition specified. TransitionRoutes with intent specified are inherited by pages in the flow.',
    ),
}).describe(
  'Flows represents the conversation flows when you build your chatbot agent. A flow consists of many pages connected by the transition routes. Conversations always start with the built-in Start Flow (with an all-0 ID). Transition routes can direct the conversation session from the current flow (parent flow) to another flow (sub flow). When the sub flow is finished, Dialogflow will bring the session back to the parent flow, where the sub flow is started. Usually, when a transition route is followed by a matched intent, the intent will be "consumed". This means the intent won\'t activate more transition routes. However, when the followed transition route moves the conversation session into a different flow, the matched intent can be carried over and to be consumed in the target flow.',
)

export type GoogleCloudDialogflowCxV3beta1Flow =
  typeof GoogleCloudDialogflowCxV3beta1FlowSchema.infer

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema = type({
  'flow?': GoogleCloudDialogflowCxV3beta1FlowSchema.describe(
    'Indicates a transition to a Flow. Only some fields such as name and displayname will be set.',
  ),
  'page?': GoogleCloudDialogflowCxV3beta1PageSchema.describe(
    'Indicates a transition to a Page. Only some fields such as name and displayname will be set.',
  ),
}).describe('The source or target of a transition.')

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNode =
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema.infer

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema = type({
  'covered?': type('boolean').describe(
    "Whether or not the transition is covered by at least one of the agent's test cases.",
  ),
  'eventHandler?': GoogleCloudDialogflowCxV3beta1EventHandlerSchema.describe('Event handler.'),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of a transition in the transition list. Starting from 0.',
  ),
  'source?': GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema.describe(
    'The start node of a transition.',
  ),
  'target?': GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema.describe(
    'The end node of a transition.',
  ),
  'transitionRoute?': GoogleCloudDialogflowCxV3beta1TransitionRouteSchema.describe(
    'Intent route or condition route.',
  ),
}).describe('A transition in a page.')

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransition =
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema.infer

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema = type({
  'coverageScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The percent of transitions in the agent that are covered.'),
  'transitions?': type(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema)
    .array()
    .describe('The list of Transitions present in the agent.'),
}).describe(
  "Transition coverage represents the percentage of all possible page transitions (page-level transition routes and event handlers, excluding transition route groups) present within any of a parent's test cases.",
)

export type GoogleCloudDialogflowCxV3beta1TransitionCoverage =
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema.infer

export const GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema = type({
  'agent?': type('string').describe(
    'The agent to calculate coverage for. Format: `projects//locations//agents/`.',
  ),
  'intentCoverage?':
    GoogleCloudDialogflowCxV3beta1IntentCoverageSchema.describe('Intent coverage.'),
  'routeGroupCoverage?': GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema.describe(
    'Transition route group coverage.',
  ),
  'transitionCoverage?': GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema.describe(
    'Transition (excluding transition route groups) coverage.',
  ),
}).describe('The response message for TestCases.CalculateCoverage.')

export type GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse =
  typeof GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ChangelogSchema = type({
  'action?': type('string').describe('The action of the change.'),
  'createTime?': type('string').describe('The timestamp of the change.'),
  'displayName?': type('string').describe('The affected resource display name of the change.'),
  'name?': type('string').describe(
    'The unique identifier of the changelog. Format: `projects//locations//agents//changelogs/`.',
  ),
  'resource?': type('string').describe('The affected resource name of the change.'),
  'type?': type('string').describe('The affected resource type.'),
  'userEmail?': type('string').describe('Email address of the authenticated user.'),
}).describe('Changelogs represents a change made to a given agent.')

export type GoogleCloudDialogflowCxV3beta1Changelog =
  typeof GoogleCloudDialogflowCxV3beta1ChangelogSchema.infer

export const GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema = type({
  'languageCode?': type('string').describe(
    "The language to compare the flow versions for. If not specified, the agent's default language is used. [Many languages](https://cloud.google.com/dialogflow/docs/reference/language) are supported. Note: languages must be enabled in the agent before they can be used.",
  ),
  'targetVersion?': type('string').describe(
    'Required. Name of the target flow version to compare with the base version. Use version ID `0` to indicate the draft version of the specified flow. Format: `projects//locations//agents//flows//versions/`.',
  ),
}).describe('The request message for Versions.CompareVersions.')

export type GoogleCloudDialogflowCxV3beta1CompareVersionsRequest =
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema = type({
  'baseVersionContentJson?': type('string').describe(
    'JSON representation of the base version content.',
  ),
  'compareTime?': type('string').describe('The timestamp when the two version compares.'),
  'targetVersionContentJson?': type('string').describe(
    'JSON representation of the target version content.',
  ),
}).describe('The response message for Versions.CompareVersions.')

export type GoogleCloudDialogflowCxV3beta1CompareVersionsResponse =
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema = type({
  'name?': type('string').describe(
    'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
  ),
  'result?': type("'AGGREGATED_TEST_RESULT_UNSPECIFIED' | 'PASSED' | 'FAILED'").describe(
    'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
  ),
  'runTime?': type('string').describe('Time when the continuous testing run starts.'),
  'testCaseResults?': type('string[]').describe(
    'A list of individual test case results names in this continuous test run.',
  ),
}).describe('Represents a result from running a test case in an agent environment.')

export type GoogleCloudDialogflowCxV3beta1ContinuousTestResult =
  typeof GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1TurnSignalsSchema = type({
  'agentEscalated?': type('boolean').describe(
    'Whether agent responded with LiveAgentHandoff fulfillment.',
  ),
  'dtmfUsed?': type('boolean').describe('Whether user was using DTMF input.'),
  'failureReasons?': type("'FAILURE_REASON_UNSPECIFIED' | 'FAILED_INTENT' | 'FAILED_WEBHOOK'")
    .array()
    .describe('Failure reasons of the turn.'),
  'noMatch?': type('boolean').describe('Whether NLU predicted NO_MATCH.'),
  'noUserInput?': type('boolean').describe('Whether user provided no input.'),
  'reachedEndPage?': type('boolean').describe('Whether turn resulted in End Session page.'),
  'userEscalated?': type('boolean').describe(
    'Whether user was specifically asking for a live agent.',
  ),
  'webhookStatuses?': type('string[]').describe(
    'Human-readable statuses of the webhooks triggered during this turn.',
  ),
}).describe('Collection of all signals that were extracted for a single turn of the conversation.')

export type GoogleCloudDialogflowCxV3beta1TurnSignals =
  typeof GoogleCloudDialogflowCxV3beta1TurnSignalsSchema.infer

export const GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema = type({
  'turnSignals?': GoogleCloudDialogflowCxV3beta1TurnSignalsSchema.describe(
    'Required. Turn signals for the current turn.',
  ),
}).describe(
  'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
)

export type GoogleCloudDialogflowCxV3beta1ConversationSignals =
  typeof GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema.infer

export const GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema = type({
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE'").describe(
    'Required. Output only. The current state of this operation.',
  ),
}).describe('Metadata in google::longrunning::Operation for Knowledge operations.')

export type GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadata =
  typeof GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema = type({
  'genericMetadata?':
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.describe(
      'The generic information of the operation.',
    ),
}).describe('Metadata for CreateDocument operation.')

export type GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadata =
  typeof GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema = type({
  'version?': type('string').describe(
    'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
  ),
}).describe('Metadata associated with the long running operation for Versions.CreateVersion.')

export type GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadata =
  typeof GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema = type({
  'genericMetadata?':
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.describe(
      'The generic information of the operation.',
    ),
}).describe('Metadata for DeleteDocument operation.')

export type GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadata =
  typeof GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema = type({
  'testErrors?': type(GoogleCloudDialogflowCxV3beta1TestErrorSchema)
    .array()
    .describe('Errors of running deployment tests.'),
}).describe('Metadata returned for the Environments.DeployFlow long running operation.')

export type GoogleCloudDialogflowCxV3beta1DeployFlowMetadata =
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema = type({
  'flowVersion?': type('string').describe(
    'Required. The flow version to deploy. Format: `projects//locations//agents// flows//versions/`.',
  ),
}).describe('The request message for Environments.DeployFlow.')

export type GoogleCloudDialogflowCxV3beta1DeployFlowRequest =
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema = type({
  'enableContinuousRun?': type('boolean').describe(
    'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
  ),
  'enablePredeploymentRun?': type('boolean').describe(
    'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
  ),
  'testCases?': type('string[]').describe(
    'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
  ),
}).describe('The configuration for continuous tests.')

export type GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfig =
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema.infer

export const GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema = type({
  'version?': type('string').describe(
    'Required. Format: projects//locations//agents//flows//versions/.',
  ),
}).describe('Configuration for the version.')

export type GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfig =
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema = type({
  'allowedCaCerts?': type('string[]').describe(
    'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
  ),
  'password?': type('string').describe('The password for HTTP Basic authentication.'),
  'requestHeaders?': type({ '[string]': 'string' }).describe(
    'The HTTP request headers to send together with webhook requests.',
  ),
  'uri?': type('string').describe(
    'Required. The webhook URI for receiving POST requests. It must use https protocol.',
  ),
  'username?': type('string').describe('The user name for HTTP Basic authentication.'),
}).describe('Represents configuration for a generic web service.')

export type GoogleCloudDialogflowCxV3beta1WebhookGenericWebService =
  typeof GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema = type({
  'genericWebService?': GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema.describe(
    'Generic Service configuration of this webhook.',
  ),
  'service?': type('string').describe(
    'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
  ),
}).describe(
  'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
)

export type GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfig =
  typeof GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookSchema = type({
  'disabled?': type('boolean').describe('Indicates whether the webhook is disabled.'),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the webhook, unique within the agent.',
  ),
  'genericWebService?': GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema.describe(
    'Configuration for a generic web service.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
  ),
  'serviceDirectory?': GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema.describe(
    'Configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
  ),
  'timeout?': type('string').describe(
    "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
  ),
}).describe(
  "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
)

export type GoogleCloudDialogflowCxV3beta1Webhook =
  typeof GoogleCloudDialogflowCxV3beta1WebhookSchema.infer

export const GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema = type({
  'webhookOverrides?': type(GoogleCloudDialogflowCxV3beta1WebhookSchema)
    .array()
    .describe(
      'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
    ),
}).describe('Configuration for webhooks.')

export type GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfig =
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema.infer

export const GoogleCloudDialogflowCxV3beta1EnvironmentSchema = type({
  'description?': type('string').describe(
    'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
  ),
  'name?': type('string').describe(
    'The name of the environment. Format: `projects//locations//agents//environments/`.',
  ),
  'testCasesConfig?': GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema.describe(
    'The test cases config for continuous tests of this environment.',
  ),
  'updateTime?': type('string').describe('Output only. Update time of this environment.'),
  'versionConfigs?': type(GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema)
    .array()
    .describe(
      'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
    ),
  'webhookConfig?': GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema.describe(
    'The webhook configuration for this environment.',
  ),
}).describe(
  'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
)

export type GoogleCloudDialogflowCxV3beta1Environment =
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentSchema.infer

export const GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema = type({
  'deployment?': type('string').describe(
    'The name of the flow version deployment. Format: `projects//locations//agents// environments//deployments/`.',
  ),
  'environment?': GoogleCloudDialogflowCxV3beta1EnvironmentSchema.describe(
    'The updated environment where the flow is deployed.',
  ),
}).describe('The response message for Environments.DeployFlow.')

export type GoogleCloudDialogflowCxV3beta1DeployFlowResponse =
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1DeploymentResultSchema = type({
  'deploymentTestResults?': type('string[]').describe(
    'Results of test cases running before the deployment. Format: `projects//locations//agents//testCases//results/`.',
  ),
  'experiment?': type('string').describe(
    'The name of the experiment triggered by this deployment. Format: projects//locations//agents//environments//experiments/.',
  ),
}).describe('Result of the deployment.')

export type GoogleCloudDialogflowCxV3beta1DeploymentResult =
  typeof GoogleCloudDialogflowCxV3beta1DeploymentResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1DeploymentSchema = type({
  'endTime?': type('string').describe('End time of this deployment.'),
  'flowVersion?': type('string').describe(
    'The name of the flow version for this deployment. Format: projects//locations//agents//flows//versions/.',
  ),
  'name?': type('string').describe(
    'The name of the deployment. Format: projects//locations//agents//environments//deployments/.',
  ),
  'result?': GoogleCloudDialogflowCxV3beta1DeploymentResultSchema.describe(
    'Result of the deployment.',
  ),
  'startTime?': type('string').describe('Start time of this deployment.'),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED'").describe(
    'The current state of the deployment.',
  ),
}).describe(
  'Represents a deployment in an environment. A deployment happens when a flow version configured to be active in the environment. You can configure running pre-deployment steps, e.g. running validation test cases, experiment auto-rollout, etc.',
)

export type GoogleCloudDialogflowCxV3beta1Deployment =
  typeof GoogleCloudDialogflowCxV3beta1DeploymentSchema.infer

export const GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema = type({
  'audioEncoding?': type(
    "'OUTPUT_AUDIO_ENCODING_UNSPECIFIED' | 'OUTPUT_AUDIO_ENCODING_LINEAR_16' | 'OUTPUT_AUDIO_ENCODING_MP3' | 'OUTPUT_AUDIO_ENCODING_MP3_64_KBPS' | 'OUTPUT_AUDIO_ENCODING_OGG_OPUS' | 'OUTPUT_AUDIO_ENCODING_MULAW'",
  ).describe('Required. Audio encoding of the synthesized audio content.'),
  'sampleRateHertz?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Optional. The synthesis sample rate (in hertz) for this audio. If not provided, then the synthesizer will use the default sample rate based on the audio encoding. If this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality).",
  ),
  'synthesizeSpeechConfig?': GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema.describe(
    'Optional. Configuration of how speech should be synthesized.',
  ),
}).describe('Instructs the speech synthesizer how to generate the output audio content.')

export type GoogleCloudDialogflowCxV3beta1OutputAudioConfig =
  typeof GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.infer

export const GoogleTypeLatLngSchema = type({
  'latitude?': type('number').describe(
    'The latitude in degrees. It must be in the range [-90.0, +90.0].',
  ),
  'longitude?': type('number').describe(
    'The longitude in degrees. It must be in the range [-180.0, +180.0].',
  ),
}).describe(
  'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
)

export type GoogleTypeLatLng = typeof GoogleTypeLatLngSchema.infer

export const GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema = type({
  'synonyms?': type('string[]').describe(
    'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
  ),
  'value?': type('string').describe(
    'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A canonical value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
  ),
}).describe('An **entity entry** for an associated entity type.')

export type GoogleCloudDialogflowCxV3beta1EntityTypeEntity =
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema.infer

export const GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema = type({
  'entities?': type(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema)
    .array()
    .describe(
      'Required. The collection of entities to override or supplement the custom entity type.',
    ),
  'entityOverrideMode?': type(
    "'ENTITY_OVERRIDE_MODE_UNSPECIFIED' | 'ENTITY_OVERRIDE_MODE_OVERRIDE' | 'ENTITY_OVERRIDE_MODE_SUPPLEMENT'",
  ).describe(
    'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
  ),
  'name?': type('string').describe(
    "Required. The unique identifier of the session entity type. Format: `projects//locations//agents//sessions//entityTypes/` or `projects//locations//agents//environments//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment.",
  ),
}).describe(
  'Session entity types are referred to as **User** entity types and are entities that are built for an individual user such as favorites, preferences, playlists, and so on. You can redefine a session entity type at the session level to extend or replace a custom entity type at the user session level (we refer to the entity types defined at the agent level as "custom entity types"). Note: session entity types apply to all queries, regardless of the language. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
)

export type GoogleCloudDialogflowCxV3beta1SessionEntityType =
  typeof GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema.infer

export const GoogleCloudDialogflowCxV3beta1QueryParametersSchema = type({
  'analyzeQueryTextSentiment?': type('boolean').describe(
    'Configures whether sentiment analysis should be performed. If not provided, sentiment analysis is not performed.',
  ),
  'channel?': type('string').describe(
    'The channel which this query is for. If specified, only the ResponseMessage associated with the channel will be returned. If no ResponseMessage is associated with the channel, it falls back to the ResponseMessage with unspecified channel. If unspecified, the ResponseMessage with unspecified channel will be returned.',
  ),
  'currentPage?': type('string').describe(
    'The unique identifier of the page to override the current page in the session. Format: `projects//locations//agents//flows//pages/`. If `current_page` is specified, the previous state of the session will be ignored by Dialogflow, including the previous page and the previous session parameters. In most cases, current_page and parameters should be configured together to direct a session to a specific state.',
  ),
  'disableWebhook?': type('boolean').describe('Whether to disable webhook calls for this request.'),
  'flowVersions?': type('string[]').describe(
    'A list of flow versions to override for the request. Format: `projects//locations//agents//flows//versions/`. If version 1 of flow X is included in this list, the traffic of flow X will go through version 1 regardless of the version configuration in the environment. Each flow can have at most one version specified in this list.',
  ),
  'geoLocation?': GoogleTypeLatLngSchema.describe('The geo location of this conversational query.'),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "Additional parameters to be put into session parameters. To remove a parameter from the session, clients should explicitly set the parameter value to null. You can reference the session parameters in the agent with the following format: $session.params.parameter-id. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
  ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'This field can be used to pass custom data into the webhook associated with the agent. Arbitrary JSON objects are supported. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: ``` { "telephony": { "caller_id": "+18558363987" } } ```',
  ),
  'sessionEntityTypes?': type(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema)
    .array()
    .describe(
      'Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session of this query.',
    ),
  'timeZone?': type('string').describe(
    'The time zone of this conversational query from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris. If not provided, the time zone specified in the agent is used.',
  ),
  'webhookHeaders?': type({ '[string]': 'string' }).describe(
    'This field can be used to pass HTTP headers for a webhook call. These headers will be sent to webhook along with the headers that have been configured through Dialogflow web console. The headers defined within this field will overwrite the headers configured through Dialogflow console if there is a conflict. Header names are case-insensitive. Google\'s specified headers are not allowed. Including: "Host", "Content-Length", "Connection", "From", "User-Agent", "Accept-Encoding", "If-Modified-Since", "If-None-Match", "X-Forwarded-For", etc.',
  ),
}).describe('Represents the parameters of a conversational query.')

export type GoogleCloudDialogflowCxV3beta1QueryParameters =
  typeof GoogleCloudDialogflowCxV3beta1QueryParametersSchema.infer

export const GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema = type({
  'outputAudioConfig?': GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.describe(
    'Instructs the speech synthesizer how to generate the output audio.',
  ),
  'queryInput?': GoogleCloudDialogflowCxV3beta1QueryInputSchema.describe(
    'Required. The input specification.',
  ),
  'queryParams?': GoogleCloudDialogflowCxV3beta1QueryParametersSchema.describe(
    'The parameters of this query.',
  ),
}).describe("The request to detect user's intent.")

export type GoogleCloudDialogflowCxV3beta1DetectIntentRequest =
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1MatchSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The confidence of this match. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation.',
    ),
  'event?': type('string').describe(
    'The event that matched the query. Filled for `EVENT`, `NO_MATCH` and `NO_INPUT` match types.',
  ),
  'intent?': GoogleCloudDialogflowCxV3beta1IntentSchema.describe(
    'The Intent that matched the query. Some, not all fields are filled in this message, including but not limited to: `name` and `display_name`. Only filled for `INTENT` match type.',
  ),
  'matchType?': type(
    "'MATCH_TYPE_UNSPECIFIED' | 'INTENT' | 'DIRECT_INTENT' | 'PARAMETER_FILLING' | 'NO_MATCH' | 'NO_INPUT' | 'EVENT'",
  ).describe('Type of this Match.'),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "The collection of parameters extracted from the query. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
  ),
  'resolvedInput?': type('string').describe(
    'Final text input which was matched during MatchIntent. This value can be different from original input sent in request because of spelling correction or other processing.',
  ),
}).describe('Represents one match result of MatchIntent.')

export type GoogleCloudDialogflowCxV3beta1Match =
  typeof GoogleCloudDialogflowCxV3beta1MatchSchema.infer

export const GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema = type({
  'magnitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).'),
}).describe(
  "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral.",
)

export type GoogleCloudDialogflowCxV3beta1SentimentAnalysisResult =
  typeof GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1QueryResultSchema = type({
  'currentPage?': GoogleCloudDialogflowCxV3beta1PageSchema.describe(
    'The current Page. Some, not all fields are filled in this message, including but not limited to `name` and `display_name`.',
  ),
  'diagnosticInfo?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'The free-form diagnostic info. For example, this field could contain webhook call latency. The fields of this data can change without notice, so you should not write code that depends on its structure. One of the fields is called "Alternative Matched Intents", which may aid with debugging. The following describes these intent results: - The list is empty if no intent was matched to end-user input. - Only intents that are referenced in the currently active flow are included. - The matched intent is included. - Other intents that could have matched end-user input, but did not match because they are referenced by intent routes that are out of [scope](https://cloud.google.com/dialogflow/cx/docs/concept/handler#scope), are included. - Other intents referenced by intent routes in scope that matched end-user input, but had a lower confidence score.',
  ),
  'dtmf?': GoogleCloudDialogflowCxV3beta1DtmfInputSchema.describe(
    'If a DTMF was provided as input, this field will contain a copy of the DtmfInput.',
  ),
  'intent?': GoogleCloudDialogflowCxV3beta1IntentSchema.describe(
    'The Intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name` and `display_name`. This field is deprecated, please use QueryResult.match instead.',
  ),
  'intentDetectionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. This field is deprecated, please use QueryResult.match instead.',
    ),
  'languageCode?': type('string').describe(
    'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes.',
  ),
  'match?': GoogleCloudDialogflowCxV3beta1MatchSchema.describe(
    'Intent match result, could be an intent or an event.',
  ),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "The collected session parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
  ),
  'responseMessages?': type(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema)
    .array()
    .describe(
      'The list of rich messages returned to the client. Responses vary from simple text messages to more sophisticated, structured payloads used to drive complex logic.',
    ),
  'sentimentAnalysisResult?': GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema.describe(
    'The sentiment analyss result, which depends on `analyze_query_text_sentiment`, specified in the request.',
  ),
  'text?': type('string').describe(
    'If natural language text was provided as input, this field will contain a copy of the text.',
  ),
  'transcript?': type('string').describe(
    'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
  ),
  'triggerEvent?': type('string').describe(
    'If an event was provided as input, this field will contain the name of the event.',
  ),
  'triggerIntent?': type('string').describe(
    'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
  ),
  'webhookPayloads?': type(
    type({ '[string]': type('unknown').describe('Properties of the object.') }),
  )
    .array()
    .describe(
      "The list of webhook payload in WebhookResponse.payload, in the order of call sequence. If some webhook call fails or doesn't return any payload, an empty `Struct` would be used instead.",
    ),
  'webhookStatuses?': type(GoogleRpcStatusSchema)
    .array()
    .describe('The list of webhook call status in the order of call sequence.'),
}).describe('Represents the result of a conversational query.')

export type GoogleCloudDialogflowCxV3beta1QueryResult =
  typeof GoogleCloudDialogflowCxV3beta1QueryResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema = type({
  'allowCancellation?': type('boolean').describe(
    'Indicates whether the partial response can be cancelled when a later response arrives. e.g. if the agent specified some music as partial response, it can be cancelled.',
  ),
  'outputAudio?': type('string').describe(
    'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
  ),
  'outputAudioConfig?': GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.describe(
    'The config used by the speech synthesizer to generate the output audio.',
  ),
  'queryResult?': GoogleCloudDialogflowCxV3beta1QueryResultSchema.describe(
    'The result of the conversational query.',
  ),
  'responseId?': type('string').describe(
    'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
  ),
  'responseType?': type("'RESPONSE_TYPE_UNSPECIFIED' | 'PARTIAL' | 'FINAL'").describe(
    'Response type.',
  ),
}).describe('The message returned from the DetectIntent method.')

export type GoogleCloudDialogflowCxV3beta1DetectIntentResponse =
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema = type({
  'value?': type('string').describe('Required. The word or phrase to be excluded.'),
}).describe('An excluded entity phrase that should not be matched.')

export type GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhrase =
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema.infer

export const GoogleCloudDialogflowCxV3beta1EntityTypeSchema = type({
  'autoExpansionMode?': type(
    "'AUTO_EXPANSION_MODE_UNSPECIFIED' | 'AUTO_EXPANSION_MODE_DEFAULT'",
  ).describe('Indicates whether the entity type can be automatically expanded.'),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the entity type, unique within the agent.',
  ),
  'enableFuzzyExtraction?': type('boolean').describe(
    'Enables fuzzy entity extraction during classification.',
  ),
  'entities?': type(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema)
    .array()
    .describe('The collection of entity entries associated with the entity type.'),
  'excludedPhrases?': type(GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema)
    .array()
    .describe(
      "Collection of exceptional words and phrases that shouldn't be matched. For example, if you have a size entity type with entry `giant`(an adjective), you might consider adding `giants`(a noun) as an exclusion. If the kind of entity type is `KIND_MAP`, then the phrases specified by entities and excluded phrases should be mutually exclusive.",
    ),
  'kind?': type("'KIND_UNSPECIFIED' | 'KIND_MAP' | 'KIND_LIST' | 'KIND_REGEXP'").describe(
    'Required. Indicates the kind of entity type.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType. Format: `projects//locations//agents//entityTypes/`.',
  ),
  'redact?': type('boolean').describe(
    'Indicates whether parameters of the entity type should be redacted in log. If redaction is enabled, page parameters and intent parameters referring to the entity type will be replaced by parameter name during logging.',
  ),
}).describe(
  'Entities are extracted from user input and represent parameters that are meaningful to your application. For example, a date range, a proper name such as a geographic location or landmark, and so on. Entities represent actionable data for your application. When you define an entity, you can also include synonyms that all map to that entity. For example, "soft drink", "soda", "pop", and so on. There are three types of entities: * **System** - entities that are defined by the Dialogflow API for common data types such as date, time, currency, and so on. A system entity is represented by the `EntityType` type. * **Custom** - entities that are defined by you that represent actionable data that is meaningful to your application. For example, you could define a `pizza.sauce` entity for red or white pizza sauce, a `pizza.cheese` entity for the different types of cheese on a pizza, a `pizza.topping` entity for different toppings, and so on. A custom entity is represented by the `EntityType` type. * **User** - entities that are built for an individual user such as favorites, preferences, playlists, and so on. A user entity is represented by the SessionEntityType type. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
)

export type GoogleCloudDialogflowCxV3beta1EntityType =
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeSchema.infer

export const GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema = type({
  'isControlGroup?': type('boolean').describe('Whether the variant is for the control group.'),
  'trafficAllocation?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Percentage of the traffic which should be routed to this version of flow. Traffic allocation for a single flow must sum up to 1.0.',
    ),
  'version?': type('string').describe(
    'The name of the flow version. Format: `projects//locations//agents//flows//versions/`.',
  ),
}).describe('A single flow version with specified traffic allocation.')

export type GoogleCloudDialogflowCxV3beta1VersionVariantsVariant =
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema.infer

export const GoogleCloudDialogflowCxV3beta1VersionVariantsSchema = type({
  'variants?': type(GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema)
    .array()
    .describe('A list of flow version variants.'),
}).describe('A list of flow version variants.')

export type GoogleCloudDialogflowCxV3beta1VersionVariants =
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema = type({
  'condition?': type('string').describe(
    'The condition defines which subset of sessions are selected for this experiment. If not specified, all sessions are eligible. E.g. "query_input.language_code=en" See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
  ),
  'versionVariants?': GoogleCloudDialogflowCxV3beta1VersionVariantsSchema.describe(
    'The flow versions as the variants of this experiment.',
  ),
}).describe('Definition of the experiment.')

export type GoogleCloudDialogflowCxV3beta1ExperimentDefinition =
  typeof GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema = type({
  'confidenceLevel?': type('number').describe(
    'The confidence level used to construct the interval, i.e. there is X% chance that the true value is within this interval.',
  ),
  'lowerBound?': type('number').describe('Lower bound of the interval.'),
  'ratio?': type('number').describe(
    "The percent change between an experiment metric's value and the value for its control.",
  ),
  'upperBound?': type('number').describe('Upper bound of the interval.'),
}).describe(
  'A confidence interval is a range of possible values for the experiment objective you are trying to measure.',
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceInterval =
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema = type({
  'confidenceInterval?':
    GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema.describe(
      'The probability that the treatment is better than all other treatments in the experiment',
    ),
  'count?': type('number').describe('Count value of a metric.'),
  'countType?': type(
    "'COUNT_TYPE_UNSPECIFIED' | 'TOTAL_NO_MATCH_COUNT' | 'TOTAL_TURN_COUNT' | 'AVERAGE_TURN_COUNT'",
  ).describe(
    'Count-based metric type. Only one of type or count_type is specified in each Metric.',
  ),
  'ratio?': type('number').describe('Ratio value of a metric.'),
  'type?': type(
    "'METRIC_UNSPECIFIED' | 'CONTAINED_SESSION_NO_CALLBACK_RATE' | 'LIVE_AGENT_HANDOFF_RATE' | 'CALLBACK_SESSION_RATE' | 'ABANDONED_SESSION_RATE' | 'SESSION_END_RATE'",
  ).describe(
    'Ratio-based metric type. Only one of type or count_type is specified in each Metric.',
  ),
}).describe('Metric and corresponding confidence intervals.')

export type GoogleCloudDialogflowCxV3beta1ExperimentResultMetric =
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema = type({
  'metrics?': type(GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema)
    .array()
    .describe('The metrics and corresponding confidence intervals in the inference result.'),
  'sessionCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of sessions that were allocated to this version.',
  ),
  'version?': type('string').describe(
    'The name of the flow Version. Format: `projects//locations//agents//flows//versions/`.',
  ),
}).describe('Version variant and associated metrics.')

export type GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetrics =
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExperimentResultSchema = type({
  'lastUpdateTime?': type('string').describe(
    "The last time the experiment's stats data was updated. Will have default value if stats have never been computed for this experiment.",
  ),
  'versionMetrics?': type(GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema)
    .array()
    .describe('Version variants and metrics.'),
}).describe(
  'The inference result which includes an objective metric to optimize and the confidence interval.',
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResult =
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema = type({
  'displayName?': type('string').describe('The name of the rollout step;'),
  'minDuration?': type('string').describe(
    'The minimum time that this step should last. Should be longer than 1 hour. If not set, the default minimum duration for each step will be 1 hour.',
  ),
  'trafficPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percentage of traffic allocated to the flow version of this rollout step. (0%, 100%].',
  ),
}).describe('A single rollout step with specified traffic allocation.')

export type GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStep =
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema.infer

export const GoogleCloudDialogflowCxV3beta1RolloutConfigSchema = type({
  'failureCondition?': type('string').describe(
    'The conditions that are used to evaluate the failure of a rollout step. If not specified, no rollout steps will fail. E.g. "containment_rate < 10% OR average_turn_count < 3". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
  ),
  'rolloutCondition?': type('string').describe(
    'The conditions that are used to evaluate the success of a rollout step. If not specified, all rollout steps will proceed to the next one unless failure conditions are met. E.g. "containment_rate > 60% AND callback_rate < 20%". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
  ),
  'rolloutSteps?': type(GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema)
    .array()
    .describe(
      'Steps to roll out a flow version. Steps should be sorted by percentage in ascending order.',
    ),
}).describe('The configuration for auto rollout.')

export type GoogleCloudDialogflowCxV3beta1RolloutConfig =
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigSchema.infer

export const GoogleCloudDialogflowCxV3beta1RolloutStateSchema = type({
  'startTime?': type('string').describe('Start time of the current step.'),
  'step?': type('string').describe('Display name of the current auto rollout step.'),
  'stepIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the current step in the auto rollout steps list.',
  ),
}).describe('State of the auto-rollout process.')

export type GoogleCloudDialogflowCxV3beta1RolloutState =
  typeof GoogleCloudDialogflowCxV3beta1RolloutStateSchema.infer

export const GoogleCloudDialogflowCxV3beta1VariantsHistorySchema = type({
  'updateTime?': type('string').describe('Update time of the variants.'),
  'versionVariants?': GoogleCloudDialogflowCxV3beta1VersionVariantsSchema.describe(
    'The flow versions as the variants.',
  ),
}).describe('The history of variants update.')

export type GoogleCloudDialogflowCxV3beta1VariantsHistory =
  typeof GoogleCloudDialogflowCxV3beta1VariantsHistorySchema.infer

export const GoogleCloudDialogflowCxV3beta1ExperimentSchema = type({
  'createTime?': type('string').describe('Creation time of this experiment.'),
  'definition?': GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema.describe(
    'The definition of the experiment.',
  ),
  'description?': type('string').describe('The human-readable description of the experiment.'),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the experiment (unique in an environment). Limit of 64 characters.',
  ),
  'endTime?': type('string').describe('End time of this experiment.'),
  'experimentLength?': type('string').describe(
    'Maximum number of days to run the experiment. If auto-rollout is not enabled, default value and maximum will be 30 days. If auto-rollout is enabled, default value and maximum will be 6 days.',
  ),
  'lastUpdateTime?': type('string').describe('Last update time of this experiment.'),
  'name?': type('string').describe(
    'The name of the experiment. Format: projects//locations//agents//environments//experiments/..',
  ),
  'result?': GoogleCloudDialogflowCxV3beta1ExperimentResultSchema.describe(
    'Inference result of the experiment.',
  ),
  'rolloutConfig?': GoogleCloudDialogflowCxV3beta1RolloutConfigSchema.describe(
    'The configuration for auto rollout. If set, there should be exactly two variants in the experiment (control variant being the default version of the flow), the traffic allocation for the non-control variant will gradually increase to 100% when conditions are met, and eventually replace the control variant to become the default version of the flow.',
  ),
  'rolloutFailureReason?': type('string').describe(
    'The reason why rollout has failed. Should only be set when state is ROLLOUT_FAILED.',
  ),
  'rolloutState?': GoogleCloudDialogflowCxV3beta1RolloutStateSchema.describe(
    'State of the auto rollout process.',
  ),
  'startTime?': type('string').describe('Start time of this experiment.'),
  'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'RUNNING' | 'DONE' | 'ROLLOUT_FAILED'").describe(
    'The current state of the experiment. Transition triggered by Experiments.StartExperiment: DRAFT->RUNNING. Transition triggered by Experiments.CancelExperiment: DRAFT->DONE or RUNNING->DONE.',
  ),
  'variantsHistory?': type(GoogleCloudDialogflowCxV3beta1VariantsHistorySchema)
    .array()
    .describe('The history of updates to the experiment variants.'),
}).describe('Represents an experiment in an environment.')

export type GoogleCloudDialogflowCxV3beta1Experiment =
  typeof GoogleCloudDialogflowCxV3beta1ExperimentSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema = type({
  'agentUri?': type('string').describe(
    "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the agent to. The format of this URI must be `gs:///`. If left unspecified, the serialized agent is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
  ),
  'dataFormat?': type("'DATA_FORMAT_UNSPECIFIED' | 'BLOB' | 'JSON_PACKAGE'").describe(
    'Optional. The data format of the exported agent. If not specified, `BLOB` is assumed.',
  ),
  'environment?': type('string').describe(
    'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
  ),
}).describe('The request message for Agents.ExportAgent.')

export type GoogleCloudDialogflowCxV3beta1ExportAgentRequest =
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema = type({
  'agentContent?': type('string').describe('Uncompressed raw byte content for agent.'),
  'agentUri?': type('string').describe(
    'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
  ),
}).describe('The response message for Agents.ExportAgent.')

export type GoogleCloudDialogflowCxV3beta1ExportAgentResponse =
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema = type({
  'flowUri?': type('string').describe(
    "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the flow to. The format of this URI must be `gs:///`. If left unspecified, the serialized flow is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
  ),
  'includeReferencedFlows?': type('boolean').describe(
    'Optional. Whether to export flows referenced by the specified flow.',
  ),
}).describe('The request message for Flows.ExportFlow.')

export type GoogleCloudDialogflowCxV3beta1ExportFlowRequest =
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema = type({
  'flowContent?': type('string').describe('Uncompressed raw byte content for flow.'),
  'flowUri?': type('string').describe(
    'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
  ),
}).describe('The response message for Flows.ExportFlow.')

export type GoogleCloudDialogflowCxV3beta1ExportFlowResponse =
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema = type({}).describe(
  'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
)

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadata =
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema = type({
  'dataFormat?': type("'DATA_FORMAT_UNSPECIFIED' | 'BLOB' | 'JSON'").describe(
    'The data format of the exported test cases. If not specified, `BLOB` is assumed.',
  ),
  'filter?': type('string').describe(
    'The filter expression used to filter exported test cases, see [API Filtering](https://aip.dev/160). The expression is case insensitive and supports the following syntax: name = [OR name = ] ... For example: * "name = t1 OR name = t2" matches the test case with the exact resource name "t1" or "t2".',
  ),
  'gcsUri?': type('string').describe(
    "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the test cases to. The format of this URI must be `gs:///`. If unspecified, the serialized test cases is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
  ),
}).describe('The request message for TestCases.ExportTestCases.')

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest =
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema = type({
  'content?': type('string').describe('Uncompressed raw byte content for test cases.'),
  'gcsUri?': type('string').describe(
    'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
  ),
}).describe('The response message for TestCases.ExportTestCases.')

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesResponse =
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema = type({
  'persistParameterChanges?': type('boolean').describe(
    'Persist session parameter changes from `query_params`.',
  ),
  'queryInput?': GoogleCloudDialogflowCxV3beta1QueryInputSchema.describe(
    'Required. The input specification.',
  ),
  'queryParams?': GoogleCloudDialogflowCxV3beta1QueryParametersSchema.describe(
    'The parameters of this query.',
  ),
}).describe('Request of MatchIntent.')

export type GoogleCloudDialogflowCxV3beta1MatchIntentRequest =
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema = type({
  'match?': GoogleCloudDialogflowCxV3beta1MatchSchema.describe(
    'The matched intent/event to fulfill.',
  ),
  'matchIntentRequest?': GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema.describe(
    'Must be same as the corresponding MatchIntent request, otherwise the behavior is undefined.',
  ),
  'outputAudioConfig?': GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.describe(
    'Instructs the speech synthesizer how to generate output audio.',
  ),
}).describe('Request of FulfillIntent')

export type GoogleCloudDialogflowCxV3beta1FulfillIntentRequest =
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema = type({
  'outputAudio?': type('string').describe(
    'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
  ),
  'outputAudioConfig?': GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema.describe(
    'The config used by the speech synthesizer to generate the output audio.',
  ),
  'queryResult?': GoogleCloudDialogflowCxV3beta1QueryResultSchema.describe(
    'The result of the conversational query.',
  ),
  'responseId?': type('string').describe(
    'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
  ),
}).describe('Response of FulfillIntent')

export type GoogleCloudDialogflowCxV3beta1FulfillIntentResponse =
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema = type({
  'genericMetadata?':
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.describe(
      'The generic information of the operation.',
    ),
}).describe('Metadata for ImportDocuments operation.')

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadata =
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema = type({
  'warnings?': type(GoogleRpcStatusSchema)
    .array()
    .describe('Includes details about skipped documents or any other warnings.'),
}).describe('Response message for Documents.ImportDocuments.')

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema = type({
  'flowContent?': type('string').describe('Uncompressed raw byte content for flow.'),
  'flowUri?': type('string').describe(
    "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import flow from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
  ),
  'importOption?': type("'IMPORT_OPTION_UNSPECIFIED' | 'KEEP' | 'FALLBACK'").describe(
    'Flow import mode. If not specified, `KEEP` is assumed.',
  ),
}).describe('The request message for Flows.ImportFlow.')

export type GoogleCloudDialogflowCxV3beta1ImportFlowRequest =
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema = type({
  'flow?': type('string').describe(
    'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
  ),
}).describe('The response message for Flows.ImportFlow.')

export type GoogleCloudDialogflowCxV3beta1ImportFlowResponse =
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1TestConfigSchema = type({
  'flow?': type('string').describe(
    'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
  ),
  'page?': type('string').describe(
    'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
  ),
  'trackingParameters?': type('string[]').describe(
    'Session parameters to be compared when calculating differences.',
  ),
}).describe('Represents configurations for a test case.')

export type GoogleCloudDialogflowCxV3beta1TestConfig =
  typeof GoogleCloudDialogflowCxV3beta1TestConfigSchema.infer

export const GoogleCloudDialogflowCxV3beta1TestCaseSchema = type({
  'creationTime?': type('string').describe('Output only. When the test was created.'),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
  ),
  'lastTestResult?':
    GoogleCloudDialogflowCxV3beta1TestCaseResultSchema.describe('The latest test result.'),
  'name?': type('string').describe(
    'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
  ),
  'notes?': type('string').describe(
    'Additional freeform notes about the test case. Limit of 400 characters.',
  ),
  'tags?': type('string[]').describe(
    'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
  ),
  'testCaseConversationTurns?': type(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema)
    .array()
    .describe(
      'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
    ),
  'testConfig?': GoogleCloudDialogflowCxV3beta1TestConfigSchema.describe(
    'Config for the test case.',
  ),
}).describe('Represents a test case.')

export type GoogleCloudDialogflowCxV3beta1TestCase =
  typeof GoogleCloudDialogflowCxV3beta1TestCaseSchema.infer

export const GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema = type({
  'status?': GoogleRpcStatusSchema.describe('The status associated with the test case.'),
  'testCase?': GoogleCloudDialogflowCxV3beta1TestCaseSchema.describe('The test case.'),
}).describe('Error info for importing a test.')

export type GoogleCloudDialogflowCxV3beta1TestCaseError =
  typeof GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema.infer

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema = type({
  'errors?': type(GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema)
    .array()
    .describe('Errors for failed test cases.'),
}).describe('Metadata returned for the TestCases.ImportTestCases long running operation.')

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadata =
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema = type({
  'content?': type('string').describe('Uncompressed raw byte content for test cases.'),
  'gcsUri?': type('string').describe(
    "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import test cases from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
  ),
}).describe('The request message for TestCases.ImportTestCases.')

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest =
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema = type({
  'names?': type('string[]').describe(
    'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
  ),
}).describe('The response message for TestCases.ImportTestCases.')

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesResponse =
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema = type({
  'agents?': type(GoogleCloudDialogflowCxV3beta1AgentSchema)
    .array()
    .describe(
      'The list of agents. There will be a maximum number of items returned based on the page_size field in the request.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Agents.ListAgents.')

export type GoogleCloudDialogflowCxV3beta1ListAgentsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema = type({
  'changelogs?': type(GoogleCloudDialogflowCxV3beta1ChangelogSchema)
    .array()
    .describe(
      'The list of changelogs. There will be a maximum number of items returned based on the page_size field in the request. The changelogs will be ordered by timestamp.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Changelogs.ListChangelogs.')

export type GoogleCloudDialogflowCxV3beta1ListChangelogsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema = type({
  'continuousTestResults?': type(GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema)
    .array()
    .describe('The list of continuous test results.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Environments.ListTestCaseResults.')

export type GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema = type({
  'deployments?': type(GoogleCloudDialogflowCxV3beta1DeploymentSchema)
    .array()
    .describe(
      "The list of deployments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Deployments.ListDeployments.')

export type GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema = type({
  'entityTypes?': type(GoogleCloudDialogflowCxV3beta1EntityTypeSchema)
    .array()
    .describe(
      'The list of entity types. There will be a maximum number of items returned based on the page_size field in the request.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for EntityTypes.ListEntityTypes.')

export type GoogleCloudDialogflowCxV3beta1ListEntityTypesResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema = type({
  'environments?': type(GoogleCloudDialogflowCxV3beta1EnvironmentSchema)
    .array()
    .describe(
      "The list of environments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Environments.ListEnvironments.')

export type GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema = type({
  'experiments?': type(GoogleCloudDialogflowCxV3beta1ExperimentSchema)
    .array()
    .describe(
      "The list of experiments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Experiments.ListExperiments.')

export type GoogleCloudDialogflowCxV3beta1ListExperimentsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema = type({
  'flows?': type(GoogleCloudDialogflowCxV3beta1FlowSchema)
    .array()
    .describe(
      'The list of flows. There will be a maximum number of items returned based on the page_size field in the request.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Flows.ListFlows.')

export type GoogleCloudDialogflowCxV3beta1ListFlowsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema = type({
  'intents?': type(GoogleCloudDialogflowCxV3beta1IntentSchema)
    .array()
    .describe(
      'The list of intents. There will be a maximum number of items returned based on the page_size field in the request.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Intents.ListIntents.')

export type GoogleCloudDialogflowCxV3beta1ListIntentsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'pages?': type(GoogleCloudDialogflowCxV3beta1PageSchema)
    .array()
    .describe(
      'The list of pages. There will be a maximum number of items returned based on the page_size field in the request.',
    ),
}).describe('The response message for Pages.ListPages.')

export type GoogleCloudDialogflowCxV3beta1ListPagesResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema = type({
  'audioExportPattern?': type('string').describe('Filename pattern for exported audio.'),
  'audioFormat?': type("'AUDIO_FORMAT_UNSPECIFIED' | 'MULAW' | 'MP3' | 'OGG'").describe(
    'File format for exported audio file. Currently only in telephony recordings.',
  ),
  'enableAudioRedaction?': type('boolean').describe('Enable audio redaction if it is true.'),
  'gcsBucket?': type('string').describe(
    'Cloud Storage bucket to export audio record to. Setting this field would grant the Storage Object Creator role to the Dialogflow Service Agent. API caller that tries to modify this field should have the permission of storage.buckets.setIamPolicy.',
  ),
}).describe('Settings for exporting audio.')

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettings =
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema.infer

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema = type({
  'enableInsightsExport?': type('boolean').describe(
    'If enabled, we will automatically exports conversations to Insights and Insights runs its analyzers.',
  ),
}).describe(
  'Settings for exporting conversations to [Insights](https://cloud.google.com/contact-center/insights/docs).',
)

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettings =
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema.infer

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema = type({
  'audioExportSettings?':
    GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema.describe(
      "Controls audio export settings for post-conversation analytics when ingesting audio to conversations via Participants.AnalyzeContent or Participants.StreamingAnalyzeContent. If retention_strategy is set to REMOVE_AFTER_CONVERSATION or audio_export_settings.gcs_bucket is empty, audio export is disabled. If audio export is enabled, audio is recorded and saved to audio_export_settings.gcs_bucket, subject to retention policy of audio_export_settings.gcs_bucket. This setting won't effect audio input for implicit sessions via Sessions.DetectIntent or Sessions.StreamingDetectIntent.",
    ),
  'deidentifyTemplate?': type('string').describe(
    "[DLP](https://cloud.google.com/dlp/docs) deidentify template name. Use this template to define de-identification configuration for the content. The `DLP De-identify Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, Dialogflow replaces sensitive info with `[redacted]` text. The template name will have one of the following formats: `projects//locations//deidentifyTemplates/` OR `organizations//locations//deidentifyTemplates/` Note: `deidentify_template` must be located in the same region as the `SecuritySettings`.",
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the security settings, unique within the location.',
  ),
  'insightsExportSettings?':
    GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema.describe(
      'Controls conversation exporting settings to Insights after conversation is completed. If retention_strategy is set to REMOVE_AFTER_CONVERSATION, Insights export is disabled no matter what you configure here.',
    ),
  'inspectTemplate?': type('string').describe(
    "[DLP](https://cloud.google.com/dlp/docs) inspect template name. Use this template to define inspect base settings. The `DLP Inspect Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, we use the default DLP inspect config. The template name will have one of the following formats: `projects//locations//inspectTemplates/` OR `organizations//locations//inspectTemplates/` Note: `inspect_template` must be located in the same region as the `SecuritySettings`.",
  ),
  'name?': type('string').describe(
    'Resource name of the settings. Required for the SecuritySettingsService.UpdateSecuritySettings method. SecuritySettingsService.CreateSecuritySettings populates the name automatically. Format: `projects//locations//securitySettings/`.',
  ),
  'purgeDataTypes?': type("'PURGE_DATA_TYPE_UNSPECIFIED' | 'DIALOGFLOW_HISTORY'")
    .array()
    .describe('List of types of data to remove when retention settings triggers purge.'),
  'redactionScope?': type("'REDACTION_SCOPE_UNSPECIFIED' | 'REDACT_DISK_STORAGE'").describe(
    'Defines the data for which Dialogflow applies redaction. Dialogflow does not redact data that it does not have access to – for example, Cloud logging.',
  ),
  'redactionStrategy?': type("'REDACTION_STRATEGY_UNSPECIFIED' | 'REDACT_WITH_SERVICE'").describe(
    'Strategy that defines how we do redaction.',
  ),
  'retentionWindowDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Retains data in interaction logging for the specified number of days. This does not apply to Cloud logging, which is owned by the user - not Dialogflow. User must set a value lower than Dialogflow's default 365d TTL (30 days for Agent Assist traffic), higher value will be ignored and use default. Setting a value higher than that has no effect. A missing value or setting to 0 also means we use default TTL.",
  ),
}).describe(
  'Represents the settings related to security issues, such as data redaction and data retention. It may take hours for updates on the settings to propagate to all the related components and take effect.',
)

export type GoogleCloudDialogflowCxV3beta1SecuritySettings =
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'securitySettings?': type(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema)
    .array()
    .describe('The list of security settings.'),
}).describe('The response message for SecuritySettings.ListSecuritySettings.')

export type GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'sessionEntityTypes?': type(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema)
    .array()
    .describe(
      'The list of session entity types. There will be a maximum number of items returned based on the page_size field in the request.',
    ),
}).describe('The response message for SessionEntityTypes.ListSessionEntityTypes.')

export type GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'testCaseResults?': type(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema)
    .array()
    .describe('The list of test case results.'),
}).describe('The response message for TestCases.ListTestCaseResults.')

export type GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'testCases?': type(GoogleCloudDialogflowCxV3beta1TestCaseSchema)
    .array()
    .describe(
      'The list of test cases. There will be a maximum number of items returned based on the page_size field in the request.',
    ),
}).describe('The response message for TestCases.ListTestCases.')

export type GoogleCloudDialogflowCxV3beta1ListTestCasesResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'transitionRouteGroups?': type(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema)
    .array()
    .describe(
      "The list of transition route groups. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    ),
}).describe('The response message for TransitionRouteGroups.ListTransitionRouteGroups.')

export type GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1VersionSchema = type({
  'createTime?': type('string').describe('Output only. Create time of the version.'),
  'description?': type('string').describe(
    'The description of the version. The maximum length is 500 characters. If exceeded, the request is rejected.',
  ),
  'displayName?': type('string').describe(
    'Required. The human-readable name of the version. Limit of 64 characters.',
  ),
  'name?': type('string').describe(
    'Format: projects//locations//agents//flows//versions/. Version ID is a self-increasing number generated by Dialogflow upon version creation.',
  ),
  'nluSettings?': GoogleCloudDialogflowCxV3beta1NluSettingsSchema.describe(
    'Output only. The NLU settings of the flow at version creation.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED'").describe(
    'Output only. The state of this version. This field is read-only and cannot be set by create and update methods.',
  ),
}).describe('Represents a version of a flow.')

export type GoogleCloudDialogflowCxV3beta1Version =
  typeof GoogleCloudDialogflowCxV3beta1VersionSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'versions?': type(GoogleCloudDialogflowCxV3beta1VersionSchema)
    .array()
    .describe(
      "A list of versions. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
    ),
}).describe('The response message for Versions.ListVersions.')

export type GoogleCloudDialogflowCxV3beta1ListVersionsResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'webhooks?': type(GoogleCloudDialogflowCxV3beta1WebhookSchema)
    .array()
    .describe(
      'The list of webhooks. There will be a maximum number of items returned based on the page_size field in the request.',
    ),
}).describe('The response message for Webhooks.ListWebhooks.')

export type GoogleCloudDialogflowCxV3beta1ListWebhooksResponse =
  typeof GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema = type({
  'allowOverrideAgentResources?': type('boolean').describe(
    "This field is used to prevent accidental overwrite of other agent resources, which can potentially impact other flow's behavior. If `allow_override_agent_resources` is false, conflicted agent-level resources will not be overridden (i.e. intents, entities, webhooks).",
  ),
}).describe('The request message for Versions.LoadVersion.')

export type GoogleCloudDialogflowCxV3beta1LoadVersionRequest =
  typeof GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema = type({
  'environments?': type(GoogleCloudDialogflowCxV3beta1EnvironmentSchema)
    .array()
    .describe(
      'Represents a list of snapshots for an environment. Time of the snapshots is stored in `update_time`.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response message for Environments.LookupEnvironmentHistory.')

export type GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponse =
  typeof GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema = type({
  'currentPage?': GoogleCloudDialogflowCxV3beta1PageSchema.describe(
    'The current Page. Some, not all fields are filled in this message, including but not limited to `name` and `display_name`.',
  ),
  'matches?': type(GoogleCloudDialogflowCxV3beta1MatchSchema)
    .array()
    .describe(
      'Match results, if more than one, ordered descendingly by the confidence we have that the particular intent matches the query.',
    ),
  'text?': type('string').describe(
    'If natural language text was provided as input, this field will contain a copy of the text.',
  ),
  'transcript?': type('string').describe(
    'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
  ),
  'triggerEvent?': type('string').describe(
    'If an event was provided as input, this field will contain a copy of the event name.',
  ),
  'triggerIntent?': type('string').describe(
    'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
  ),
}).describe('Response of MatchIntent.')

export type GoogleCloudDialogflowCxV3beta1MatchIntentResponse =
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema = type({
  'displayName?': type('string').describe(
    'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
  ),
  'justCollected?': type('boolean').describe(
    'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
  ),
  'required?': type('boolean').describe(
    'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
  ),
  'state?': type("'PARAMETER_STATE_UNSPECIFIED' | 'EMPTY' | 'INVALID' | 'FILLED'").describe(
    'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
  ),
  'value?': type('unknown').describe(
    'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
  ),
}).describe('Represents parameter information.')

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfo =
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema.infer

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema = type({
  'parameterInfo?': type(GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema)
    .array()
    .describe(
      'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
    ),
}).describe('Represents form information.')

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfo =
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema.infer

export const GoogleCloudDialogflowCxV3beta1PageInfoSchema = type({
  'currentPage?': type('string').describe(
    'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
  ),
  'displayName?': type('string').describe(
    'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
  ),
  'formInfo?': GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema.describe(
    'Optional for both WebhookRequest and WebhookResponse. Information about the form.',
  ),
}).describe('Represents page information communicated to and from the webhook.')

export type GoogleCloudDialogflowCxV3beta1PageInfo =
  typeof GoogleCloudDialogflowCxV3beta1PageInfoSchema.infer

export const GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema = type({
  'genericMetadata?':
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.describe(
      'The generic information of the operation.',
    ),
}).describe('Metadata for ReloadDocument operation.')

export type GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadata =
  typeof GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema = type({
  'agentContent?': type('string').describe('Uncompressed raw byte content for agent.'),
  'agentUri?': type('string').describe(
    "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to restore agent from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
  ),
  'restoreOption?': type("'RESTORE_OPTION_UNSPECIFIED' | 'KEEP' | 'FALLBACK'").describe(
    'Agent restore mode. If not specified, `KEEP` is assumed.',
  ),
}).describe('The request message for Agents.RestoreAgent.')

export type GoogleCloudDialogflowCxV3beta1RestoreAgentRequest =
  typeof GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema = type({
  'errors?': type(GoogleCloudDialogflowCxV3beta1TestErrorSchema)
    .array()
    .describe('The test errors.'),
}).describe('Metadata returned for the Environments.RunContinuousTest long running operation.')

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadata =
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema = type({}).describe(
  'The request message for Environments.RunContinuousTest.',
)

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestRequest =
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema = type({
  'continuousTestResult?': GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema.describe(
    'The result for a continuous test run.',
  ),
}).describe('The response message for Environments.RunContinuousTest.')

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestResponse =
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema = type({}).describe(
  'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
)

export type GoogleCloudDialogflowCxV3beta1RunTestCaseMetadata =
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema = type({
  'environment?': type('string').describe(
    'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
  ),
}).describe('The request message for TestCases.RunTestCase.')

export type GoogleCloudDialogflowCxV3beta1RunTestCaseRequest =
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema = type({
  'result?': GoogleCloudDialogflowCxV3beta1TestCaseResultSchema.describe('The result.'),
}).describe('The response message for TestCases.RunTestCase.')

export type GoogleCloudDialogflowCxV3beta1RunTestCaseResponse =
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1SessionInfoSchema = type({
  'parameters?': type({ '[string]': 'unknown' }).describe(
    "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
  ),
  'session?': type('string').describe(
    'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
  ),
}).describe('Represents session information communicated to and from the webhook.')

export type GoogleCloudDialogflowCxV3beta1SessionInfo =
  typeof GoogleCloudDialogflowCxV3beta1SessionInfoSchema.infer

export const GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema = type({}).describe(
  'The request message for Experiments.StartExperiment.',
)

export type GoogleCloudDialogflowCxV3beta1StartExperimentRequest =
  typeof GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema = type({}).describe(
  'The request message for Experiments.StopExperiment.',
)

export type GoogleCloudDialogflowCxV3beta1StopExperimentRequest =
  typeof GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema = type({}).describe(
  'The request message for Flows.TrainFlow.',
)

export type GoogleCloudDialogflowCxV3beta1TrainFlowRequest =
  typeof GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema = type({
  'genericMetadata?':
    GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema.describe(
      'The generic information of the operation.',
    ),
}).describe('Metadata for UpdateDocument operation.')

export type GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadata =
  typeof GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema = type({
  'languageCode?': type('string').describe(
    "If not specified, the agent's default language is used.",
  ),
}).describe('The request message for Agents.ValidateAgent.')

export type GoogleCloudDialogflowCxV3beta1ValidateAgentRequest =
  typeof GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema = type({
  'languageCode?': type('string').describe(
    "If not specified, the agent's default language is used.",
  ),
}).describe('The request message for Flows.ValidateFlow.')

export type GoogleCloudDialogflowCxV3beta1ValidateFlowRequest =
  typeof GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema = type({
  'tag?': type('string').describe(
    'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
  ),
}).describe('Represents fulfillment information communicated to the webhook.')

export type GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfo =
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema =
  type({
    'originalValue?': type('string').describe(
      'Always present. Original text value extracted from user utterance.',
    ),
    'resolvedValue?': type('unknown').describe(
      'Always present. Structured value for the parameter extracted from user utterance.',
    ),
  }).describe('Represents a value for an intent parameter.')

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValue =
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
    ),
  'displayName?': type('string').describe(
    'Always present. The display name of the last matched intent.',
  ),
  'lastMatchedIntent?': type('string').describe(
    'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
  ),
  'parameters?': type({
    '[string]': GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema,
  }).describe(
    "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
  ),
}).describe('Represents intent information communicated to the webhook.')

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfo =
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema = type({
  'magnitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).'),
}).describe('Represents the result of sentiment analysis.')

export type GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResult =
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSchema = type({
  'detectIntentResponseId?': type('string').describe(
    'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
  ),
  'dtmfDigits?': type('string').describe(
    'If DTMF was provided as input, this field will contain the DTMF digits.',
  ),
  'fulfillmentInfo?': GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema.describe(
    'Always present. Information about the fulfillment that triggered this webhook call.',
  ),
  'intentInfo?': GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema.describe(
    'Information about the last matched intent.',
  ),
  'languageCode?': type('string').describe('The language code specified in the original request.'),
  'messages?': type(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema)
    .array()
    .describe(
      'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
    ),
  'pageInfo?': GoogleCloudDialogflowCxV3beta1PageInfoSchema.describe(
    'Information about page status.',
  ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Custom data set in QueryParameters.payload.',
  ),
  'sentimentAnalysisResult?':
    GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema.describe(
      'The sentiment analysis result of the current user request. The field is filled when sentiment analysis is configured to be enabled for the request.',
    ),
  'sessionInfo?': GoogleCloudDialogflowCxV3beta1SessionInfoSchema.describe(
    'Information about session status.',
  ),
  'text?': type('string').describe(
    'If natural language text was provided as input, this field will contain a copy of the text.',
  ),
  'transcript?': type('string').describe(
    'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
  ),
  'triggerEvent?': type('string').describe(
    'If an event was provided as input, this field will contain the name of the event.',
  ),
  'triggerIntent?': type('string').describe(
    'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
  ),
}).describe(
  'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
)

export type GoogleCloudDialogflowCxV3beta1WebhookRequest =
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema = type({
  'mergeBehavior?': type("'MERGE_BEHAVIOR_UNSPECIFIED' | 'APPEND' | 'REPLACE'").describe(
    'Merge behavior for `messages`.',
  ),
  'messages?': type(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema)
    .array()
    .describe('The list of rich message responses to present to the user.'),
}).describe('Represents a fulfillment response to the user.')

export type GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponse =
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema.infer

export const GoogleCloudDialogflowCxV3beta1WebhookResponseSchema = type({
  'fulfillmentResponse?':
    GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema.describe(
      'The fulfillment response to send to the user. This field can be omitted by the webhook if it does not intend to send any response to the user.',
    ),
  'pageInfo?': GoogleCloudDialogflowCxV3beta1PageInfoSchema.describe(
    'Information about page status. This field can be omitted by the webhook if it does not intend to modify page status.',
  ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Value to append directly to QueryResult.webhook_payloads.',
  ),
  'sessionInfo?': GoogleCloudDialogflowCxV3beta1SessionInfoSchema.describe(
    'Information about session status. This field can be omitted by the webhook if it does not intend to modify session status.',
  ),
  'targetFlow?': type('string').describe(
    'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
  ),
  'targetPage?': type('string').describe(
    'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
  ),
}).describe('The response message for a webhook call.')

export type GoogleCloudDialogflowCxV3beta1WebhookResponse =
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseSchema.infer

export const GoogleCloudDialogflowV2AnnotatedMessagePartSchema = type({
  'entityType?': type('string').describe(
    'The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
  ),
  'formattedValue?': type('unknown').describe(
    'The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
  ),
  'text?': type('string').describe('A part of a message possibly annotated with an entity.'),
}).describe(
  'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
)

export type GoogleCloudDialogflowV2AnnotatedMessagePart =
  typeof GoogleCloudDialogflowV2AnnotatedMessagePartSchema.infer

export const GoogleCloudDialogflowV2ArticleAnswerSchema = type({
  'answerRecord?': type('string').describe(
    'The name of answer record, in the format of "projects//locations//answerRecords/"',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Article match confidence. The system's confidence score that this article is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A map that contains metadata about the answer and the document from which it originates.',
  ),
  'snippets?': type('string[]').describe('Article snippets.'),
  'title?': type('string').describe('The article title.'),
  'uri?': type('string').describe('The article URI.'),
}).describe('Represents article answer.')

export type GoogleCloudDialogflowV2ArticleAnswer =
  typeof GoogleCloudDialogflowV2ArticleAnswerSchema.infer

export const GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema = type({
  'trainingModelType?': type(
    "'MODEL_TYPE_UNSPECIFIED' | 'SMART_REPLY_DUAL_ENCODER_MODEL' | 'SMART_REPLY_BERT_MODEL'",
  ).describe(
    'Optional. Type of the article suggestion model. If not provided, model_type is used.',
  ),
}).describe('Metadata for article suggestion models.')

export type GoogleCloudDialogflowV2ArticleSuggestionModelMetadata =
  typeof GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema.infer

export const GoogleCloudDialogflowV2EntityTypeEntitySchema = type({
  'synonyms?': type('string[]').describe(
    'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
  ),
  'value?': type('string').describe(
    'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
  ),
}).describe('An **entity entry** for an associated entity type.')

export type GoogleCloudDialogflowV2EntityTypeEntity =
  typeof GoogleCloudDialogflowV2EntityTypeEntitySchema.infer

export const GoogleCloudDialogflowV2EntityTypeSchema = type({
  'autoExpansionMode?': type(
    "'AUTO_EXPANSION_MODE_UNSPECIFIED' | 'AUTO_EXPANSION_MODE_DEFAULT'",
  ).describe('Optional. Indicates whether the entity type can be automatically expanded.'),
  'displayName?': type('string').describe('Required. The name of the entity type.'),
  'enableFuzzyExtraction?': type('boolean').describe(
    'Optional. Enables fuzzy entity extraction during classification.',
  ),
  'entities?': type(GoogleCloudDialogflowV2EntityTypeEntitySchema)
    .array()
    .describe('Optional. The collection of entity entries associated with the entity type.'),
  'kind?': type("'KIND_UNSPECIFIED' | 'KIND_MAP' | 'KIND_LIST' | 'KIND_REGEXP'").describe(
    'Required. Indicates the kind of entity type.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Format: `projects//agent/entityTypes/`.',
  ),
}).describe(
  'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
)

export type GoogleCloudDialogflowV2EntityType = typeof GoogleCloudDialogflowV2EntityTypeSchema.infer

export const GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema = type({
  'entityTypes?': type(GoogleCloudDialogflowV2EntityTypeSchema)
    .array()
    .describe('The collection of updated or created entity types.'),
}).describe('The response message for EntityTypes.BatchUpdateEntityTypes.')

export type GoogleCloudDialogflowV2BatchUpdateEntityTypesResponse =
  typeof GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema.infer

export const GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema = type({
  'followupIntentName?': type('string').describe(
    'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
  ),
  'parentFollowupIntentName?': type('string').describe(
    "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
  ),
}).describe('Represents a single followup intent in the chain.')

export type GoogleCloudDialogflowV2IntentFollowupIntentInfo =
  typeof GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema.infer

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema = type({
  'uri?': type('string').describe('Required. The HTTP or HTTPS scheme URI.'),
}).describe('Opens the given URI.')

export type GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriAction =
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema.infer

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema = type({
  'openUriAction?': GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema.describe(
    'Required. Action to take when a user taps on the button.',
  ),
  'title?': type('string').describe('Required. The title of the button.'),
}).describe('The button object that appears at the bottom of a card.')

export type GoogleCloudDialogflowV2IntentMessageBasicCardButton =
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema.infer

export const GoogleCloudDialogflowV2IntentMessageImageSchema = type({
  'accessibilityText?': type('string').describe(
    'Optional. A text description of the image to be used for accessibility, e.g., screen readers.',
  ),
  'imageUri?': type('string').describe('Optional. The public URI to an image file.'),
}).describe('The image response message.')

export type GoogleCloudDialogflowV2IntentMessageImage =
  typeof GoogleCloudDialogflowV2IntentMessageImageSchema.infer

export const GoogleCloudDialogflowV2IntentMessageBasicCardSchema = type({
  'buttons?': type(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema)
    .array()
    .describe('Optional. The collection of card buttons.'),
  'formattedText?': type('string').describe(
    'Required, unless image is present. The body text of the card.',
  ),
  'image?': GoogleCloudDialogflowV2IntentMessageImageSchema.describe(
    'Optional. The image for the card.',
  ),
  'subtitle?': type('string').describe('Optional. The subtitle of the card.'),
  'title?': type('string').describe('Optional. The title of the card.'),
}).describe('The basic card message. Useful for displaying information.')

export type GoogleCloudDialogflowV2IntentMessageBasicCard =
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardSchema.infer

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  type({
    'url?': type('string').describe('Required. URL'),
    'urlTypeHint?': type("'URL_TYPE_HINT_UNSPECIFIED' | 'AMP_ACTION' | 'AMP_CONTENT'").describe(
      'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
    ),
  }).describe('Actions on Google action to open a given url.')

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema.infer

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  type({
    'description?': type('string').describe(
      'Optional. Description of the carousel item. Maximum of four lines of text.',
    ),
    'footer?': type('string').describe(
      'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
    ),
    'image?': GoogleCloudDialogflowV2IntentMessageImageSchema.describe(
      'Optional. Hero image for the carousel item.',
    ),
    'openUriAction?':
      GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema.describe(
        'Required. Action to present to the user.',
      ),
    'title?': type('string').describe(
      'Required. Title of the carousel item. Maximum of two lines of text.',
    ),
  }).describe('Browsing carousel tile')

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItem =
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema.infer

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema = type({
  'imageDisplayOptions?': type(
    "'IMAGE_DISPLAY_OPTIONS_UNSPECIFIED' | 'GRAY' | 'WHITE' | 'CROPPED' | 'BLURRED_BACKGROUND'",
  ).describe('Optional. Settings for displaying the image. Applies to every image in items.'),
  'items?': type(GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema)
    .array()
    .describe(
      'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
    ),
}).describe(
  'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
)

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCard =
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema.infer

export const GoogleCloudDialogflowV2IntentMessageCardButtonSchema = type({
  'postback?': type('string').describe(
    'Optional. The text to send back to the Dialogflow API or a URI to open.',
  ),
  'text?': type('string').describe('Optional. The text to show on the button.'),
}).describe('Contains information about a button.')

export type GoogleCloudDialogflowV2IntentMessageCardButton =
  typeof GoogleCloudDialogflowV2IntentMessageCardButtonSchema.infer

export const GoogleCloudDialogflowV2IntentMessageCardSchema = type({
  'buttons?': type(GoogleCloudDialogflowV2IntentMessageCardButtonSchema)
    .array()
    .describe('Optional. The collection of card buttons.'),
  'imageUri?': type('string').describe('Optional. The public URI to an image file for the card.'),
  'subtitle?': type('string').describe('Optional. The subtitle of the card.'),
  'title?': type('string').describe('Optional. The title of the card.'),
}).describe('The card response message.')

export type GoogleCloudDialogflowV2IntentMessageCard =
  typeof GoogleCloudDialogflowV2IntentMessageCardSchema.infer

export const GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema = type({
  'key?': type('string').describe(
    'Required. A unique key that will be sent back to the agent if this response is given.',
  ),
  'synonyms?': type('string[]').describe(
    'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
  ),
}).describe('Additional info about the select item for when it is triggered in a dialog.')

export type GoogleCloudDialogflowV2IntentMessageSelectItemInfo =
  typeof GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema.infer

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema = type({
  'description?': type('string').describe('Optional. The body text of the card.'),
  'image?': GoogleCloudDialogflowV2IntentMessageImageSchema.describe(
    'Optional. The image to display.',
  ),
  'info?': GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema.describe(
    'Required. Additional info about the option item.',
  ),
  'title?': type('string').describe('Required. Title of the carousel item.'),
}).describe('An item in the carousel.')

export type GoogleCloudDialogflowV2IntentMessageCarouselSelectItem =
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema.infer

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema = type({
  'items?': type(GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema)
    .array()
    .describe('Required. Carousel items.'),
}).describe('The card for presenting a carousel of options to select from.')

export type GoogleCloudDialogflowV2IntentMessageCarouselSelect =
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema.infer

export const GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema = type({
  'destinationName?': type('string').describe(
    'Required. The name of the app or site this chip is linking to.',
  ),
  'uri?': type('string').describe(
    'Required. The URI of the app or site to open when the user taps the suggestion chip.',
  ),
}).describe(
  'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
)

export type GoogleCloudDialogflowV2IntentMessageLinkOutSuggestion =
  typeof GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema.infer

export const GoogleCloudDialogflowV2IntentMessageListSelectItemSchema = type({
  'description?': type('string').describe('Optional. The main text describing the item.'),
  'image?': GoogleCloudDialogflowV2IntentMessageImageSchema.describe(
    'Optional. The image to display.',
  ),
  'info?': GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema.describe(
    'Required. Additional information about this option.',
  ),
  'title?': type('string').describe('Required. The title of the list item.'),
}).describe('An item in the list.')

export type GoogleCloudDialogflowV2IntentMessageListSelectItem =
  typeof GoogleCloudDialogflowV2IntentMessageListSelectItemSchema.infer

export const GoogleCloudDialogflowV2IntentMessageListSelectSchema = type({
  'items?': type(GoogleCloudDialogflowV2IntentMessageListSelectItemSchema)
    .array()
    .describe('Required. List items.'),
  'subtitle?': type('string').describe('Optional. Subtitle of the list.'),
  'title?': type('string').describe('Optional. The overall title of the list.'),
}).describe('The card for presenting a list of options to select from.')

export type GoogleCloudDialogflowV2IntentMessageListSelect =
  typeof GoogleCloudDialogflowV2IntentMessageListSelectSchema.infer

export const GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema = type({
  'contentUrl?': type('string').describe('Required. Url where the media is stored.'),
  'description?': type('string').describe('Optional. Description of media card.'),
  'icon?': GoogleCloudDialogflowV2IntentMessageImageSchema.describe(
    'Optional. Icon to display above media content.',
  ),
  'largeImage?': GoogleCloudDialogflowV2IntentMessageImageSchema.describe(
    'Optional. Image to display above media content.',
  ),
  'name?': type('string').describe('Required. Name of media card.'),
}).describe('Response media object for media content card.')

export type GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObject =
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema.infer

export const GoogleCloudDialogflowV2IntentMessageMediaContentSchema = type({
  'mediaObjects?': type(GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema)
    .array()
    .describe('Required. List of media objects.'),
  'mediaType?': type("'RESPONSE_MEDIA_TYPE_UNSPECIFIED' | 'AUDIO'").describe(
    'Optional. What type of media is the content (ie "audio").',
  ),
}).describe('The media content card for Actions on Google.')

export type GoogleCloudDialogflowV2IntentMessageMediaContent =
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentSchema.infer

export const GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema = type({
  'quickReplies?': type('string[]').describe('Optional. The collection of quick replies.'),
  'title?': type('string').describe('Optional. The title of the collection of quick replies.'),
}).describe('The quick replies response message.')

export type GoogleCloudDialogflowV2IntentMessageQuickReplies =
  typeof GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema.infer

export const GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema = type({
  'displayText?': type('string').describe('Optional. The text to display.'),
  'ssml?': type('string').describe(
    'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
  ),
  'textToSpeech?': type('string').describe(
    'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
  ),
}).describe('The simple response message containing speech or text.')

export type GoogleCloudDialogflowV2IntentMessageSimpleResponse =
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema.infer

export const GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema = type({
  'simpleResponses?': type(GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema)
    .array()
    .describe('Required. The list of simple responses.'),
}).describe(
  'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
)

export type GoogleCloudDialogflowV2IntentMessageSimpleResponses =
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema.infer

export const GoogleCloudDialogflowV2IntentMessageSuggestionSchema = type({
  'title?': type('string').describe('Required. The text shown the in the suggestion chip.'),
}).describe(
  'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
)

export type GoogleCloudDialogflowV2IntentMessageSuggestion =
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionSchema.infer

export const GoogleCloudDialogflowV2IntentMessageSuggestionsSchema = type({
  'suggestions?': type(GoogleCloudDialogflowV2IntentMessageSuggestionSchema)
    .array()
    .describe('Required. The list of suggested replies.'),
}).describe('The collection of suggestions.')

export type GoogleCloudDialogflowV2IntentMessageSuggestions =
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionsSchema.infer

export const GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema = type({
  'header?': type('string').describe('Required. Column heading.'),
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'LEADING' | 'CENTER' | 'TRAILING'",
  ).describe('Optional. Defines text alignment for all cells in this column.'),
}).describe('Column properties for TableCard.')

export type GoogleCloudDialogflowV2IntentMessageColumnProperties =
  typeof GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema.infer

export const GoogleCloudDialogflowV2IntentMessageTableCardCellSchema = type({
  'text?': type('string').describe('Required. Text in this cell.'),
}).describe('Cell of TableCardRow.')

export type GoogleCloudDialogflowV2IntentMessageTableCardCell =
  typeof GoogleCloudDialogflowV2IntentMessageTableCardCellSchema.infer

export const GoogleCloudDialogflowV2IntentMessageTableCardRowSchema = type({
  'cells?': type(GoogleCloudDialogflowV2IntentMessageTableCardCellSchema)
    .array()
    .describe('Optional. List of cells that make up this row.'),
  'dividerAfter?': type('boolean').describe(
    'Optional. Whether to add a visual divider after this row.',
  ),
}).describe('Row of TableCard.')

export type GoogleCloudDialogflowV2IntentMessageTableCardRow =
  typeof GoogleCloudDialogflowV2IntentMessageTableCardRowSchema.infer

export const GoogleCloudDialogflowV2IntentMessageTableCardSchema = type({
  'buttons?': type(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema)
    .array()
    .describe('Optional. List of buttons for the card.'),
  'columnProperties?': type(GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema)
    .array()
    .describe('Optional. Display properties for the columns in this table.'),
  'image?': GoogleCloudDialogflowV2IntentMessageImageSchema.describe(
    'Optional. Image which should be displayed on the card.',
  ),
  'rows?': type(GoogleCloudDialogflowV2IntentMessageTableCardRowSchema)
    .array()
    .describe('Optional. Rows in this table of data.'),
  'subtitle?': type('string').describe('Optional. Subtitle to the title.'),
  'title?': type('string').describe('Required. Title of the card.'),
}).describe('Table card for Actions on Google.')

export type GoogleCloudDialogflowV2IntentMessageTableCard =
  typeof GoogleCloudDialogflowV2IntentMessageTableCardSchema.infer

export const GoogleCloudDialogflowV2IntentMessageTextSchema = type({
  'text?': type('string[]').describe("Optional. The collection of the agent's responses."),
}).describe('The text response message.')

export type GoogleCloudDialogflowV2IntentMessageText =
  typeof GoogleCloudDialogflowV2IntentMessageTextSchema.infer

export const GoogleCloudDialogflowV2IntentMessageSchema = type({
  'basicCard?': GoogleCloudDialogflowV2IntentMessageBasicCardSchema.describe(
    'The basic card response for Actions on Google.',
  ),
  'browseCarouselCard?': GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema.describe(
    'Browse carousel card for Actions on Google.',
  ),
  'card?': GoogleCloudDialogflowV2IntentMessageCardSchema.describe('The card response.'),
  'carouselSelect?': GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema.describe(
    'The carousel card response for Actions on Google.',
  ),
  'image?': GoogleCloudDialogflowV2IntentMessageImageSchema.describe('The image response.'),
  'linkOutSuggestion?': GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema.describe(
    'The link out suggestion chip for Actions on Google.',
  ),
  'listSelect?': GoogleCloudDialogflowV2IntentMessageListSelectSchema.describe(
    'The list card response for Actions on Google.',
  ),
  'mediaContent?': GoogleCloudDialogflowV2IntentMessageMediaContentSchema.describe(
    'The media content card for Actions on Google.',
  ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'A custom platform-specific response.',
  ),
  'platform?': type(
    "'PLATFORM_UNSPECIFIED' | 'FACEBOOK' | 'SLACK' | 'TELEGRAM' | 'KIK' | 'SKYPE' | 'LINE' | 'VIBER' | 'ACTIONS_ON_GOOGLE' | 'GOOGLE_HANGOUTS'",
  ).describe('Optional. The platform that this message is intended for.'),
  'quickReplies?': GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema.describe(
    'The quick replies response.',
  ),
  'simpleResponses?': GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema.describe(
    'The voice and text-only responses for Actions on Google.',
  ),
  'suggestions?': GoogleCloudDialogflowV2IntentMessageSuggestionsSchema.describe(
    'The suggestion chips for Actions on Google.',
  ),
  'tableCard?': GoogleCloudDialogflowV2IntentMessageTableCardSchema.describe(
    'Table card for Actions on Google.',
  ),
  'text?': GoogleCloudDialogflowV2IntentMessageTextSchema.describe('The text response.'),
}).describe(
  'A rich response message. Corresponds to the intent `Response` field in the Dialogflow console. For more information, see [Rich response messages](https://cloud.google.com/dialogflow/docs/intents-rich-messages).',
)

export type GoogleCloudDialogflowV2IntentMessage =
  typeof GoogleCloudDialogflowV2IntentMessageSchema.infer

export const GoogleCloudDialogflowV2ContextSchema = type({
  'lifespanCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
  ),
  'name?': type('string').describe(
    "Required. The unique identifier of the context. Format: `projects//agent/sessions//contexts/`, or `projects//agent/environments//users//sessions//contexts/`. The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
  ),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
  ),
}).describe(
  'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
)

export type GoogleCloudDialogflowV2Context = typeof GoogleCloudDialogflowV2ContextSchema.infer

export const GoogleCloudDialogflowV2IntentParameterSchema = type({
  'defaultValue?': type('string').describe(
    'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
  ),
  'displayName?': type('string').describe('Required. The name of the parameter.'),
  'entityTypeDisplayName?': type('string').describe(
    'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
  ),
  'isList?': type('boolean').describe(
    'Optional. Indicates whether the parameter represents a list of values.',
  ),
  'mandatory?': type('boolean').describe(
    'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
  ),
  'name?': type('string').describe('The unique identifier of this parameter.'),
  'prompts?': type('string[]').describe(
    'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
  ),
  'value?': type('string').describe(
    'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
  ),
}).describe('Represents intent parameters.')

export type GoogleCloudDialogflowV2IntentParameter =
  typeof GoogleCloudDialogflowV2IntentParameterSchema.infer

export const GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema = type({
  'alias?': type('string').describe(
    'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
  ),
  'entityType?': type('string').describe(
    'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
  ),
  'text?': type('string').describe('Required. The text for this part.'),
  'userDefined?': type('boolean').describe(
    'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
  ),
}).describe('Represents a part of a training phrase.')

export type GoogleCloudDialogflowV2IntentTrainingPhrasePart =
  typeof GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema.infer

export const GoogleCloudDialogflowV2IntentTrainingPhraseSchema = type({
  'name?': type('string').describe('Output only. The unique identifier of this training phrase.'),
  'parts?': type(GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema)
    .array()
    .describe(
      'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
    ),
  'timesAddedCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'EXAMPLE' | 'TEMPLATE'").describe(
    'Required. The type of the training phrase.',
  ),
}).describe('Represents an example that the agent is trained on.')

export type GoogleCloudDialogflowV2IntentTrainingPhrase =
  typeof GoogleCloudDialogflowV2IntentTrainingPhraseSchema.infer

export const GoogleCloudDialogflowV2IntentSchema = type({
  'action?': type('string').describe(
    'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
  ),
  'defaultResponsePlatforms?': type(
    "'PLATFORM_UNSPECIFIED' | 'FACEBOOK' | 'SLACK' | 'TELEGRAM' | 'KIK' | 'SKYPE' | 'LINE' | 'VIBER' | 'ACTIONS_ON_GOOGLE' | 'GOOGLE_HANGOUTS'",
  )
    .array()
    .describe(
      'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
    ),
  'displayName?': type('string').describe('Required. The name of this intent.'),
  'endInteraction?': type('boolean').describe(
    'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
  ),
  'events?': type('string[]').describe(
    'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
  ),
  'followupIntentInfo?': type(GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema)
    .array()
    .describe(
      'Output only. Read-only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
    ),
  'inputContextNames?': type('string[]').describe(
    'Optional. The list of context names required for this intent to be triggered. Format: `projects//agent/sessions/-/contexts/`.',
  ),
  'isFallback?': type('boolean').describe('Optional. Indicates whether this is a fallback intent.'),
  'liveAgentHandoff?': type('boolean').describe(
    'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
  ),
  'messages?': type(GoogleCloudDialogflowV2IntentMessageSchema)
    .array()
    .describe(
      'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
    ),
  'mlDisabled?': type('boolean').describe(
    'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
  ),
  'name?': type('string').describe(
    'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Format: `projects//agent/intents/`.',
  ),
  'outputContexts?': type(GoogleCloudDialogflowV2ContextSchema)
    .array()
    .describe(
      'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
    ),
  'parameters?': type(GoogleCloudDialogflowV2IntentParameterSchema)
    .array()
    .describe('Optional. The collection of parameters associated with the intent.'),
  'parentFollowupIntentName?': type('string').describe(
    'Read-only after creation. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
  ),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
  ),
  'resetContexts?': type('boolean').describe(
    'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
  ),
  'rootFollowupIntentName?': type('string').describe(
    'Output only. Read-only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. We populate this field only in the output. Format: `projects//agent/intents/`.',
  ),
  'trainingPhrases?': type(GoogleCloudDialogflowV2IntentTrainingPhraseSchema)
    .array()
    .describe('Optional. The collection of examples that the agent is trained on.'),
  'webhookState?': type(
    "'WEBHOOK_STATE_UNSPECIFIED' | 'WEBHOOK_STATE_ENABLED' | 'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING'",
  ).describe('Optional. Indicates whether webhooks are enabled for the intent.'),
}).describe(
  "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
)

export type GoogleCloudDialogflowV2Intent = typeof GoogleCloudDialogflowV2IntentSchema.infer

export const GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema = type({
  'intents?': type(GoogleCloudDialogflowV2IntentSchema)
    .array()
    .describe('The collection of updated or created intents.'),
}).describe('The response message for Intents.BatchUpdateIntents.')

export type GoogleCloudDialogflowV2BatchUpdateIntentsResponse =
  typeof GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema.infer

export const GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema = type({
  'conversationProfile?': type('string').describe(
    'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
  ),
  'createTime?': type('string').describe(
    'Timestamp whe the request was created. The time is measured on server side.',
  ),
  'participantRole?': type(
    "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER'",
  ).describe(
    'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
  ),
  'suggestionFeatureType?': type(
    "'TYPE_UNSPECIFIED' | 'ARTICLE_SUGGESTION' | 'FAQ' | 'SMART_REPLY'",
  ).describe('Required. The type of the suggestion feature to remove.'),
}).describe('Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.')

export type GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadata =
  typeof GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2MessageAnnotationSchema = type({
  'containEntities?': type('boolean').describe(
    'Indicates whether the text message contains entities.',
  ),
  'parts?': type(GoogleCloudDialogflowV2AnnotatedMessagePartSchema)
    .array()
    .describe(
      'The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
    ),
}).describe('Represents the result of annotation for the message.')

export type GoogleCloudDialogflowV2MessageAnnotation =
  typeof GoogleCloudDialogflowV2MessageAnnotationSchema.infer

export const GoogleCloudDialogflowV2SentimentSchema = type({
  'magnitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).'),
}).describe(
  'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
)

export type GoogleCloudDialogflowV2Sentiment = typeof GoogleCloudDialogflowV2SentimentSchema.infer

export const GoogleCloudDialogflowV2SentimentAnalysisResultSchema = type({
  'queryTextSentiment?': GoogleCloudDialogflowV2SentimentSchema.describe(
    'The sentiment analysis result for `query_text`.',
  ),
}).describe(
  "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
)

export type GoogleCloudDialogflowV2SentimentAnalysisResult =
  typeof GoogleCloudDialogflowV2SentimentAnalysisResultSchema.infer

export const GoogleCloudDialogflowV2MessageSchema = type({
  'content?': type('string').describe('Required. The message content.'),
  'createTime?': type('string').describe(
    'Output only. The time when the message was created in Contact Center AI.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
  ),
  'messageAnnotation?': GoogleCloudDialogflowV2MessageAnnotationSchema.describe(
    'Output only. The annotation for the message.',
  ),
  'name?': type('string').describe(
    'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
  ),
  'participant?': type('string').describe('Output only. The participant that sends this message.'),
  'participantRole?': type(
    "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER'",
  ).describe('Output only. The role of the participant.'),
  'sendTime?': type('string').describe('Optional. The time when the message was sent.'),
  'sentimentAnalysis?': GoogleCloudDialogflowV2SentimentAnalysisResultSchema.describe(
    'Output only. The sentiment analysis result for the message.',
  ),
}).describe('Represents a message posted into a conversation.')

export type GoogleCloudDialogflowV2Message = typeof GoogleCloudDialogflowV2MessageSchema.infer

export const GoogleCloudDialogflowV2ConversationEventSchema = type({
  'conversation?': type('string').describe(
    'The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
  ),
  'errorStatus?': GoogleRpcStatusSchema.describe(
    'More detailed information about an error. Only set for type UNRECOVERABLE_ERROR_IN_PHONE_CALL.',
  ),
  'newMessagePayload?': GoogleCloudDialogflowV2MessageSchema.describe(
    'Payload of NEW_MESSAGE event.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'CONVERSATION_STARTED' | 'CONVERSATION_FINISHED' | 'HUMAN_INTERVENTION_NEEDED' | 'NEW_MESSAGE' | 'UNRECOVERABLE_ERROR'",
  ).describe('The type of the event that this notification refers to.'),
}).describe(
  'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
)

export type GoogleCloudDialogflowV2ConversationEvent =
  typeof GoogleCloudDialogflowV2ConversationEventSchema.infer

export const GoogleCloudDialogflowV2InputDatasetSchema = type({
  'dataset?': type('string').describe(
    'Required. ConversationDataset resource name. Format: `projects//locations//conversationDatasets/`',
  ),
}).describe('InputDataset used to create model or do evaluation. NextID:5')

export type GoogleCloudDialogflowV2InputDataset =
  typeof GoogleCloudDialogflowV2InputDatasetSchema.infer

export const GoogleCloudDialogflowV2SmartReplyModelMetadataSchema = type({
  'trainingModelType?': type(
    "'MODEL_TYPE_UNSPECIFIED' | 'SMART_REPLY_DUAL_ENCODER_MODEL' | 'SMART_REPLY_BERT_MODEL'",
  ).describe('Optional. Type of the smart reply model. If not provided, model_type is used.'),
}).describe('Metadata for smart reply models.')

export type GoogleCloudDialogflowV2SmartReplyModelMetadata =
  typeof GoogleCloudDialogflowV2SmartReplyModelMetadataSchema.infer

export const GoogleCloudDialogflowV2ConversationModelSchema = type({
  'articleSuggestionModelMetadata?':
    GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema.describe(
      'Metadata for article suggestion models.',
    ),
  'createTime?': type('string').describe('Output only. Creation time of this model.'),
  'datasets?': type(GoogleCloudDialogflowV2InputDatasetSchema)
    .array()
    .describe('Required. Datasets used to create model.'),
  'displayName?': type('string').describe(
    'Required. The display name of the model. At most 64 bytes long.',
  ),
  'languageCode?': type('string').describe(
    'Language code for the conversation model. If not specified, the language is en-US. Language at ConversationModel should be set for all non en-us languages. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
  ),
  'name?': type('string').describe(
    'ConversationModel resource name. Format: `projects//conversationModels/`',
  ),
  'smartReplyModelMetadata?': GoogleCloudDialogflowV2SmartReplyModelMetadataSchema.describe(
    'Metadata for smart reply models.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'UNDEPLOYED' | 'DEPLOYING' | 'DEPLOYED' | 'UNDEPLOYING' | 'DELETING' | 'FAILED' | 'PENDING'",
  ).describe(
    'Output only. State of the model. A model can only serve prediction requests after it gets deployed.',
  ),
}).describe('Represents a conversation model.')

export type GoogleCloudDialogflowV2ConversationModel =
  typeof GoogleCloudDialogflowV2ConversationModelSchema.infer

export const GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema = type({
  'conversationDataset?': type('string').describe(
    'The resource name of the conversation dataset that will be created. Format: `projects//locations//conversationDatasets/`',
  ),
}).describe('Metadata for ConversationDatasets.')

export type GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadata =
  typeof GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema = type(
  {
    'conversationModel?': type('string').describe(
      'The resource name of the conversation model. Format: `projects//locations//conversationModels/`',
    ),
    'conversationModelEvaluation?': type('string').describe(
      'The resource name of the conversation model. Format: `projects//locations//conversationModels//evaluations/`',
    ),
    'createTime?': type('string').describe(
      'Timestamp when the request to create conversation model was submitted. The time is measured on server side.',
    ),
    'state?': type(
      "'STATE_UNSPECIFIED' | 'INITIALIZING' | 'RUNNING' | 'CANCELLED' | 'SUCCEEDED' | 'FAILED'",
    ).describe('State of CreateConversationModel operation.'),
  },
).describe('Metadata for a ConversationModels.CreateConversationModelEvaluation operation.')

export type GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadata =
  typeof GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema = type({
  'conversationModel?': type('string').describe(
    'The resource name of the conversation model. Format: `projects//conversationModels/`',
  ),
  'createTime?': type('string').describe(
    'Timestamp when the request to create conversation model is submitted. The time is measured on server side.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED' | 'CANCELLING' | 'TRAINING'",
  ).describe('State of CreateConversationModel operation.'),
}).describe('Metadata for a ConversationModels.CreateConversationModel operation.')

export type GoogleCloudDialogflowV2CreateConversationModelOperationMetadata =
  typeof GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema = type(
  {},
).describe('Metadata for ConversationDatasets.')

export type GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadata =
  typeof GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema = type({
  'conversationModel?': type('string').describe(
    'The resource name of the conversation model. Format: `projects//conversationModels/`',
  ),
  'createTime?': type('string').describe(
    'Timestamp when delete conversation model request was created. The time is measured on server side.',
  ),
}).describe('Metadata for a ConversationModels.DeleteConversationModel operation.')

export type GoogleCloudDialogflowV2DeleteConversationModelOperationMetadata =
  typeof GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema = type({
  'conversationModel?': type('string').describe(
    'The resource name of the conversation model. Format: `projects//conversationModels/`',
  ),
  'createTime?': type('string').describe(
    'Timestamp when request to deploy conversation model was submitted. The time is measured on server side.',
  ),
}).describe('Metadata for a ConversationModels.DeployConversationModel operation.')

export type GoogleCloudDialogflowV2DeployConversationModelOperationMetadata =
  typeof GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2EventInputSchema = type({
  'languageCode?': type('string').describe(
    'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
  ),
  'name?': type('string').describe('Required. The unique identifier of the event.'),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
  ),
}).describe(
  'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
)

export type GoogleCloudDialogflowV2EventInput = typeof GoogleCloudDialogflowV2EventInputSchema.infer

export const GoogleCloudDialogflowV2ExportAgentResponseSchema = type({
  'agentContent?': type('string').describe('Zip compressed raw byte content for agent.'),
  'agentUri?': type('string').describe(
    'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
  ),
}).describe('The response message for Agents.ExportAgent.')

export type GoogleCloudDialogflowV2ExportAgentResponse =
  typeof GoogleCloudDialogflowV2ExportAgentResponseSchema.infer

export const GoogleCloudDialogflowV2GcsDestinationSchema = type({
  'uri?': type('string').describe(
    'The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
  ),
}).describe('Google Cloud Storage location for the output.')

export type GoogleCloudDialogflowV2GcsDestination =
  typeof GoogleCloudDialogflowV2GcsDestinationSchema.infer

export const GoogleCloudDialogflowV2ExportOperationMetadataSchema = type({
  'exportedGcsDestination?': GoogleCloudDialogflowV2GcsDestinationSchema.describe(
    'Cloud Storage file path of the exported data.',
  ),
}).describe('Metadata related to the Export Data Operations (e.g. ExportDocument).')

export type GoogleCloudDialogflowV2ExportOperationMetadata =
  typeof GoogleCloudDialogflowV2ExportOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2FaqAnswerSchema = type({
  'answer?': type('string').describe(
    'The piece of text from the `source` knowledge base document.',
  ),
  'answerRecord?': type('string').describe(
    'The name of answer record, in the format of "projects//locations//answerRecords/"',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A map that contains metadata about the answer and the document from which it originates.',
  ),
  'question?': type('string').describe('The corresponding FAQ question.'),
  'source?': type('string').describe(
    'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
  ),
}).describe('Represents answer from "frequently asked questions".')

export type GoogleCloudDialogflowV2FaqAnswer = typeof GoogleCloudDialogflowV2FaqAnswerSchema.infer

export const GoogleCloudDialogflowV2SuggestArticlesResponseSchema = type({
  'articleAnswers?': type(GoogleCloudDialogflowV2ArticleAnswerSchema)
    .array()
    .describe('Articles ordered by score in descending order.'),
  'contextSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesRequest.context_size field in the request if there aren't that many messages in the conversation.",
  ),
  'latestMessage?': type('string').describe(
    'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
  ),
}).describe('The response message for Participants.SuggestArticles.')

export type GoogleCloudDialogflowV2SuggestArticlesResponse =
  typeof GoogleCloudDialogflowV2SuggestArticlesResponseSchema.infer

export const GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema = type({
  'contextSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
  ),
  'faqAnswers?': type(GoogleCloudDialogflowV2FaqAnswerSchema)
    .array()
    .describe('Answers extracted from FAQ documents.'),
  'latestMessage?': type('string').describe(
    'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
  ),
}).describe('The request message for Participants.SuggestFaqAnswers.')

export type GoogleCloudDialogflowV2SuggestFaqAnswersResponse =
  typeof GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema.infer

export const GoogleCloudDialogflowV2SmartReplyAnswerSchema = type({
  'answerRecord?': type('string').describe(
    'The name of answer record, in the format of "projects//locations//answerRecords/"',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'reply?': type('string').describe('The content of the reply.'),
}).describe('Represents a smart reply answer.')

export type GoogleCloudDialogflowV2SmartReplyAnswer =
  typeof GoogleCloudDialogflowV2SmartReplyAnswerSchema.infer

export const GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema = type({
  'contextSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
  ),
  'latestMessage?': type('string').describe(
    'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
  ),
  'smartReplyAnswers?': type(GoogleCloudDialogflowV2SmartReplyAnswerSchema)
    .array()
    .describe(
      'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
    ),
}).describe('The response message for Participants.SuggestSmartReplies.')

export type GoogleCloudDialogflowV2SuggestSmartRepliesResponse =
  typeof GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema.infer

export const GoogleCloudDialogflowV2SuggestionResultSchema = type({
  'error?': GoogleRpcStatusSchema.describe('Error status if the request failed.'),
  'suggestArticlesResponse?': GoogleCloudDialogflowV2SuggestArticlesResponseSchema.describe(
    'SuggestArticlesResponse if request is for ARTICLE_SUGGESTION.',
  ),
  'suggestFaqAnswersResponse?': GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema.describe(
    'SuggestFaqAnswersResponse if request is for FAQ_ANSWER.',
  ),
  'suggestSmartRepliesResponse?': GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema.describe(
    'SuggestSmartRepliesResponse if request is for SMART_REPLY.',
  ),
}).describe(
  'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
)

export type GoogleCloudDialogflowV2SuggestionResult =
  typeof GoogleCloudDialogflowV2SuggestionResultSchema.infer

export const GoogleCloudDialogflowV2HumanAgentAssistantEventSchema = type({
  'conversation?': type('string').describe(
    'The conversation this notification refers to. Format: `projects//conversations/`.',
  ),
  'participant?': type('string').describe(
    'The participant that the suggestion is compiled for. Format: `projects//conversations//participants/`. It will not be set in legacy workflow.',
  ),
  'suggestionResults?': type(GoogleCloudDialogflowV2SuggestionResultSchema)
    .array()
    .describe('The suggestion results payload that this notification refers to.'),
}).describe(
  'Represents a notification sent to Cloud Pub/Sub subscribers for human agent assistant events in a specific conversation.',
)

export type GoogleCloudDialogflowV2HumanAgentAssistantEvent =
  typeof GoogleCloudDialogflowV2HumanAgentAssistantEventSchema.infer

export const GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema = type({
  'conversationDataset?': type('string').describe(
    'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
  ),
  'createTime?': type('string').describe(
    'Timestamp when import conversation data request was created. The time is measured on server side.',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Partial failures are failures that don't fail the whole long running operation, e.g. single files that couldn't be read.",
    ),
}).describe('Metadata for a ConversationDatasets.ImportConversationData operation.')

export type GoogleCloudDialogflowV2ImportConversationDataOperationMetadata =
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema = type({
  'conversationDataset?': type('string').describe(
    'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
  ),
  'importCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of conversations imported successfully.',
  ),
}).describe('Response used for ConversationDatasets.ImportConversationData long running operation.')

export type GoogleCloudDialogflowV2ImportConversationDataOperationResponse =
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema.infer

export const GoogleCloudDialogflowV2ImportDocumentsResponseSchema = type({
  'warnings?': type(GoogleRpcStatusSchema)
    .array()
    .describe('Includes details about skipped documents or any other warnings.'),
}).describe('Response message for Documents.ImportDocuments.')

export type GoogleCloudDialogflowV2ImportDocumentsResponse =
  typeof GoogleCloudDialogflowV2ImportDocumentsResponseSchema.infer

export const GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema = type({
  'exportOperationMetadata?': GoogleCloudDialogflowV2ExportOperationMetadataSchema.describe(
    'Metadata for the Export Data Operation such as the destination of export.',
  ),
  'knowledgeBase?': type('string').describe(
    'The name of the knowledge base interacted with during the operation.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE'").describe(
    'Output only. The current state of this operation.',
  ),
}).describe('Metadata in google::longrunning::Operation for Knowledge operations.')

export type GoogleCloudDialogflowV2KnowledgeOperationMetadata =
  typeof GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema = type({
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
  ),
  'source?': type('string').describe(
    'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
  ),
  'version?': type('string').describe(
    'Optional. The version of the protocol used for this request. This field is AoG-specific.',
  ),
}).describe(
  'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
)

export type GoogleCloudDialogflowV2OriginalDetectIntentRequest =
  typeof GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema.infer

export const GoogleCloudDialogflowV2QueryResultSchema = type({
  'action?': type('string').describe('The action name from the matched intent.'),
  'allRequiredParamsPresent?': type('boolean').describe(
    "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
  ),
  'cancelsSlotFilling?': type('boolean').describe(
    'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
  ),
  'diagnosticInfo?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
  ),
  'fulfillmentMessages?': type(GoogleCloudDialogflowV2IntentMessageSchema)
    .array()
    .describe('The collection of rich messages to present to the user.'),
  'fulfillmentText?': type('string').describe(
    'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
  ),
  'intent?': GoogleCloudDialogflowV2IntentSchema.describe(
    'The intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name`, `display_name`, `end_interaction` and `is_fallback`.',
  ),
  'intentDetectionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
    ),
  'languageCode?': type('string').describe(
    'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
  ),
  'outputContexts?': type(GoogleCloudDialogflowV2ContextSchema)
    .array()
    .describe(
      'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
    ),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
  ),
  'queryText?': type('string').describe(
    'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
  ),
  'sentimentAnalysisResult?': GoogleCloudDialogflowV2SentimentAnalysisResultSchema.describe(
    'The sentiment analysis result, which depends on the `sentiment_analysis_request_config` specified in the request.',
  ),
  'speechRecognitionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
    ),
  'webhookPayload?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
  ),
  'webhookSource?': type('string').describe(
    'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
  ),
}).describe('Represents the result of conversational query or event processing.')

export type GoogleCloudDialogflowV2QueryResult =
  typeof GoogleCloudDialogflowV2QueryResultSchema.infer

export const GoogleCloudDialogflowV2SessionEntityTypeSchema = type({
  'entities?': type(GoogleCloudDialogflowV2EntityTypeEntitySchema)
    .array()
    .describe('Required. The collection of entities associated with this session entity type.'),
  'entityOverrideMode?': type(
    "'ENTITY_OVERRIDE_MODE_UNSPECIFIED' | 'ENTITY_OVERRIDE_MODE_OVERRIDE' | 'ENTITY_OVERRIDE_MODE_SUPPLEMENT'",
  ).describe(
    'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
  ),
  'name?': type('string').describe(
    "Required. The unique identifier of this session entity type. Format: `projects//agent/sessions//entityTypes/`, or `projects//agent/environments//users//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
  ),
}).describe(
  'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
)

export type GoogleCloudDialogflowV2SessionEntityType =
  typeof GoogleCloudDialogflowV2SessionEntityTypeSchema.infer

export const GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema = type({
  'conversationProfile?': type('string').describe(
    'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
  ),
  'createTime?': type('string').describe(
    'Timestamp whe the request was created. The time is measured on server side.',
  ),
  'participantRole?': type(
    "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER'",
  ).describe(
    'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
  ),
  'suggestionFeatureType?': type(
    "'TYPE_UNSPECIFIED' | 'ARTICLE_SUGGESTION' | 'FAQ' | 'SMART_REPLY'",
  ).describe('Required. The type of the suggestion feature to add or update.'),
}).describe('Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.')

export type GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadata =
  typeof GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema = type({
  'conversationModel?': type('string').describe(
    'The resource name of the conversation model. Format: `projects//conversationModels/`',
  ),
  'createTime?': type('string').describe(
    'Timestamp when the request to undeploy conversation model was submitted. The time is measured on server side.',
  ),
}).describe('Metadata for a ConversationModels.UndeployConversationModel operation.')

export type GoogleCloudDialogflowV2UndeployConversationModelOperationMetadata =
  typeof GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2WebhookRequestSchema = type({
  'originalDetectIntentRequest?': GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema.describe(
    'Optional. The contents of the original request that was passed to `[Streaming]DetectIntent` call.',
  ),
  'queryResult?': GoogleCloudDialogflowV2QueryResultSchema.describe(
    'The result of the conversational query or event processing. Contains the same value as `[Streaming]DetectIntentResponse.query_result`.',
  ),
  'responseId?': type('string').describe(
    'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
  ),
  'session?': type('string').describe(
    'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Format: `projects//agent/sessions/`, or `projects//agent/environments//users//sessions/`.',
  ),
}).describe('The request message for a webhook call.')

export type GoogleCloudDialogflowV2WebhookRequest =
  typeof GoogleCloudDialogflowV2WebhookRequestSchema.infer

export const GoogleCloudDialogflowV2WebhookResponseSchema = type({
  'followupEventInput?': GoogleCloudDialogflowV2EventInputSchema.describe(
    'Optional. Invokes the supplied events. When this field is set, Dialogflow ignores the `fulfillment_text`, `fulfillment_messages`, and `payload` fields.',
  ),
  'fulfillmentMessages?': type(GoogleCloudDialogflowV2IntentMessageSchema)
    .array()
    .describe(
      'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
    ),
  'fulfillmentText?': type('string').describe(
    'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
  ),
  'outputContexts?': type(GoogleCloudDialogflowV2ContextSchema)
    .array()
    .describe(
      'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
    ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
  ),
  'sessionEntityTypes?': type(GoogleCloudDialogflowV2SessionEntityTypeSchema)
    .array()
    .describe(
      'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
    ),
  'source?': type('string').describe(
    'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
  ),
}).describe(
  'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
)

export type GoogleCloudDialogflowV2WebhookResponse =
  typeof GoogleCloudDialogflowV2WebhookResponseSchema.infer

export const GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema = type({
  'entityType?': type('string').describe(
    'Optional. The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
  ),
  'formattedValue?': type('unknown').describe(
    'Optional. The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
  ),
  'text?': type('string').describe(
    'Required. A part of a message possibly annotated with an entity.',
  ),
}).describe(
  'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
)

export type GoogleCloudDialogflowV2beta1AnnotatedMessagePart =
  typeof GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema.infer

export const GoogleCloudDialogflowV2beta1ArticleAnswerSchema = type({
  'answerRecord?': type('string').describe(
    'The name of answer record, in the format of "projects//locations//answerRecords/"',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A map that contains metadata about the answer and the document from which it originates.',
  ),
  'snippets?': type('string[]').describe('Output only. Article snippets.'),
  'title?': type('string').describe('The article title.'),
  'uri?': type('string').describe('The article URI.'),
}).describe('Represents article answer.')

export type GoogleCloudDialogflowV2beta1ArticleAnswer =
  typeof GoogleCloudDialogflowV2beta1ArticleAnswerSchema.infer

export const GoogleCloudDialogflowV2beta1EntityTypeEntitySchema = type({
  'synonyms?': type('string[]').describe(
    'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
  ),
  'value?': type('string').describe(
    'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
  ),
}).describe('An **entity entry** for an associated entity type.')

export type GoogleCloudDialogflowV2beta1EntityTypeEntity =
  typeof GoogleCloudDialogflowV2beta1EntityTypeEntitySchema.infer

export const GoogleCloudDialogflowV2beta1EntityTypeSchema = type({
  'autoExpansionMode?': type(
    "'AUTO_EXPANSION_MODE_UNSPECIFIED' | 'AUTO_EXPANSION_MODE_DEFAULT'",
  ).describe('Optional. Indicates whether the entity type can be automatically expanded.'),
  'displayName?': type('string').describe('Required. The name of the entity type.'),
  'enableFuzzyExtraction?': type('boolean').describe(
    'Optional. Enables fuzzy entity extraction during classification.',
  ),
  'entities?': type(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema)
    .array()
    .describe('Optional. The collection of entity entries associated with the entity type.'),
  'kind?': type("'KIND_UNSPECIFIED' | 'KIND_MAP' | 'KIND_LIST' | 'KIND_REGEXP'").describe(
    'Required. Indicates the kind of entity type.',
  ),
  'name?': type('string').describe(
    'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Supported formats: - `projects//agent/entityTypes/` - `projects//locations//agent/entityTypes/`',
  ),
}).describe(
  'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
)

export type GoogleCloudDialogflowV2beta1EntityType =
  typeof GoogleCloudDialogflowV2beta1EntityTypeSchema.infer

export const GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema = type({
  'entityTypes?': type(GoogleCloudDialogflowV2beta1EntityTypeSchema)
    .array()
    .describe('The collection of updated or created entity types.'),
}).describe('The response message for EntityTypes.BatchUpdateEntityTypes.')

export type GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponse =
  typeof GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema.infer

export const GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema = type({
  'followupIntentName?': type('string').describe(
    'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
  ),
  'parentFollowupIntentName?': type('string').describe(
    "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
  ),
}).describe('Represents a single followup intent in the chain.')

export type GoogleCloudDialogflowV2beta1IntentFollowupIntentInfo =
  typeof GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema = type({
  'uri?': type('string').describe('Required. The HTTP or HTTPS scheme URI.'),
}).describe('Opens the given URI.')

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriAction =
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema = type({
  'openUriAction?':
    GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema.describe(
      'Required. Action to take when a user taps on the button.',
    ),
  'title?': type('string').describe('Required. The title of the button.'),
}).describe('The button object that appears at the bottom of a card.')

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButton =
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageImageSchema = type({
  'accessibilityText?': type('string').describe(
    'A text description of the image to be used for accessibility, e.g., screen readers. Required if image_uri is set for CarouselSelect.',
  ),
  'imageUri?': type('string').describe('Optional. The public URI to an image file.'),
}).describe('The image response message.')

export type GoogleCloudDialogflowV2beta1IntentMessageImage =
  typeof GoogleCloudDialogflowV2beta1IntentMessageImageSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema = type({
  'buttons?': type(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema)
    .array()
    .describe('Optional. The collection of card buttons.'),
  'formattedText?': type('string').describe(
    'Required, unless image is present. The body text of the card.',
  ),
  'image?': GoogleCloudDialogflowV2beta1IntentMessageImageSchema.describe(
    'Optional. The image for the card.',
  ),
  'subtitle?': type('string').describe('Optional. The subtitle of the card.'),
  'title?': type('string').describe('Optional. The title of the card.'),
}).describe('The basic card message. Useful for displaying information.')

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCard =
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  type({
    'url?': type('string').describe('Required. URL'),
    'urlTypeHint?': type("'URL_TYPE_HINT_UNSPECIFIED' | 'AMP_ACTION' | 'AMP_CONTENT'").describe(
      'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
    ),
  }).describe('Actions on Google action to open a given url.')

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  type({
    'description?': type('string').describe(
      'Optional. Description of the carousel item. Maximum of four lines of text.',
    ),
    'footer?': type('string').describe(
      'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
    ),
    'image?': GoogleCloudDialogflowV2beta1IntentMessageImageSchema.describe(
      'Optional. Hero image for the carousel item.',
    ),
    'openUriAction?':
      GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema.describe(
        'Required. Action to present to the user.',
      ),
    'title?': type('string').describe(
      'Required. Title of the carousel item. Maximum of two lines of text.',
    ),
  }).describe('Browsing carousel tile')

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItem =
  typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema = type({
  'imageDisplayOptions?': type(
    "'IMAGE_DISPLAY_OPTIONS_UNSPECIFIED' | 'GRAY' | 'WHITE' | 'CROPPED' | 'BLURRED_BACKGROUND'",
  ).describe('Optional. Settings for displaying the image. Applies to every image in items.'),
  'items?': type(
    GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
  )
    .array()
    .describe(
      'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
    ),
}).describe(
  'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
)

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCard =
  typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema = type({
  'postback?': type('string').describe(
    'Optional. The text to send back to the Dialogflow API or a URI to open.',
  ),
  'text?': type('string').describe('Optional. The text to show on the button.'),
}).describe('Optional. Contains information about a button.')

export type GoogleCloudDialogflowV2beta1IntentMessageCardButton =
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageCardSchema = type({
  'buttons?': type(GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema)
    .array()
    .describe('Optional. The collection of card buttons.'),
  'imageUri?': type('string').describe('Optional. The public URI to an image file for the card.'),
  'subtitle?': type('string').describe('Optional. The subtitle of the card.'),
  'title?': type('string').describe('Optional. The title of the card.'),
}).describe('The card response message.')

export type GoogleCloudDialogflowV2beta1IntentMessageCard =
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema = type({
  'key?': type('string').describe(
    'Required. A unique key that will be sent back to the agent if this response is given.',
  ),
  'synonyms?': type('string[]').describe(
    'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
  ),
}).describe('Additional info about the select item for when it is triggered in a dialog.')

export type GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfo =
  typeof GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema = type({
  'description?': type('string').describe('Optional. The body text of the card.'),
  'image?': GoogleCloudDialogflowV2beta1IntentMessageImageSchema.describe(
    'Optional. The image to display.',
  ),
  'info?': GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema.describe(
    'Required. Additional info about the option item.',
  ),
  'title?': type('string').describe('Required. Title of the carousel item.'),
}).describe('An item in the carousel.')

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItem =
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema = type({
  'items?': type(GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema)
    .array()
    .describe('Required. Carousel items.'),
}).describe('The card for presenting a carousel of options to select from.')

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelect =
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema = type({
  'destinationName?': type('string').describe(
    'Required. The name of the app or site this chip is linking to.',
  ),
  'uri?': type('string').describe(
    'Required. The URI of the app or site to open when the user taps the suggestion chip.',
  ),
}).describe(
  'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
)

export type GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestion =
  typeof GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema = type({
  'description?': type('string').describe('Optional. The main text describing the item.'),
  'image?': GoogleCloudDialogflowV2beta1IntentMessageImageSchema.describe(
    'Optional. The image to display.',
  ),
  'info?': GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema.describe(
    'Required. Additional information about this option.',
  ),
  'title?': type('string').describe('Required. The title of the list item.'),
}).describe('An item in the list.')

export type GoogleCloudDialogflowV2beta1IntentMessageListSelectItem =
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema = type({
  'items?': type(GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema)
    .array()
    .describe('Required. List items.'),
  'subtitle?': type('string').describe('Optional. Subtitle of the list.'),
  'title?': type('string').describe('Optional. The overall title of the list.'),
}).describe('The card for presenting a list of options to select from.')

export type GoogleCloudDialogflowV2beta1IntentMessageListSelect =
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema = type({
  'contentUrl?': type('string').describe('Required. Url where the media is stored.'),
  'description?': type('string').describe('Optional. Description of media card.'),
  'icon?': GoogleCloudDialogflowV2beta1IntentMessageImageSchema.describe(
    'Optional. Icon to display above media content.',
  ),
  'largeImage?': GoogleCloudDialogflowV2beta1IntentMessageImageSchema.describe(
    'Optional. Image to display above media content.',
  ),
  'name?': type('string').describe('Required. Name of media card.'),
}).describe('Response media object for media content card.')

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObject =
  typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema = type({
  'mediaObjects?': type(
    GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema,
  )
    .array()
    .describe('Required. List of media objects.'),
  'mediaType?': type("'RESPONSE_MEDIA_TYPE_UNSPECIFIED' | 'AUDIO'").describe(
    'Optional. What type of media is the content (ie "audio").',
  ),
}).describe('The media content card for Actions on Google.')

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContent =
  typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema = type({
  'quickReplies?': type('string[]').describe('Optional. The collection of quick replies.'),
  'title?': type('string').describe('Optional. The title of the collection of quick replies.'),
}).describe('The quick replies response message.')

export type GoogleCloudDialogflowV2beta1IntentMessageQuickReplies =
  typeof GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema = type({
  'fileUri?': type('string').describe(
    'Required. Publicly reachable URI of the file. The RBM platform determines the MIME type of the file from the content-type field in the HTTP headers when the platform fetches the file. The content-type field must be present and accurate in the HTTP response from the URL.',
  ),
  'height?': type("'HEIGHT_UNSPECIFIED' | 'SHORT' | 'MEDIUM' | 'TALL'").describe(
    'Required for cards with vertical orientation. The height of the media within a rich card with a vertical layout. For a standalone card with horizontal layout, height is not customizable, and this field is ignored.',
  ),
  'thumbnailUri?': type('string').describe(
    "Optional. Publicly reachable URI of the thumbnail.If you don't provide a thumbnail URI, the RBM platform displays a blank placeholder thumbnail until the user's device downloads the file. Depending on the user's setting, the file may not download automatically and may require the user to tap a download button.",
  ),
}).describe(
  "Rich Business Messaging (RBM) Media displayed in Cards The following media-types are currently supported: Image Types * image/jpeg * image/jpg' * image/gif * image/png Video Types * video/h263 * video/m4v * video/mp4 * video/mpeg * video/mpeg4 * video/webm",
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMedia =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema =
  type({
    'phoneNumber?': type('string').describe(
      'Required. The phone number to fill in the default dialer app. This field should be in [E.164](https://en.wikipedia.org/wiki/E.164) format. An example of a correctly formatted phone number: +15556767888.',
    ),
  }).describe(
    "Opens the user's default dialer app with the specified phone number but does not dial automatically.",
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDial =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema =
  type({
    'uri?': type('string').describe('Required. The uri to open on the user device'),
  }).describe(
    "Opens the user's default web browser app to the specified uri If the user has an app installed that is registered as the default handler for the URL, then this app will be opened instead, and its icon will be used in the suggested action UI.",
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUri =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema =
  type({}).describe(
    "Opens the device's location chooser so the user can pick a location to send back to the agent.",
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocation =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema = type({
  'dial?':
    GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema.describe(
      'Suggested client side action: Dial a phone number',
    ),
  'openUrl?':
    GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema.describe(
      'Suggested client side action: Open a URI on device',
    ),
  'postbackData?': type('string').describe(
    'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested action. This data will be also forwarded to webhook to allow performing custom business logic.',
  ),
  'shareLocation?':
    GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema.describe(
      'Suggested client side action: Share user location',
    ),
  'text?': type('string').describe('Text to display alongside the action.'),
}).describe(
  'Rich Business Messaging (RBM) suggested client-side action that the user can choose from the card.',
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedAction =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema = type({
  'postbackData?': type('string').describe(
    'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested reply. This data will be also forwarded to webhook to allow performing custom business logic.',
  ),
  'text?': type('string').describe('Suggested reply text.'),
}).describe(
  'Rich Business Messaging (RBM) suggested reply that the user can click instead of typing in their own response.',
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReply =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema = type({
  'action?': GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema.describe(
    'Predefined client side actions that user can choose',
  ),
  'reply?': GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema.describe(
    'Predefined replies for user to select instead of typing',
  ),
}).describe(
  'Rich Business Messaging (RBM) suggestion. Suggestions allow user to easily select/click a predefined response or perform an action (like opening a web uri).',
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestion =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the card (at most 2000 bytes). At least one of the title, description or media must be set.',
  ),
  'media?': GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema.describe(
    'Optional. However at least one of the title, description or media must be set. Media (image, GIF or a video) to include in the card.',
  ),
  'suggestions?': type(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema)
    .array()
    .describe('Optional. List of suggestions to include in the card.'),
  'title?': type('string').describe(
    'Optional. Title of the card (at most 200 bytes). At least one of the title, description or media must be set.',
  ),
}).describe('Rich Business Messaging (RBM) Card content')

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContent =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema = type({
  'cardContents?': type(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema)
    .array()
    .describe(
      'Required. The cards in the carousel. A carousel must have at least 2 cards and at most 10.',
    ),
  'cardWidth?': type("'CARD_WIDTH_UNSPECIFIED' | 'SMALL' | 'MEDIUM'").describe(
    'Required. The width of the cards in the carousel.',
  ),
}).describe(
  'Carousel Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. If you want to show a single card with more control over the layout, please use RbmStandaloneCard instead.',
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCard =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema = type({
  'cardContent?':
    GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema.describe(
      'Required. Card content.',
    ),
  'cardOrientation?': type("'CARD_ORIENTATION_UNSPECIFIED' | 'HORIZONTAL' | 'VERTICAL'").describe(
    'Required. Orientation of the card.',
  ),
  'thumbnailImageAlignment?': type(
    "'THUMBNAIL_IMAGE_ALIGNMENT_UNSPECIFIED' | 'LEFT' | 'RIGHT'",
  ).describe(
    'Required if orientation is horizontal. Image preview alignment for standalone cards with horizontal layout.',
  ),
}).describe(
  'Standalone Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. You can group multiple rich cards into one using RbmCarouselCard but carousel cards will give you less control over the card layout.',
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCard =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema = type({
  'rbmSuggestion?': type(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema)
    .array()
    .describe('Optional. One or more suggestions to show to the user.'),
  'text?': type('string').describe('Required. Text sent and displayed to the user.'),
}).describe('Rich Business Messaging (RBM) text response with suggestions.')

export type GoogleCloudDialogflowV2beta1IntentMessageRbmText =
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema = type({
  'displayText?': type('string').describe('Optional. The text to display.'),
  'ssml?': type('string').describe(
    'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
  ),
  'textToSpeech?': type('string').describe(
    'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
  ),
}).describe('The simple response message containing speech or text.')

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponse =
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema = type({
  'simpleResponses?': type(GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema)
    .array()
    .describe('Required. The list of simple responses.'),
}).describe(
  'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
)

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponses =
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema = type({
  'title?': type('string').describe('Required. The text shown the in the suggestion chip.'),
}).describe(
  'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
)

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestion =
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema = type({
  'suggestions?': type(GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema)
    .array()
    .describe('Required. The list of suggested replies.'),
}).describe('The collection of suggestions.')

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestions =
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema = type({
  'header?': type('string').describe('Required. Column heading.'),
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'LEADING' | 'CENTER' | 'TRAILING'",
  ).describe('Optional. Defines text alignment for all cells in this column.'),
}).describe('Column properties for TableCard.')

export type GoogleCloudDialogflowV2beta1IntentMessageColumnProperties =
  typeof GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema = type({
  'text?': type('string').describe('Required. Text in this cell.'),
}).describe('Cell of TableCardRow.')

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardCell =
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema = type({
  'cells?': type(GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema)
    .array()
    .describe('Optional. List of cells that make up this row.'),
  'dividerAfter?': type('boolean').describe(
    'Optional. Whether to add a visual divider after this row.',
  ),
}).describe('Row of TableCard.')

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardRow =
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema = type({
  'buttons?': type(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema)
    .array()
    .describe('Optional. List of buttons for the card.'),
  'columnProperties?': type(GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema)
    .array()
    .describe('Optional. Display properties for the columns in this table.'),
  'image?': GoogleCloudDialogflowV2beta1IntentMessageImageSchema.describe(
    'Optional. Image which should be displayed on the card.',
  ),
  'rows?': type(GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema)
    .array()
    .describe('Optional. Rows in this table of data.'),
  'subtitle?': type('string').describe('Optional. Subtitle to the title.'),
  'title?': type('string').describe('Required. Title of the card.'),
}).describe('Table card for Actions on Google.')

export type GoogleCloudDialogflowV2beta1IntentMessageTableCard =
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema = type({
  'audioUri?': type('string').describe(
    'Required. URI to a Google Cloud Storage object containing the audio to play, e.g., "gs://bucket/object". The object must contain a single channel (mono) of linear PCM audio (2 bytes / sample) at 8kHz. This object must be readable by the `service-@gcp-sa-dialogflow.iam.gserviceaccount.com` service account where is the number of the Telephony Gateway project (usually the same as the Dialogflow agent project). If the Google Cloud Storage bucket is in the Telephony Gateway project, this permission is added by default when enabling the Dialogflow V2 API. For audio from other sources, consider using the `TelephonySynthesizeSpeech` message with SSML.',
  ),
}).describe('Plays audio from a file in Telephony Gateway.')

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudio =
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema = type({
  'ssml?': type('string').describe(
    'The SSML to be synthesized. For more information, see [SSML](https://developers.google.com/actions/reference/ssml).',
  ),
  'text?': type('string').describe('The raw text to be synthesized.'),
}).describe(
  'Synthesizes speech and plays back the synthesized audio to the caller in Telephony Gateway. Telephony Gateway takes the synthesizer settings from `DetectIntentResponse.output_audio_config` which can either be set at request-level or can come from the agent-level synthesizer config.',
)

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeech =
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema = type({
  'phoneNumber?': type('string').describe(
    'Required. The phone number to transfer the call to in [E.164 format](https://en.wikipedia.org/wiki/E.164). We currently only allow transferring to US numbers (+1xxxyyyzzzz).',
  ),
}).describe('Transfers the call in Telephony Gateway.')

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCall =
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageTextSchema = type({
  'text?': type('string[]').describe("Optional. The collection of the agent's responses."),
}).describe('The text response message.')

export type GoogleCloudDialogflowV2beta1IntentMessageText =
  typeof GoogleCloudDialogflowV2beta1IntentMessageTextSchema.infer

export const GoogleCloudDialogflowV2beta1IntentMessageSchema = type({
  'basicCard?': GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema.describe(
    'Displays a basic card for Actions on Google.',
  ),
  'browseCarouselCard?': GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema.describe(
    'Browse carousel card for Actions on Google.',
  ),
  'card?': GoogleCloudDialogflowV2beta1IntentMessageCardSchema.describe('Displays a card.'),
  'carouselSelect?': GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema.describe(
    'Displays a carousel card for Actions on Google.',
  ),
  'image?': GoogleCloudDialogflowV2beta1IntentMessageImageSchema.describe('Displays an image.'),
  'linkOutSuggestion?': GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema.describe(
    'Displays a link out suggestion chip for Actions on Google.',
  ),
  'listSelect?': GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema.describe(
    'Displays a list card for Actions on Google.',
  ),
  'mediaContent?': GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema.describe(
    'The media content card for Actions on Google.',
  ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'A custom platform-specific response.',
  ),
  'platform?': type(
    "'PLATFORM_UNSPECIFIED' | 'FACEBOOK' | 'SLACK' | 'TELEGRAM' | 'KIK' | 'SKYPE' | 'LINE' | 'VIBER' | 'ACTIONS_ON_GOOGLE' | 'TELEPHONY' | 'GOOGLE_HANGOUTS'",
  ).describe('Optional. The platform that this message is intended for.'),
  'quickReplies?':
    GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema.describe('Displays quick replies.'),
  'rbmCarouselRichCard?': GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema.describe(
    'Rich Business Messaging (RBM) carousel rich card response.',
  ),
  'rbmStandaloneRichCard?':
    GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema.describe(
      'Standalone Rich Business Messaging (RBM) rich card response.',
    ),
  'rbmText?': GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema.describe(
    'Rich Business Messaging (RBM) text response. RBM allows businesses to send enriched and branded versions of SMS. See https://jibe.google.com/business-messaging.',
  ),
  'simpleResponses?': GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema.describe(
    'Returns a voice or text-only response for Actions on Google.',
  ),
  'suggestions?': GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema.describe(
    'Displays suggestion chips for Actions on Google.',
  ),
  'tableCard?': GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema.describe(
    'Table card for Actions on Google.',
  ),
  'telephonyPlayAudio?': GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema.describe(
    'Plays audio from a file in Telephony Gateway.',
  ),
  'telephonySynthesizeSpeech?':
    GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema.describe(
      'Synthesizes speech in Telephony Gateway.',
    ),
  'telephonyTransferCall?':
    GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema.describe(
      'Transfers the call in Telephony Gateway.',
    ),
  'text?': GoogleCloudDialogflowV2beta1IntentMessageTextSchema.describe('Returns a text response.'),
}).describe('Corresponds to the `Response` field in the Dialogflow console.')

export type GoogleCloudDialogflowV2beta1IntentMessage =
  typeof GoogleCloudDialogflowV2beta1IntentMessageSchema.infer

export const GoogleCloudDialogflowV2beta1ContextSchema = type({
  'lifespanCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
  ),
  'name?': type('string').describe(
    "Required. The unique identifier of the context. Supported formats: - `projects//agent/sessions//contexts/`, - `projects//locations//agent/sessions//contexts/`, - `projects//agent/environments//users//sessions//contexts/`, - `projects//locations//agent/environments//users//sessions//contexts/`, The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
  ),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
  ),
}).describe(
  'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
)

export type GoogleCloudDialogflowV2beta1Context =
  typeof GoogleCloudDialogflowV2beta1ContextSchema.infer

export const GoogleCloudDialogflowV2beta1IntentParameterSchema = type({
  'defaultValue?': type('string').describe(
    'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
  ),
  'displayName?': type('string').describe('Required. The name of the parameter.'),
  'entityTypeDisplayName?': type('string').describe(
    'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
  ),
  'isList?': type('boolean').describe(
    'Optional. Indicates whether the parameter represents a list of values.',
  ),
  'mandatory?': type('boolean').describe(
    'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
  ),
  'name?': type('string').describe('The unique identifier of this parameter.'),
  'prompts?': type('string[]').describe(
    'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
  ),
  'value?': type('string').describe(
    'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
  ),
}).describe('Represents intent parameters.')

export type GoogleCloudDialogflowV2beta1IntentParameter =
  typeof GoogleCloudDialogflowV2beta1IntentParameterSchema.infer

export const GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema = type({
  'alias?': type('string').describe(
    'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
  ),
  'entityType?': type('string').describe(
    'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
  ),
  'text?': type('string').describe('Required. The text for this part.'),
  'userDefined?': type('boolean').describe(
    'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
  ),
}).describe('Represents a part of a training phrase.')

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrasePart =
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema.infer

export const GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema = type({
  'name?': type('string').describe('Output only. The unique identifier of this training phrase.'),
  'parts?': type(GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema)
    .array()
    .describe(
      'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
    ),
  'timesAddedCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'EXAMPLE' | 'TEMPLATE'").describe(
    'Required. The type of the training phrase.',
  ),
}).describe('Represents an example that the agent is trained on.')

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrase =
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema.infer

export const GoogleCloudDialogflowV2beta1IntentSchema = type({
  'action?': type('string').describe(
    'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
  ),
  'defaultResponsePlatforms?': type(
    "'PLATFORM_UNSPECIFIED' | 'FACEBOOK' | 'SLACK' | 'TELEGRAM' | 'KIK' | 'SKYPE' | 'LINE' | 'VIBER' | 'ACTIONS_ON_GOOGLE' | 'TELEPHONY' | 'GOOGLE_HANGOUTS'",
  )
    .array()
    .describe(
      'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
    ),
  'displayName?': type('string').describe('Required. The name of this intent.'),
  'endInteraction?': type('boolean').describe(
    'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
  ),
  'events?': type('string[]').describe(
    'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
  ),
  'followupIntentInfo?': type(GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema)
    .array()
    .describe(
      'Output only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
    ),
  'inputContextNames?': type('string[]').describe(
    'Optional. The list of context names required for this intent to be triggered. Formats: - `projects//agent/sessions/-/contexts/` - `projects//locations//agent/sessions/-/contexts/`',
  ),
  'isFallback?': type('boolean').describe('Optional. Indicates whether this is a fallback intent.'),
  'liveAgentHandoff?': type('boolean').describe(
    'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
  ),
  'messages?': type(GoogleCloudDialogflowV2beta1IntentMessageSchema)
    .array()
    .describe(
      'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
    ),
  'mlDisabled?': type('boolean').describe(
    'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
  ),
  'mlEnabled?': type('boolean').describe(
    'Optional. Indicates whether Machine Learning is enabled for the intent. Note: If `ml_enabled` setting is set to false, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off. DEPRECATED! Please use `ml_disabled` field instead. NOTE: If both `ml_enabled` and `ml_disabled` are either not set or false, then the default value is determined as follows: - Before April 15th, 2018 the default is: ml_enabled = false / ml_disabled = true. - After April 15th, 2018 the default is: ml_enabled = true / ml_disabled = false.',
  ),
  'name?': type('string').describe(
    'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Supported formats: - `projects//agent/intents/` - `projects//locations//agent/intents/`',
  ),
  'outputContexts?': type(GoogleCloudDialogflowV2beta1ContextSchema)
    .array()
    .describe(
      'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
    ),
  'parameters?': type(GoogleCloudDialogflowV2beta1IntentParameterSchema)
    .array()
    .describe('Optional. The collection of parameters associated with the intent.'),
  'parentFollowupIntentName?': type('string').describe(
    'Optional. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
  ),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
  ),
  'resetContexts?': type('boolean').describe(
    'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
  ),
  'rootFollowupIntentName?': type('string').describe(
    'Output only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. Format: `projects//agent/intents/`.',
  ),
  'trainingPhrases?': type(GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema)
    .array()
    .describe('Optional. The collection of examples that the agent is trained on.'),
  'webhookState?': type(
    "'WEBHOOK_STATE_UNSPECIFIED' | 'WEBHOOK_STATE_ENABLED' | 'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING'",
  ).describe('Optional. Indicates whether webhooks are enabled for the intent.'),
}).describe(
  "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
)

export type GoogleCloudDialogflowV2beta1Intent =
  typeof GoogleCloudDialogflowV2beta1IntentSchema.infer

export const GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema = type({
  'intents?': type(GoogleCloudDialogflowV2beta1IntentSchema)
    .array()
    .describe('The collection of updated or created intents.'),
}).describe('The response message for Intents.BatchUpdateIntents.')

export type GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponse =
  typeof GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema.infer

export const GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema = type(
  {
    'conversationProfile?': type('string').describe(
      'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
    ),
    'createTime?': type('string').describe(
      'Timestamp whe the request was created. The time is measured on server side.',
    ),
    'participantRole?': type(
      "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER'",
    ).describe(
      'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
    ),
    'suggestionFeatureType?': type(
      "'TYPE_UNSPECIFIED' | 'ARTICLE_SUGGESTION' | 'FAQ' | 'SMART_REPLY' | 'CONVERSATION_SUMMARIZATION'",
    ).describe('Required. The type of the suggestion feature to remove.'),
  },
).describe('Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.')

export type GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadata =
  typeof GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2beta1MessageAnnotationSchema = type({
  'containEntities?': type('boolean').describe(
    'Required. Indicates whether the text message contains entities.',
  ),
  'parts?': type(GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema)
    .array()
    .describe(
      'Optional. The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
    ),
}).describe('Represents the result of annotation for the message.')

export type GoogleCloudDialogflowV2beta1MessageAnnotation =
  typeof GoogleCloudDialogflowV2beta1MessageAnnotationSchema.infer

export const GoogleCloudDialogflowV2beta1SentimentSchema = type({
  'magnitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).'),
}).describe(
  'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
)

export type GoogleCloudDialogflowV2beta1Sentiment =
  typeof GoogleCloudDialogflowV2beta1SentimentSchema.infer

export const GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema = type({
  'queryTextSentiment?': GoogleCloudDialogflowV2beta1SentimentSchema.describe(
    'The sentiment analysis result for `query_text`.',
  ),
}).describe(
  "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
)

export type GoogleCloudDialogflowV2beta1SentimentAnalysisResult =
  typeof GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema.infer

export const GoogleCloudDialogflowV2beta1MessageSchema = type({
  'content?': type('string').describe('Required. The message content.'),
  'createTime?': type('string').describe(
    'Output only. The time when the message was created in Contact Center AI.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
  ),
  'messageAnnotation?': GoogleCloudDialogflowV2beta1MessageAnnotationSchema.describe(
    'Output only. The annotation for the message.',
  ),
  'name?': type('string').describe(
    'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
  ),
  'participant?': type('string').describe('Output only. The participant that sends this message.'),
  'participantRole?': type(
    "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER'",
  ).describe('Output only. The role of the participant.'),
  'sendTime?': type('string').describe('Optional. The time when the message was sent.'),
  'sentimentAnalysis?': GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema.describe(
    'Output only. The sentiment analysis result for the message.',
  ),
}).describe('Represents a message posted into a conversation.')

export type GoogleCloudDialogflowV2beta1Message =
  typeof GoogleCloudDialogflowV2beta1MessageSchema.infer

export const GoogleCloudDialogflowV2beta1ConversationEventSchema = type({
  'conversation?': type('string').describe(
    'Required. The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
  ),
  'errorStatus?': GoogleRpcStatusSchema.describe(
    'Optional. More detailed information about an error. Only set for type UNRECOVERABLE_ERROR_IN_PHONE_CALL.',
  ),
  'newMessagePayload?': GoogleCloudDialogflowV2beta1MessageSchema.describe(
    'Payload of NEW_MESSAGE event.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'CONVERSATION_STARTED' | 'CONVERSATION_FINISHED' | 'HUMAN_INTERVENTION_NEEDED' | 'NEW_MESSAGE' | 'UNRECOVERABLE_ERROR'",
  ).describe('Required. The type of the event that this notification refers to.'),
}).describe(
  'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
)

export type GoogleCloudDialogflowV2beta1ConversationEvent =
  typeof GoogleCloudDialogflowV2beta1ConversationEventSchema.infer

export const GoogleCloudDialogflowV2beta1EventInputSchema = type({
  'languageCode?': type('string').describe(
    'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
  ),
  'name?': type('string').describe('Required. The unique identifier of the event.'),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
  ),
}).describe(
  'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
)

export type GoogleCloudDialogflowV2beta1EventInput =
  typeof GoogleCloudDialogflowV2beta1EventInputSchema.infer

export const GoogleCloudDialogflowV2beta1ExportAgentResponseSchema = type({
  'agentContent?': type('string').describe('Zip compressed raw byte content for agent.'),
  'agentUri?': type('string').describe(
    'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
  ),
}).describe('The response message for Agents.ExportAgent.')

export type GoogleCloudDialogflowV2beta1ExportAgentResponse =
  typeof GoogleCloudDialogflowV2beta1ExportAgentResponseSchema.infer

export const GoogleCloudDialogflowV2beta1GcsDestinationSchema = type({
  'uri?': type('string').describe(
    'Required. The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
  ),
}).describe('Google Cloud Storage location for the output.')

export type GoogleCloudDialogflowV2beta1GcsDestination =
  typeof GoogleCloudDialogflowV2beta1GcsDestinationSchema.infer

export const GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema = type({
  'exportedGcsDestination?': GoogleCloudDialogflowV2beta1GcsDestinationSchema.describe(
    'Cloud Storage file path of the exported data.',
  ),
}).describe('Metadata related to the Export Data Operations (e.g. ExportDocument).')

export type GoogleCloudDialogflowV2beta1ExportOperationMetadata =
  typeof GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2beta1FaqAnswerSchema = type({
  'answer?': type('string').describe(
    'The piece of text from the `source` knowledge base document.',
  ),
  'answerRecord?': type('string').describe(
    'The name of answer record, in the format of "projects//locations//answerRecords/"',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A map that contains metadata about the answer and the document from which it originates.',
  ),
  'question?': type('string').describe('The corresponding FAQ question.'),
  'source?': type('string').describe(
    'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
  ),
}).describe('Represents answer from "frequently asked questions".')

export type GoogleCloudDialogflowV2beta1FaqAnswer =
  typeof GoogleCloudDialogflowV2beta1FaqAnswerSchema.infer

export const GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema = type({
  'articleAnswers?': type(GoogleCloudDialogflowV2beta1ArticleAnswerSchema)
    .array()
    .describe('Output only. Articles ordered by score in descending order.'),
  'contextSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesResponse.context_size field in the request if there aren't that many messages in the conversation.",
  ),
  'latestMessage?': type('string').describe(
    'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
  ),
}).describe('The response message for Participants.SuggestArticles.')

export type GoogleCloudDialogflowV2beta1SuggestArticlesResponse =
  typeof GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema.infer

export const GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema = type({
  'contextSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
  ),
  'faqAnswers?': type(GoogleCloudDialogflowV2beta1FaqAnswerSchema)
    .array()
    .describe('Output only. Answers extracted from FAQ documents.'),
  'latestMessage?': type('string').describe(
    'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
  ),
}).describe('The request message for Participants.SuggestFaqAnswers.')

export type GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponse =
  typeof GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema.infer

export const GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema = type({
  'answerRecord?': type('string').describe(
    'The name of answer record, in the format of "projects//locations//answerRecords/"',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'reply?': type('string').describe('The content of the reply.'),
}).describe('Represents a smart reply answer.')

export type GoogleCloudDialogflowV2beta1SmartReplyAnswer =
  typeof GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema.infer

export const GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema = type({
  'contextSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
  ),
  'latestMessage?': type('string').describe(
    'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
  ),
  'smartReplyAnswers?': type(GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema)
    .array()
    .describe(
      'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
    ),
}).describe('The response message for Participants.SuggestSmartReplies.')

export type GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponse =
  typeof GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema.infer

export const GoogleCloudDialogflowV2beta1SuggestionResultSchema = type({
  'error?': GoogleRpcStatusSchema.describe('Error status if the request failed.'),
  'suggestArticlesResponse?': GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema.describe(
    'SuggestArticlesResponse if request is for ARTICLE_SUGGESTION.',
  ),
  'suggestFaqAnswersResponse?':
    GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema.describe(
      'SuggestFaqAnswersResponse if request is for FAQ_ANSWER.',
    ),
  'suggestSmartRepliesResponse?':
    GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema.describe(
      'SuggestSmartRepliesResponse if request is for SMART_REPLY.',
    ),
}).describe(
  'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
)

export type GoogleCloudDialogflowV2beta1SuggestionResult =
  typeof GoogleCloudDialogflowV2beta1SuggestionResultSchema.infer

export const GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema = type({
  'conversation?': type('string').describe(
    'The conversation this notification refers to. Format: `projects//conversations/`.',
  ),
  'participant?': type('string').describe(
    'The participant that the suggestion is compiled for. And This field is used to call Participants.ListSuggestions API. Format: `projects//conversations//participants/`. It will not be set in legacy workflow. HumanAgentAssistantConfig.name for more information.',
  ),
  'suggestionResults?': type(GoogleCloudDialogflowV2beta1SuggestionResultSchema)
    .array()
    .describe(
      'The suggestion results payload that this notification refers to. It will only be set when HumanAgentAssistantConfig.SuggestionConfig.group_suggestion_responses sets to true.',
    ),
}).describe(
  'Output only. Represents a notification sent to Pub/Sub subscribers for agent assistant events in a specific conversation.',
)

export type GoogleCloudDialogflowV2beta1HumanAgentAssistantEvent =
  typeof GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema.infer

export const GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema = type({
  'warnings?': type(GoogleRpcStatusSchema)
    .array()
    .describe('Includes details about skipped documents or any other warnings.'),
}).describe('Response message for Documents.ImportDocuments.')

export type GoogleCloudDialogflowV2beta1ImportDocumentsResponse =
  typeof GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema.infer

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema = type({
  'answer?': type('string').describe(
    'The piece of text from the `source` knowledge base document that answers this conversational query.',
  ),
  'faqQuestion?': type('string').describe(
    'The corresponding FAQ question if the answer was extracted from a FAQ Document, empty otherwise.',
  ),
  'matchConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The system's confidence score that this Knowledge answer is a good match for this conversational query. The range is from 0.0 (completely uncertain) to 1.0 (completely certain). Note: The confidence score is likely to vary somewhat (possibly even for identical requests), as the underlying model is under constant improvement. It may be deprecated in the future. We recommend using `match_confidence_level` which should be generally more stable.",
    ),
  'matchConfidenceLevel?': type(
    "'MATCH_CONFIDENCE_LEVEL_UNSPECIFIED' | 'LOW' | 'MEDIUM' | 'HIGH'",
  ).describe(
    "The system's confidence level that this knowledge answer is a good match for this conversational query. NOTE: The confidence level for a given `` pair may change without notice, as it depends on models that are constantly being improved. However, it will change less frequently than the confidence score below, and should be preferred for referencing the quality of an answer.",
  ),
  'source?': type('string').describe(
    'Indicates which Knowledge Document this answer was extracted from. Format: `projects//knowledgeBases//documents/`.',
  ),
}).describe('An answer from Knowledge Connector.')

export type GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswer =
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema.infer

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema = type({
  'answers?': type(GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema)
    .array()
    .describe('A list of answers from Knowledge Connector.'),
}).describe('Represents the result of querying a Knowledge base.')

export type GoogleCloudDialogflowV2beta1KnowledgeAnswers =
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema.infer

export const GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema = type({
  'exportOperationMetadata?': GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema.describe(
    'Metadata for the Export Data Operation such as the destination of export.',
  ),
  'knowledgeBase?': type('string').describe(
    'The name of the knowledge base interacted with during the operation.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE'").describe(
    'Required. Output only. The current state of this operation.',
  ),
}).describe('Metadata in google::longrunning::Operation for Knowledge operations.')

export type GoogleCloudDialogflowV2beta1KnowledgeOperationMetadata =
  typeof GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema = type({
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
  ),
  'source?': type('string').describe(
    'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
  ),
  'version?': type('string').describe(
    'Optional. The version of the protocol used for this request. This field is AoG-specific.',
  ),
}).describe(
  'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
)

export type GoogleCloudDialogflowV2beta1OriginalDetectIntentRequest =
  typeof GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema.infer

export const GoogleCloudDialogflowV2beta1QueryResultSchema = type({
  'action?': type('string').describe('The action name from the matched intent.'),
  'allRequiredParamsPresent?': type('boolean').describe(
    "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
  ),
  'cancelsSlotFilling?': type('boolean').describe(
    'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
  ),
  'diagnosticInfo?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
  ),
  'fulfillmentMessages?': type(GoogleCloudDialogflowV2beta1IntentMessageSchema)
    .array()
    .describe('The collection of rich messages to present to the user.'),
  'fulfillmentText?': type('string').describe(
    'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
  ),
  'intent?': GoogleCloudDialogflowV2beta1IntentSchema.describe(
    'The intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name`, `display_name`, `end_interaction` and `is_fallback`.',
  ),
  'intentDetectionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
    ),
  'knowledgeAnswers?': GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema.describe(
    'The result from Knowledge Connector (if any), ordered by decreasing `KnowledgeAnswers.match_confidence`.',
  ),
  'languageCode?': type('string').describe(
    'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
  ),
  'outputContexts?': type(GoogleCloudDialogflowV2beta1ContextSchema)
    .array()
    .describe(
      'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
    ),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
  ),
  'queryText?': type('string').describe(
    'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
  ),
  'sentimentAnalysisResult?': GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema.describe(
    'The sentiment analysis result, which depends on the `sentiment_analysis_request_config` specified in the request.',
  ),
  'speechRecognitionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
    ),
  'webhookPayload?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
  ),
  'webhookSource?': type('string').describe(
    'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
  ),
}).describe('Represents the result of conversational query or event processing.')

export type GoogleCloudDialogflowV2beta1QueryResult =
  typeof GoogleCloudDialogflowV2beta1QueryResultSchema.infer

export const GoogleCloudDialogflowV2beta1SessionEntityTypeSchema = type({
  'entities?': type(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema)
    .array()
    .describe('Required. The collection of entities associated with this session entity type.'),
  'entityOverrideMode?': type(
    "'ENTITY_OVERRIDE_MODE_UNSPECIFIED' | 'ENTITY_OVERRIDE_MODE_OVERRIDE' | 'ENTITY_OVERRIDE_MODE_SUPPLEMENT'",
  ).describe(
    'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
  ),
  'name?': type('string').describe(
    "Required. The unique identifier of this session entity type. Supported formats: - `projects//agent/sessions//entityTypes/` - `projects//locations//agent/sessions//entityTypes/` - `projects//agent/environments//users//sessions//entityTypes/` - `projects//locations//agent/environments/ /users//sessions//entityTypes/` If `Location ID` is not specified we assume default 'us' location. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
  ),
}).describe(
  'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
)

export type GoogleCloudDialogflowV2beta1SessionEntityType =
  typeof GoogleCloudDialogflowV2beta1SessionEntityTypeSchema.infer

export const GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema = type({
  'conversationProfile?': type('string').describe(
    'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
  ),
  'createTime?': type('string').describe(
    'Timestamp whe the request was created. The time is measured on server side.',
  ),
  'participantRole?': type(
    "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER'",
  ).describe(
    'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
  ),
  'suggestionFeatureType?': type(
    "'TYPE_UNSPECIFIED' | 'ARTICLE_SUGGESTION' | 'FAQ' | 'SMART_REPLY' | 'CONVERSATION_SUMMARIZATION'",
  ).describe('Required. The type of the suggestion feature to add or update.'),
}).describe('Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.')

export type GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadata =
  typeof GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema.infer

export const GoogleCloudDialogflowV2beta1WebhookRequestSchema = type({
  'alternativeQueryResults?': type(GoogleCloudDialogflowV2beta1QueryResultSchema)
    .array()
    .describe('Alternative query results from KnowledgeService.'),
  'originalDetectIntentRequest?':
    GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema.describe(
      'Optional. The contents of the original request that was passed to `[Streaming]DetectIntent` call.',
    ),
  'queryResult?': GoogleCloudDialogflowV2beta1QueryResultSchema.describe(
    'The result of the conversational query or event processing. Contains the same value as `[Streaming]DetectIntentResponse.query_result`.',
  ),
  'responseId?': type('string').describe(
    'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
  ),
  'session?': type('string').describe(
    'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Supported formats: - `projects//agent/sessions/, - `projects//locations//agent/sessions/`, - `projects//agent/environments//users//sessions/`, - `projects//locations//agent/environments//users//sessions/`,',
  ),
}).describe('The request message for a webhook call.')

export type GoogleCloudDialogflowV2beta1WebhookRequest =
  typeof GoogleCloudDialogflowV2beta1WebhookRequestSchema.infer

export const GoogleCloudDialogflowV2beta1WebhookResponseSchema = type({
  'endInteraction?': type('boolean').describe(
    'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
  ),
  'followupEventInput?': GoogleCloudDialogflowV2beta1EventInputSchema.describe(
    'Optional. Invokes the supplied events. When this field is set, Dialogflow ignores the `fulfillment_text`, `fulfillment_messages`, and `payload` fields.',
  ),
  'fulfillmentMessages?': type(GoogleCloudDialogflowV2beta1IntentMessageSchema)
    .array()
    .describe(
      'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
    ),
  'fulfillmentText?': type('string').describe(
    'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
  ),
  'liveAgentHandoff?': type('boolean').describe(
    'Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
  ),
  'outputContexts?': type(GoogleCloudDialogflowV2beta1ContextSchema)
    .array()
    .describe(
      'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
    ),
  'payload?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
  ),
  'sessionEntityTypes?': type(GoogleCloudDialogflowV2beta1SessionEntityTypeSchema)
    .array()
    .describe(
      'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
    ),
  'source?': type('string').describe(
    'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
  ),
}).describe(
  'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
)

export type GoogleCloudDialogflowV2beta1WebhookResponse =
  typeof GoogleCloudDialogflowV2beta1WebhookResponseSchema.infer

export const GoogleCloudDialogflowV3alpha1TurnSignalsSchema = type({
  'agentEscalated?': type('boolean').describe(
    'Whether agent responded with LiveAgentHandoff fulfillment.',
  ),
  'dtmfUsed?': type('boolean').describe('Whether user was using DTMF input.'),
  'failureReasons?': type("'FAILURE_REASON_UNSPECIFIED' | 'FAILED_INTENT' | 'FAILED_WEBHOOK'")
    .array()
    .describe('Failure reasons of the turn.'),
  'noMatch?': type('boolean').describe('Whether NLU predicted NO_MATCH.'),
  'noUserInput?': type('boolean').describe('Whether user provided no input.'),
  'reachedEndPage?': type('boolean').describe('Whether turn resulted in End Session page.'),
  'triggeredAbandonmentEvent?': type('boolean').describe(
    'Whether agent has triggered the event corresponding to user abandoning the conversation.',
  ),
  'userEscalated?': type('boolean').describe(
    'Whether user was specifically asking for a live agent.',
  ),
  'webhookStatuses?': type('string[]').describe(
    'Human-readable statuses of the webhooks triggered during this turn.',
  ),
}).describe('Collection of all signals that were extracted for a single turn of the conversation.')

export type GoogleCloudDialogflowV3alpha1TurnSignals =
  typeof GoogleCloudDialogflowV3alpha1TurnSignalsSchema.infer

export const GoogleCloudDialogflowV3alpha1ConversationSignalsSchema = type({
  'turnSignals?': GoogleCloudDialogflowV3alpha1TurnSignalsSchema.describe(
    'Required. Turn signals for the current turn.',
  ),
}).describe(
  'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
)

export type GoogleCloudDialogflowV3alpha1ConversationSignals =
  typeof GoogleCloudDialogflowV3alpha1ConversationSignalsSchema.infer

export const GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema = type({
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE'").describe(
    'Required. Output only. The current state of this operation.',
  ),
}).describe('Metadata in google::longrunning::Operation for Knowledge operations.')

export type GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadata =
  typeof GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.infer

export const GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for CreateDocument operation.')

export type GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadata =
  typeof GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for DeleteDocument operation.')

export type GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadata =
  typeof GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for ImportDocuments operation.')

export type GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadata =
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema.infer

export const GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema = type({
  'warnings?': type(GoogleRpcStatusSchema)
    .array()
    .describe('Includes details about skipped documents or any other warnings.'),
}).describe('Response message for Documents.ImportDocuments.')

export type GoogleCloudDialogflowV3alpha1ImportDocumentsResponse =
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema.infer

export const GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for ReloadDocument operation.')

export type GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadata =
  typeof GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema.infer

export const GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema = type({
  'genericMetadata?': GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema.describe(
    'The generic information of the operation.',
  ),
}).describe('Metadata for UpdateDocument operation.')

export type GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadata =
  typeof GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema.infer

export const GoogleCloudLocationLocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type GoogleCloudLocationLocation = typeof GoogleCloudLocationLocationSchema.infer

export const GoogleCloudLocationListLocationsResponseSchema = type({
  'locations?': type(GoogleCloudLocationLocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type GoogleCloudLocationListLocationsResponse =
  typeof GoogleCloudLocationListLocationsResponseSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ agent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'type?':
        "'COVERAGE_TYPE_UNSPECIFIED' | 'INTENT' | 'PAGE_TRANSITION' | 'TRANSITION_ROUTE_GROUP'",
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema['~standard'],
  },
})

export const postV3beta1BaseVersionCompareVersionsHandler = defineHandler({
  param: { '~standard': type({ baseVersion: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema['~standard'],
  },
})

export const postV3beta1EnvironmentDeployFlowHandler = defineHandler({
  param: { '~standard': type({ environment: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV3beta1EnvironmentRunContinuousTestHandler = defineHandler({
  param: { '~standard': type({ environment: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV3beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const deleteV3beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV3beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema['~standard'] },
})

export const getV3beta1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudLocationListLocationsResponseSchema['~standard'] },
})

export const getV3beta1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV3beta1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV3beta1NameExportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV3beta1NameLoadHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV3beta1NameLookupEnvironmentHistoryHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema['~standard'],
  },
})

export const postV3beta1NameRestoreHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV3beta1NameRunHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV3beta1NameStartHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ExperimentSchema['~standard'] },
})

export const postV3beta1NameStopHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ExperimentSchema['~standard'] },
})

export const postV3beta1NameTrainHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV3beta1NameValidateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema['~standard'] },
})

export const getV3beta1ParentAgentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema['~standard'] },
})

export const postV3beta1ParentAgentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1AgentSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1AgentSchema['~standard'] },
})

export const getV3beta1ParentChangelogsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema['~standard'],
  },
})

export const getV3beta1ParentContinuousTestResultsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema['~standard'],
  },
})

export const getV3beta1ParentDeploymentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema['~standard'],
  },
})

export const getV3beta1ParentEntityTypesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema['~standard'],
  },
})

export const postV3beta1ParentEntityTypesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema['~standard'] },
})

export const getV3beta1ParentEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema['~standard'],
  },
})

export const postV3beta1ParentEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1EnvironmentSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV3beta1ParentExperimentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema['~standard'],
  },
})

export const postV3beta1ParentExperimentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1ExperimentSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ExperimentSchema['~standard'] },
})

export const getV3beta1ParentFlowsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema['~standard'] },
})

export const postV3beta1ParentFlowsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1FlowSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1FlowSchema['~standard'] },
})

export const postV3beta1ParentFlowsImportHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV3beta1ParentIntentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'intentView?': "'INTENT_VIEW_UNSPECIFIED' | 'INTENT_VIEW_PARTIAL' | 'INTENT_VIEW_FULL'",
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema['~standard'] },
})

export const postV3beta1ParentIntentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1IntentSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1IntentSchema['~standard'] },
})

export const getV3beta1ParentPagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema['~standard'] },
})

export const postV3beta1ParentPagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1PageSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1PageSchema['~standard'] },
})

export const getV3beta1ParentResultsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema['~standard'],
  },
})

export const getV3beta1ParentSecuritySettingsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema['~standard'],
  },
})

export const postV3beta1ParentSecuritySettingsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema['~standard'] },
})

export const getV3beta1ParentTestCasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'TEST_CASE_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema['~standard'] },
})

export const postV3beta1ParentTestCasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1TestCaseSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1TestCaseSchema['~standard'] },
})

export const postV3beta1ParentTestCasesBatchDeleteHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV3beta1ParentTestCasesBatchRunHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV3beta1ParentTestCasesExportHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV3beta1ParentTestCasesImportHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV3beta1ParentTransitionRouteGroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema['~standard'],
  },
})

export const postV3beta1ParentTransitionRouteGroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema['~standard'] },
})

export const getV3beta1ParentVersionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema['~standard'] },
})

export const postV3beta1ParentVersionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1VersionSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV3beta1ParentWebhooksHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema['~standard'] },
})

export const postV3beta1ParentWebhooksHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1WebhookSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1WebhookSchema['~standard'] },
})

export const postV3beta1SessionDetectIntentHandler = defineHandler({
  param: { '~standard': type({ session: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema['~standard'] },
})

export const postV3beta1SessionFulfillIntentHandler = defineHandler({
  param: { '~standard': type({ session: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema['~standard'] },
})

export const postV3beta1SessionMatchIntentHandler = defineHandler({
  param: { '~standard': type({ session: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema['~standard'] },
})
