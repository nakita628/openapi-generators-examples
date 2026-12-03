import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleCloudDialogflowCxV3InputAudioConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioEncoding: v.pipe(
          v.picklist([
            'AUDIO_ENCODING_UNSPECIFIED',
            'AUDIO_ENCODING_LINEAR_16',
            'AUDIO_ENCODING_FLAC',
            'AUDIO_ENCODING_MULAW',
            'AUDIO_ENCODING_AMR',
            'AUDIO_ENCODING_AMR_WB',
            'AUDIO_ENCODING_OGG_OPUS',
            'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE',
          ]),
          v.description('Required. Audio encoding of the audio content to process.'),
        ),
        enableWordInfo: v.pipe(
          v.boolean(),
          v.description(
            "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
          ),
        ),
        modelVariant: v.pipe(
          v.picklist([
            'SPEECH_MODEL_VARIANT_UNSPECIFIED',
            'USE_BEST_AVAILABLE',
            'USE_STANDARD',
            'USE_ENHANCED',
          ]),
          v.description('Optional. Which variant of the Speech model to use.'),
        ),
        phraseHints: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
          ),
        ),
        sampleRateHertz: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
          ),
        ),
        singleUtterance: v.pipe(
          v.boolean(),
          v.description(
            "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
          ),
        ),
      }),
    ),
    v.description('Instructs the speech recognizer on how to process the audio content.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3InputAudioConfig' }),
)

export type GoogleCloudDialogflowCxV3InputAudioConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3InputAudioConfigSchema
>

export const GoogleCloudDialogflowCxV3AudioInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audio: v.pipe(
          v.string(),
          v.description(
            'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
          ),
        ),
        config: v.pipe(
          GoogleCloudDialogflowCxV3InputAudioConfigSchema,
          v.description(
            'Required. Instructs the speech recognizer how to process the speech audio.',
          ),
        ),
      }),
    ),
    v.description('Represents the natural speech audio to be processed.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3AudioInput' }),
)

export type GoogleCloudDialogflowCxV3AudioInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3AudioInputSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'GoogleRpcStatus' }),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleCloudDialogflowCxV3TestErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The status associated with the test.'),
        ),
        testCase: v.pipe(v.string(), v.description('The test case resource name.')),
        testTime: v.pipe(v.string(), v.description('The timestamp when the test was completed.')),
      }),
    ),
    v.description('Error info for running a test.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TestError' }),
)

export type GoogleCloudDialogflowCxV3TestError = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TestErrorSchema
>

export const GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(GoogleCloudDialogflowCxV3TestErrorSchema),
          v.description('The test errors.'),
        ),
      }),
    ),
    v.description('Metadata returned for the TestCases.BatchRunTestCases long running operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3BatchRunTestCasesMetadata' }),
)

export type GoogleCloudDialogflowCxV3BatchRunTestCasesMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3DtmfInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        digits: v.pipe(v.string(), v.description('The dtmf digits.')),
        finishDigit: v.pipe(v.string(), v.description('The finish digit (if any).')),
      }),
    ),
    v.description('Represents the input for dtmf event.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3DtmfInput' }),
)

export type GoogleCloudDialogflowCxV3DtmfInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3DtmfInputSchema
>

export const GoogleCloudDialogflowCxV3EventInputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ event: v.pipe(v.string(), v.description('Name of the event.')) })),
    v.description('Represents the event to trigger.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3EventInput' }),
)

export type GoogleCloudDialogflowCxV3EventInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3EventInputSchema
>

export const GoogleCloudDialogflowCxV3IntentInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intent: v.pipe(
          v.string(),
          v.description(
            'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3IntentInput' }),
)

export type GoogleCloudDialogflowCxV3IntentInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3IntentInputSchema
>

export const GoogleCloudDialogflowCxV3TextInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        text: v.pipe(
          v.string(),
          v.description(
            'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
          ),
        ),
      }),
    ),
    v.description('Represents the natural language text to be processed.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TextInput' }),
)

export type GoogleCloudDialogflowCxV3TextInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TextInputSchema
>

export const GoogleCloudDialogflowCxV3QueryInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audio: v.pipe(
          GoogleCloudDialogflowCxV3AudioInputSchema,
          v.description('The natural language speech audio to be processed.'),
        ),
        dtmf: v.pipe(
          GoogleCloudDialogflowCxV3DtmfInputSchema,
          v.description('The DTMF event to be handled.'),
        ),
        event: v.pipe(
          GoogleCloudDialogflowCxV3EventInputSchema,
          v.description('The event to be triggered.'),
        ),
        intent: v.pipe(
          GoogleCloudDialogflowCxV3IntentInputSchema,
          v.description('The intent to be triggered.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
          ),
        ),
        text: v.pipe(
          GoogleCloudDialogflowCxV3TextInputSchema,
          v.description('The natural language text to be processed.'),
        ),
      }),
    ),
    v.description(
      'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3QueryInput' }),
)

export type GoogleCloudDialogflowCxV3QueryInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3QueryInputSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableSentimentAnalysis: v.pipe(
          v.boolean(),
          v.description('Whether sentiment analysis is enabled.'),
        ),
        injectedParameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Parameters that need to be injected into the conversation during intent detection.',
          ),
        ),
        input: v.pipe(
          GoogleCloudDialogflowCxV3QueryInputSchema,
          v.description('Supports text input, event input, dtmf input in the test case.'),
        ),
        isWebhookEnabled: v.pipe(
          v.boolean(),
          v.description(
            'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
          ),
        ),
      }),
    ),
    v.description('The input from the human user.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ConversationTurnUserInput' }),
)

export type GoogleCloudDialogflowCxV3ConversationTurnUserInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metadata: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description("Custom metadata. Dialogflow doesn't impose any structure on this."),
        ),
      }),
    ),
    v.description(
      "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessageConversationSuccess' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessageConversationSuccess = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessageEndInteraction' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessageEndInteraction = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metadata: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
          ),
        ),
      }),
    ),
    v.description(
      'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoff' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoff = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPlaybackInterruption: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
          ),
          v.metadata({ readOnly: true }),
        ),
        audio: v.pipe(
          v.string(),
          v.description(
            "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
          ),
        ),
      }),
    ),
    v.description('Represents one segment of audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegment' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegment = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.pipe(
          v.array(GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema),
          v.description('Segments this audio response is composed of.'),
        ),
      }),
    ),
    v.description(
      'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessageMixedAudio' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudio = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPlaybackInterruption: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
          ),
          v.metadata({ readOnly: true }),
        ),
        ssml: v.pipe(
          v.string(),
          v.description(
            'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
          ),
        ),
        text: v.pipe(v.string(), v.description('The raw text to be synthesized.')),
      }),
    ),
    v.description(
      'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessageOutputAudioText' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessageOutputAudioText = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPlaybackInterruption: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
          ),
          v.metadata({ readOnly: true }),
        ),
        audioUri: v.pipe(
          v.string(),
          v.description(
            'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
          ),
        ),
      }),
    ),
    v.description('Specifies an audio clip to be played by the client as part of the response.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessagePlayAudio' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessagePlayAudio = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phoneNumber: v.pipe(
          v.string(),
          v.description(
            'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCall' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCall = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPlaybackInterruption: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
          ),
          v.metadata({ readOnly: true }),
        ),
        text: v.pipe(
          v.array(v.string()),
          v.description('Required. A collection of text responses.'),
        ),
      }),
    ),
    v.description('The text response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessageText' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessageText = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageTextSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
          ),
        ),
        conversationSuccess: v.pipe(
          GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema,
          v.description('Indicates that the conversation succeeded.'),
        ),
        endInteraction: v.pipe(
          GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema,
          v.description(
            "Output only. A signal that indicates the interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only when the conversation reaches `END_SESSION` page. It is not supposed to be defined by the user. It's guaranteed that there is at most one such message in each response.",
          ),
          v.metadata({ readOnly: true }),
        ),
        liveAgentHandoff: v.pipe(
          GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema,
          v.description('Hands off conversation to a human agent.'),
        ),
        mixedAudio: v.pipe(
          GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema,
          v.description(
            'Output only. An audio response message composed of both the synthesized Dialogflow agent responses and responses defined via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
          ),
          v.metadata({ readOnly: true }),
        ),
        outputAudioText: v.pipe(
          GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema,
          v.description(
            'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
          ),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Returns a response containing a custom, platform-specific payload.'),
        ),
        playAudio: v.pipe(
          GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema,
          v.description(
            'Signal that the client should play an audio clip hosted at a client-specific URI. Dialogflow uses this to construct mixed_audio. However, Dialogflow itself does not try to read or process the URI in any way.',
          ),
        ),
        telephonyTransferCall: v.pipe(
          GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema,
          v.description(
            'A signal that the client should transfer the phone call connected to this agent to a third-party endpoint.',
          ),
        ),
        text: v.pipe(
          GoogleCloudDialogflowCxV3ResponseMessageTextSchema,
          v.description('Returns a text response.'),
        ),
      }),
    ),
    v.description(
      'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ResponseMessage' }),
)

export type GoogleCloudDialogflowCxV3ResponseMessage = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ResponseMessageSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesType = {
  cases?:
    | v.InferOutput<typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema>[]
    | undefined
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: v.GenericSchema<GoogleCloudDialogflowCxV3FulfillmentConditionalCasesType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          cases: v.pipe(
            v.array(v.lazy(() => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema)),
            v.description('A list of cascading if-else conditions.'),
          ),
        }),
      ),
      v.description(
        'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
      ),
    ),
    v.metadata({ ref: 'GoogleCloudDialogflowCxV3FulfillmentConditionalCases' }),
  )

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCases = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseType = {
  caseContent?:
    | v.InferOutput<
        typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema
      >[]
    | undefined
  condition?: string | undefined
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: v.GenericSchema<GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          caseContent: v.pipe(
            v.array(
              v.lazy(
                () => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema,
              ),
            ),
            v.description('A list of case content.'),
          ),
          condition: v.pipe(
            v.string(),
            v.description(
              'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
            ),
          ),
        }),
      ),
      v.description(
        'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
      ),
    ),
    v.metadata({ ref: 'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase' }),
  )

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema
>

type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentType = {
  additionalCases?:
    | v.InferOutput<typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema>
    | undefined
  message?: v.InferOutput<typeof GoogleCloudDialogflowCxV3ResponseMessageSchema> | undefined
}

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: v.GenericSchema<GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          additionalCases: v.pipe(
            v.lazy(() => GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema),
            v.description('Additional cases to be evaluated.'),
          ),
          message: v.pipe(
            GoogleCloudDialogflowCxV3ResponseMessageSchema,
            v.description('Returned message.'),
          ),
        }),
      ),
      v.description('The list of messages or conditional cases to activate for this case.'),
    ),
    v.metadata({ ref: 'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent' }),
  )

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameter: v.pipe(v.string(), v.description('Display name of the parameter.')),
        value: v.pipe(
          v.any(),
          v.description('The new value of the parameter. A null value clears the parameter.'),
        ),
      }),
    ),
    v.description('Setting a parameter value.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3FulfillmentSetParameterAction' }),
)

export type GoogleCloudDialogflowCxV3FulfillmentSetParameterAction = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conditionalCases: v.pipe(
          v.array(GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema),
          v.description('Conditional cases for this fulfillment.'),
        ),
        messages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3ResponseMessageSchema),
          v.description('The list of rich message responses to present to the user.'),
        ),
        returnPartialResponses: v.pipe(
          v.boolean(),
          v.description(
            'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
          ),
        ),
        setParameterActions: v.pipe(
          v.array(GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema),
          v.description('Set parameter values before executing the webhook.'),
        ),
        tag: v.pipe(
          v.string(),
          v.description(
            'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
          ),
        ),
        webhook: v.pipe(
          v.string(),
          v.description('The webhook to call. Format: `projects//locations//agents//webhooks/`.'),
        ),
      }),
    ),
    v.description(
      "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3Fulfillment' }),
)

export type GoogleCloudDialogflowCxV3Fulfillment = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3FulfillmentSchema
>

export const GoogleCloudDialogflowCxV3EventHandlerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        event: v.pipe(v.string(), v.description('Required. The name of the event to handle.')),
        name: v.pipe(
          v.string(),
          v.description('Output only. The unique identifier of this event handler.'),
          v.metadata({ readOnly: true }),
        ),
        targetFlow: v.pipe(
          v.string(),
          v.description(
            'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
          ),
        ),
        targetPage: v.pipe(
          v.string(),
          v.description(
            'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
        triggerFulfillment: v.pipe(
          GoogleCloudDialogflowCxV3FulfillmentSchema,
          v.description(
            'The fulfillment to call when the event occurs. Handling webhook errors with a fulfillment enabled with webhook could cause infinite loop. It is invalid to specify such fulfillment for a handler handling webhooks.',
          ),
        ),
      }),
    ),
    v.description(
      'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3EventHandler' }),
)

export type GoogleCloudDialogflowCxV3EventHandler = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3EventHandlerSchema
>

export const GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        initialPromptFulfillment: v.pipe(
          GoogleCloudDialogflowCxV3FulfillmentSchema,
          v.description(
            'Required. The fulfillment to provide the initial prompt that the agent can present to the user in order to fill the parameter.',
          ),
        ),
        repromptEventHandlers: v.pipe(
          v.array(GoogleCloudDialogflowCxV3EventHandlerSchema),
          v.description(
            "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
          ),
        ),
      }),
    ),
    v.description('Configuration for how the filling of a parameter should be handled.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3FormParameterFillBehavior' }),
)

export type GoogleCloudDialogflowCxV3FormParameterFillBehavior = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema
>

export const GoogleCloudDialogflowCxV3FormParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultValue: v.pipe(
          v.any(),
          v.description(
            'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the parameter, unique within the form.',
          ),
        ),
        entityType: v.pipe(
          v.string(),
          v.description(
            'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
          ),
        ),
        fillBehavior: v.pipe(
          GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema,
          v.description('Required. Defines fill behavior for the parameter.'),
        ),
        isList: v.pipe(
          v.boolean(),
          v.description('Indicates whether the parameter represents a list of values.'),
        ),
        redact: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
          ),
        ),
        required: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
          ),
        ),
      }),
    ),
    v.description('Represents a form parameter.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3FormParameter' }),
)

export type GoogleCloudDialogflowCxV3FormParameter = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3FormParameterSchema
>

export const GoogleCloudDialogflowCxV3FormSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameters: v.pipe(
          v.array(GoogleCloudDialogflowCxV3FormParameterSchema),
          v.description('Parameters to collect from the user.'),
        ),
      }),
    ),
    v.description(
      'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3Form' }),
)

export type GoogleCloudDialogflowCxV3Form = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3FormSchema
>

export const GoogleCloudDialogflowCxV3TransitionRouteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          v.string(),
          v.description(
            'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
          ),
        ),
        intent: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Output only. The unique identifier of this transition route.'),
          v.metadata({ readOnly: true }),
        ),
        targetFlow: v.pipe(
          v.string(),
          v.description(
            'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
          ),
        ),
        targetPage: v.pipe(
          v.string(),
          v.description(
            'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
        triggerFulfillment: v.pipe(
          GoogleCloudDialogflowCxV3FulfillmentSchema,
          v.description(
            'The fulfillment to call when the condition is satisfied. At least one of `trigger_fulfillment` and `target` must be specified. When both are defined, `trigger_fulfillment` is executed first.',
          ),
        ),
      }),
    ),
    v.description(
      'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TransitionRoute' }),
)

export type GoogleCloudDialogflowCxV3TransitionRoute = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TransitionRouteSchema
>

export const GoogleCloudDialogflowCxV3PageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('Required. The human-readable name of the page, unique within the flow.'),
        ),
        entryFulfillment: v.pipe(
          GoogleCloudDialogflowCxV3FulfillmentSchema,
          v.description('The fulfillment to call when the session is entering the page.'),
        ),
        eventHandlers: v.pipe(
          v.array(GoogleCloudDialogflowCxV3EventHandlerSchema),
          v.description(
            'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
          ),
        ),
        form: v.pipe(
          GoogleCloudDialogflowCxV3FormSchema,
          v.description(
            'The form associated with the page, used for collecting parameters relevant to the page.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
        transitionRouteGroups: v.pipe(
          v.array(v.string()),
          v.description(
            "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
          ),
        ),
        transitionRoutes: v.pipe(
          v.array(GoogleCloudDialogflowCxV3TransitionRouteSchema),
          v.description(
            'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
          ),
        ),
      }),
    ),
    v.description(
      'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3Page' }),
)

export type GoogleCloudDialogflowCxV3Page = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3PageSchema
>

export const GoogleCloudDialogflowCxV3TestRunDifferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('A description of the diff, showing the actual output vs expected output.'),
        ),
        type: v.pipe(
          v.picklist(['DIFF_TYPE_UNSPECIFIED', 'INTENT', 'PAGE', 'PARAMETERS', 'UTTERANCE']),
          v.description('The type of diff.'),
        ),
      }),
    ),
    v.description('The description of differences between original and replayed agent output.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TestRunDifference' }),
)

export type GoogleCloudDialogflowCxV3TestRunDifference = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TestRunDifferenceSchema
>

export const GoogleCloudDialogflowCxV3IntentParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityType: v.pipe(
          v.string(),
          v.description(
            'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
          ),
        ),
        isList: v.pipe(
          v.boolean(),
          v.description('Indicates whether the parameter represents a list of values.'),
        ),
        redact: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
          ),
        ),
      }),
    ),
    v.description('Represents an intent parameter.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3IntentParameter' }),
)

export type GoogleCloudDialogflowCxV3IntentParameter = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3IntentParameterSchema
>

export const GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameterId: v.pipe(
          v.string(),
          v.description(
            'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
          ),
        ),
        text: v.pipe(v.string(), v.description('Required. The text for this part.')),
      }),
    ),
    v.description('Represents a part of a training phrase.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3IntentTrainingPhrasePart' }),
)

export type GoogleCloudDialogflowCxV3IntentTrainingPhrasePart = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Output only. The unique identifier of the training phrase.'),
        ),
        parts: v.pipe(
          v.array(GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema),
          v.description(
            'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
          ),
        ),
        repeatCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Indicates how many times this example was added to the intent.'),
        ),
      }),
    ),
    v.description('Represents an example that the agent is trained on to identify the intent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3IntentTrainingPhrase' }),
)

export type GoogleCloudDialogflowCxV3IntentTrainingPhrase = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowCxV3IntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the intent, unique within the agent.',
          ),
        ),
        isFallback: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys.contextual" means the intent is a contextual intent.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
          ),
        ),
        parameters: v.pipe(
          v.array(GoogleCloudDialogflowCxV3IntentParameterSchema),
          v.description('The collection of parameters associated with the intent.'),
        ),
        priority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
          ),
        ),
        trainingPhrases: v.pipe(
          v.array(GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema),
          v.description(
            'The collection of training phrases the agent is trained on to identify the intent.',
          ),
        ),
      }),
    ),
    v.description(
      "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent. Next ID: 15",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3Intent' }),
)

export type GoogleCloudDialogflowCxV3Intent = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3IntentSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentPage: v.pipe(
          GoogleCloudDialogflowCxV3PageSchema,
          v.description(
            'The Page on which the utterance was spoken. Only name and displayName will be set.',
          ),
        ),
        diagnosticInfo: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
          ),
        ),
        differences: v.pipe(
          v.array(GoogleCloudDialogflowCxV3TestRunDifferenceSchema),
          v.description(
            'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
          ),
          v.metadata({ readOnly: true }),
        ),
        sessionParameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('The session parameters available to the bot at this point.'),
        ),
        status: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'Response error from the agent in the test result. If set, other output is empty.',
          ),
        ),
        textResponses: v.pipe(
          v.array(GoogleCloudDialogflowCxV3ResponseMessageTextSchema),
          v.description('The text responses from the agent for the turn.'),
        ),
        triggeredIntent: v.pipe(
          GoogleCloudDialogflowCxV3IntentSchema,
          v.description(
            'The Intent that triggered the response. Only name and displayName will be set.',
          ),
        ),
      }),
    ),
    v.description('The output from the virtual agent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutput' }),
)

export type GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        userInput: v.pipe(
          GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema,
          v.description('The user input.'),
        ),
        virtualAgentOutput: v.pipe(
          GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema,
          v.description('The virtual agent output.'),
        ),
      }),
    ),
    v.description(
      'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ConversationTurn' }),
)

export type GoogleCloudDialogflowCxV3ConversationTurn = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ConversationTurnSchema
>

export const GoogleCloudDialogflowCxV3TestCaseResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationTurns: v.pipe(
          v.array(GoogleCloudDialogflowCxV3ConversationTurnSchema),
          v.description(
            'The conversation turns uttered during the test case replay in chronological order.',
          ),
        ),
        environment: v.pipe(
          v.string(),
          v.description(
            'Environment where the test was run. If not set, it indicates the draft environment.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
          ),
        ),
        testResult: v.pipe(
          v.picklist(['TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED']),
          v.description('Whether the test case passed in the agent environment.'),
        ),
        testTime: v.pipe(v.string(), v.description('The time that the test was run.')),
      }),
    ),
    v.description('Represents a result from running a test case in an agent environment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TestCaseResult' }),
)

export type GoogleCloudDialogflowCxV3TestCaseResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TestCaseResultSchema
>

export const GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(
          v.array(GoogleCloudDialogflowCxV3TestCaseResultSchema),
          v.description(
            'The test case results. The detailed conversation turns are empty in this response.',
          ),
        ),
      }),
    ),
    v.description('The response message for TestCases.BatchRunTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3BatchRunTestCasesResponse' }),
)

export type GoogleCloudDialogflowCxV3BatchRunTestCasesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3ContinuousTestResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
          ),
        ),
        result: v.pipe(
          v.picklist(['AGGREGATED_TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED']),
          v.description(
            'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
          ),
        ),
        runTime: v.pipe(v.string(), v.description('Time when the continuous testing run starts.')),
        testCaseResults: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of individual test case results names in this continuous test run.',
          ),
        ),
      }),
    ),
    v.description('Represents a result from running a test case in an agent environment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ContinuousTestResult' }),
)

export type GoogleCloudDialogflowCxV3ContinuousTestResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ContinuousTestResultSchema
>

export const GoogleCloudDialogflowCxV3TurnSignalsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentEscalated: v.pipe(
          v.boolean(),
          v.description('Whether agent responded with LiveAgentHandoff fulfillment.'),
        ),
        dtmfUsed: v.pipe(v.boolean(), v.description('Whether user was using DTMF input.')),
        failureReasons: v.pipe(
          v.array(v.picklist(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK'])),
          v.description('Failure reasons of the turn.'),
        ),
        noMatch: v.pipe(v.boolean(), v.description('Whether NLU predicted NO_MATCH.')),
        noUserInput: v.pipe(v.boolean(), v.description('Whether user provided no input.')),
        reachedEndPage: v.pipe(
          v.boolean(),
          v.description('Whether turn resulted in End Session page.'),
        ),
        userEscalated: v.pipe(
          v.boolean(),
          v.description('Whether user was specifically asking for a live agent.'),
        ),
        webhookStatuses: v.pipe(
          v.array(v.string()),
          v.description('Human-readable statuses of the webhooks triggered during this turn.'),
        ),
      }),
    ),
    v.description(
      'Collection of all signals that were extracted for a single turn of the conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TurnSignals' }),
)

export type GoogleCloudDialogflowCxV3TurnSignals = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TurnSignalsSchema
>

export const GoogleCloudDialogflowCxV3ConversationSignalsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        turnSignals: v.pipe(
          GoogleCloudDialogflowCxV3TurnSignalsSchema,
          v.description('Required. Turn signals for the current turn.'),
        ),
      }),
    ),
    v.description(
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ConversationSignals' }),
)

export type GoogleCloudDialogflowCxV3ConversationSignals = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ConversationSignalsSchema
>

export const GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']),
          v.description('Required. Output only. The current state of this operation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Metadata in google::longrunning::Operation for Knowledge operations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for CreateDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3CreateDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3CreateDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.pipe(
          v.string(),
          v.description(
            'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
          ),
        ),
      }),
    ),
    v.description(
      'Metadata associated with the long running operation for Versions.CreateVersion.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3CreateVersionOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3CreateVersionOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for DeleteDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3DeployFlowMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        testErrors: v.pipe(
          v.array(GoogleCloudDialogflowCxV3TestErrorSchema),
          v.description('Errors of running deployment tests.'),
        ),
      }),
    ),
    v.description('Metadata returned for the Environments.DeployFlow long running operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3DeployFlowMetadata' }),
)

export type GoogleCloudDialogflowCxV3DeployFlowMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3DeployFlowMetadataSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableContinuousRun: v.pipe(
          v.boolean(),
          v.description(
            'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
          ),
        ),
        enablePredeploymentRun: v.pipe(
          v.boolean(),
          v.description(
            'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
          ),
        ),
        testCases: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
          ),
        ),
      }),
    ),
    v.description('The configuration for continuous tests.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig' }),
)

export type GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.pipe(
          v.string(),
          v.description('Required. Format: projects//locations//agents//flows//versions/.'),
        ),
      }),
    ),
    v.description('Configuration for the version.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3EnvironmentVersionConfig' }),
)

export type GoogleCloudDialogflowCxV3EnvironmentVersionConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema
>

export const GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowedCaCerts: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
          ),
        ),
        password: v.pipe(v.string(), v.description('The password for HTTP Basic authentication.')),
        requestHeaders: v.pipe(
          v.record(v.string(), v.string()),
          v.description('The HTTP request headers to send together with webhook requests.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The webhook URI for receiving POST requests. It must use https protocol.',
          ),
        ),
        username: v.pipe(v.string(), v.description('The user name for HTTP Basic authentication.')),
      }),
    ),
    v.description('Represents configuration for a generic web service.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookGenericWebService' }),
)

export type GoogleCloudDialogflowCxV3WebhookGenericWebService = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema
>

export const GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericWebService: v.pipe(
          GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema,
          v.description('Generic Service configuration of this webhook.'),
        ),
        service: v.pipe(
          v.string(),
          v.description(
            'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig' }),
)

export type GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema
>

export const GoogleCloudDialogflowCxV3WebhookSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        disabled: v.pipe(v.boolean(), v.description('Indicates whether the webhook is disabled.')),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the webhook, unique within the agent.',
          ),
        ),
        genericWebService: v.pipe(
          GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema,
          v.description('Configuration for a generic web service.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
          ),
        ),
        serviceDirectory: v.pipe(
          GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema,
          v.description(
            'Configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
          ),
        ),
        timeout: v.pipe(
          v.string(),
          v.description(
            "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
          ),
        ),
      }),
    ),
    v.description(
      "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3Webhook' }),
)

export type GoogleCloudDialogflowCxV3Webhook = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        webhookOverrides: v.pipe(
          v.array(GoogleCloudDialogflowCxV3WebhookSchema),
          v.description(
            'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
          ),
        ),
      }),
    ),
    v.description('Configuration for webhooks.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3EnvironmentWebhookConfig' }),
)

export type GoogleCloudDialogflowCxV3EnvironmentWebhookConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the environment. Format: `projects//locations//agents//environments/`.',
          ),
        ),
        testCasesConfig: v.pipe(
          GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema,
          v.description('The test cases config for continuous tests of this environment.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. Update time of this environment.'),
          v.metadata({ readOnly: true }),
        ),
        versionConfigs: v.pipe(
          v.array(GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema),
          v.description(
            'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
          ),
        ),
        webhookConfig: v.pipe(
          GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema,
          v.description('The webhook configuration for this environment.'),
        ),
      }),
    ),
    v.description(
      'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3Environment' }),
)

export type GoogleCloudDialogflowCxV3Environment = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3EnvironmentSchema
>

export const GoogleCloudDialogflowCxV3DeployFlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deployment: v.pipe(
          v.string(),
          v.description(
            'The name of the flow version Deployment. Format: `projects//locations//agents// environments//deployments/`.',
          ),
        ),
        environment: v.pipe(
          GoogleCloudDialogflowCxV3EnvironmentSchema,
          v.description('The updated environment where the flow is deployed.'),
        ),
      }),
    ),
    v.description('The response message for Environments.DeployFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3DeployFlowResponse' }),
)

export type GoogleCloudDialogflowCxV3DeployFlowResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3DeployFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportAgentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentContent: v.pipe(v.string(), v.description('Uncompressed raw byte content for agent.')),
        agentUri: v.pipe(
          v.string(),
          v.description(
            'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
          ),
        ),
      }),
    ),
    v.description('The response message for Agents.ExportAgent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ExportAgentResponse' }),
)

export type GoogleCloudDialogflowCxV3ExportAgentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ExportAgentResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportFlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flowContent: v.pipe(v.string(), v.description('Uncompressed raw byte content for flow.')),
        flowUri: v.pipe(
          v.string(),
          v.description(
            'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
          ),
        ),
      }),
    ),
    v.description('The response message for Flows.ExportFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ExportFlowResponse' }),
)

export type GoogleCloudDialogflowCxV3ExportFlowResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ExportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ExportTestCasesMetadata' }),
)

export type GoogleCloudDialogflowCxV3ExportTestCasesMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Uncompressed raw byte content for test cases.')),
        gcsUri: v.pipe(
          v.string(),
          v.description(
            'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
          ),
        ),
      }),
    ),
    v.description('The response message for TestCases.ExportTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ExportTestCasesResponse' }),
)

export type GoogleCloudDialogflowCxV3ExportTestCasesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for ImportDocuments operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        warnings: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description('Includes details about skipped documents or any other warnings.'),
        ),
      }),
    ),
    v.description('Response message for Documents.ImportDocuments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ImportDocumentsResponse' }),
)

export type GoogleCloudDialogflowCxV3ImportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowCxV3ImportFlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flow: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
          ),
        ),
      }),
    ),
    v.description('The response message for Flows.ImportFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ImportFlowResponse' }),
)

export type GoogleCloudDialogflowCxV3ImportFlowResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ImportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3TestConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flow: v.pipe(
          v.string(),
          v.description(
            'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
          ),
        ),
        page: v.pipe(
          v.string(),
          v.description(
            'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
          ),
        ),
        trackingParameters: v.pipe(
          v.array(v.string()),
          v.description('Session parameters to be compared when calculating differences.'),
        ),
      }),
    ),
    v.description('Represents configurations for a test case.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TestConfig' }),
)

export type GoogleCloudDialogflowCxV3TestConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TestConfigSchema
>

export const GoogleCloudDialogflowCxV3TestCaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creationTime: v.pipe(
          v.string(),
          v.description('Output only. When the test was created.'),
          v.metadata({ readOnly: true }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
          ),
        ),
        lastTestResult: v.pipe(
          GoogleCloudDialogflowCxV3TestCaseResultSchema,
          v.description('The latest test result.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
          ),
        ),
        notes: v.pipe(
          v.string(),
          v.description('Additional freeform notes about the test case. Limit of 400 characters.'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description(
            'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
          ),
        ),
        testCaseConversationTurns: v.pipe(
          v.array(GoogleCloudDialogflowCxV3ConversationTurnSchema),
          v.description(
            'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
          ),
        ),
        testConfig: v.pipe(
          GoogleCloudDialogflowCxV3TestConfigSchema,
          v.description('Config for the test case.'),
        ),
      }),
    ),
    v.description('Represents a test case.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TestCase' }),
)

export type GoogleCloudDialogflowCxV3TestCase = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TestCaseSchema
>

export const GoogleCloudDialogflowCxV3TestCaseErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The status associated with the test case.'),
        ),
        testCase: v.pipe(GoogleCloudDialogflowCxV3TestCaseSchema, v.description('The test case.')),
      }),
    ),
    v.description('Error info for importing a test.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3TestCaseError' }),
)

export type GoogleCloudDialogflowCxV3TestCaseError = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3TestCaseErrorSchema
>

export const GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(GoogleCloudDialogflowCxV3TestCaseErrorSchema),
          v.description('Errors for failed test cases.'),
        ),
      }),
    ),
    v.description('Metadata returned for the TestCases.ImportTestCases long running operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ImportTestCasesMetadata' }),
)

export type GoogleCloudDialogflowCxV3ImportTestCasesMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        names: v.pipe(
          v.array(v.string()),
          v.description(
            'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
          ),
        ),
      }),
    ),
    v.description('The response message for TestCases.ImportTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ImportTestCasesResponse' }),
)

export type GoogleCloudDialogflowCxV3ImportTestCasesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
          ),
        ),
        justCollected: v.pipe(
          v.boolean(),
          v.description(
            'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
          ),
        ),
        required: v.pipe(
          v.boolean(),
          v.description(
            'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
          ),
        ),
        state: v.pipe(
          v.picklist(['PARAMETER_STATE_UNSPECIFIED', 'EMPTY', 'INVALID', 'FILLED']),
          v.description(
            'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
          ),
        ),
        value: v.pipe(
          v.any(),
          v.description(
            'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
          ),
        ),
      }),
    ),
    v.description('Represents parameter information.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfo' }),
)

export type GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema
>

export const GoogleCloudDialogflowCxV3PageInfoFormInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameterInfo: v.pipe(
          v.array(GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema),
          v.description(
            'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
          ),
        ),
      }),
    ),
    v.description('Represents form information.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3PageInfoFormInfo' }),
)

export type GoogleCloudDialogflowCxV3PageInfoFormInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoSchema
>

export const GoogleCloudDialogflowCxV3PageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentPage: v.pipe(
          v.string(),
          v.description(
            'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
          ),
        ),
        formInfo: v.pipe(
          GoogleCloudDialogflowCxV3PageInfoFormInfoSchema,
          v.description(
            'Optional for both WebhookRequest and WebhookResponse. Information about the form.',
          ),
        ),
      }),
    ),
    v.description('Represents page information communicated to and from the webhook.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3PageInfo' }),
)

export type GoogleCloudDialogflowCxV3PageInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3PageInfoSchema
>

export const GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for ReloadDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(GoogleCloudDialogflowCxV3TestErrorSchema),
          v.description('The test errors.'),
        ),
      }),
    ),
    v.description(
      'Metadata returned for the Environments.RunContinuousTest long running operation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3RunContinuousTestMetadata' }),
)

export type GoogleCloudDialogflowCxV3RunContinuousTestMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        continuousTestResult: v.pipe(
          GoogleCloudDialogflowCxV3ContinuousTestResultSchema,
          v.description('The result for a continuous test run.'),
        ),
      }),
    ),
    v.description('The response message for Environments.RunContinuousTest.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3RunContinuousTestResponse' }),
)

export type GoogleCloudDialogflowCxV3RunContinuousTestResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema
>

export const GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3RunTestCaseMetadata' }),
)

export type GoogleCloudDialogflowCxV3RunTestCaseMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunTestCaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(GoogleCloudDialogflowCxV3TestCaseResultSchema, v.description('The result.')),
      }),
    ),
    v.description('The response message for TestCases.RunTestCase.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3RunTestCaseResponse' }),
)

export type GoogleCloudDialogflowCxV3RunTestCaseResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3RunTestCaseResponseSchema
>

export const GoogleCloudDialogflowCxV3SessionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameters: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
          ),
        ),
        session: v.pipe(
          v.string(),
          v.description(
            'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
          ),
        ),
      }),
    ),
    v.description('Represents session information communicated to and from the webhook.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3SessionInfo' }),
)

export type GoogleCloudDialogflowCxV3SessionInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3SessionInfoSchema
>

export const GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for UpdateDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tag: v.pipe(
          v.string(),
          v.description(
            'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
          ),
        ),
      }),
    ),
    v.description('Represents fulfillment information communicated to the webhook.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfo' }),
)

export type GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        originalValue: v.pipe(
          v.string(),
          v.description('Always present. Original text value extracted from user utterance.'),
        ),
        resolvedValue: v.pipe(
          v.any(),
          v.description(
            'Always present. Structured value for the parameter extracted from user utterance.',
          ),
        ),
      }),
    ),
    v.description('Represents a value for an intent parameter.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValue' }),
)

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValue = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Always present. The display name of the last matched intent.'),
        ),
        lastMatchedIntent: v.pipe(
          v.string(),
          v.description(
            'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
          ),
        ),
        parameters: v.pipe(
          v.record(
            v.string(),
            GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema,
          ),
          v.description(
            "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
          ),
        ),
      }),
    ),
    v.description('Represents intent information communicated to the webhook.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookRequestIntentInfo' }),
)

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        magnitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
          ),
        ),
      }),
    ),
    v.description('Represents the result of sentiment analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResult' }),
)

export type GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectIntentResponseId: v.pipe(
          v.string(),
          v.description(
            'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
          ),
        ),
        dtmfDigits: v.pipe(
          v.string(),
          v.description('If DTMF was provided as input, this field will contain the DTMF digits.'),
        ),
        fulfillmentInfo: v.pipe(
          GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema,
          v.description(
            'Always present. Information about the fulfillment that triggered this webhook call.',
          ),
        ),
        intentInfo: v.pipe(
          GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema,
          v.description('Information about the last matched intent.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('The language code specified in the original request.'),
        ),
        messages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3ResponseMessageSchema),
          v.description(
            'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
          ),
        ),
        pageInfo: v.pipe(
          GoogleCloudDialogflowCxV3PageInfoSchema,
          v.description('Information about page status.'),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Custom data set in QueryParameters.payload.'),
        ),
        sentimentAnalysisResult: v.pipe(
          GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema,
          v.description(
            'The sentiment analysis result of the current user request. The field is filled when sentiment analysis is configured to be enabled for the request.',
          ),
        ),
        sessionInfo: v.pipe(
          GoogleCloudDialogflowCxV3SessionInfoSchema,
          v.description('Information about session status.'),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'If natural language text was provided as input, this field will contain a copy of the text.',
          ),
        ),
        transcript: v.pipe(
          v.string(),
          v.description(
            'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
          ),
        ),
        triggerEvent: v.pipe(
          v.string(),
          v.description(
            'If an event was provided as input, this field will contain the name of the event.',
          ),
        ),
        triggerIntent: v.pipe(
          v.string(),
          v.description(
            'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
          ),
        ),
      }),
    ),
    v.description(
      'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookRequest' }),
)

export type GoogleCloudDialogflowCxV3WebhookRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookRequestSchema
>

export const GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mergeBehavior: v.pipe(
          v.picklist(['MERGE_BEHAVIOR_UNSPECIFIED', 'APPEND', 'REPLACE']),
          v.description('Merge behavior for `messages`.'),
        ),
        messages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3ResponseMessageSchema),
          v.description('The list of rich message responses to present to the user.'),
        ),
      }),
    ),
    v.description('Represents a fulfillment response to the user.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponse' }),
)

export type GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema
>

export const GoogleCloudDialogflowCxV3WebhookResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fulfillmentResponse: v.pipe(
          GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema,
          v.description(
            'The fulfillment response to send to the user. This field can be omitted by the webhook if it does not intend to send any response to the user.',
          ),
        ),
        pageInfo: v.pipe(
          GoogleCloudDialogflowCxV3PageInfoSchema,
          v.description(
            'Information about page status. This field can be omitted by the webhook if it does not intend to modify page status.',
          ),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Value to append directly to QueryResult.webhook_payloads.'),
        ),
        sessionInfo: v.pipe(
          GoogleCloudDialogflowCxV3SessionInfoSchema,
          v.description(
            'Information about session status. This field can be omitted by the webhook if it does not intend to modify session status.',
          ),
        ),
        targetFlow: v.pipe(
          v.string(),
          v.description(
            'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
          ),
        ),
        targetPage: v.pipe(
          v.string(),
          v.description(
            'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
      }),
    ),
    v.description('The response message for a webhook call.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3WebhookResponse' }),
)

export type GoogleCloudDialogflowCxV3WebhookResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3WebhookResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The Google Cloud Storage URI for the exported objects. A URI is of the form: gs://bucket/object-name-or-prefix Whether a full object name, or just a prefix, its usage depends on the Dialogflow operation.',
          ),
        ),
      }),
    ),
    v.description(
      'Google Cloud Storage location for a Dialogflow operation that writes or exports objects (e.g. exported agent or transcripts) outside of Dialogflow.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1GcsDestination' }),
)

export type GoogleCloudDialogflowCxV3beta1GcsDestination = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1GcsDestinationSchema
>

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableInteractionLogging: v.pipe(
          v.boolean(),
          v.description('If true, DF Interaction logging is currently enabled.'),
        ),
        enableStackdriverLogging: v.pipe(
          v.boolean(),
          v.description('If true, StackDriver logging is currently enabled.'),
        ),
      }),
    ),
    v.description('Define behaviors on logging.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettings' }),
)

export type GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettings = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioExportGcsDestination: v.pipe(
          GoogleCloudDialogflowCxV3beta1GcsDestinationSchema,
          v.description(
            'If present, incoming audio is exported by Dialogflow to the configured Google Cloud Storage destination. Exposed at the following levels: - Agent level - Flow level',
          ),
        ),
        loggingSettings: v.pipe(
          GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema,
          v.description(
            'Settings for logging. Settings for Dialogflow History, Contact Center messages, StackDriver logs, and speech logging. Exposed at the following levels: - Agent level.',
          ),
        ),
      }),
    ),
    v.description(
      'Hierarchical advanced settings for agent/flow/page/fulfillment/parameter. Settings exposed at lower level overrides the settings exposed at higher level. Overriding occurs at the sub-setting level. For example, the playback_interruption_settings at fulfillment level only overrides the playback_interruption_settings at the agent level, leaving other settings at the agent level unchanged. DTMF settings does not override each other. DTMF settings set at different levels define DTMF detections running in parallel. Hierarchy: Agent->Flow->Page->Fulfillment/Parameter.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1AdvancedSettings' }),
)

export type GoogleCloudDialogflowCxV3beta1AdvancedSettings = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableSpeechAdaptation: v.pipe(
          v.boolean(),
          v.description('Whether to use speech adaptation for speech recognition.'),
        ),
      }),
    ),
    v.description('Settings related to speech recognition.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1SpeechToTextSettings' }),
)

export type GoogleCloudDialogflowCxV3beta1SpeechToTextSettings = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Optional. The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and ssml_gender. For the list of available voices, please refer to [Supported voices and languages](https://cloud.google.com/text-to-speech/docs/voices).',
          ),
        ),
        ssmlGender: v.pipe(
          v.picklist([
            'SSML_VOICE_GENDER_UNSPECIFIED',
            'SSML_VOICE_GENDER_MALE',
            'SSML_VOICE_GENDER_FEMALE',
            'SSML_VOICE_GENDER_NEUTRAL',
          ]),
          v.description(
            'Optional. The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement. If a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
          ),
        ),
      }),
    ),
    v.description('Description of which voice to use for speech synthesis.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1VoiceSelectionParams' }),
)

export type GoogleCloudDialogflowCxV3beta1VoiceSelectionParams = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema
>

export const GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        effectsProfileId: v.pipe(
          v.array(v.string()),
          v.description(
            "Optional. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given.",
          ),
        ),
        pitch: v.pipe(
          v.number(),
          v.description(
            'Optional. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
          ),
        ),
        speakingRate: v.pipe(
          v.number(),
          v.description(
            'Optional. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
          ),
        ),
        voice: v.pipe(
          GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema,
          v.description('Optional. The desired voice of the synthesized audio.'),
        ),
        volumeGainDb: v.pipe(
          v.number(),
          v.description(
            "Optional. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. We strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
          ),
        ),
      }),
    ),
    v.description('Configuration of how speech should be synthesized.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        synthesizeSpeechConfigs: v.pipe(
          v.record(v.string(), GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema),
          v.description(
            'Configuration of how speech should be synthesized, mapping from language (https://dialogflow.com/docs/reference/language) to SynthesizeSpeechConfig.',
          ),
        ),
      }),
    ),
    v.description('Settings related to speech generating.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TextToSpeechSettings' }),
)

export type GoogleCloudDialogflowCxV3beta1TextToSpeechSettings = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1AgentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        advancedSettings: v.pipe(
          GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema,
          v.description(
            'Hierarchical advanced settings for this agent. The settings exposed at the lower level overrides the settings exposed at the higher level.',
          ),
        ),
        avatarUri: v.pipe(
          v.string(),
          v.description(
            "The URI of the agent's avatar. Avatars are used throughout the Dialogflow console and in the self-hosted [Web Demo](https://cloud.google.com/dialogflow/docs/integrations/web-demo) integration.",
          ),
        ),
        defaultLanguageCode: v.pipe(
          v.string(),
          v.description(
            'Required. Immutable. The default language of the agent as a language tag. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. This field cannot be set by the Agents.UpdateAgent method.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'The description of the agent. The maximum length is 500 characters. If exceeded, the request is rejected.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the agent, unique within the location.',
          ),
        ),
        enableSpellCorrection: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if automatic spell correction is enabled in detect intent requests.',
          ),
        ),
        enableStackdriverLogging: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if stackdriver logging is enabled for the agent. Please use agent.advanced_settings instead.',
          ),
        ),
        locked: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the agent is locked for changes. If the agent is locked, modifications to the agent will be rejected except for RestoreAgent.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the agent. Required for the Agents.UpdateAgent method. Agents.CreateAgent populates the name automatically. Format: `projects//locations//agents/`.',
          ),
        ),
        securitySettings: v.pipe(
          v.string(),
          v.description(
            'Name of the SecuritySettings reference for the agent. Format: `projects//locations//securitySettings/`.',
          ),
        ),
        speechToTextSettings: v.pipe(
          GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema,
          v.description('Speech recognition related settings.'),
        ),
        startFlow: v.pipe(
          v.string(),
          v.description(
            'Immutable. Name of the start flow in this agent. A start flow will be automatically created when the agent is created, and can only be deleted by deleting the agent. Format: `projects//locations//agents//flows/`.',
          ),
        ),
        supportedLanguageCodes: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of all languages supported by the agent (except for the `default_language_code`).',
          ),
        ),
        textToSpeechSettings: v.pipe(
          GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema,
          v.description(
            'Settings on instructing the speech synthesizer on how to generate the output audio content.',
          ),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            'Required. The time zone of the agent from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris.',
          ),
        ),
      }),
    ),
    v.description(
      'Agents are best described as Natural Language Understanding (NLU) modules that transform user requests into actionable data. You can include agents in your app, product, or service to determine user intent and respond to the user in a natural way. After you create an agent, you can add Intents, Entity Types, Flows, Fulfillments, Webhooks, and so on to manage the conversation flows..',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Agent' }),
)

export type GoogleCloudDialogflowCxV3beta1Agent = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1AgentSchema
>

export const GoogleCloudDialogflowCxV3beta1ResourceNameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('Display name.')),
        name: v.pipe(v.string(), v.description('Name.')),
      }),
    ),
    v.description('Resource name and display name.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResourceName' }),
)

export type GoogleCloudDialogflowCxV3beta1ResourceName = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResourceNameSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidationMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(v.string(), v.description('The message detail.')),
        resourceNames: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ResourceNameSchema),
          v.description('The resource names of the resources where the message is found.'),
        ),
        resourceType: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of the resources where the message is found.'),
        ),
        resources: v.pipe(
          v.array(v.string()),
          v.description('The names of the resources where the message is found.'),
        ),
        severity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR']),
          v.description('Indicates the severity of the message.'),
        ),
      }),
    ),
    v.description('Agent/flow validation message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ValidationMessage' }),
)

export type GoogleCloudDialogflowCxV3beta1ValidationMessage = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ValidationMessageSchema
>

export const GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the flow validation result. Format: `projects//locations//agents//flows//validationResult`.',
          ),
        ),
        updateTime: v.pipe(v.string(), v.description('Last time the flow was validated.')),
        validationMessages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ValidationMessageSchema),
          v.description('Contains all validation messages.'),
        ),
      }),
    ),
    v.description('The response message for Flows.GetFlowValidationResult.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FlowValidationResult' }),
)

export type GoogleCloudDialogflowCxV3beta1FlowValidationResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema
>

export const GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flowValidationResults: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema),
          v.description('Contains all flow validation results.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the agent validation result. Format: `projects//locations//agents//validationResult`.',
          ),
        ),
      }),
    ),
    v.description('The response message for Agents.GetAgentValidationResult.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1AgentValidationResult' }),
)

export type GoogleCloudDialogflowCxV3beta1AgentValidationResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema
>

export const GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioEncoding: v.pipe(
          v.picklist([
            'AUDIO_ENCODING_UNSPECIFIED',
            'AUDIO_ENCODING_LINEAR_16',
            'AUDIO_ENCODING_FLAC',
            'AUDIO_ENCODING_MULAW',
            'AUDIO_ENCODING_AMR',
            'AUDIO_ENCODING_AMR_WB',
            'AUDIO_ENCODING_OGG_OPUS',
            'AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE',
          ]),
          v.description('Required. Audio encoding of the audio content to process.'),
        ),
        enableWordInfo: v.pipe(
          v.boolean(),
          v.description(
            "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
          ),
        ),
        modelVariant: v.pipe(
          v.picklist([
            'SPEECH_MODEL_VARIANT_UNSPECIFIED',
            'USE_BEST_AVAILABLE',
            'USE_STANDARD',
            'USE_ENHANCED',
          ]),
          v.description('Optional. Which variant of the Speech model to use.'),
        ),
        phraseHints: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
          ),
        ),
        sampleRateHertz: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
          ),
        ),
        singleUtterance: v.pipe(
          v.boolean(),
          v.description(
            "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
          ),
        ),
      }),
    ),
    v.description('Instructs the speech recognizer on how to process the audio content.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1InputAudioConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1InputAudioConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1AudioInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audio: v.pipe(
          v.string(),
          v.description(
            'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
          ),
        ),
        config: v.pipe(
          GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema,
          v.description(
            'Required. Instructs the speech recognizer how to process the speech audio.',
          ),
        ),
      }),
    ),
    v.description('Represents the natural speech audio to be processed.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1AudioInput' }),
)

export type GoogleCloudDialogflowCxV3beta1AudioInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1AudioInputSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        names: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. Format of test case names: `projects//locations/ /agents//testCases/`.',
          ),
        ),
      }),
    ),
    v.description('The request message for TestCases.BatchDeleteTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1TestErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The status associated with the test.'),
        ),
        testCase: v.pipe(v.string(), v.description('The test case resource name.')),
        testTime: v.pipe(v.string(), v.description('The timestamp when the test was completed.')),
      }),
    ),
    v.description('Error info for running a test.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TestError' }),
)

export type GoogleCloudDialogflowCxV3beta1TestError = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TestErrorSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TestErrorSchema),
          v.description('The test errors.'),
        ),
      }),
    ),
    v.description('Metadata returned for the TestCases.BatchRunTestCases long running operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        environment: v.pipe(
          v.string(),
          v.description(
            'Optional. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
          ),
        ),
        testCases: v.pipe(
          v.array(v.string()),
          v.description('Required. Format: `projects//locations//agents//testCases/`.'),
        ),
      }),
    ),
    v.description('The request message for TestCases.BatchRunTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1DtmfInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        digits: v.pipe(v.string(), v.description('The dtmf digits.')),
        finishDigit: v.pipe(v.string(), v.description('The finish digit (if any).')),
      }),
    ),
    v.description('Represents the input for dtmf event.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1DtmfInput' }),
)

export type GoogleCloudDialogflowCxV3beta1DtmfInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DtmfInputSchema
>

export const GoogleCloudDialogflowCxV3beta1EventInputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ event: v.pipe(v.string(), v.description('Name of the event.')) })),
    v.description('Represents the event to trigger.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1EventInput' }),
)

export type GoogleCloudDialogflowCxV3beta1EventInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EventInputSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intent: v.pipe(
          v.string(),
          v.description(
            'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1IntentInput' }),
)

export type GoogleCloudDialogflowCxV3beta1IntentInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1IntentInputSchema
>

export const GoogleCloudDialogflowCxV3beta1TextInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        text: v.pipe(
          v.string(),
          v.description(
            'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
          ),
        ),
      }),
    ),
    v.description('Represents the natural language text to be processed.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TextInput' }),
)

export type GoogleCloudDialogflowCxV3beta1TextInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TextInputSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audio: v.pipe(
          GoogleCloudDialogflowCxV3beta1AudioInputSchema,
          v.description('The natural language speech audio to be processed.'),
        ),
        dtmf: v.pipe(
          GoogleCloudDialogflowCxV3beta1DtmfInputSchema,
          v.description('The DTMF event to be handled.'),
        ),
        event: v.pipe(
          GoogleCloudDialogflowCxV3beta1EventInputSchema,
          v.description('The event to be triggered.'),
        ),
        intent: v.pipe(
          GoogleCloudDialogflowCxV3beta1IntentInputSchema,
          v.description('The intent to be triggered.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
          ),
        ),
        text: v.pipe(
          GoogleCloudDialogflowCxV3beta1TextInputSchema,
          v.description('The natural language text to be processed.'),
        ),
      }),
    ),
    v.description(
      'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1QueryInput' }),
)

export type GoogleCloudDialogflowCxV3beta1QueryInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1QueryInputSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableSentimentAnalysis: v.pipe(
          v.boolean(),
          v.description('Whether sentiment analysis is enabled.'),
        ),
        injectedParameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Parameters that need to be injected into the conversation during intent detection.',
          ),
        ),
        input: v.pipe(
          GoogleCloudDialogflowCxV3beta1QueryInputSchema,
          v.description('Supports text input, event input, dtmf input in the test case.'),
        ),
        isWebhookEnabled: v.pipe(
          v.boolean(),
          v.description(
            'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
          ),
        ),
      }),
    ),
    v.description('The input from the human user.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ConversationTurnUserInput' }),
)

export type GoogleCloudDialogflowCxV3beta1ConversationTurnUserInput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metadata: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description("Custom metadata. Dialogflow doesn't impose any structure on this."),
        ),
      }),
    ),
    v.description(
      "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccess' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccess = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteraction' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteraction = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metadata: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
          ),
        ),
      }),
    ),
    v.description(
      'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoff' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoff = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPlaybackInterruption: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
          ),
          v.metadata({ readOnly: true }),
        ),
        audio: v.pipe(
          v.string(),
          v.description(
            "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
          ),
        ),
      }),
    ),
    v.description('Represents one segment of audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegment' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegment = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema),
          v.description('Segments this audio response is composed of.'),
        ),
      }),
    ),
    v.description(
      'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudio' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudio = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPlaybackInterruption: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
          ),
          v.metadata({ readOnly: true }),
        ),
        ssml: v.pipe(
          v.string(),
          v.description(
            'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
          ),
        ),
        text: v.pipe(v.string(), v.description('The raw text to be synthesized.')),
      }),
    ),
    v.description(
      'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioText' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioText = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPlaybackInterruption: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
          ),
          v.metadata({ readOnly: true }),
        ),
        audioUri: v.pipe(
          v.string(),
          v.description(
            'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
          ),
        ),
      }),
    ),
    v.description('Specifies an audio clip to be played by the client as part of the response.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudio' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudio = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phoneNumber: v.pipe(
          v.string(),
          v.description(
            'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCall' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCall = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPlaybackInterruption: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
          ),
          v.metadata({ readOnly: true }),
        ),
        text: v.pipe(
          v.array(v.string()),
          v.description('Required. A collection of text responses.'),
        ),
      }),
    ),
    v.description('The text response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageText' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageText = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
          ),
        ),
        conversationSuccess: v.pipe(
          GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema,
          v.description('Indicates that the conversation succeeded.'),
        ),
        endInteraction: v.pipe(
          GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema,
          v.description(
            "Output only. A signal that indicates the interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only when the conversation reaches `END_SESSION` page. It is not supposed to be defined by the user. It's guaranteed that there is at most one such message in each response.",
          ),
          v.metadata({ readOnly: true }),
        ),
        liveAgentHandoff: v.pipe(
          GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema,
          v.description('Hands off conversation to a human agent.'),
        ),
        mixedAudio: v.pipe(
          GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema,
          v.description(
            'Output only. An audio response message composed of both the synthesized Dialogflow agent responses and responses defined via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
          ),
          v.metadata({ readOnly: true }),
        ),
        outputAudioText: v.pipe(
          GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema,
          v.description(
            'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
          ),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Returns a response containing a custom, platform-specific payload.'),
        ),
        playAudio: v.pipe(
          GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema,
          v.description(
            'Signal that the client should play an audio clip hosted at a client-specific URI. Dialogflow uses this to construct mixed_audio. However, Dialogflow itself does not try to read or process the URI in any way.',
          ),
        ),
        telephonyTransferCall: v.pipe(
          GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema,
          v.description(
            'A signal that the client should transfer the phone call connected to this agent to a third-party endpoint.',
          ),
        ),
        text: v.pipe(
          GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema,
          v.description('Returns a text response.'),
        ),
      }),
    ),
    v.description(
      'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessage' }),
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessage = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesType = {
  cases?:
    | v.InferOutput<typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema>[]
    | undefined
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: v.GenericSchema<GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          cases: v.pipe(
            v.array(
              v.lazy(() => GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema),
            ),
            v.description('A list of cascading if-else conditions.'),
          ),
        }),
      ),
      v.description(
        'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
      ),
    ),
    v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases' }),
  )

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseType = {
  caseContent?:
    | v.InferOutput<
        typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema
      >[]
    | undefined
  condition?: string | undefined
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: v.GenericSchema<GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          caseContent: v.pipe(
            v.array(
              v.lazy(
                () =>
                  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema,
              ),
            ),
            v.description('A list of case content.'),
          ),
          condition: v.pipe(
            v.string(),
            v.description(
              'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
            ),
          ),
        }),
      ),
      v.description(
        'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
      ),
    ),
    v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase' }),
  )

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema
>

type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentType = {
  additionalCases?:
    | v.InferOutput<typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema>
    | undefined
  message?: v.InferOutput<typeof GoogleCloudDialogflowCxV3beta1ResponseMessageSchema> | undefined
}

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: v.GenericSchema<GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          additionalCases: v.pipe(
            v.lazy(() => GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema),
            v.description('Additional cases to be evaluated.'),
          ),
          message: v.pipe(
            GoogleCloudDialogflowCxV3beta1ResponseMessageSchema,
            v.description('Returned message.'),
          ),
        }),
      ),
      v.description('The list of messages or conditional cases to activate for this case.'),
    ),
    v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent' }),
  )

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent =
  v.InferOutput<
    typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema
  >

export const GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameter: v.pipe(v.string(), v.description('Display name of the parameter.')),
        value: v.pipe(
          v.any(),
          v.description('The new value of the parameter. A null value clears the parameter.'),
        ),
      }),
    ),
    v.description('Setting a parameter value.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterAction' }),
)

export type GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterAction = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conditionalCases: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema),
          v.description('Conditional cases for this fulfillment.'),
        ),
        messages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema),
          v.description('The list of rich message responses to present to the user.'),
        ),
        returnPartialResponses: v.pipe(
          v.boolean(),
          v.description(
            'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
          ),
        ),
        setParameterActions: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema),
          v.description('Set parameter values before executing the webhook.'),
        ),
        tag: v.pipe(
          v.string(),
          v.description(
            'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
          ),
        ),
        webhook: v.pipe(
          v.string(),
          v.description('The webhook to call. Format: `projects//locations//agents//webhooks/`.'),
        ),
      }),
    ),
    v.description(
      "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Fulfillment' }),
)

export type GoogleCloudDialogflowCxV3beta1Fulfillment = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSchema
>

export const GoogleCloudDialogflowCxV3beta1EventHandlerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        event: v.pipe(v.string(), v.description('Required. The name of the event to handle.')),
        name: v.pipe(
          v.string(),
          v.description('Output only. The unique identifier of this event handler.'),
          v.metadata({ readOnly: true }),
        ),
        targetFlow: v.pipe(
          v.string(),
          v.description(
            'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
          ),
        ),
        targetPage: v.pipe(
          v.string(),
          v.description(
            'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
        triggerFulfillment: v.pipe(
          GoogleCloudDialogflowCxV3beta1FulfillmentSchema,
          v.description(
            'The fulfillment to call when the event occurs. Handling webhook errors with a fulfillment enabled with webhook could cause infinite loop. It is invalid to specify such fulfillment for a handler handling webhooks.',
          ),
        ),
      }),
    ),
    v.description(
      'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1EventHandler' }),
)

export type GoogleCloudDialogflowCxV3beta1EventHandler = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EventHandlerSchema
>

export const GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        initialPromptFulfillment: v.pipe(
          GoogleCloudDialogflowCxV3beta1FulfillmentSchema,
          v.description(
            'Required. The fulfillment to provide the initial prompt that the agent can present to the user in order to fill the parameter.',
          ),
        ),
        repromptEventHandlers: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema),
          v.description(
            "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
          ),
        ),
      }),
    ),
    v.description('Configuration for how the filling of a parameter should be handled.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FormParameterFillBehavior' }),
)

export type GoogleCloudDialogflowCxV3beta1FormParameterFillBehavior = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema
>

export const GoogleCloudDialogflowCxV3beta1FormParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultValue: v.pipe(
          v.any(),
          v.description(
            'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the parameter, unique within the form.',
          ),
        ),
        entityType: v.pipe(
          v.string(),
          v.description(
            'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
          ),
        ),
        fillBehavior: v.pipe(
          GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema,
          v.description('Required. Defines fill behavior for the parameter.'),
        ),
        isList: v.pipe(
          v.boolean(),
          v.description('Indicates whether the parameter represents a list of values.'),
        ),
        redact: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
          ),
        ),
        required: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
          ),
        ),
      }),
    ),
    v.description('Represents a form parameter.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FormParameter' }),
)

export type GoogleCloudDialogflowCxV3beta1FormParameter = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FormParameterSchema
>

export const GoogleCloudDialogflowCxV3beta1FormSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameters: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1FormParameterSchema),
          v.description('Parameters to collect from the user.'),
        ),
      }),
    ),
    v.description(
      'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Form' }),
)

export type GoogleCloudDialogflowCxV3beta1Form = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FormSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          v.string(),
          v.description(
            'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
          ),
        ),
        intent: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Output only. The unique identifier of this transition route.'),
          v.metadata({ readOnly: true }),
        ),
        targetFlow: v.pipe(
          v.string(),
          v.description(
            'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
          ),
        ),
        targetPage: v.pipe(
          v.string(),
          v.description(
            'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
        triggerFulfillment: v.pipe(
          GoogleCloudDialogflowCxV3beta1FulfillmentSchema,
          v.description(
            'The fulfillment to call when the condition is satisfied. At least one of `trigger_fulfillment` and `target` must be specified. When both are defined, `trigger_fulfillment` is executed first.',
          ),
        ),
      }),
    ),
    v.description(
      'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TransitionRoute' }),
)

export type GoogleCloudDialogflowCxV3beta1TransitionRoute = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteSchema
>

export const GoogleCloudDialogflowCxV3beta1PageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('Required. The human-readable name of the page, unique within the flow.'),
        ),
        entryFulfillment: v.pipe(
          GoogleCloudDialogflowCxV3beta1FulfillmentSchema,
          v.description('The fulfillment to call when the session is entering the page.'),
        ),
        eventHandlers: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema),
          v.description(
            'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
          ),
        ),
        form: v.pipe(
          GoogleCloudDialogflowCxV3beta1FormSchema,
          v.description(
            'The form associated with the page, used for collecting parameters relevant to the page.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
        transitionRouteGroups: v.pipe(
          v.array(v.string()),
          v.description(
            "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
          ),
        ),
        transitionRoutes: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
          v.description(
            'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
          ),
        ),
      }),
    ),
    v.description(
      'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Page' }),
)

export type GoogleCloudDialogflowCxV3beta1Page = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1PageSchema
>

export const GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('A description of the diff, showing the actual output vs expected output.'),
        ),
        type: v.pipe(
          v.picklist(['DIFF_TYPE_UNSPECIFIED', 'INTENT', 'PAGE', 'PARAMETERS', 'UTTERANCE']),
          v.description('The type of diff.'),
        ),
      }),
    ),
    v.description('The description of differences between original and replayed agent output.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TestRunDifference' }),
)

export type GoogleCloudDialogflowCxV3beta1TestRunDifference = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityType: v.pipe(
          v.string(),
          v.description(
            'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
          ),
        ),
        isList: v.pipe(
          v.boolean(),
          v.description('Indicates whether the parameter represents a list of values.'),
        ),
        redact: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
          ),
        ),
      }),
    ),
    v.description('Represents an intent parameter.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1IntentParameter' }),
)

export type GoogleCloudDialogflowCxV3beta1IntentParameter = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1IntentParameterSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameterId: v.pipe(
          v.string(),
          v.description(
            'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
          ),
        ),
        text: v.pipe(v.string(), v.description('Required. The text for this part.')),
      }),
    ),
    v.description('Represents a part of a training phrase.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePart' }),
)

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePart = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Output only. The unique identifier of the training phrase.'),
        ),
        parts: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema),
          v.description(
            'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
          ),
        ),
        repeatCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Indicates how many times this example was added to the intent.'),
        ),
      }),
    ),
    v.description(
      'Represents an example that the agent is trained on to identify the intent. Next ID: 15',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1IntentTrainingPhrase' }),
)

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrase = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the intent, unique within the agent.',
          ),
        ),
        isFallback: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys-contextual" means the intent is a contextual intent.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
          ),
        ),
        parameters: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1IntentParameterSchema),
          v.description('The collection of parameters associated with the intent.'),
        ),
        priority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
          ),
        ),
        trainingPhrases: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema),
          v.description(
            'The collection of training phrases the agent is trained on to identify the intent.',
          ),
        ),
      }),
    ),
    v.description(
      "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Intent' }),
)

export type GoogleCloudDialogflowCxV3beta1Intent = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1IntentSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentPage: v.pipe(
          GoogleCloudDialogflowCxV3beta1PageSchema,
          v.description(
            'The Page on which the utterance was spoken. Only name and displayName will be set.',
          ),
        ),
        diagnosticInfo: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
          ),
        ),
        differences: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema),
          v.description(
            'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
          ),
          v.metadata({ readOnly: true }),
        ),
        sessionParameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('The session parameters available to the bot at this point.'),
        ),
        status: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'Response error from the agent in the test result. If set, other output is empty.',
          ),
        ),
        textResponses: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema),
          v.description('The text responses from the agent for the turn.'),
        ),
        triggeredIntent: v.pipe(
          GoogleCloudDialogflowCxV3beta1IntentSchema,
          v.description(
            'The Intent that triggered the response. Only name and displayName will be set.',
          ),
        ),
      }),
    ),
    v.description('The output from the virtual agent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutput' }),
)

export type GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutput = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        userInput: v.pipe(
          GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema,
          v.description('The user input.'),
        ),
        virtualAgentOutput: v.pipe(
          GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema,
          v.description('The virtual agent output.'),
        ),
      }),
    ),
    v.description(
      'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ConversationTurn' }),
)

export type GoogleCloudDialogflowCxV3beta1ConversationTurn = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationTurns: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema),
          v.description(
            'The conversation turns uttered during the test case replay in chronological order.',
          ),
        ),
        environment: v.pipe(
          v.string(),
          v.description(
            'Environment where the test was run. If not set, it indicates the draft environment.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
          ),
        ),
        testResult: v.pipe(
          v.picklist(['TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED']),
          v.description('Whether the test case passed in the agent environment.'),
        ),
        testTime: v.pipe(v.string(), v.description('The time that the test was run.')),
      }),
    ),
    v.description('Represents a result from running a test case in an agent environment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TestCaseResult' }),
)

export type GoogleCloudDialogflowCxV3beta1TestCaseResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseResultSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema),
          v.description(
            'The test case results. The detailed conversation turns are empty in this response.',
          ),
        ),
      }),
    ),
    v.description('The response message for TestCases.BatchRunTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        covered: v.pipe(
          v.boolean(),
          v.description(
            "Whether or not the intent is covered by at least one of the agent's test cases.",
          ),
        ),
        intent: v.pipe(v.string(), v.description('The intent full resource name')),
      }),
    ),
    v.description("The agent's intent."),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1IntentCoverageIntent' }),
)

export type GoogleCloudDialogflowCxV3beta1IntentCoverageIntent = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentCoverageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coverageScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The percent of intents in the agent that are covered.'),
        ),
        intents: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema),
          v.description('The list of Intents present in the agent'),
        ),
      }),
    ),
    v.description(
      "Intent coverage represents the percentage of all possible intents in the agent that are triggered in any of a parent's test cases.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1IntentCoverage' }),
)

export type GoogleCloudDialogflowCxV3beta1IntentCoverage = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the transition route group, unique within the flow. The display name can be no longer than 30 characters.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the transition route group. TransitionRouteGroups.CreateTransitionRouteGroup populates the name automatically. Format: `projects//locations//agents//flows//transitionRouteGroups/`.',
          ),
        ),
        transitionRoutes: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
          v.description('Transition routes associated with the TransitionRouteGroup.'),
        ),
      }),
    ),
    v.description(
      'An TransitionRouteGroup represents a group of `TransitionRoutes` to be used by a Page.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroup' }),
)

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroup = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          covered: v.pipe(
            v.boolean(),
            v.description(
              "Whether or not the transition route is covered by at least one of the agent's test cases.",
            ),
          ),
          transitionRoute: v.pipe(
            GoogleCloudDialogflowCxV3beta1TransitionRouteSchema,
            v.description('Intent route or condition route.'),
          ),
        }),
      ),
      v.description('A transition coverage in a transition route group.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransition',
    }),
  )

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransition =
  v.InferOutput<
    typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema
  >

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coverageScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percent of transition routes in the transition route group that are covered.',
          ),
        ),
        routeGroup: v.pipe(
          GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema,
          v.description('Transition route group metadata. Only name and displayName will be set.'),
        ),
        transitions: v.pipe(
          v.array(
            GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema,
          ),
          v.description(
            'The list of transition routes and coverage in the transition route group.',
          ),
        ),
      }),
    ),
    v.description('Coverage result message for one transition route group.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverage' }),
)

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverage = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coverageScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percent of transition routes in all the transition route groups that are covered.',
          ),
        ),
        coverages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema),
          v.description('Transition route group coverages.'),
        ),
      }),
    ),
    v.description(
      "Transition route group coverage represents the percentage of all possible transition routes present within any of a parent's test cases. The results are grouped by the transition route group.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverage' }),
)

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverage = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1NluSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        classificationThreshold: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'To filter out false positive results and still get variety in matched natural language inputs for your agent, you can tune the machine learning classification threshold. If the returned score value is less than the threshold value, then a no-match event will be triggered. The score values range from 0.0 (completely uncertain) to 1.0 (completely certain). If set to 0.0, the default of 0.3 is used.',
          ),
        ),
        modelTrainingMode: v.pipe(
          v.picklist([
            'MODEL_TRAINING_MODE_UNSPECIFIED',
            'MODEL_TRAINING_MODE_AUTOMATIC',
            'MODEL_TRAINING_MODE_MANUAL',
          ]),
          v.description('Indicates NLU model training mode.'),
        ),
        modelType: v.pipe(
          v.picklist(['MODEL_TYPE_UNSPECIFIED', 'MODEL_TYPE_STANDARD', 'MODEL_TYPE_ADVANCED']),
          v.description('Indicates the type of NLU model.'),
        ),
      }),
    ),
    v.description('Settings related to NLU.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1NluSettings' }),
)

export type GoogleCloudDialogflowCxV3beta1NluSettings = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1NluSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1FlowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'The description of the flow. The maximum length is 500 characters. If exceeded, the request is rejected.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Required. The human-readable name of the flow.'),
        ),
        eventHandlers: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema),
          v.description(
            "A flow's event handlers serve two purposes: * They are responsible for handling events (e.g. no match, webhook errors) in the flow. * They are inherited by every page's event handlers, which can be used to handle common events regardless of the current page. Event handlers defined in the page have higher priority than those defined in the flow. Unlike transition_routes, these handlers are evaluated on a first-match basis. The first one that matches the event get executed, with the rest being ignored.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the flow. Format: `projects//locations//agents//flows/`.',
          ),
        ),
        nluSettings: v.pipe(
          GoogleCloudDialogflowCxV3beta1NluSettingsSchema,
          v.description('NLU related settings of the flow.'),
        ),
        transitionRouteGroups: v.pipe(
          v.array(v.string()),
          v.description(
            "A flow's transition route group serve two purposes: * They are responsible for matching the user's first utterances in the flow. * They are inherited by every page's transition route groups. Transition route groups defined in the page have higher priority than those defined in the flow. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
          ),
        ),
        transitionRoutes: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
          v.description(
            'A flow\'s transition routes serve two purposes: * They are responsible for matching the user\'s first utterances in the flow. * They are inherited by every page\'s transition routes and can support use cases such as the user saying "help" or "can I talk to a human?", which can be handled in a common way regardless of the current page. Transition routes defined in the page have higher priority than those defined in the flow. TransitionRoutes are evalauted in the following order: * TransitionRoutes with intent specified. * TransitionRoutes with only condition specified. TransitionRoutes with intent specified are inherited by pages in the flow.',
          ),
        ),
      }),
    ),
    v.description(
      'Flows represents the conversation flows when you build your chatbot agent. A flow consists of many pages connected by the transition routes. Conversations always start with the built-in Start Flow (with an all-0 ID). Transition routes can direct the conversation session from the current flow (parent flow) to another flow (sub flow). When the sub flow is finished, Dialogflow will bring the session back to the parent flow, where the sub flow is started. Usually, when a transition route is followed by a matched intent, the intent will be "consumed". This means the intent won\'t activate more transition routes. However, when the followed transition route moves the conversation session into a different flow, the matched intent can be carried over and to be consumed in the target flow.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Flow' }),
)

export type GoogleCloudDialogflowCxV3beta1Flow = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FlowSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flow: v.pipe(
          GoogleCloudDialogflowCxV3beta1FlowSchema,
          v.description(
            'Indicates a transition to a Flow. Only some fields such as name and displayname will be set.',
          ),
        ),
        page: v.pipe(
          GoogleCloudDialogflowCxV3beta1PageSchema,
          v.description(
            'Indicates a transition to a Page. Only some fields such as name and displayname will be set.',
          ),
        ),
      }),
    ),
    v.description('The source or target of a transition.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNode' }),
)

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNode = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        covered: v.pipe(
          v.boolean(),
          v.description(
            "Whether or not the transition is covered by at least one of the agent's test cases.",
          ),
        ),
        eventHandler: v.pipe(
          GoogleCloudDialogflowCxV3beta1EventHandlerSchema,
          v.description('Event handler.'),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index of a transition in the transition list. Starting from 0.'),
        ),
        source: v.pipe(
          GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema,
          v.description('The start node of a transition.'),
        ),
        target: v.pipe(
          GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema,
          v.description('The end node of a transition.'),
        ),
        transitionRoute: v.pipe(
          GoogleCloudDialogflowCxV3beta1TransitionRouteSchema,
          v.description('Intent route or condition route.'),
        ),
      }),
    ),
    v.description('A transition in a page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TransitionCoverageTransition' }),
)

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransition = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coverageScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The percent of transitions in the agent that are covered.'),
        ),
        transitions: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema),
          v.description('The list of Transitions present in the agent.'),
        ),
      }),
    ),
    v.description(
      "Transition coverage represents the percentage of all possible page transitions (page-level transition routes and event handlers, excluding transition route groups) present within any of a parent's test cases.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TransitionCoverage' }),
)

export type GoogleCloudDialogflowCxV3beta1TransitionCoverage = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agent: v.pipe(
          v.string(),
          v.description(
            'The agent to calculate coverage for. Format: `projects//locations//agents/`.',
          ),
        ),
        intentCoverage: v.pipe(
          GoogleCloudDialogflowCxV3beta1IntentCoverageSchema,
          v.description('Intent coverage.'),
        ),
        routeGroupCoverage: v.pipe(
          GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema,
          v.description('Transition route group coverage.'),
        ),
        transitionCoverage: v.pipe(
          GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema,
          v.description('Transition (excluding transition route groups) coverage.'),
        ),
      }),
    ),
    v.description('The response message for TestCases.CalculateCoverage.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ChangelogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(v.string(), v.description('The action of the change.')),
        createTime: v.pipe(v.string(), v.description('The timestamp of the change.')),
        displayName: v.pipe(
          v.string(),
          v.description('The affected resource display name of the change.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the changelog. Format: `projects//locations//agents//changelogs/`.',
          ),
        ),
        resource: v.pipe(v.string(), v.description('The affected resource name of the change.')),
        type: v.pipe(v.string(), v.description('The affected resource type.')),
        userEmail: v.pipe(v.string(), v.description('Email address of the authenticated user.')),
      }),
    ),
    v.description('Changelogs represents a change made to a given agent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Changelog' }),
)

export type GoogleCloudDialogflowCxV3beta1Changelog = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ChangelogSchema
>

export const GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            "The language to compare the flow versions for. If not specified, the agent's default language is used. [Many languages](https://cloud.google.com/dialogflow/docs/reference/language) are supported. Note: languages must be enabled in the agent before they can be used.",
          ),
        ),
        targetVersion: v.pipe(
          v.string(),
          v.description(
            'Required. Name of the target flow version to compare with the base version. Use version ID `0` to indicate the draft version of the specified flow. Format: `projects//locations//agents//flows//versions/`.',
          ),
        ),
      }),
    ),
    v.description('The request message for Versions.CompareVersions.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1CompareVersionsRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1CompareVersionsRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        baseVersionContentJson: v.pipe(
          v.string(),
          v.description('JSON representation of the base version content.'),
        ),
        compareTime: v.pipe(
          v.string(),
          v.description('The timestamp when the two version compares.'),
        ),
        targetVersionContentJson: v.pipe(
          v.string(),
          v.description('JSON representation of the target version content.'),
        ),
      }),
    ),
    v.description('The response message for Versions.CompareVersions.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1CompareVersionsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1CompareVersionsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
          ),
        ),
        result: v.pipe(
          v.picklist(['AGGREGATED_TEST_RESULT_UNSPECIFIED', 'PASSED', 'FAILED']),
          v.description(
            'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
          ),
        ),
        runTime: v.pipe(v.string(), v.description('Time when the continuous testing run starts.')),
        testCaseResults: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of individual test case results names in this continuous test run.',
          ),
        ),
      }),
    ),
    v.description('Represents a result from running a test case in an agent environment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ContinuousTestResult' }),
)

export type GoogleCloudDialogflowCxV3beta1ContinuousTestResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema
>

export const GoogleCloudDialogflowCxV3beta1TurnSignalsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentEscalated: v.pipe(
          v.boolean(),
          v.description('Whether agent responded with LiveAgentHandoff fulfillment.'),
        ),
        dtmfUsed: v.pipe(v.boolean(), v.description('Whether user was using DTMF input.')),
        failureReasons: v.pipe(
          v.array(v.picklist(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK'])),
          v.description('Failure reasons of the turn.'),
        ),
        noMatch: v.pipe(v.boolean(), v.description('Whether NLU predicted NO_MATCH.')),
        noUserInput: v.pipe(v.boolean(), v.description('Whether user provided no input.')),
        reachedEndPage: v.pipe(
          v.boolean(),
          v.description('Whether turn resulted in End Session page.'),
        ),
        userEscalated: v.pipe(
          v.boolean(),
          v.description('Whether user was specifically asking for a live agent.'),
        ),
        webhookStatuses: v.pipe(
          v.array(v.string()),
          v.description('Human-readable statuses of the webhooks triggered during this turn.'),
        ),
      }),
    ),
    v.description(
      'Collection of all signals that were extracted for a single turn of the conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TurnSignals' }),
)

export type GoogleCloudDialogflowCxV3beta1TurnSignals = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TurnSignalsSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        turnSignals: v.pipe(
          GoogleCloudDialogflowCxV3beta1TurnSignalsSchema,
          v.description('Required. Turn signals for the current turn.'),
        ),
      }),
    ),
    v.description(
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ConversationSignals' }),
)

export type GoogleCloudDialogflowCxV3beta1ConversationSignals = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema
>

export const GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']),
          v.description('Required. Output only. The current state of this operation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Metadata in google::longrunning::Operation for Knowledge operations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for CreateDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.pipe(
          v.string(),
          v.description(
            'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
          ),
        ),
      }),
    ),
    v.description(
      'Metadata associated with the long running operation for Versions.CreateVersion.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for DeleteDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        testErrors: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TestErrorSchema),
          v.description('Errors of running deployment tests.'),
        ),
      }),
    ),
    v.description('Metadata returned for the Environments.DeployFlow long running operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1DeployFlowMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1DeployFlowMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flowVersion: v.pipe(
          v.string(),
          v.description(
            'Required. The flow version to deploy. Format: `projects//locations//agents// flows//versions/`.',
          ),
        ),
      }),
    ),
    v.description('The request message for Environments.DeployFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1DeployFlowRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1DeployFlowRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableContinuousRun: v.pipe(
          v.boolean(),
          v.description(
            'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
          ),
        ),
        enablePredeploymentRun: v.pipe(
          v.boolean(),
          v.description(
            'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
          ),
        ),
        testCases: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
          ),
        ),
      }),
    ),
    v.description('The configuration for continuous tests.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.pipe(
          v.string(),
          v.description('Required. Format: projects//locations//agents//flows//versions/.'),
        ),
      }),
    ),
    v.description('Configuration for the version.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowedCaCerts: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
          ),
        ),
        password: v.pipe(v.string(), v.description('The password for HTTP Basic authentication.')),
        requestHeaders: v.pipe(
          v.record(v.string(), v.string()),
          v.description('The HTTP request headers to send together with webhook requests.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The webhook URI for receiving POST requests. It must use https protocol.',
          ),
        ),
        username: v.pipe(v.string(), v.description('The user name for HTTP Basic authentication.')),
      }),
    ),
    v.description('Represents configuration for a generic web service.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1WebhookGenericWebService' }),
)

export type GoogleCloudDialogflowCxV3beta1WebhookGenericWebService = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericWebService: v.pipe(
          GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema,
          v.description('Generic Service configuration of this webhook.'),
        ),
        service: v.pipe(
          v.string(),
          v.description(
            'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        disabled: v.pipe(v.boolean(), v.description('Indicates whether the webhook is disabled.')),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the webhook, unique within the agent.',
          ),
        ),
        genericWebService: v.pipe(
          GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema,
          v.description('Configuration for a generic web service.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
          ),
        ),
        serviceDirectory: v.pipe(
          GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema,
          v.description(
            'Configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
          ),
        ),
        timeout: v.pipe(
          v.string(),
          v.description(
            "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
          ),
        ),
      }),
    ),
    v.description(
      "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Webhook' }),
)

export type GoogleCloudDialogflowCxV3beta1Webhook = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        webhookOverrides: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1WebhookSchema),
          v.description(
            'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
          ),
        ),
      }),
    ),
    v.description('Configuration for webhooks.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the environment. Format: `projects//locations//agents//environments/`.',
          ),
        ),
        testCasesConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema,
          v.description('The test cases config for continuous tests of this environment.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. Update time of this environment.'),
          v.metadata({ readOnly: true }),
        ),
        versionConfigs: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema),
          v.description(
            'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
          ),
        ),
        webhookConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema,
          v.description('The webhook configuration for this environment.'),
        ),
      }),
    ),
    v.description(
      'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Environment' }),
)

export type GoogleCloudDialogflowCxV3beta1Environment = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deployment: v.pipe(
          v.string(),
          v.description(
            'The name of the flow version deployment. Format: `projects//locations//agents// environments//deployments/`.',
          ),
        ),
        environment: v.pipe(
          GoogleCloudDialogflowCxV3beta1EnvironmentSchema,
          v.description('The updated environment where the flow is deployed.'),
        ),
      }),
    ),
    v.description('The response message for Environments.DeployFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1DeployFlowResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1DeployFlowResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1DeploymentResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploymentTestResults: v.pipe(
          v.array(v.string()),
          v.description(
            'Results of test cases running before the deployment. Format: `projects//locations//agents//testCases//results/`.',
          ),
        ),
        experiment: v.pipe(
          v.string(),
          v.description(
            'The name of the experiment triggered by this deployment. Format: projects//locations//agents//environments//experiments/.',
          ),
        ),
      }),
    ),
    v.description('Result of the deployment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1DeploymentResult' }),
)

export type GoogleCloudDialogflowCxV3beta1DeploymentResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DeploymentResultSchema
>

export const GoogleCloudDialogflowCxV3beta1DeploymentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(v.string(), v.description('End time of this deployment.')),
        flowVersion: v.pipe(
          v.string(),
          v.description(
            'The name of the flow version for this deployment. Format: projects//locations//agents//flows//versions/.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the deployment. Format: projects//locations//agents//environments//deployments/.',
          ),
        ),
        result: v.pipe(
          GoogleCloudDialogflowCxV3beta1DeploymentResultSchema,
          v.description('Result of the deployment.'),
        ),
        startTime: v.pipe(v.string(), v.description('Start time of this deployment.')),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED']),
          v.description('The current state of the deployment.'),
        ),
      }),
    ),
    v.description(
      'Represents a deployment in an environment. A deployment happens when a flow version configured to be active in the environment. You can configure running pre-deployment steps, e.g. running validation test cases, experiment auto-rollout, etc.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Deployment' }),
)

export type GoogleCloudDialogflowCxV3beta1Deployment = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DeploymentSchema
>

export const GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioEncoding: v.pipe(
          v.picklist([
            'OUTPUT_AUDIO_ENCODING_UNSPECIFIED',
            'OUTPUT_AUDIO_ENCODING_LINEAR_16',
            'OUTPUT_AUDIO_ENCODING_MP3',
            'OUTPUT_AUDIO_ENCODING_MP3_64_KBPS',
            'OUTPUT_AUDIO_ENCODING_OGG_OPUS',
            'OUTPUT_AUDIO_ENCODING_MULAW',
          ]),
          v.description('Required. Audio encoding of the synthesized audio content.'),
        ),
        sampleRateHertz: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Optional. The synthesis sample rate (in hertz) for this audio. If not provided, then the synthesizer will use the default sample rate based on the audio encoding. If this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality).",
          ),
        ),
        synthesizeSpeechConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema,
          v.description('Optional. Configuration of how speech should be synthesized.'),
        ),
      }),
    ),
    v.description('Instructs the speech synthesizer how to generate the output audio content.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1OutputAudioConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1OutputAudioConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema
>

export const GoogleTypeLatLngSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latitude: v.pipe(
          v.number(),
          v.description('The latitude in degrees. It must be in the range [-90.0, +90.0].'),
        ),
        longitude: v.pipe(
          v.number(),
          v.description('The longitude in degrees. It must be in the range [-180.0, +180.0].'),
        ),
      }),
    ),
    v.description(
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
    ),
  ),
  v.metadata({ ref: 'GoogleTypeLatLng' }),
)

export type GoogleTypeLatLng = v.InferOutput<typeof GoogleTypeLatLngSchema>

export const GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        synonyms: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A canonical value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
          ),
        ),
      }),
    ),
    v.description('An **entity entry** for an associated entity type.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1EntityTypeEntity' }),
)

export type GoogleCloudDialogflowCxV3beta1EntityTypeEntity = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema
>

export const GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entities: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema),
          v.description(
            'Required. The collection of entities to override or supplement the custom entity type.',
          ),
        ),
        entityOverrideMode: v.pipe(
          v.picklist([
            'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
            'ENTITY_OVERRIDE_MODE_OVERRIDE',
            'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
          ]),
          v.description(
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Required. The unique identifier of the session entity type. Format: `projects//locations//agents//sessions//entityTypes/` or `projects//locations//agents//environments//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment.",
          ),
        ),
      }),
    ),
    v.description(
      'Session entity types are referred to as **User** entity types and are entities that are built for an individual user such as favorites, preferences, playlists, and so on. You can redefine a session entity type at the session level to extend or replace a custom entity type at the user session level (we refer to the entity types defined at the agent level as "custom entity types"). Note: session entity types apply to all queries, regardless of the language. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1SessionEntityType' }),
)

export type GoogleCloudDialogflowCxV3beta1SessionEntityType = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analyzeQueryTextSentiment: v.pipe(
          v.boolean(),
          v.description(
            'Configures whether sentiment analysis should be performed. If not provided, sentiment analysis is not performed.',
          ),
        ),
        channel: v.pipe(
          v.string(),
          v.description(
            'The channel which this query is for. If specified, only the ResponseMessage associated with the channel will be returned. If no ResponseMessage is associated with the channel, it falls back to the ResponseMessage with unspecified channel. If unspecified, the ResponseMessage with unspecified channel will be returned.',
          ),
        ),
        currentPage: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the page to override the current page in the session. Format: `projects//locations//agents//flows//pages/`. If `current_page` is specified, the previous state of the session will be ignored by Dialogflow, including the previous page and the previous session parameters. In most cases, current_page and parameters should be configured together to direct a session to a specific state.',
          ),
        ),
        disableWebhook: v.pipe(
          v.boolean(),
          v.description('Whether to disable webhook calls for this request.'),
        ),
        flowVersions: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of flow versions to override for the request. Format: `projects//locations//agents//flows//versions/`. If version 1 of flow X is included in this list, the traffic of flow X will go through version 1 regardless of the version configuration in the environment. Each flow can have at most one version specified in this list.',
          ),
        ),
        geoLocation: v.pipe(
          GoogleTypeLatLngSchema,
          v.description('The geo location of this conversational query.'),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "Additional parameters to be put into session parameters. To remove a parameter from the session, clients should explicitly set the parameter value to null. You can reference the session parameters in the agent with the following format: $session.params.parameter-id. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
          ),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'This field can be used to pass custom data into the webhook associated with the agent. Arbitrary JSON objects are supported. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: ``` { "telephony": { "caller_id": "+18558363987" } } ```',
          ),
        ),
        sessionEntityTypes: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema),
          v.description(
            'Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session of this query.',
          ),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            'The time zone of this conversational query from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris. If not provided, the time zone specified in the agent is used.',
          ),
        ),
        webhookHeaders: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'This field can be used to pass HTTP headers for a webhook call. These headers will be sent to webhook along with the headers that have been configured through Dialogflow web console. The headers defined within this field will overwrite the headers configured through Dialogflow console if there is a conflict. Header names are case-insensitive. Google\'s specified headers are not allowed. Including: "Host", "Content-Length", "Connection", "From", "User-Agent", "Accept-Encoding", "If-Modified-Since", "If-None-Match", "X-Forwarded-For", etc.',
          ),
        ),
      }),
    ),
    v.description('Represents the parameters of a conversational query.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1QueryParameters' }),
)

export type GoogleCloudDialogflowCxV3beta1QueryParameters = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1QueryParametersSchema
>

export const GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputAudioConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema,
          v.description('Instructs the speech synthesizer how to generate the output audio.'),
        ),
        queryInput: v.pipe(
          GoogleCloudDialogflowCxV3beta1QueryInputSchema,
          v.description('Required. The input specification.'),
        ),
        queryParams: v.pipe(
          GoogleCloudDialogflowCxV3beta1QueryParametersSchema,
          v.description('The parameters of this query.'),
        ),
      }),
    ),
    v.description("The request to detect user's intent."),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1DetectIntentRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1DetectIntentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The confidence of this match. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation.',
          ),
        ),
        event: v.pipe(
          v.string(),
          v.description(
            'The event that matched the query. Filled for `EVENT`, `NO_MATCH` and `NO_INPUT` match types.',
          ),
        ),
        intent: v.pipe(
          GoogleCloudDialogflowCxV3beta1IntentSchema,
          v.description(
            'The Intent that matched the query. Some, not all fields are filled in this message, including but not limited to: `name` and `display_name`. Only filled for `INTENT` match type.',
          ),
        ),
        matchType: v.pipe(
          v.picklist([
            'MATCH_TYPE_UNSPECIFIED',
            'INTENT',
            'DIRECT_INTENT',
            'PARAMETER_FILLING',
            'NO_MATCH',
            'NO_INPUT',
            'EVENT',
          ]),
          v.description('Type of this Match.'),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "The collection of parameters extracted from the query. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
          ),
        ),
        resolvedInput: v.pipe(
          v.string(),
          v.description(
            'Final text input which was matched during MatchIntent. This value can be different from original input sent in request because of spelling correction or other processing.',
          ),
        ),
      }),
    ),
    v.description('Represents one match result of MatchIntent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Match' }),
)

export type GoogleCloudDialogflowCxV3beta1Match = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1MatchSchema
>

export const GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        magnitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
          ),
        ),
      }),
    ),
    v.description(
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1SentimentAnalysisResult' }),
)

export type GoogleCloudDialogflowCxV3beta1SentimentAnalysisResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentPage: v.pipe(
          GoogleCloudDialogflowCxV3beta1PageSchema,
          v.description(
            'The current Page. Some, not all fields are filled in this message, including but not limited to `name` and `display_name`.',
          ),
        ),
        diagnosticInfo: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'The free-form diagnostic info. For example, this field could contain webhook call latency. The fields of this data can change without notice, so you should not write code that depends on its structure. One of the fields is called "Alternative Matched Intents", which may aid with debugging. The following describes these intent results: - The list is empty if no intent was matched to end-user input. - Only intents that are referenced in the currently active flow are included. - The matched intent is included. - Other intents that could have matched end-user input, but did not match because they are referenced by intent routes that are out of [scope](https://cloud.google.com/dialogflow/cx/docs/concept/handler#scope), are included. - Other intents referenced by intent routes in scope that matched end-user input, but had a lower confidence score.',
          ),
        ),
        dtmf: v.pipe(
          GoogleCloudDialogflowCxV3beta1DtmfInputSchema,
          v.description(
            'If a DTMF was provided as input, this field will contain a copy of the DtmfInput.',
          ),
        ),
        intent: v.pipe(
          GoogleCloudDialogflowCxV3beta1IntentSchema,
          v.description(
            'The Intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name` and `display_name`. This field is deprecated, please use QueryResult.match instead.',
          ),
        ),
        intentDetectionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. This field is deprecated, please use QueryResult.match instead.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes.',
          ),
        ),
        match: v.pipe(
          GoogleCloudDialogflowCxV3beta1MatchSchema,
          v.description('Intent match result, could be an intent or an event.'),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "The collected session parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
          ),
        ),
        responseMessages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema),
          v.description(
            'The list of rich messages returned to the client. Responses vary from simple text messages to more sophisticated, structured payloads used to drive complex logic.',
          ),
        ),
        sentimentAnalysisResult: v.pipe(
          GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema,
          v.description(
            'The sentiment analyss result, which depends on `analyze_query_text_sentiment`, specified in the request.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'If natural language text was provided as input, this field will contain a copy of the text.',
          ),
        ),
        transcript: v.pipe(
          v.string(),
          v.description(
            'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
          ),
        ),
        triggerEvent: v.pipe(
          v.string(),
          v.description(
            'If an event was provided as input, this field will contain the name of the event.',
          ),
        ),
        triggerIntent: v.pipe(
          v.string(),
          v.description(
            'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
          ),
        ),
        webhookPayloads: v.pipe(
          v.array(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          ),
          v.description(
            "The list of webhook payload in WebhookResponse.payload, in the order of call sequence. If some webhook call fails or doesn't return any payload, an empty `Struct` would be used instead.",
          ),
        ),
        webhookStatuses: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description('The list of webhook call status in the order of call sequence.'),
        ),
      }),
    ),
    v.description('Represents the result of a conversational query.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1QueryResult' }),
)

export type GoogleCloudDialogflowCxV3beta1QueryResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1QueryResultSchema
>

export const GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowCancellation: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the partial response can be cancelled when a later response arrives. e.g. if the agent specified some music as partial response, it can be cancelled.',
          ),
        ),
        outputAudio: v.pipe(
          v.string(),
          v.description(
            'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
          ),
        ),
        outputAudioConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema,
          v.description('The config used by the speech synthesizer to generate the output audio.'),
        ),
        queryResult: v.pipe(
          GoogleCloudDialogflowCxV3beta1QueryResultSchema,
          v.description('The result of the conversational query.'),
        ),
        responseId: v.pipe(
          v.string(),
          v.description(
            'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
          ),
        ),
        responseType: v.pipe(
          v.picklist(['RESPONSE_TYPE_UNSPECIFIED', 'PARTIAL', 'FINAL']),
          v.description('Response type.'),
        ),
      }),
    ),
    v.description('The message returned from the DetectIntent method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1DetectIntentResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1DetectIntentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        value: v.pipe(v.string(), v.description('Required. The word or phrase to be excluded.')),
      }),
    ),
    v.description('An excluded entity phrase that should not be matched.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhrase' }),
)

export type GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhrase = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema
>

export const GoogleCloudDialogflowCxV3beta1EntityTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoExpansionMode: v.pipe(
          v.picklist(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT']),
          v.description('Indicates whether the entity type can be automatically expanded.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the entity type, unique within the agent.',
          ),
        ),
        enableFuzzyExtraction: v.pipe(
          v.boolean(),
          v.description('Enables fuzzy entity extraction during classification.'),
        ),
        entities: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema),
          v.description('The collection of entity entries associated with the entity type.'),
        ),
        excludedPhrases: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema),
          v.description(
            "Collection of exceptional words and phrases that shouldn't be matched. For example, if you have a size entity type with entry `giant`(an adjective), you might consider adding `giants`(a noun) as an exclusion. If the kind of entity type is `KIND_MAP`, then the phrases specified by entities and excluded phrases should be mutually exclusive.",
          ),
        ),
        kind: v.pipe(
          v.picklist(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP']),
          v.description('Required. Indicates the kind of entity type.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType. Format: `projects//locations//agents//entityTypes/`.',
          ),
        ),
        redact: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether parameters of the entity type should be redacted in log. If redaction is enabled, page parameters and intent parameters referring to the entity type will be replaced by parameter name during logging.',
          ),
        ),
      }),
    ),
    v.description(
      'Entities are extracted from user input and represent parameters that are meaningful to your application. For example, a date range, a proper name such as a geographic location or landmark, and so on. Entities represent actionable data for your application. When you define an entity, you can also include synonyms that all map to that entity. For example, "soft drink", "soda", "pop", and so on. There are three types of entities: * **System** - entities that are defined by the Dialogflow API for common data types such as date, time, currency, and so on. A system entity is represented by the `EntityType` type. * **Custom** - entities that are defined by you that represent actionable data that is meaningful to your application. For example, you could define a `pizza.sauce` entity for red or white pizza sauce, a `pizza.cheese` entity for the different types of cheese on a pizza, a `pizza.topping` entity for different toppings, and so on. A custom entity is represented by the `EntityType` type. * **User** - entities that are built for an individual user such as favorites, preferences, playlists, and so on. A user entity is represented by the SessionEntityType type. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1EntityType' }),
)

export type GoogleCloudDialogflowCxV3beta1EntityType = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isControlGroup: v.pipe(
          v.boolean(),
          v.description('Whether the variant is for the control group.'),
        ),
        trafficAllocation: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Percentage of the traffic which should be routed to this version of flow. Traffic allocation for a single flow must sum up to 1.0.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'The name of the flow version. Format: `projects//locations//agents//flows//versions/`.',
          ),
        ),
      }),
    ),
    v.description('A single flow version with specified traffic allocation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1VersionVariantsVariant' }),
)

export type GoogleCloudDialogflowCxV3beta1VersionVariantsVariant = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionVariantsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        variants: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema),
          v.description('A list of flow version variants.'),
        ),
      }),
    ),
    v.description('A list of flow version variants.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1VersionVariants' }),
)

export type GoogleCloudDialogflowCxV3beta1VersionVariants = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          v.string(),
          v.description(
            'The condition defines which subset of sessions are selected for this experiment. If not specified, all sessions are eligible. E.g. "query_input.language_code=en" See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
          ),
        ),
        versionVariants: v.pipe(
          GoogleCloudDialogflowCxV3beta1VersionVariantsSchema,
          v.description('The flow versions as the variants of this experiment.'),
        ),
      }),
    ),
    v.description('Definition of the experiment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExperimentDefinition' }),
)

export type GoogleCloudDialogflowCxV3beta1ExperimentDefinition = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceLevel: v.pipe(
          v.number(),
          v.description(
            'The confidence level used to construct the interval, i.e. there is X% chance that the true value is within this interval.',
          ),
        ),
        lowerBound: v.pipe(v.number(), v.description('Lower bound of the interval.')),
        ratio: v.pipe(
          v.number(),
          v.description(
            "The percent change between an experiment metric's value and the value for its control.",
          ),
        ),
        upperBound: v.pipe(v.number(), v.description('Upper bound of the interval.')),
      }),
    ),
    v.description(
      'A confidence interval is a range of possible values for the experiment objective you are trying to measure.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceInterval' }),
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceInterval = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceInterval: v.pipe(
          GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema,
          v.description(
            'The probability that the treatment is better than all other treatments in the experiment',
          ),
        ),
        count: v.pipe(v.number(), v.description('Count value of a metric.')),
        countType: v.pipe(
          v.picklist([
            'COUNT_TYPE_UNSPECIFIED',
            'TOTAL_NO_MATCH_COUNT',
            'TOTAL_TURN_COUNT',
            'AVERAGE_TURN_COUNT',
          ]),
          v.description(
            'Count-based metric type. Only one of type or count_type is specified in each Metric.',
          ),
        ),
        ratio: v.pipe(v.number(), v.description('Ratio value of a metric.')),
        type: v.pipe(
          v.picklist([
            'METRIC_UNSPECIFIED',
            'CONTAINED_SESSION_NO_CALLBACK_RATE',
            'LIVE_AGENT_HANDOFF_RATE',
            'CALLBACK_SESSION_RATE',
            'ABANDONED_SESSION_RATE',
            'SESSION_END_RATE',
          ]),
          v.description(
            'Ratio-based metric type. Only one of type or count_type is specified in each Metric.',
          ),
        ),
      }),
    ),
    v.description('Metric and corresponding confidence intervals.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExperimentResultMetric' }),
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResultMetric = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metrics: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema),
          v.description(
            'The metrics and corresponding confidence intervals in the inference result.',
          ),
        ),
        sessionCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of sessions that were allocated to this version.'),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'The name of the flow Version. Format: `projects//locations//agents//flows//versions/`.',
          ),
        ),
      }),
    ),
    v.description('Version variant and associated metrics.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetrics' }),
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetrics = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lastUpdateTime: v.pipe(
          v.string(),
          v.description(
            "The last time the experiment's stats data was updated. Will have default value if stats have never been computed for this experiment.",
          ),
        ),
        versionMetrics: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema),
          v.description('Version variants and metrics.'),
        ),
      }),
    ),
    v.description(
      'The inference result which includes an objective metric to optimize and the confidence interval.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExperimentResult' }),
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The name of the rollout step;')),
        minDuration: v.pipe(
          v.string(),
          v.description(
            'The minimum time that this step should last. Should be longer than 1 hour. If not set, the default minimum duration for each step will be 1 hour.',
          ),
        ),
        trafficPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The percentage of traffic allocated to the flow version of this rollout step. (0%, 100%].',
          ),
        ),
      }),
    ),
    v.description('A single rollout step with specified traffic allocation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStep' }),
)

export type GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStep = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        failureCondition: v.pipe(
          v.string(),
          v.description(
            'The conditions that are used to evaluate the failure of a rollout step. If not specified, no rollout steps will fail. E.g. "containment_rate < 10% OR average_turn_count < 3". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
          ),
        ),
        rolloutCondition: v.pipe(
          v.string(),
          v.description(
            'The conditions that are used to evaluate the success of a rollout step. If not specified, all rollout steps will proceed to the next one unless failure conditions are met. E.g. "containment_rate > 60% AND callback_rate < 20%". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
          ),
        ),
        rolloutSteps: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema),
          v.description(
            'Steps to roll out a flow version. Steps should be sorted by percentage in ascending order.',
          ),
        ),
      }),
    ),
    v.description('The configuration for auto rollout.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RolloutConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1RolloutConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        startTime: v.pipe(v.string(), v.description('Start time of the current step.')),
        step: v.pipe(v.string(), v.description('Display name of the current auto rollout step.')),
        stepIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Index of the current step in the auto rollout steps list.'),
        ),
      }),
    ),
    v.description('State of the auto-rollout process.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RolloutState' }),
)

export type GoogleCloudDialogflowCxV3beta1RolloutState = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RolloutStateSchema
>

export const GoogleCloudDialogflowCxV3beta1VariantsHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        updateTime: v.pipe(v.string(), v.description('Update time of the variants.')),
        versionVariants: v.pipe(
          GoogleCloudDialogflowCxV3beta1VersionVariantsSchema,
          v.description('The flow versions as the variants.'),
        ),
      }),
    ),
    v.description('The history of variants update.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1VariantsHistory' }),
)

export type GoogleCloudDialogflowCxV3beta1VariantsHistory = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1VariantsHistorySchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('Creation time of this experiment.')),
        definition: v.pipe(
          GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema,
          v.description('The definition of the experiment.'),
        ),
        description: v.pipe(
          v.string(),
          v.description('The human-readable description of the experiment.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the experiment (unique in an environment). Limit of 64 characters.',
          ),
        ),
        endTime: v.pipe(v.string(), v.description('End time of this experiment.')),
        experimentLength: v.pipe(
          v.string(),
          v.description(
            'Maximum number of days to run the experiment. If auto-rollout is not enabled, default value and maximum will be 30 days. If auto-rollout is enabled, default value and maximum will be 6 days.',
          ),
        ),
        lastUpdateTime: v.pipe(v.string(), v.description('Last update time of this experiment.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the experiment. Format: projects//locations//agents//environments//experiments/..',
          ),
        ),
        result: v.pipe(
          GoogleCloudDialogflowCxV3beta1ExperimentResultSchema,
          v.description('Inference result of the experiment.'),
        ),
        rolloutConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1RolloutConfigSchema,
          v.description(
            'The configuration for auto rollout. If set, there should be exactly two variants in the experiment (control variant being the default version of the flow), the traffic allocation for the non-control variant will gradually increase to 100% when conditions are met, and eventually replace the control variant to become the default version of the flow.',
          ),
        ),
        rolloutFailureReason: v.pipe(
          v.string(),
          v.description(
            'The reason why rollout has failed. Should only be set when state is ROLLOUT_FAILED.',
          ),
        ),
        rolloutState: v.pipe(
          GoogleCloudDialogflowCxV3beta1RolloutStateSchema,
          v.description('State of the auto rollout process.'),
        ),
        startTime: v.pipe(v.string(), v.description('Start time of this experiment.')),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'RUNNING', 'DONE', 'ROLLOUT_FAILED']),
          v.description(
            'The current state of the experiment. Transition triggered by Experiments.StartExperiment: DRAFT->RUNNING. Transition triggered by Experiments.CancelExperiment: DRAFT->DONE or RUNNING->DONE.',
          ),
        ),
        variantsHistory: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1VariantsHistorySchema),
          v.description('The history of updates to the experiment variants.'),
        ),
      }),
    ),
    v.description('Represents an experiment in an environment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Experiment' }),
)

export type GoogleCloudDialogflowCxV3beta1Experiment = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentUri: v.pipe(
          v.string(),
          v.description(
            "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the agent to. The format of this URI must be `gs:///`. If left unspecified, the serialized agent is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
          ),
        ),
        dataFormat: v.pipe(
          v.picklist(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON_PACKAGE']),
          v.description(
            'Optional. The data format of the exported agent. If not specified, `BLOB` is assumed.',
          ),
        ),
        environment: v.pipe(
          v.string(),
          v.description(
            'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
          ),
        ),
      }),
    ),
    v.description('The request message for Agents.ExportAgent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExportAgentRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1ExportAgentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentContent: v.pipe(v.string(), v.description('Uncompressed raw byte content for agent.')),
        agentUri: v.pipe(
          v.string(),
          v.description(
            'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
          ),
        ),
      }),
    ),
    v.description('The response message for Agents.ExportAgent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExportAgentResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ExportAgentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flowUri: v.pipe(
          v.string(),
          v.description(
            "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the flow to. The format of this URI must be `gs:///`. If left unspecified, the serialized flow is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
          ),
        ),
        includeReferencedFlows: v.pipe(
          v.boolean(),
          v.description('Optional. Whether to export flows referenced by the specified flow.'),
        ),
      }),
    ),
    v.description('The request message for Flows.ExportFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExportFlowRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1ExportFlowRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flowContent: v.pipe(v.string(), v.description('Uncompressed raw byte content for flow.')),
        flowUri: v.pipe(
          v.string(),
          v.description(
            'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
          ),
        ),
      }),
    ),
    v.description('The response message for Flows.ExportFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExportFlowResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ExportFlowResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFormat: v.pipe(
          v.picklist(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON']),
          v.description(
            'The data format of the exported test cases. If not specified, `BLOB` is assumed.',
          ),
        ),
        filter: v.pipe(
          v.string(),
          v.description(
            'The filter expression used to filter exported test cases, see [API Filtering](https://aip.dev/160). The expression is case insensitive and supports the following syntax: name = [OR name = ] ... For example: * "name = t1 OR name = t2" matches the test case with the exact resource name "t1" or "t2".',
          ),
        ),
        gcsUri: v.pipe(
          v.string(),
          v.description(
            "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the test cases to. The format of this URI must be `gs:///`. If unspecified, the serialized test cases is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
          ),
        ),
      }),
    ),
    v.description('The request message for TestCases.ExportTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Uncompressed raw byte content for test cases.')),
        gcsUri: v.pipe(
          v.string(),
          v.description(
            'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
          ),
        ),
      }),
    ),
    v.description('The response message for TestCases.ExportTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ExportTestCasesResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        persistParameterChanges: v.pipe(
          v.boolean(),
          v.description('Persist session parameter changes from `query_params`.'),
        ),
        queryInput: v.pipe(
          GoogleCloudDialogflowCxV3beta1QueryInputSchema,
          v.description('Required. The input specification.'),
        ),
        queryParams: v.pipe(
          GoogleCloudDialogflowCxV3beta1QueryParametersSchema,
          v.description('The parameters of this query.'),
        ),
      }),
    ),
    v.description('Request of MatchIntent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1MatchIntentRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1MatchIntentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        match: v.pipe(
          GoogleCloudDialogflowCxV3beta1MatchSchema,
          v.description('The matched intent/event to fulfill.'),
        ),
        matchIntentRequest: v.pipe(
          GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema,
          v.description(
            'Must be same as the corresponding MatchIntent request, otherwise the behavior is undefined.',
          ),
        ),
        outputAudioConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema,
          v.description('Instructs the speech synthesizer how to generate output audio.'),
        ),
      }),
    ),
    v.description('Request of FulfillIntent'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FulfillIntentRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1FulfillIntentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputAudio: v.pipe(
          v.string(),
          v.description(
            'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
          ),
        ),
        outputAudioConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema,
          v.description('The config used by the speech synthesizer to generate the output audio.'),
        ),
        queryResult: v.pipe(
          GoogleCloudDialogflowCxV3beta1QueryResultSchema,
          v.description('The result of the conversational query.'),
        ),
        responseId: v.pipe(
          v.string(),
          v.description(
            'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
          ),
        ),
      }),
    ),
    v.description('Response of FulfillIntent'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1FulfillIntentResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1FulfillIntentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for ImportDocuments operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        warnings: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description('Includes details about skipped documents or any other warnings.'),
        ),
      }),
    ),
    v.description('Response message for Documents.ImportDocuments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ImportDocumentsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flowContent: v.pipe(v.string(), v.description('Uncompressed raw byte content for flow.')),
        flowUri: v.pipe(
          v.string(),
          v.description(
            "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import flow from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
          ),
        ),
        importOption: v.pipe(
          v.picklist(['IMPORT_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK']),
          v.description('Flow import mode. If not specified, `KEEP` is assumed.'),
        ),
      }),
    ),
    v.description('The request message for Flows.ImportFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ImportFlowRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1ImportFlowRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flow: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
          ),
        ),
      }),
    ),
    v.description('The response message for Flows.ImportFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ImportFlowResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ImportFlowResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1TestConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flow: v.pipe(
          v.string(),
          v.description(
            'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
          ),
        ),
        page: v.pipe(
          v.string(),
          v.description(
            'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
          ),
        ),
        trackingParameters: v.pipe(
          v.array(v.string()),
          v.description('Session parameters to be compared when calculating differences.'),
        ),
      }),
    ),
    v.description('Represents configurations for a test case.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TestConfig' }),
)

export type GoogleCloudDialogflowCxV3beta1TestConfig = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TestConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creationTime: v.pipe(
          v.string(),
          v.description('Output only. When the test was created.'),
          v.metadata({ readOnly: true }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
          ),
        ),
        lastTestResult: v.pipe(
          GoogleCloudDialogflowCxV3beta1TestCaseResultSchema,
          v.description('The latest test result.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
          ),
        ),
        notes: v.pipe(
          v.string(),
          v.description('Additional freeform notes about the test case. Limit of 400 characters.'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description(
            'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
          ),
        ),
        testCaseConversationTurns: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema),
          v.description(
            'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
          ),
        ),
        testConfig: v.pipe(
          GoogleCloudDialogflowCxV3beta1TestConfigSchema,
          v.description('Config for the test case.'),
        ),
      }),
    ),
    v.description('Represents a test case.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TestCase' }),
)

export type GoogleCloudDialogflowCxV3beta1TestCase = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The status associated with the test case.'),
        ),
        testCase: v.pipe(
          GoogleCloudDialogflowCxV3beta1TestCaseSchema,
          v.description('The test case.'),
        ),
      }),
    ),
    v.description('Error info for importing a test.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TestCaseError' }),
)

export type GoogleCloudDialogflowCxV3beta1TestCaseError = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema),
          v.description('Errors for failed test cases.'),
        ),
      }),
    ),
    v.description('Metadata returned for the TestCases.ImportTestCases long running operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Uncompressed raw byte content for test cases.')),
        gcsUri: v.pipe(
          v.string(),
          v.description(
            "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import test cases from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
          ),
        ),
      }),
    ),
    v.description('The request message for TestCases.ImportTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        names: v.pipe(
          v.array(v.string()),
          v.description(
            'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
          ),
        ),
      }),
    ),
    v.description('The response message for TestCases.ImportTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ImportTestCasesResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agents: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1AgentSchema),
          v.description(
            'The list of agents. There will be a maximum number of items returned based on the page_size field in the request.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Agents.ListAgents.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListAgentsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListAgentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        changelogs: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ChangelogSchema),
          v.description(
            'The list of changelogs. There will be a maximum number of items returned based on the page_size field in the request. The changelogs will be ordered by timestamp.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Changelogs.ListChangelogs.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListChangelogsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListChangelogsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        continuousTestResults: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema),
          v.description('The list of continuous test results.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Environments.ListTestCaseResults.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deployments: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1DeploymentSchema),
          v.description(
            "The list of deployments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Deployments.ListDeployments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityTypes: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EntityTypeSchema),
          v.description(
            'The list of entity types. There will be a maximum number of items returned based on the page_size field in the request.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for EntityTypes.ListEntityTypes.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListEntityTypesResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListEntityTypesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        environments: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema),
          v.description(
            "The list of environments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Environments.ListEnvironments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        experiments: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ExperimentSchema),
          v.description(
            "The list of experiments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Experiments.ListExperiments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListExperimentsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListExperimentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flows: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1FlowSchema),
          v.description(
            'The list of flows. There will be a maximum number of items returned based on the page_size field in the request.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Flows.ListFlows.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListFlowsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListFlowsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intents: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1IntentSchema),
          v.description(
            'The list of intents. There will be a maximum number of items returned based on the page_size field in the request.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Intents.ListIntents.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListIntentsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListIntentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        pages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1PageSchema),
          v.description(
            'The list of pages. There will be a maximum number of items returned based on the page_size field in the request.',
          ),
        ),
      }),
    ),
    v.description('The response message for Pages.ListPages.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListPagesResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListPagesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioExportPattern: v.pipe(
          v.string(),
          v.description('Filename pattern for exported audio.'),
        ),
        audioFormat: v.pipe(
          v.picklist(['AUDIO_FORMAT_UNSPECIFIED', 'MULAW', 'MP3', 'OGG']),
          v.description(
            'File format for exported audio file. Currently only in telephony recordings.',
          ),
        ),
        enableAudioRedaction: v.pipe(
          v.boolean(),
          v.description('Enable audio redaction if it is true.'),
        ),
        gcsBucket: v.pipe(
          v.string(),
          v.description(
            'Cloud Storage bucket to export audio record to. Setting this field would grant the Storage Object Creator role to the Dialogflow Service Agent. API caller that tries to modify this field should have the permission of storage.buckets.setIamPolicy.',
          ),
        ),
      }),
    ),
    v.description('Settings for exporting audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettings' }),
)

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettings = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableInsightsExport: v.pipe(
          v.boolean(),
          v.description(
            'If enabled, we will automatically exports conversations to Insights and Insights runs its analyzers.',
          ),
        ),
      }),
    ),
    v.description(
      'Settings for exporting conversations to [Insights](https://cloud.google.com/contact-center/insights/docs).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettings' }),
)

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettings = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioExportSettings: v.pipe(
          GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema,
          v.description(
            "Controls audio export settings for post-conversation analytics when ingesting audio to conversations via Participants.AnalyzeContent or Participants.StreamingAnalyzeContent. If retention_strategy is set to REMOVE_AFTER_CONVERSATION or audio_export_settings.gcs_bucket is empty, audio export is disabled. If audio export is enabled, audio is recorded and saved to audio_export_settings.gcs_bucket, subject to retention policy of audio_export_settings.gcs_bucket. This setting won't effect audio input for implicit sessions via Sessions.DetectIntent or Sessions.StreamingDetectIntent.",
          ),
        ),
        deidentifyTemplate: v.pipe(
          v.string(),
          v.description(
            "[DLP](https://cloud.google.com/dlp/docs) deidentify template name. Use this template to define de-identification configuration for the content. The `DLP De-identify Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, Dialogflow replaces sensitive info with `[redacted]` text. The template name will have one of the following formats: `projects//locations//deidentifyTemplates/` OR `organizations//locations//deidentifyTemplates/` Note: `deidentify_template` must be located in the same region as the `SecuritySettings`.",
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the security settings, unique within the location.',
          ),
        ),
        insightsExportSettings: v.pipe(
          GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema,
          v.description(
            'Controls conversation exporting settings to Insights after conversation is completed. If retention_strategy is set to REMOVE_AFTER_CONVERSATION, Insights export is disabled no matter what you configure here.',
          ),
        ),
        inspectTemplate: v.pipe(
          v.string(),
          v.description(
            "[DLP](https://cloud.google.com/dlp/docs) inspect template name. Use this template to define inspect base settings. The `DLP Inspect Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, we use the default DLP inspect config. The template name will have one of the following formats: `projects//locations//inspectTemplates/` OR `organizations//locations//inspectTemplates/` Note: `inspect_template` must be located in the same region as the `SecuritySettings`.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Resource name of the settings. Required for the SecuritySettingsService.UpdateSecuritySettings method. SecuritySettingsService.CreateSecuritySettings populates the name automatically. Format: `projects//locations//securitySettings/`.',
          ),
        ),
        purgeDataTypes: v.pipe(
          v.array(v.picklist(['PURGE_DATA_TYPE_UNSPECIFIED', 'DIALOGFLOW_HISTORY'])),
          v.description('List of types of data to remove when retention settings triggers purge.'),
        ),
        redactionScope: v.pipe(
          v.picklist(['REDACTION_SCOPE_UNSPECIFIED', 'REDACT_DISK_STORAGE']),
          v.description(
            'Defines the data for which Dialogflow applies redaction. Dialogflow does not redact data that it does not have access to – for example, Cloud logging.',
          ),
        ),
        redactionStrategy: v.pipe(
          v.picklist(['REDACTION_STRATEGY_UNSPECIFIED', 'REDACT_WITH_SERVICE']),
          v.description('Strategy that defines how we do redaction.'),
        ),
        retentionWindowDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Retains data in interaction logging for the specified number of days. This does not apply to Cloud logging, which is owned by the user - not Dialogflow. User must set a value lower than Dialogflow's default 365d TTL (30 days for Agent Assist traffic), higher value will be ignored and use default. Setting a value higher than that has no effect. A missing value or setting to 0 also means we use default TTL.",
          ),
        ),
      }),
    ),
    v.description(
      'Represents the settings related to security issues, such as data redaction and data retention. It may take hours for updates on the settings to propagate to all the related components and take effect.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1SecuritySettings' }),
)

export type GoogleCloudDialogflowCxV3beta1SecuritySettings = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        securitySettings: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema),
          v.description('The list of security settings.'),
        ),
      }),
    ),
    v.description('The response message for SecuritySettings.ListSecuritySettings.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        sessionEntityTypes: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema),
          v.description(
            'The list of session entity types. There will be a maximum number of items returned based on the page_size field in the request.',
          ),
        ),
      }),
    ),
    v.description('The response message for SessionEntityTypes.ListSessionEntityTypes.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        testCaseResults: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema),
          v.description('The list of test case results.'),
        ),
      }),
    ),
    v.description('The response message for TestCases.ListTestCaseResults.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        testCases: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TestCaseSchema),
          v.description(
            'The list of test cases. There will be a maximum number of items returned based on the page_size field in the request.',
          ),
        ),
      }),
    ),
    v.description('The response message for TestCases.ListTestCases.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListTestCasesResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListTestCasesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        transitionRouteGroups: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema),
          v.description(
            "The list of transition route groups. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
          ),
        ),
      }),
    ),
    v.description('The response message for TransitionRouteGroups.ListTransitionRouteGroups.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Create time of the version.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'The description of the version. The maximum length is 500 characters. If exceeded, the request is rejected.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The human-readable name of the version. Limit of 64 characters.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Format: projects//locations//agents//flows//versions/. Version ID is a self-increasing number generated by Dialogflow upon version creation.',
          ),
        ),
        nluSettings: v.pipe(
          GoogleCloudDialogflowCxV3beta1NluSettingsSchema,
          v.description('Output only. The NLU settings of the flow at version creation.'),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED']),
          v.description(
            'Output only. The state of this version. This field is read-only and cannot be set by create and update methods.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents a version of a flow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1Version' }),
)

export type GoogleCloudDialogflowCxV3beta1Version = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1VersionSchema
>

export const GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        versions: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1VersionSchema),
          v.description(
            "A list of versions. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
          ),
        ),
      }),
    ),
    v.description('The response message for Versions.ListVersions.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListVersionsResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListVersionsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        webhooks: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1WebhookSchema),
          v.description(
            'The list of webhooks. There will be a maximum number of items returned based on the page_size field in the request.',
          ),
        ),
      }),
    ),
    v.description('The response message for Webhooks.ListWebhooks.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ListWebhooksResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1ListWebhooksResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowOverrideAgentResources: v.pipe(
          v.boolean(),
          v.description(
            "This field is used to prevent accidental overwrite of other agent resources, which can potentially impact other flow's behavior. If `allow_override_agent_resources` is false, conflicted agent-level resources will not be overridden (i.e. intents, entities, webhooks).",
          ),
        ),
      }),
    ),
    v.description('The request message for Versions.LoadVersion.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1LoadVersionRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1LoadVersionRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        environments: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema),
          v.description(
            'Represents a list of snapshots for an environment. Time of the snapshots is stored in `update_time`.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response message for Environments.LookupEnvironmentHistory.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentPage: v.pipe(
          GoogleCloudDialogflowCxV3beta1PageSchema,
          v.description(
            'The current Page. Some, not all fields are filled in this message, including but not limited to `name` and `display_name`.',
          ),
        ),
        matches: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1MatchSchema),
          v.description(
            'Match results, if more than one, ordered descendingly by the confidence we have that the particular intent matches the query.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'If natural language text was provided as input, this field will contain a copy of the text.',
          ),
        ),
        transcript: v.pipe(
          v.string(),
          v.description(
            'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
          ),
        ),
        triggerEvent: v.pipe(
          v.string(),
          v.description(
            'If an event was provided as input, this field will contain a copy of the event name.',
          ),
        ),
        triggerIntent: v.pipe(
          v.string(),
          v.description(
            'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
          ),
        ),
      }),
    ),
    v.description('Response of MatchIntent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1MatchIntentResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1MatchIntentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
          ),
        ),
        justCollected: v.pipe(
          v.boolean(),
          v.description(
            'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
          ),
        ),
        required: v.pipe(
          v.boolean(),
          v.description(
            'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
          ),
        ),
        state: v.pipe(
          v.picklist(['PARAMETER_STATE_UNSPECIFIED', 'EMPTY', 'INVALID', 'FILLED']),
          v.description(
            'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
          ),
        ),
        value: v.pipe(
          v.any(),
          v.description(
            'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
          ),
        ),
      }),
    ),
    v.description('Represents parameter information.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfo' }),
)

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameterInfo: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema),
          v.description(
            'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
          ),
        ),
      }),
    ),
    v.description('Represents form information.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1PageInfoFormInfo' }),
)

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentPage: v.pipe(
          v.string(),
          v.description(
            'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
          ),
        ),
        formInfo: v.pipe(
          GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema,
          v.description(
            'Optional for both WebhookRequest and WebhookResponse. Information about the form.',
          ),
        ),
      }),
    ),
    v.description('Represents page information communicated to and from the webhook.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1PageInfo' }),
)

export type GoogleCloudDialogflowCxV3beta1PageInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for ReloadDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentContent: v.pipe(v.string(), v.description('Uncompressed raw byte content for agent.')),
        agentUri: v.pipe(
          v.string(),
          v.description(
            "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to restore agent from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
          ),
        ),
        restoreOption: v.pipe(
          v.picklist(['RESTORE_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK']),
          v.description('Agent restore mode. If not specified, `KEEP` is assumed.'),
        ),
      }),
    ),
    v.description('The request message for Agents.RestoreAgent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RestoreAgentRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1RestoreAgentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1TestErrorSchema),
          v.description('The test errors.'),
        ),
      }),
    ),
    v.description(
      'Metadata returned for the Environments.RunContinuousTest long running operation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request message for Environments.RunContinuousTest.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RunContinuousTestRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        continuousTestResult: v.pipe(
          GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema,
          v.description('The result for a continuous test run.'),
        ),
      }),
    ),
    v.description('The response message for Environments.RunContinuousTest.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RunContinuousTestResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RunTestCaseMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1RunTestCaseMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        environment: v.pipe(
          v.string(),
          v.description(
            'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
          ),
        ),
      }),
    ),
    v.description('The request message for TestCases.RunTestCase.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RunTestCaseRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1RunTestCaseRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(
          GoogleCloudDialogflowCxV3beta1TestCaseResultSchema,
          v.description('The result.'),
        ),
      }),
    ),
    v.description('The response message for TestCases.RunTestCase.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1RunTestCaseResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1RunTestCaseResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1SessionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parameters: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
          ),
        ),
        session: v.pipe(
          v.string(),
          v.description(
            'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
          ),
        ),
      }),
    ),
    v.description('Represents session information communicated to and from the webhook.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1SessionInfo' }),
)

export type GoogleCloudDialogflowCxV3beta1SessionInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1SessionInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request message for Experiments.StartExperiment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1StartExperimentRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1StartExperimentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request message for Experiments.StopExperiment.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1StopExperimentRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1StopExperimentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The request message for Flows.TrainFlow.')),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1TrainFlowRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1TrainFlowRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for UpdateDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description("If not specified, the agent's default language is used."),
        ),
      }),
    ),
    v.description('The request message for Agents.ValidateAgent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ValidateAgentRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1ValidateAgentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description("If not specified, the agent's default language is used."),
        ),
      }),
    ),
    v.description('The request message for Flows.ValidateFlow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1ValidateFlowRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1ValidateFlowRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tag: v.pipe(
          v.string(),
          v.description(
            'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
          ),
        ),
      }),
    ),
    v.description('Represents fulfillment information communicated to the webhook.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfo' }),
)

export type GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          originalValue: v.pipe(
            v.string(),
            v.description('Always present. Original text value extracted from user utterance.'),
          ),
          resolvedValue: v.pipe(
            v.any(),
            v.description(
              'Always present. Structured value for the parameter extracted from user utterance.',
            ),
          ),
        }),
      ),
      v.description('Represents a value for an intent parameter.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValue',
    }),
  )

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValue =
  v.InferOutput<
    typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema
  >

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Always present. The display name of the last matched intent.'),
        ),
        lastMatchedIntent: v.pipe(
          v.string(),
          v.description(
            'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
          ),
        ),
        parameters: v.pipe(
          v.record(
            v.string(),
            GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema,
          ),
          v.description(
            "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
          ),
        ),
      }),
    ),
    v.description('Represents intent information communicated to the webhook.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfo' }),
)

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfo = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        magnitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
          ),
        ),
      }),
    ),
    v.description('Represents the result of sentiment analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResult' }),
)

export type GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResult = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectIntentResponseId: v.pipe(
          v.string(),
          v.description(
            'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
          ),
        ),
        dtmfDigits: v.pipe(
          v.string(),
          v.description('If DTMF was provided as input, this field will contain the DTMF digits.'),
        ),
        fulfillmentInfo: v.pipe(
          GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema,
          v.description(
            'Always present. Information about the fulfillment that triggered this webhook call.',
          ),
        ),
        intentInfo: v.pipe(
          GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema,
          v.description('Information about the last matched intent.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('The language code specified in the original request.'),
        ),
        messages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema),
          v.description(
            'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
          ),
        ),
        pageInfo: v.pipe(
          GoogleCloudDialogflowCxV3beta1PageInfoSchema,
          v.description('Information about page status.'),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Custom data set in QueryParameters.payload.'),
        ),
        sentimentAnalysisResult: v.pipe(
          GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema,
          v.description(
            'The sentiment analysis result of the current user request. The field is filled when sentiment analysis is configured to be enabled for the request.',
          ),
        ),
        sessionInfo: v.pipe(
          GoogleCloudDialogflowCxV3beta1SessionInfoSchema,
          v.description('Information about session status.'),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'If natural language text was provided as input, this field will contain a copy of the text.',
          ),
        ),
        transcript: v.pipe(
          v.string(),
          v.description(
            'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
          ),
        ),
        triggerEvent: v.pipe(
          v.string(),
          v.description(
            'If an event was provided as input, this field will contain the name of the event.',
          ),
        ),
        triggerIntent: v.pipe(
          v.string(),
          v.description(
            'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
          ),
        ),
      }),
    ),
    v.description(
      'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequest' }),
)

export type GoogleCloudDialogflowCxV3beta1WebhookRequest = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mergeBehavior: v.pipe(
          v.picklist(['MERGE_BEHAVIOR_UNSPECIFIED', 'APPEND', 'REPLACE']),
          v.description('Merge behavior for `messages`.'),
        ),
        messages: v.pipe(
          v.array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema),
          v.description('The list of rich message responses to present to the user.'),
        ),
      }),
    ),
    v.description('Represents a fulfillment response to the user.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fulfillmentResponse: v.pipe(
          GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema,
          v.description(
            'The fulfillment response to send to the user. This field can be omitted by the webhook if it does not intend to send any response to the user.',
          ),
        ),
        pageInfo: v.pipe(
          GoogleCloudDialogflowCxV3beta1PageInfoSchema,
          v.description(
            'Information about page status. This field can be omitted by the webhook if it does not intend to modify page status.',
          ),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Value to append directly to QueryResult.webhook_payloads.'),
        ),
        sessionInfo: v.pipe(
          GoogleCloudDialogflowCxV3beta1SessionInfoSchema,
          v.description(
            'Information about session status. This field can be omitted by the webhook if it does not intend to modify session status.',
          ),
        ),
        targetFlow: v.pipe(
          v.string(),
          v.description(
            'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
          ),
        ),
        targetPage: v.pipe(
          v.string(),
          v.description(
            'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
          ),
        ),
      }),
    ),
    v.description('The response message for a webhook call.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowCxV3beta1WebhookResponse' }),
)

export type GoogleCloudDialogflowCxV3beta1WebhookResponse = v.InferOutput<
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseSchema
>

export const GoogleCloudDialogflowV2AnnotatedMessagePartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityType: v.pipe(
          v.string(),
          v.description(
            'The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
          ),
        ),
        formattedValue: v.pipe(
          v.any(),
          v.description(
            'The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('A part of a message possibly annotated with an entity.'),
        ),
      }),
    ),
    v.description(
      'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2AnnotatedMessagePart' }),
)

export type GoogleCloudDialogflowV2AnnotatedMessagePart = v.InferOutput<
  typeof GoogleCloudDialogflowV2AnnotatedMessagePartSchema
>

export const GoogleCloudDialogflowV2ArticleAnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answerRecord: v.pipe(
          v.string(),
          v.description(
            'The name of answer record, in the format of "projects//locations//answerRecords/"',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Article match confidence. The system's confidence score that this article is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map that contains metadata about the answer and the document from which it originates.',
          ),
        ),
        snippets: v.pipe(v.array(v.string()), v.description('Article snippets.')),
        title: v.pipe(v.string(), v.description('The article title.')),
        uri: v.pipe(v.string(), v.description('The article URI.')),
      }),
    ),
    v.description('Represents article answer.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ArticleAnswer' }),
)

export type GoogleCloudDialogflowV2ArticleAnswer = v.InferOutput<
  typeof GoogleCloudDialogflowV2ArticleAnswerSchema
>

export const GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trainingModelType: v.pipe(
          v.picklist([
            'MODEL_TYPE_UNSPECIFIED',
            'SMART_REPLY_DUAL_ENCODER_MODEL',
            'SMART_REPLY_BERT_MODEL',
          ]),
          v.description(
            'Optional. Type of the article suggestion model. If not provided, model_type is used.',
          ),
        ),
      }),
    ),
    v.description('Metadata for article suggestion models.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ArticleSuggestionModelMetadata' }),
)

export type GoogleCloudDialogflowV2ArticleSuggestionModelMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema
>

export const GoogleCloudDialogflowV2EntityTypeEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        synonyms: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
          ),
        ),
      }),
    ),
    v.description('An **entity entry** for an associated entity type.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2EntityTypeEntity' }),
)

export type GoogleCloudDialogflowV2EntityTypeEntity = v.InferOutput<
  typeof GoogleCloudDialogflowV2EntityTypeEntitySchema
>

export const GoogleCloudDialogflowV2EntityTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoExpansionMode: v.pipe(
          v.picklist(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT']),
          v.description(
            'Optional. Indicates whether the entity type can be automatically expanded.',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('Required. The name of the entity type.')),
        enableFuzzyExtraction: v.pipe(
          v.boolean(),
          v.description('Optional. Enables fuzzy entity extraction during classification.'),
        ),
        entities: v.pipe(
          v.array(GoogleCloudDialogflowV2EntityTypeEntitySchema),
          v.description(
            'Optional. The collection of entity entries associated with the entity type.',
          ),
        ),
        kind: v.pipe(
          v.picklist(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP']),
          v.description('Required. Indicates the kind of entity type.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Format: `projects//agent/entityTypes/`.',
          ),
        ),
      }),
    ),
    v.description(
      'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2EntityType' }),
)

export type GoogleCloudDialogflowV2EntityType = v.InferOutput<
  typeof GoogleCloudDialogflowV2EntityTypeSchema
>

export const GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityTypes: v.pipe(
          v.array(GoogleCloudDialogflowV2EntityTypeSchema),
          v.description('The collection of updated or created entity types.'),
        ),
      }),
    ),
    v.description('The response message for EntityTypes.BatchUpdateEntityTypes.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2BatchUpdateEntityTypesResponse' }),
)

export type GoogleCloudDialogflowV2BatchUpdateEntityTypesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema
>

export const GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        followupIntentName: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
          ),
        ),
        parentFollowupIntentName: v.pipe(
          v.string(),
          v.description(
            "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
          ),
        ),
      }),
    ),
    v.description('Represents a single followup intent in the chain.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentFollowupIntentInfo' }),
)

export type GoogleCloudDialogflowV2IntentFollowupIntentInfo = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(v.string(), v.description('Required. The HTTP or HTTPS scheme URI.')),
      }),
    ),
    v.description('Opens the given URI.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriAction' }),
)

export type GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriAction = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        openUriAction: v.pipe(
          GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema,
          v.description('Required. Action to take when a user taps on the button.'),
        ),
        title: v.pipe(v.string(), v.description('Required. The title of the button.')),
      }),
    ),
    v.description('The button object that appears at the bottom of a card.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageBasicCardButton' }),
)

export type GoogleCloudDialogflowV2IntentMessageBasicCardButton = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema
>

export const GoogleCloudDialogflowV2IntentMessageImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessibilityText: v.pipe(
          v.string(),
          v.description(
            'Optional. A text description of the image to be used for accessibility, e.g., screen readers.',
          ),
        ),
        imageUri: v.pipe(v.string(), v.description('Optional. The public URI to an image file.')),
      }),
    ),
    v.description('The image response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageImage' }),
)

export type GoogleCloudDialogflowV2IntentMessageImage = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageImageSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttons: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema),
          v.description('Optional. The collection of card buttons.'),
        ),
        formattedText: v.pipe(
          v.string(),
          v.description('Required, unless image is present. The body text of the card.'),
        ),
        image: v.pipe(
          GoogleCloudDialogflowV2IntentMessageImageSchema,
          v.description('Optional. The image for the card.'),
        ),
        subtitle: v.pipe(v.string(), v.description('Optional. The subtitle of the card.')),
        title: v.pipe(v.string(), v.description('Optional. The title of the card.')),
      }),
    ),
    v.description('The basic card message. Useful for displaying information.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageBasicCard' }),
)

export type GoogleCloudDialogflowV2IntentMessageBasicCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          url: v.pipe(v.string(), v.description('Required. URL')),
          urlTypeHint: v.pipe(
            v.picklist(['URL_TYPE_HINT_UNSPECIFIED', 'AMP_ACTION', 'AMP_CONTENT']),
            v.description(
              'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
            ),
          ),
        }),
      ),
      v.description('Actions on Google action to open a given url.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction',
    }),
  )

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema
  >

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description(
              'Optional. Description of the carousel item. Maximum of four lines of text.',
            ),
          ),
          footer: v.pipe(
            v.string(),
            v.description(
              'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
            ),
          ),
          image: v.pipe(
            GoogleCloudDialogflowV2IntentMessageImageSchema,
            v.description('Optional. Hero image for the carousel item.'),
          ),
          openUriAction: v.pipe(
            GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema,
            v.description('Required. Action to present to the user.'),
          ),
          title: v.pipe(
            v.string(),
            v.description('Required. Title of the carousel item. Maximum of two lines of text.'),
          ),
        }),
      ),
      v.description('Browsing carousel tile'),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItem',
    }),
  )

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItem =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema
  >

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageDisplayOptions: v.pipe(
          v.picklist([
            'IMAGE_DISPLAY_OPTIONS_UNSPECIFIED',
            'GRAY',
            'WHITE',
            'CROPPED',
            'BLURRED_BACKGROUND',
          ]),
          v.description(
            'Optional. Settings for displaying the image. Applies to every image in items.',
          ),
        ),
        items: v.pipe(
          v.array(
            GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
          ),
          v.description(
            'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
          ),
        ),
      }),
    ),
    v.description(
      'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageBrowseCarouselCard' }),
)

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageCardButtonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        postback: v.pipe(
          v.string(),
          v.description('Optional. The text to send back to the Dialogflow API or a URI to open.'),
        ),
        text: v.pipe(v.string(), v.description('Optional. The text to show on the button.')),
      }),
    ),
    v.description('Contains information about a button.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageCardButton' }),
)

export type GoogleCloudDialogflowV2IntentMessageCardButton = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageCardButtonSchema
>

export const GoogleCloudDialogflowV2IntentMessageCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttons: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageCardButtonSchema),
          v.description('Optional. The collection of card buttons.'),
        ),
        imageUri: v.pipe(
          v.string(),
          v.description('Optional. The public URI to an image file for the card.'),
        ),
        subtitle: v.pipe(v.string(), v.description('Optional. The subtitle of the card.')),
        title: v.pipe(v.string(), v.description('Optional. The title of the card.')),
      }),
    ),
    v.description('The card response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageCard' }),
)

export type GoogleCloudDialogflowV2IntentMessageCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'Required. A unique key that will be sent back to the agent if this response is given.',
          ),
        ),
        synonyms: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
          ),
        ),
      }),
    ),
    v.description('Additional info about the select item for when it is triggered in a dialog.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageSelectItemInfo' }),
)

export type GoogleCloudDialogflowV2IntentMessageSelectItemInfo = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema
>

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Optional. The body text of the card.')),
        image: v.pipe(
          GoogleCloudDialogflowV2IntentMessageImageSchema,
          v.description('Optional. The image to display.'),
        ),
        info: v.pipe(
          GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema,
          v.description('Required. Additional info about the option item.'),
        ),
        title: v.pipe(v.string(), v.description('Required. Title of the carousel item.')),
      }),
    ),
    v.description('An item in the carousel.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageCarouselSelectItem' }),
)

export type GoogleCloudDialogflowV2IntentMessageCarouselSelectItem = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema),
          v.description('Required. Carousel items.'),
        ),
      }),
    ),
    v.description('The card for presenting a carousel of options to select from.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageCarouselSelect' }),
)

export type GoogleCloudDialogflowV2IntentMessageCarouselSelect = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema
>

export const GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationName: v.pipe(
          v.string(),
          v.description('Required. The name of the app or site this chip is linking to.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The URI of the app or site to open when the user taps the suggestion chip.',
          ),
        ),
      }),
    ),
    v.description(
      'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageLinkOutSuggestion' }),
)

export type GoogleCloudDialogflowV2IntentMessageLinkOutSuggestion = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema
>

export const GoogleCloudDialogflowV2IntentMessageListSelectItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Optional. The main text describing the item.'),
        ),
        image: v.pipe(
          GoogleCloudDialogflowV2IntentMessageImageSchema,
          v.description('Optional. The image to display.'),
        ),
        info: v.pipe(
          GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema,
          v.description('Required. Additional information about this option.'),
        ),
        title: v.pipe(v.string(), v.description('Required. The title of the list item.')),
      }),
    ),
    v.description('An item in the list.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageListSelectItem' }),
)

export type GoogleCloudDialogflowV2IntentMessageListSelectItem = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageListSelectItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageListSelectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageListSelectItemSchema),
          v.description('Required. List items.'),
        ),
        subtitle: v.pipe(v.string(), v.description('Optional. Subtitle of the list.')),
        title: v.pipe(v.string(), v.description('Optional. The overall title of the list.')),
      }),
    ),
    v.description('The card for presenting a list of options to select from.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageListSelect' }),
)

export type GoogleCloudDialogflowV2IntentMessageListSelect = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageListSelectSchema
>

export const GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentUrl: v.pipe(v.string(), v.description('Required. Url where the media is stored.')),
        description: v.pipe(v.string(), v.description('Optional. Description of media card.')),
        icon: v.pipe(
          GoogleCloudDialogflowV2IntentMessageImageSchema,
          v.description('Optional. Icon to display above media content.'),
        ),
        largeImage: v.pipe(
          GoogleCloudDialogflowV2IntentMessageImageSchema,
          v.description('Optional. Image to display above media content.'),
        ),
        name: v.pipe(v.string(), v.description('Required. Name of media card.')),
      }),
    ),
    v.description('Response media object for media content card.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObject' }),
)

export type GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObject = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema
>

export const GoogleCloudDialogflowV2IntentMessageMediaContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mediaObjects: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema),
          v.description('Required. List of media objects.'),
        ),
        mediaType: v.pipe(
          v.picklist(['RESPONSE_MEDIA_TYPE_UNSPECIFIED', 'AUDIO']),
          v.description('Optional. What type of media is the content (ie "audio").'),
        ),
      }),
    ),
    v.description('The media content card for Actions on Google.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageMediaContent' }),
)

export type GoogleCloudDialogflowV2IntentMessageMediaContent = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentSchema
>

export const GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quickReplies: v.pipe(
          v.array(v.string()),
          v.description('Optional. The collection of quick replies.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('Optional. The title of the collection of quick replies.'),
        ),
      }),
    ),
    v.description('The quick replies response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageQuickReplies' }),
)

export type GoogleCloudDialogflowV2IntentMessageQuickReplies = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema
>

export const GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayText: v.pipe(v.string(), v.description('Optional. The text to display.')),
        ssml: v.pipe(
          v.string(),
          v.description(
            'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
          ),
        ),
        textToSpeech: v.pipe(
          v.string(),
          v.description(
            'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
          ),
        ),
      }),
    ),
    v.description('The simple response message containing speech or text.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageSimpleResponse' }),
)

export type GoogleCloudDialogflowV2IntentMessageSimpleResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema
>

export const GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        simpleResponses: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema),
          v.description('Required. The list of simple responses.'),
        ),
      }),
    ),
    v.description(
      'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageSimpleResponses' }),
)

export type GoogleCloudDialogflowV2IntentMessageSimpleResponses = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema
>

export const GoogleCloudDialogflowV2IntentMessageSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description('Required. The text shown the in the suggestion chip.'),
        ),
      }),
    ),
    v.description(
      'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageSuggestion' }),
)

export type GoogleCloudDialogflowV2IntentMessageSuggestion = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionSchema
>

export const GoogleCloudDialogflowV2IntentMessageSuggestionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestions: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageSuggestionSchema),
          v.description('Required. The list of suggested replies.'),
        ),
      }),
    ),
    v.description('The collection of suggestions.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageSuggestions' }),
)

export type GoogleCloudDialogflowV2IntentMessageSuggestions = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionsSchema
>

export const GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        header: v.pipe(v.string(), v.description('Required. Column heading.')),
        horizontalAlignment: v.pipe(
          v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'LEADING', 'CENTER', 'TRAILING']),
          v.description('Optional. Defines text alignment for all cells in this column.'),
        ),
      }),
    ),
    v.description('Column properties for TableCard.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageColumnProperties' }),
)

export type GoogleCloudDialogflowV2IntentMessageColumnProperties = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardCellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ text: v.pipe(v.string(), v.description('Required. Text in this cell.')) }),
    ),
    v.description('Cell of TableCardRow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageTableCardCell' }),
)

export type GoogleCloudDialogflowV2IntentMessageTableCardCell = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardCellSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cells: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageTableCardCellSchema),
          v.description('Optional. List of cells that make up this row.'),
        ),
        dividerAfter: v.pipe(
          v.boolean(),
          v.description('Optional. Whether to add a visual divider after this row.'),
        ),
      }),
    ),
    v.description('Row of TableCard.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageTableCardRow' }),
)

export type GoogleCloudDialogflowV2IntentMessageTableCardRow = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardRowSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttons: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema),
          v.description('Optional. List of buttons for the card.'),
        ),
        columnProperties: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema),
          v.description('Optional. Display properties for the columns in this table.'),
        ),
        image: v.pipe(
          GoogleCloudDialogflowV2IntentMessageImageSchema,
          v.description('Optional. Image which should be displayed on the card.'),
        ),
        rows: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageTableCardRowSchema),
          v.description('Optional. Rows in this table of data.'),
        ),
        subtitle: v.pipe(v.string(), v.description('Optional. Subtitle to the title.')),
        title: v.pipe(v.string(), v.description('Required. Title of the card.')),
      }),
    ),
    v.description('Table card for Actions on Google.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageTableCard' }),
)

export type GoogleCloudDialogflowV2IntentMessageTableCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        text: v.pipe(
          v.array(v.string()),
          v.description("Optional. The collection of the agent's responses."),
        ),
      }),
    ),
    v.description('The text response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessageText' }),
)

export type GoogleCloudDialogflowV2IntentMessageText = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageTextSchema
>

export const GoogleCloudDialogflowV2IntentMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicCard: v.pipe(
          GoogleCloudDialogflowV2IntentMessageBasicCardSchema,
          v.description('The basic card response for Actions on Google.'),
        ),
        browseCarouselCard: v.pipe(
          GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema,
          v.description('Browse carousel card for Actions on Google.'),
        ),
        card: v.pipe(
          GoogleCloudDialogflowV2IntentMessageCardSchema,
          v.description('The card response.'),
        ),
        carouselSelect: v.pipe(
          GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema,
          v.description('The carousel card response for Actions on Google.'),
        ),
        image: v.pipe(
          GoogleCloudDialogflowV2IntentMessageImageSchema,
          v.description('The image response.'),
        ),
        linkOutSuggestion: v.pipe(
          GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema,
          v.description('The link out suggestion chip for Actions on Google.'),
        ),
        listSelect: v.pipe(
          GoogleCloudDialogflowV2IntentMessageListSelectSchema,
          v.description('The list card response for Actions on Google.'),
        ),
        mediaContent: v.pipe(
          GoogleCloudDialogflowV2IntentMessageMediaContentSchema,
          v.description('The media content card for Actions on Google.'),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('A custom platform-specific response.'),
        ),
        platform: v.pipe(
          v.picklist([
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
          v.description('Optional. The platform that this message is intended for.'),
        ),
        quickReplies: v.pipe(
          GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema,
          v.description('The quick replies response.'),
        ),
        simpleResponses: v.pipe(
          GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema,
          v.description('The voice and text-only responses for Actions on Google.'),
        ),
        suggestions: v.pipe(
          GoogleCloudDialogflowV2IntentMessageSuggestionsSchema,
          v.description('The suggestion chips for Actions on Google.'),
        ),
        tableCard: v.pipe(
          GoogleCloudDialogflowV2IntentMessageTableCardSchema,
          v.description('Table card for Actions on Google.'),
        ),
        text: v.pipe(
          GoogleCloudDialogflowV2IntentMessageTextSchema,
          v.description('The text response.'),
        ),
      }),
    ),
    v.description(
      'A rich response message. Corresponds to the intent `Response` field in the Dialogflow console. For more information, see [Rich response messages](https://cloud.google.com/dialogflow/docs/intents-rich-messages).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentMessage' }),
)

export type GoogleCloudDialogflowV2IntentMessage = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentMessageSchema
>

export const GoogleCloudDialogflowV2ContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lifespanCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Required. The unique identifier of the context. Format: `projects//agent/sessions//contexts/`, or `projects//agent/environments//users//sessions//contexts/`. The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
          ),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
          ),
        ),
      }),
    ),
    v.description(
      'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2Context' }),
)

export type GoogleCloudDialogflowV2Context = v.InferOutput<
  typeof GoogleCloudDialogflowV2ContextSchema
>

export const GoogleCloudDialogflowV2IntentParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultValue: v.pipe(
          v.string(),
          v.description(
            'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('Required. The name of the parameter.')),
        entityTypeDisplayName: v.pipe(
          v.string(),
          v.description(
            'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
          ),
        ),
        isList: v.pipe(
          v.boolean(),
          v.description('Optional. Indicates whether the parameter represents a list of values.'),
        ),
        mandatory: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The unique identifier of this parameter.')),
        prompts: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
          ),
        ),
      }),
    ),
    v.description('Represents intent parameters.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentParameter' }),
)

export type GoogleCloudDialogflowV2IntentParameter = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentParameterSchema
>

export const GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alias: v.pipe(
          v.string(),
          v.description(
            'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
          ),
        ),
        entityType: v.pipe(
          v.string(),
          v.description(
            'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
          ),
        ),
        text: v.pipe(v.string(), v.description('Required. The text for this part.')),
        userDefined: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
          ),
        ),
      }),
    ),
    v.description('Represents a part of a training phrase.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentTrainingPhrasePart' }),
)

export type GoogleCloudDialogflowV2IntentTrainingPhrasePart = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowV2IntentTrainingPhraseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Output only. The unique identifier of this training phrase.'),
        ),
        parts: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema),
          v.description(
            'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
          ),
        ),
        timesAddedCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
          ),
        ),
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'EXAMPLE', 'TEMPLATE']),
          v.description('Required. The type of the training phrase.'),
        ),
      }),
    ),
    v.description('Represents an example that the agent is trained on.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2IntentTrainingPhrase' }),
)

export type GoogleCloudDialogflowV2IntentTrainingPhrase = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowV2IntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.string(),
          v.description(
            'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
          ),
        ),
        defaultResponsePlatforms: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('Required. The name of this intent.')),
        endInteraction: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
          ),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
          ),
        ),
        followupIntentInfo: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema),
          v.description(
            'Output only. Read-only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
          ),
          v.metadata({ readOnly: true }),
        ),
        inputContextNames: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. The list of context names required for this intent to be triggered. Format: `projects//agent/sessions/-/contexts/`.',
          ),
        ),
        isFallback: v.pipe(
          v.boolean(),
          v.description('Optional. Indicates whether this is a fallback intent.'),
        ),
        liveAgentHandoff: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
          ),
        ),
        messages: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageSchema),
          v.description(
            'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
          ),
        ),
        mlDisabled: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Format: `projects//agent/intents/`.',
          ),
        ),
        outputContexts: v.pipe(
          v.array(GoogleCloudDialogflowV2ContextSchema),
          v.description(
            'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
          ),
        ),
        parameters: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentParameterSchema),
          v.description('Optional. The collection of parameters associated with the intent.'),
        ),
        parentFollowupIntentName: v.pipe(
          v.string(),
          v.description(
            'Read-only after creation. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
          ),
        ),
        priority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
          ),
        ),
        resetContexts: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
          ),
        ),
        rootFollowupIntentName: v.pipe(
          v.string(),
          v.description(
            'Output only. Read-only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. We populate this field only in the output. Format: `projects//agent/intents/`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        trainingPhrases: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentTrainingPhraseSchema),
          v.description('Optional. The collection of examples that the agent is trained on.'),
        ),
        webhookState: v.pipe(
          v.picklist([
            'WEBHOOK_STATE_UNSPECIFIED',
            'WEBHOOK_STATE_ENABLED',
            'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING',
          ]),
          v.description('Optional. Indicates whether webhooks are enabled for the intent.'),
        ),
      }),
    ),
    v.description(
      "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2Intent' }),
)

export type GoogleCloudDialogflowV2Intent = v.InferOutput<
  typeof GoogleCloudDialogflowV2IntentSchema
>

export const GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intents: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentSchema),
          v.description('The collection of updated or created intents.'),
        ),
      }),
    ),
    v.description('The response message for Intents.BatchUpdateIntents.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2BatchUpdateIntentsResponse' }),
)

export type GoogleCloudDialogflowV2BatchUpdateIntentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema
>

export const GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationProfile: v.pipe(
          v.string(),
          v.description(
            'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp whe the request was created. The time is measured on server side.',
          ),
        ),
        participantRole: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']),
          v.description(
            'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
          ),
        ),
        suggestionFeatureType: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'ARTICLE_SUGGESTION', 'FAQ', 'SMART_REPLY']),
          v.description('Required. The type of the suggestion feature to remove.'),
        ),
      }),
    ),
    v.description('Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadata' }),
)

export type GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2MessageAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containEntities: v.pipe(
          v.boolean(),
          v.description('Indicates whether the text message contains entities.'),
        ),
        parts: v.pipe(
          v.array(GoogleCloudDialogflowV2AnnotatedMessagePartSchema),
          v.description(
            'The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
          ),
        ),
      }),
    ),
    v.description('Represents the result of annotation for the message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2MessageAnnotation' }),
)

export type GoogleCloudDialogflowV2MessageAnnotation = v.InferOutput<
  typeof GoogleCloudDialogflowV2MessageAnnotationSchema
>

export const GoogleCloudDialogflowV2SentimentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        magnitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
          ),
        ),
      }),
    ),
    v.description(
      'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2Sentiment' }),
)

export type GoogleCloudDialogflowV2Sentiment = v.InferOutput<
  typeof GoogleCloudDialogflowV2SentimentSchema
>

export const GoogleCloudDialogflowV2SentimentAnalysisResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        queryTextSentiment: v.pipe(
          GoogleCloudDialogflowV2SentimentSchema,
          v.description('The sentiment analysis result for `query_text`.'),
        ),
      }),
    ),
    v.description(
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SentimentAnalysisResult' }),
)

export type GoogleCloudDialogflowV2SentimentAnalysisResult = v.InferOutput<
  typeof GoogleCloudDialogflowV2SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowV2MessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Required. The message content.')),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time when the message was created in Contact Center AI.'),
          v.metadata({ readOnly: true }),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
          ),
        ),
        messageAnnotation: v.pipe(
          GoogleCloudDialogflowV2MessageAnnotationSchema,
          v.description('Output only. The annotation for the message.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
          ),
        ),
        participant: v.pipe(
          v.string(),
          v.description('Output only. The participant that sends this message.'),
          v.metadata({ readOnly: true }),
        ),
        participantRole: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']),
          v.description('Output only. The role of the participant.'),
          v.metadata({ readOnly: true }),
        ),
        sendTime: v.pipe(
          v.string(),
          v.description('Optional. The time when the message was sent.'),
        ),
        sentimentAnalysis: v.pipe(
          GoogleCloudDialogflowV2SentimentAnalysisResultSchema,
          v.description('Output only. The sentiment analysis result for the message.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents a message posted into a conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2Message' }),
)

export type GoogleCloudDialogflowV2Message = v.InferOutput<
  typeof GoogleCloudDialogflowV2MessageSchema
>

export const GoogleCloudDialogflowV2ConversationEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversation: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
          ),
        ),
        errorStatus: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'More detailed information about an error. Only set for type UNRECOVERABLE_ERROR_IN_PHONE_CALL.',
          ),
        ),
        newMessagePayload: v.pipe(
          GoogleCloudDialogflowV2MessageSchema,
          v.description('Payload of NEW_MESSAGE event.'),
        ),
        type: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'CONVERSATION_STARTED',
            'CONVERSATION_FINISHED',
            'HUMAN_INTERVENTION_NEEDED',
            'NEW_MESSAGE',
            'UNRECOVERABLE_ERROR',
          ]),
          v.description('The type of the event that this notification refers to.'),
        ),
      }),
    ),
    v.description(
      'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ConversationEvent' }),
)

export type GoogleCloudDialogflowV2ConversationEvent = v.InferOutput<
  typeof GoogleCloudDialogflowV2ConversationEventSchema
>

export const GoogleCloudDialogflowV2InputDatasetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataset: v.pipe(
          v.string(),
          v.description(
            'Required. ConversationDataset resource name. Format: `projects//locations//conversationDatasets/`',
          ),
        ),
      }),
    ),
    v.description('InputDataset used to create model or do evaluation. NextID:5'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2InputDataset' }),
)

export type GoogleCloudDialogflowV2InputDataset = v.InferOutput<
  typeof GoogleCloudDialogflowV2InputDatasetSchema
>

export const GoogleCloudDialogflowV2SmartReplyModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trainingModelType: v.pipe(
          v.picklist([
            'MODEL_TYPE_UNSPECIFIED',
            'SMART_REPLY_DUAL_ENCODER_MODEL',
            'SMART_REPLY_BERT_MODEL',
          ]),
          v.description(
            'Optional. Type of the smart reply model. If not provided, model_type is used.',
          ),
        ),
      }),
    ),
    v.description('Metadata for smart reply models.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SmartReplyModelMetadata' }),
)

export type GoogleCloudDialogflowV2SmartReplyModelMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2SmartReplyModelMetadataSchema
>

export const GoogleCloudDialogflowV2ConversationModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        articleSuggestionModelMetadata: v.pipe(
          GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema,
          v.description('Metadata for article suggestion models.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Creation time of this model.'),
          v.metadata({ readOnly: true }),
        ),
        datasets: v.pipe(
          v.array(GoogleCloudDialogflowV2InputDatasetSchema),
          v.description('Required. Datasets used to create model.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Required. The display name of the model. At most 64 bytes long.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Language code for the conversation model. If not specified, the language is en-US. Language at ConversationModel should be set for all non en-us languages. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('ConversationModel resource name. Format: `projects//conversationModels/`'),
        ),
        smartReplyModelMetadata: v.pipe(
          GoogleCloudDialogflowV2SmartReplyModelMetadataSchema,
          v.description('Metadata for smart reply models.'),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'CREATING',
            'UNDEPLOYED',
            'DEPLOYING',
            'DEPLOYED',
            'UNDEPLOYING',
            'DELETING',
            'FAILED',
            'PENDING',
          ]),
          v.description(
            'Output only. State of the model. A model can only serve prediction requests after it gets deployed.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents a conversation model.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ConversationModel' }),
)

export type GoogleCloudDialogflowV2ConversationModel = v.InferOutput<
  typeof GoogleCloudDialogflowV2ConversationModelSchema
>

export const GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationDataset: v.pipe(
          v.string(),
          v.description(
            'The resource name of the conversation dataset that will be created. Format: `projects//locations//conversationDatasets/`',
          ),
        ),
      }),
    ),
    v.description('Metadata for ConversationDatasets.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadata' }),
)

export type GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema
>

export const GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          conversationModel: v.pipe(
            v.string(),
            v.description(
              'The resource name of the conversation model. Format: `projects//locations//conversationModels/`',
            ),
          ),
          conversationModelEvaluation: v.pipe(
            v.string(),
            v.description(
              'The resource name of the conversation model. Format: `projects//locations//conversationModels//evaluations/`',
            ),
          ),
          createTime: v.pipe(
            v.string(),
            v.description(
              'Timestamp when the request to create conversation model was submitted. The time is measured on server side.',
            ),
          ),
          state: v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'INITIALIZING',
              'RUNNING',
              'CANCELLED',
              'SUCCEEDED',
              'FAILED',
            ]),
            v.description('State of CreateConversationModel operation.'),
          ),
        }),
      ),
      v.description(
        'Metadata for a ConversationModels.CreateConversationModelEvaluation operation.',
      ),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadata',
    }),
  )

export type GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema
  >

export const GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationModel: v.pipe(
          v.string(),
          v.description(
            'The resource name of the conversation model. Format: `projects//conversationModels/`',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp when the request to create conversation model is submitted. The time is measured on server side.',
          ),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'PENDING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
            'CANCELLING',
            'TRAINING',
          ]),
          v.description('State of CreateConversationModel operation.'),
        ),
      }),
    ),
    v.description('Metadata for a ConversationModels.CreateConversationModel operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2CreateConversationModelOperationMetadata' }),
)

export type GoogleCloudDialogflowV2CreateConversationModelOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Metadata for ConversationDatasets.')),
  v.metadata({ ref: 'GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadata' }),
)

export type GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationModel: v.pipe(
          v.string(),
          v.description(
            'The resource name of the conversation model. Format: `projects//conversationModels/`',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp when delete conversation model request was created. The time is measured on server side.',
          ),
        ),
      }),
    ),
    v.description('Metadata for a ConversationModels.DeleteConversationModel operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2DeleteConversationModelOperationMetadata' }),
)

export type GoogleCloudDialogflowV2DeleteConversationModelOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationModel: v.pipe(
          v.string(),
          v.description(
            'The resource name of the conversation model. Format: `projects//conversationModels/`',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp when request to deploy conversation model was submitted. The time is measured on server side.',
          ),
        ),
      }),
    ),
    v.description('Metadata for a ConversationModels.DeployConversationModel operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2DeployConversationModelOperationMetadata' }),
)

export type GoogleCloudDialogflowV2DeployConversationModelOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2EventInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Required. The unique identifier of the event.')),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
          ),
        ),
      }),
    ),
    v.description(
      'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2EventInput' }),
)

export type GoogleCloudDialogflowV2EventInput = v.InferOutput<
  typeof GoogleCloudDialogflowV2EventInputSchema
>

export const GoogleCloudDialogflowV2ExportAgentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentContent: v.pipe(
          v.string(),
          v.description('Zip compressed raw byte content for agent.'),
        ),
        agentUri: v.pipe(
          v.string(),
          v.description(
            'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
          ),
        ),
      }),
    ),
    v.description('The response message for Agents.ExportAgent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ExportAgentResponse' }),
)

export type GoogleCloudDialogflowV2ExportAgentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2ExportAgentResponseSchema
>

export const GoogleCloudDialogflowV2GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
          ),
        ),
      }),
    ),
    v.description('Google Cloud Storage location for the output.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2GcsDestination' }),
)

export type GoogleCloudDialogflowV2GcsDestination = v.InferOutput<
  typeof GoogleCloudDialogflowV2GcsDestinationSchema
>

export const GoogleCloudDialogflowV2ExportOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exportedGcsDestination: v.pipe(
          GoogleCloudDialogflowV2GcsDestinationSchema,
          v.description('Cloud Storage file path of the exported data.'),
        ),
      }),
    ),
    v.description('Metadata related to the Export Data Operations (e.g. ExportDocument).'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ExportOperationMetadata' }),
)

export type GoogleCloudDialogflowV2ExportOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2ExportOperationMetadataSchema
>

export const GoogleCloudDialogflowV2FaqAnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answer: v.pipe(
          v.string(),
          v.description('The piece of text from the `source` knowledge base document.'),
        ),
        answerRecord: v.pipe(
          v.string(),
          v.description(
            'The name of answer record, in the format of "projects//locations//answerRecords/"',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map that contains metadata about the answer and the document from which it originates.',
          ),
        ),
        question: v.pipe(v.string(), v.description('The corresponding FAQ question.')),
        source: v.pipe(
          v.string(),
          v.description(
            'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
          ),
        ),
      }),
    ),
    v.description('Represents answer from "frequently asked questions".'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2FaqAnswer' }),
)

export type GoogleCloudDialogflowV2FaqAnswer = v.InferOutput<
  typeof GoogleCloudDialogflowV2FaqAnswerSchema
>

export const GoogleCloudDialogflowV2SuggestArticlesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        articleAnswers: v.pipe(
          v.array(GoogleCloudDialogflowV2ArticleAnswerSchema),
          v.description('Articles ordered by score in descending order.'),
        ),
        contextSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesRequest.context_size field in the request if there aren't that many messages in the conversation.",
          ),
        ),
        latestMessage: v.pipe(
          v.string(),
          v.description(
            'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
          ),
        ),
      }),
    ),
    v.description('The response message for Participants.SuggestArticles.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SuggestArticlesResponse' }),
)

export type GoogleCloudDialogflowV2SuggestArticlesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2SuggestArticlesResponseSchema
>

export const GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contextSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
          ),
        ),
        faqAnswers: v.pipe(
          v.array(GoogleCloudDialogflowV2FaqAnswerSchema),
          v.description('Answers extracted from FAQ documents.'),
        ),
        latestMessage: v.pipe(
          v.string(),
          v.description(
            'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
          ),
        ),
      }),
    ),
    v.description('The request message for Participants.SuggestFaqAnswers.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SuggestFaqAnswersResponse' }),
)

export type GoogleCloudDialogflowV2SuggestFaqAnswersResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema
>

export const GoogleCloudDialogflowV2SmartReplyAnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answerRecord: v.pipe(
          v.string(),
          v.description(
            'The name of answer record, in the format of "projects//locations//answerRecords/"',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        reply: v.pipe(v.string(), v.description('The content of the reply.')),
      }),
    ),
    v.description('Represents a smart reply answer.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SmartReplyAnswer' }),
)

export type GoogleCloudDialogflowV2SmartReplyAnswer = v.InferOutput<
  typeof GoogleCloudDialogflowV2SmartReplyAnswerSchema
>

export const GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contextSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
          ),
        ),
        latestMessage: v.pipe(
          v.string(),
          v.description(
            'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
          ),
        ),
        smartReplyAnswers: v.pipe(
          v.array(GoogleCloudDialogflowV2SmartReplyAnswerSchema),
          v.description(
            'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The response message for Participants.SuggestSmartReplies.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SuggestSmartRepliesResponse' }),
)

export type GoogleCloudDialogflowV2SuggestSmartRepliesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema
>

export const GoogleCloudDialogflowV2SuggestionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(GoogleRpcStatusSchema, v.description('Error status if the request failed.')),
        suggestArticlesResponse: v.pipe(
          GoogleCloudDialogflowV2SuggestArticlesResponseSchema,
          v.description('SuggestArticlesResponse if request is for ARTICLE_SUGGESTION.'),
        ),
        suggestFaqAnswersResponse: v.pipe(
          GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema,
          v.description('SuggestFaqAnswersResponse if request is for FAQ_ANSWER.'),
        ),
        suggestSmartRepliesResponse: v.pipe(
          GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema,
          v.description('SuggestSmartRepliesResponse if request is for SMART_REPLY.'),
        ),
      }),
    ),
    v.description(
      'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SuggestionResult' }),
)

export type GoogleCloudDialogflowV2SuggestionResult = v.InferOutput<
  typeof GoogleCloudDialogflowV2SuggestionResultSchema
>

export const GoogleCloudDialogflowV2HumanAgentAssistantEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversation: v.pipe(
          v.string(),
          v.description(
            'The conversation this notification refers to. Format: `projects//conversations/`.',
          ),
        ),
        participant: v.pipe(
          v.string(),
          v.description(
            'The participant that the suggestion is compiled for. Format: `projects//conversations//participants/`. It will not be set in legacy workflow.',
          ),
        ),
        suggestionResults: v.pipe(
          v.array(GoogleCloudDialogflowV2SuggestionResultSchema),
          v.description('The suggestion results payload that this notification refers to.'),
        ),
      }),
    ),
    v.description(
      'Represents a notification sent to Cloud Pub/Sub subscribers for human agent assistant events in a specific conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2HumanAgentAssistantEvent' }),
)

export type GoogleCloudDialogflowV2HumanAgentAssistantEvent = v.InferOutput<
  typeof GoogleCloudDialogflowV2HumanAgentAssistantEventSchema
>

export const GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationDataset: v.pipe(
          v.string(),
          v.description(
            'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp when import conversation data request was created. The time is measured on server side.',
          ),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Partial failures are failures that don't fail the whole long running operation, e.g. single files that couldn't be read.",
          ),
        ),
      }),
    ),
    v.description('Metadata for a ConversationDatasets.ImportConversationData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ImportConversationDataOperationMetadata' }),
)

export type GoogleCloudDialogflowV2ImportConversationDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema
>

export const GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationDataset: v.pipe(
          v.string(),
          v.description(
            'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
          ),
        ),
        importCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of conversations imported successfully.'),
        ),
      }),
    ),
    v.description(
      'Response used for ConversationDatasets.ImportConversationData long running operation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ImportConversationDataOperationResponse' }),
)

export type GoogleCloudDialogflowV2ImportConversationDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema
>

export const GoogleCloudDialogflowV2ImportDocumentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        warnings: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description('Includes details about skipped documents or any other warnings.'),
        ),
      }),
    ),
    v.description('Response message for Documents.ImportDocuments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2ImportDocumentsResponse' }),
)

export type GoogleCloudDialogflowV2ImportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exportOperationMetadata: v.pipe(
          GoogleCloudDialogflowV2ExportOperationMetadataSchema,
          v.description(
            'Metadata for the Export Data Operation such as the destination of export.',
          ),
        ),
        knowledgeBase: v.pipe(
          v.string(),
          v.description('The name of the knowledge base interacted with during the operation.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']),
          v.description('Output only. The current state of this operation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Metadata in google::longrunning::Operation for Knowledge operations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2KnowledgeOperationMetadata' }),
)

export type GoogleCloudDialogflowV2KnowledgeOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'Optional. The version of the protocol used for this request. This field is AoG-specific.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2OriginalDetectIntentRequest' }),
)

export type GoogleCloudDialogflowV2OriginalDetectIntentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema
>

export const GoogleCloudDialogflowV2QueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(v.string(), v.description('The action name from the matched intent.')),
        allRequiredParamsPresent: v.pipe(
          v.boolean(),
          v.description(
            "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
          ),
        ),
        cancelsSlotFilling: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
          ),
        ),
        diagnosticInfo: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
          ),
        ),
        fulfillmentMessages: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageSchema),
          v.description('The collection of rich messages to present to the user.'),
        ),
        fulfillmentText: v.pipe(
          v.string(),
          v.description(
            'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
          ),
        ),
        intent: v.pipe(
          GoogleCloudDialogflowV2IntentSchema,
          v.description(
            'The intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name`, `display_name`, `end_interaction` and `is_fallback`.',
          ),
        ),
        intentDetectionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
          ),
        ),
        outputContexts: v.pipe(
          v.array(GoogleCloudDialogflowV2ContextSchema),
          v.description(
            'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
          ),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
          ),
        ),
        queryText: v.pipe(
          v.string(),
          v.description(
            'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
          ),
        ),
        sentimentAnalysisResult: v.pipe(
          GoogleCloudDialogflowV2SentimentAnalysisResultSchema,
          v.description(
            'The sentiment analysis result, which depends on the `sentiment_analysis_request_config` specified in the request.',
          ),
        ),
        speechRecognitionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
          ),
        ),
        webhookPayload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
          ),
        ),
        webhookSource: v.pipe(
          v.string(),
          v.description(
            'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
          ),
        ),
      }),
    ),
    v.description('Represents the result of conversational query or event processing.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2QueryResult' }),
)

export type GoogleCloudDialogflowV2QueryResult = v.InferOutput<
  typeof GoogleCloudDialogflowV2QueryResultSchema
>

export const GoogleCloudDialogflowV2SessionEntityTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entities: v.pipe(
          v.array(GoogleCloudDialogflowV2EntityTypeEntitySchema),
          v.description(
            'Required. The collection of entities associated with this session entity type.',
          ),
        ),
        entityOverrideMode: v.pipe(
          v.picklist([
            'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
            'ENTITY_OVERRIDE_MODE_OVERRIDE',
            'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
          ]),
          v.description(
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Required. The unique identifier of this session entity type. Format: `projects//agent/sessions//entityTypes/`, or `projects//agent/environments//users//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
          ),
        ),
      }),
    ),
    v.description(
      'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SessionEntityType' }),
)

export type GoogleCloudDialogflowV2SessionEntityType = v.InferOutput<
  typeof GoogleCloudDialogflowV2SessionEntityTypeSchema
>

export const GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationProfile: v.pipe(
          v.string(),
          v.description(
            'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp whe the request was created. The time is measured on server side.',
          ),
        ),
        participantRole: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']),
          v.description(
            'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
          ),
        ),
        suggestionFeatureType: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'ARTICLE_SUGGESTION', 'FAQ', 'SMART_REPLY']),
          v.description('Required. The type of the suggestion feature to add or update.'),
        ),
      }),
    ),
    v.description('Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadata' }),
)

export type GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationModel: v.pipe(
          v.string(),
          v.description(
            'The resource name of the conversation model. Format: `projects//conversationModels/`',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp when the request to undeploy conversation model was submitted. The time is measured on server side.',
          ),
        ),
      }),
    ),
    v.description('Metadata for a ConversationModels.UndeployConversationModel operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2UndeployConversationModelOperationMetadata' }),
)

export type GoogleCloudDialogflowV2UndeployConversationModelOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2WebhookRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        originalDetectIntentRequest: v.pipe(
          GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema,
          v.description(
            'Optional. The contents of the original request that was passed to `[Streaming]DetectIntent` call.',
          ),
        ),
        queryResult: v.pipe(
          GoogleCloudDialogflowV2QueryResultSchema,
          v.description(
            'The result of the conversational query or event processing. Contains the same value as `[Streaming]DetectIntentResponse.query_result`.',
          ),
        ),
        responseId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
          ),
        ),
        session: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Format: `projects//agent/sessions/`, or `projects//agent/environments//users//sessions/`.',
          ),
        ),
      }),
    ),
    v.description('The request message for a webhook call.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2WebhookRequest' }),
)

export type GoogleCloudDialogflowV2WebhookRequest = v.InferOutput<
  typeof GoogleCloudDialogflowV2WebhookRequestSchema
>

export const GoogleCloudDialogflowV2WebhookResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        followupEventInput: v.pipe(
          GoogleCloudDialogflowV2EventInputSchema,
          v.description(
            'Optional. Invokes the supplied events. When this field is set, Dialogflow ignores the `fulfillment_text`, `fulfillment_messages`, and `payload` fields.',
          ),
        ),
        fulfillmentMessages: v.pipe(
          v.array(GoogleCloudDialogflowV2IntentMessageSchema),
          v.description(
            'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
          ),
        ),
        fulfillmentText: v.pipe(
          v.string(),
          v.description(
            'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
          ),
        ),
        outputContexts: v.pipe(
          v.array(GoogleCloudDialogflowV2ContextSchema),
          v.description(
            'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
          ),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
          ),
        ),
        sessionEntityTypes: v.pipe(
          v.array(GoogleCloudDialogflowV2SessionEntityTypeSchema),
          v.description(
            'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
          ),
        ),
      }),
    ),
    v.description(
      'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2WebhookResponse' }),
)

export type GoogleCloudDialogflowV2WebhookResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2WebhookResponseSchema
>

export const GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityType: v.pipe(
          v.string(),
          v.description(
            'Optional. The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
          ),
        ),
        formattedValue: v.pipe(
          v.any(),
          v.description(
            'Optional. The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('Required. A part of a message possibly annotated with an entity.'),
        ),
      }),
    ),
    v.description(
      'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1AnnotatedMessagePart' }),
)

export type GoogleCloudDialogflowV2beta1AnnotatedMessagePart = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema
>

export const GoogleCloudDialogflowV2beta1ArticleAnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answerRecord: v.pipe(
          v.string(),
          v.description(
            'The name of answer record, in the format of "projects//locations//answerRecords/"',
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map that contains metadata about the answer and the document from which it originates.',
          ),
        ),
        snippets: v.pipe(v.array(v.string()), v.description('Output only. Article snippets.')),
        title: v.pipe(v.string(), v.description('The article title.')),
        uri: v.pipe(v.string(), v.description('The article URI.')),
      }),
    ),
    v.description('Represents article answer.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1ArticleAnswer' }),
)

export type GoogleCloudDialogflowV2beta1ArticleAnswer = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1ArticleAnswerSchema
>

export const GoogleCloudDialogflowV2beta1EntityTypeEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        synonyms: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
          ),
        ),
      }),
    ),
    v.description('An **entity entry** for an associated entity type.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1EntityTypeEntity' }),
)

export type GoogleCloudDialogflowV2beta1EntityTypeEntity = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1EntityTypeEntitySchema
>

export const GoogleCloudDialogflowV2beta1EntityTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoExpansionMode: v.pipe(
          v.picklist(['AUTO_EXPANSION_MODE_UNSPECIFIED', 'AUTO_EXPANSION_MODE_DEFAULT']),
          v.description(
            'Optional. Indicates whether the entity type can be automatically expanded.',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('Required. The name of the entity type.')),
        enableFuzzyExtraction: v.pipe(
          v.boolean(),
          v.description('Optional. Enables fuzzy entity extraction during classification.'),
        ),
        entities: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema),
          v.description(
            'Optional. The collection of entity entries associated with the entity type.',
          ),
        ),
        kind: v.pipe(
          v.picklist(['KIND_UNSPECIFIED', 'KIND_MAP', 'KIND_LIST', 'KIND_REGEXP']),
          v.description('Required. Indicates the kind of entity type.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Supported formats: - `projects//agent/entityTypes/` - `projects//locations//agent/entityTypes/`',
          ),
        ),
      }),
    ),
    v.description(
      'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1EntityType' }),
)

export type GoogleCloudDialogflowV2beta1EntityType = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1EntityTypeSchema
>

export const GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityTypes: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1EntityTypeSchema),
          v.description('The collection of updated or created entity types.'),
        ),
      }),
    ),
    v.description('The response message for EntityTypes.BatchUpdateEntityTypes.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponse' }),
)

export type GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema
>

export const GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        followupIntentName: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
          ),
        ),
        parentFollowupIntentName: v.pipe(
          v.string(),
          v.description(
            "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
          ),
        ),
      }),
    ),
    v.description('Represents a single followup intent in the chain.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentFollowupIntentInfo' }),
)

export type GoogleCloudDialogflowV2beta1IntentFollowupIntentInfo = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(v.string(), v.description('Required. The HTTP or HTTPS scheme URI.')),
      }),
    ),
    v.description('Opens the given URI.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriAction' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriAction = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        openUriAction: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema,
          v.description('Required. Action to take when a user taps on the button.'),
        ),
        title: v.pipe(v.string(), v.description('Required. The title of the button.')),
      }),
    ),
    v.description('The button object that appears at the bottom of a card.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageBasicCardButton' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButton = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessibilityText: v.pipe(
          v.string(),
          v.description(
            'A text description of the image to be used for accessibility, e.g., screen readers. Required if image_uri is set for CarouselSelect.',
          ),
        ),
        imageUri: v.pipe(v.string(), v.description('Optional. The public URI to an image file.')),
      }),
    ),
    v.description('The image response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageImage' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageImage = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageImageSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttons: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema),
          v.description('Optional. The collection of card buttons.'),
        ),
        formattedText: v.pipe(
          v.string(),
          v.description('Required, unless image is present. The body text of the card.'),
        ),
        image: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageImageSchema,
          v.description('Optional. The image for the card.'),
        ),
        subtitle: v.pipe(v.string(), v.description('Optional. The subtitle of the card.')),
        title: v.pipe(v.string(), v.description('Optional. The title of the card.')),
      }),
    ),
    v.description('The basic card message. Useful for displaying information.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageBasicCard' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          url: v.pipe(v.string(), v.description('Required. URL')),
          urlTypeHint: v.pipe(
            v.picklist(['URL_TYPE_HINT_UNSPECIFIED', 'AMP_ACTION', 'AMP_CONTENT']),
            v.description(
              'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
            ),
          ),
        }),
      ),
      v.description('Actions on Google action to open a given url.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction',
    }),
  )

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description(
              'Optional. Description of the carousel item. Maximum of four lines of text.',
            ),
          ),
          footer: v.pipe(
            v.string(),
            v.description(
              'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
            ),
          ),
          image: v.pipe(
            GoogleCloudDialogflowV2beta1IntentMessageImageSchema,
            v.description('Optional. Hero image for the carousel item.'),
          ),
          openUriAction: v.pipe(
            GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema,
            v.description('Required. Action to present to the user.'),
          ),
          title: v.pipe(
            v.string(),
            v.description('Required. Title of the carousel item. Maximum of two lines of text.'),
          ),
        }),
      ),
      v.description('Browsing carousel tile'),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItem',
    }),
  )

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItem =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageDisplayOptions: v.pipe(
          v.picklist([
            'IMAGE_DISPLAY_OPTIONS_UNSPECIFIED',
            'GRAY',
            'WHITE',
            'CROPPED',
            'BLURRED_BACKGROUND',
          ]),
          v.description(
            'Optional. Settings for displaying the image. Applies to every image in items.',
          ),
        ),
        items: v.pipe(
          v.array(
            GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
          ),
          v.description(
            'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
          ),
        ),
      }),
    ),
    v.description(
      'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCard' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        postback: v.pipe(
          v.string(),
          v.description('Optional. The text to send back to the Dialogflow API or a URI to open.'),
        ),
        text: v.pipe(v.string(), v.description('Optional. The text to show on the button.')),
      }),
    ),
    v.description('Optional. Contains information about a button.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageCardButton' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageCardButton = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttons: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema),
          v.description('Optional. The collection of card buttons.'),
        ),
        imageUri: v.pipe(
          v.string(),
          v.description('Optional. The public URI to an image file for the card.'),
        ),
        subtitle: v.pipe(v.string(), v.description('Optional. The subtitle of the card.')),
        title: v.pipe(v.string(), v.description('Optional. The title of the card.')),
      }),
    ),
    v.description('The card response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageCard' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'Required. A unique key that will be sent back to the agent if this response is given.',
          ),
        ),
        synonyms: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
          ),
        ),
      }),
    ),
    v.description('Additional info about the select item for when it is triggered in a dialog.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfo' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfo = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Optional. The body text of the card.')),
        image: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageImageSchema,
          v.description('Optional. The image to display.'),
        ),
        info: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema,
          v.description('Required. Additional info about the option item.'),
        ),
        title: v.pipe(v.string(), v.description('Required. Title of the carousel item.')),
      }),
    ),
    v.description('An item in the carousel.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItem' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItem = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema),
          v.description('Required. Carousel items.'),
        ),
      }),
    ),
    v.description('The card for presenting a carousel of options to select from.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageCarouselSelect' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelect = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationName: v.pipe(
          v.string(),
          v.description('Required. The name of the app or site this chip is linking to.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The URI of the app or site to open when the user taps the suggestion chip.',
          ),
        ),
      }),
    ),
    v.description(
      'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestion' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestion = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Optional. The main text describing the item.'),
        ),
        image: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageImageSchema,
          v.description('Optional. The image to display.'),
        ),
        info: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema,
          v.description('Required. Additional information about this option.'),
        ),
        title: v.pipe(v.string(), v.description('Required. The title of the list item.')),
      }),
    ),
    v.description('An item in the list.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageListSelectItem' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageListSelectItem = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema),
          v.description('Required. List items.'),
        ),
        subtitle: v.pipe(v.string(), v.description('Optional. Subtitle of the list.')),
        title: v.pipe(v.string(), v.description('Optional. The overall title of the list.')),
      }),
    ),
    v.description('The card for presenting a list of options to select from.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageListSelect' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageListSelect = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          contentUrl: v.pipe(v.string(), v.description('Required. Url where the media is stored.')),
          description: v.pipe(v.string(), v.description('Optional. Description of media card.')),
          icon: v.pipe(
            GoogleCloudDialogflowV2beta1IntentMessageImageSchema,
            v.description('Optional. Icon to display above media content.'),
          ),
          largeImage: v.pipe(
            GoogleCloudDialogflowV2beta1IntentMessageImageSchema,
            v.description('Optional. Image to display above media content.'),
          ),
          name: v.pipe(v.string(), v.description('Required. Name of media card.')),
        }),
      ),
      v.description('Response media object for media content card.'),
    ),
    v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObject' }),
  )

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObject =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mediaObjects: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema),
          v.description('Required. List of media objects.'),
        ),
        mediaType: v.pipe(
          v.picklist(['RESPONSE_MEDIA_TYPE_UNSPECIFIED', 'AUDIO']),
          v.description('Optional. What type of media is the content (ie "audio").'),
        ),
      }),
    ),
    v.description('The media content card for Actions on Google.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageMediaContent' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContent = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quickReplies: v.pipe(
          v.array(v.string()),
          v.description('Optional. The collection of quick replies.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('Optional. The title of the collection of quick replies.'),
        ),
      }),
    ),
    v.description('The quick replies response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageQuickReplies' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageQuickReplies = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileUri: v.pipe(
          v.string(),
          v.description(
            'Required. Publicly reachable URI of the file. The RBM platform determines the MIME type of the file from the content-type field in the HTTP headers when the platform fetches the file. The content-type field must be present and accurate in the HTTP response from the URL.',
          ),
        ),
        height: v.pipe(
          v.picklist(['HEIGHT_UNSPECIFIED', 'SHORT', 'MEDIUM', 'TALL']),
          v.description(
            'Required for cards with vertical orientation. The height of the media within a rich card with a vertical layout. For a standalone card with horizontal layout, height is not customizable, and this field is ignored.',
          ),
        ),
        thumbnailUri: v.pipe(
          v.string(),
          v.description(
            "Optional. Publicly reachable URI of the thumbnail.If you don't provide a thumbnail URI, the RBM platform displays a blank placeholder thumbnail until the user's device downloads the file. Depending on the user's setting, the file may not download automatically and may require the user to tap a download button.",
          ),
        ),
      }),
    ),
    v.description(
      "Rich Business Messaging (RBM) Media displayed in Cards The following media-types are currently supported: Image Types * image/jpeg * image/jpg' * image/gif * image/png Video Types * video/h263 * video/m4v * video/mp4 * video/mpeg * video/mpeg4 * video/webm",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMedia' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMedia = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          phoneNumber: v.pipe(
            v.string(),
            v.description(
              'Required. The phone number to fill in the default dialer app. This field should be in [E.164](https://en.wikipedia.org/wiki/E.164) format. An example of a correctly formatted phone number: +15556767888.',
            ),
          ),
        }),
      ),
      v.description(
        "Opens the user's default dialer app with the specified phone number but does not dial automatically.",
      ),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDial',
    }),
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDial =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          uri: v.pipe(v.string(), v.description('Required. The uri to open on the user device')),
        }),
      ),
      v.description(
        "Opens the user's default web browser app to the specified uri If the user has an app installed that is registered as the default handler for the URL, then this app will be opened instead, and its icon will be used in the suggested action UI.",
      ),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUri',
    }),
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUri =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema =
  v.pipe(
    v.pipe(
      v.partial(v.object({})),
      v.description(
        "Opens the device's location chooser so the user can pick a location to send back to the agent.",
      ),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocation',
    }),
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocation =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dial: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema,
          v.description('Suggested client side action: Dial a phone number'),
        ),
        openUrl: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema,
          v.description('Suggested client side action: Open a URI on device'),
        ),
        postbackData: v.pipe(
          v.string(),
          v.description(
            'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested action. This data will be also forwarded to webhook to allow performing custom business logic.',
          ),
        ),
        shareLocation: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema,
          v.description('Suggested client side action: Share user location'),
        ),
        text: v.pipe(v.string(), v.description('Text to display alongside the action.')),
      }),
    ),
    v.description(
      'Rich Business Messaging (RBM) suggested client-side action that the user can choose from the card.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedAction' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedAction = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        postbackData: v.pipe(
          v.string(),
          v.description(
            'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested reply. This data will be also forwarded to webhook to allow performing custom business logic.',
          ),
        ),
        text: v.pipe(v.string(), v.description('Suggested reply text.')),
      }),
    ),
    v.description(
      'Rich Business Messaging (RBM) suggested reply that the user can click instead of typing in their own response.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReply' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReply = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema,
          v.description('Predefined client side actions that user can choose'),
        ),
        reply: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema,
          v.description('Predefined replies for user to select instead of typing'),
        ),
      }),
    ),
    v.description(
      'Rich Business Messaging (RBM) suggestion. Suggestions allow user to easily select/click a predefined response or perform an action (like opening a web uri).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestion' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestion = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. Description of the card (at most 2000 bytes). At least one of the title, description or media must be set.',
          ),
        ),
        media: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema,
          v.description(
            'Optional. However at least one of the title, description or media must be set. Media (image, GIF or a video) to include in the card.',
          ),
        ),
        suggestions: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema),
          v.description('Optional. List of suggestions to include in the card.'),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Optional. Title of the card (at most 200 bytes). At least one of the title, description or media must be set.',
          ),
        ),
      }),
    ),
    v.description('Rich Business Messaging (RBM) Card content'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmCardContent' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContent = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cardContents: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema),
          v.description(
            'Required. The cards in the carousel. A carousel must have at least 2 cards and at most 10.',
          ),
        ),
        cardWidth: v.pipe(
          v.picklist(['CARD_WIDTH_UNSPECIFIED', 'SMALL', 'MEDIUM']),
          v.description('Required. The width of the cards in the carousel.'),
        ),
      }),
    ),
    v.description(
      'Carousel Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. If you want to show a single card with more control over the layout, please use RbmStandaloneCard instead.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCard' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cardContent: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema,
          v.description('Required. Card content.'),
        ),
        cardOrientation: v.pipe(
          v.picklist(['CARD_ORIENTATION_UNSPECIFIED', 'HORIZONTAL', 'VERTICAL']),
          v.description('Required. Orientation of the card.'),
        ),
        thumbnailImageAlignment: v.pipe(
          v.picklist(['THUMBNAIL_IMAGE_ALIGNMENT_UNSPECIFIED', 'LEFT', 'RIGHT']),
          v.description(
            'Required if orientation is horizontal. Image preview alignment for standalone cards with horizontal layout.',
          ),
        ),
      }),
    ),
    v.description(
      'Standalone Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. You can group multiple rich cards into one using RbmCarouselCard but carousel cards will give you less control over the card layout.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCard' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rbmSuggestion: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema),
          v.description('Optional. One or more suggestions to show to the user.'),
        ),
        text: v.pipe(v.string(), v.description('Required. Text sent and displayed to the user.')),
      }),
    ),
    v.description('Rich Business Messaging (RBM) text response with suggestions.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmText' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmText = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayText: v.pipe(v.string(), v.description('Optional. The text to display.')),
        ssml: v.pipe(
          v.string(),
          v.description(
            'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
          ),
        ),
        textToSpeech: v.pipe(
          v.string(),
          v.description(
            'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
          ),
        ),
      }),
    ),
    v.description('The simple response message containing speech or text.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageSimpleResponse' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        simpleResponses: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema),
          v.description('Required. The list of simple responses.'),
        ),
      }),
    ),
    v.description(
      'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageSimpleResponses' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponses = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description('Required. The text shown the in the suggestion chip.'),
        ),
      }),
    ),
    v.description(
      'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageSuggestion' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestion = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestions: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema),
          v.description('Required. The list of suggested replies.'),
        ),
      }),
    ),
    v.description('The collection of suggestions.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageSuggestions' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestions = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        header: v.pipe(v.string(), v.description('Required. Column heading.')),
        horizontalAlignment: v.pipe(
          v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'LEADING', 'CENTER', 'TRAILING']),
          v.description('Optional. Defines text alignment for all cells in this column.'),
        ),
      }),
    ),
    v.description('Column properties for TableCard.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageColumnProperties' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageColumnProperties = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ text: v.pipe(v.string(), v.description('Required. Text in this cell.')) }),
    ),
    v.description('Cell of TableCardRow.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageTableCardCell' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardCell = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cells: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema),
          v.description('Optional. List of cells that make up this row.'),
        ),
        dividerAfter: v.pipe(
          v.boolean(),
          v.description('Optional. Whether to add a visual divider after this row.'),
        ),
      }),
    ),
    v.description('Row of TableCard.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageTableCardRow' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardRow = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttons: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema),
          v.description('Optional. List of buttons for the card.'),
        ),
        columnProperties: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema),
          v.description('Optional. Display properties for the columns in this table.'),
        ),
        image: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageImageSchema,
          v.description('Optional. Image which should be displayed on the card.'),
        ),
        rows: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema),
          v.description('Optional. Rows in this table of data.'),
        ),
        subtitle: v.pipe(v.string(), v.description('Optional. Subtitle to the title.')),
        title: v.pipe(v.string(), v.description('Required. Title of the card.')),
      }),
    ),
    v.description('Table card for Actions on Google.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageTableCard' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageTableCard = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioUri: v.pipe(
          v.string(),
          v.description(
            'Required. URI to a Google Cloud Storage object containing the audio to play, e.g., "gs://bucket/object". The object must contain a single channel (mono) of linear PCM audio (2 bytes / sample) at 8kHz. This object must be readable by the `service-@gcp-sa-dialogflow.iam.gserviceaccount.com` service account where is the number of the Telephony Gateway project (usually the same as the Dialogflow agent project). If the Google Cloud Storage bucket is in the Telephony Gateway project, this permission is added by default when enabling the Dialogflow V2 API. For audio from other sources, consider using the `TelephonySynthesizeSpeech` message with SSML.',
          ),
        ),
      }),
    ),
    v.description('Plays audio from a file in Telephony Gateway.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudio' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudio = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ssml: v.pipe(
          v.string(),
          v.description(
            'The SSML to be synthesized. For more information, see [SSML](https://developers.google.com/actions/reference/ssml).',
          ),
        ),
        text: v.pipe(v.string(), v.description('The raw text to be synthesized.')),
      }),
    ),
    v.description(
      'Synthesizes speech and plays back the synthesized audio to the caller in Telephony Gateway. Telephony Gateway takes the synthesizer settings from `DetectIntentResponse.output_audio_config` which can either be set at request-level or can come from the agent-level synthesizer config.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeech' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeech = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phoneNumber: v.pipe(
          v.string(),
          v.description(
            'Required. The phone number to transfer the call to in [E.164 format](https://en.wikipedia.org/wiki/E.164). We currently only allow transferring to US numbers (+1xxxyyyzzzz).',
          ),
        ),
      }),
    ),
    v.description('Transfers the call in Telephony Gateway.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCall' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCall = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        text: v.pipe(
          v.array(v.string()),
          v.description("Optional. The collection of the agent's responses."),
        ),
      }),
    ),
    v.description('The text response message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessageText' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessageText = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTextSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicCard: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema,
          v.description('Displays a basic card for Actions on Google.'),
        ),
        browseCarouselCard: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema,
          v.description('Browse carousel card for Actions on Google.'),
        ),
        card: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageCardSchema,
          v.description('Displays a card.'),
        ),
        carouselSelect: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema,
          v.description('Displays a carousel card for Actions on Google.'),
        ),
        image: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageImageSchema,
          v.description('Displays an image.'),
        ),
        linkOutSuggestion: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema,
          v.description('Displays a link out suggestion chip for Actions on Google.'),
        ),
        listSelect: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema,
          v.description('Displays a list card for Actions on Google.'),
        ),
        mediaContent: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema,
          v.description('The media content card for Actions on Google.'),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('A custom platform-specific response.'),
        ),
        platform: v.pipe(
          v.picklist([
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
          v.description('Optional. The platform that this message is intended for.'),
        ),
        quickReplies: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema,
          v.description('Displays quick replies.'),
        ),
        rbmCarouselRichCard: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema,
          v.description('Rich Business Messaging (RBM) carousel rich card response.'),
        ),
        rbmStandaloneRichCard: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema,
          v.description('Standalone Rich Business Messaging (RBM) rich card response.'),
        ),
        rbmText: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema,
          v.description(
            'Rich Business Messaging (RBM) text response. RBM allows businesses to send enriched and branded versions of SMS. See https://jibe.google.com/business-messaging.',
          ),
        ),
        simpleResponses: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema,
          v.description('Returns a voice or text-only response for Actions on Google.'),
        ),
        suggestions: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema,
          v.description('Displays suggestion chips for Actions on Google.'),
        ),
        tableCard: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema,
          v.description('Table card for Actions on Google.'),
        ),
        telephonyPlayAudio: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema,
          v.description('Plays audio from a file in Telephony Gateway.'),
        ),
        telephonySynthesizeSpeech: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema,
          v.description('Synthesizes speech in Telephony Gateway.'),
        ),
        telephonyTransferCall: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema,
          v.description('Transfers the call in Telephony Gateway.'),
        ),
        text: v.pipe(
          GoogleCloudDialogflowV2beta1IntentMessageTextSchema,
          v.description('Returns a text response.'),
        ),
      }),
    ),
    v.description('Corresponds to the `Response` field in the Dialogflow console.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentMessage' }),
)

export type GoogleCloudDialogflowV2beta1IntentMessage = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSchema
>

export const GoogleCloudDialogflowV2beta1ContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lifespanCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Required. The unique identifier of the context. Supported formats: - `projects//agent/sessions//contexts/`, - `projects//locations//agent/sessions//contexts/`, - `projects//agent/environments//users//sessions//contexts/`, - `projects//locations//agent/environments//users//sessions//contexts/`, The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
          ),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
          ),
        ),
      }),
    ),
    v.description(
      'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1Context' }),
)

export type GoogleCloudDialogflowV2beta1Context = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1ContextSchema
>

export const GoogleCloudDialogflowV2beta1IntentParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultValue: v.pipe(
          v.string(),
          v.description(
            'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('Required. The name of the parameter.')),
        entityTypeDisplayName: v.pipe(
          v.string(),
          v.description(
            'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
          ),
        ),
        isList: v.pipe(
          v.boolean(),
          v.description('Optional. Indicates whether the parameter represents a list of values.'),
        ),
        mandatory: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The unique identifier of this parameter.')),
        prompts: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
          ),
        ),
      }),
    ),
    v.description('Represents intent parameters.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentParameter' }),
)

export type GoogleCloudDialogflowV2beta1IntentParameter = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentParameterSchema
>

export const GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alias: v.pipe(
          v.string(),
          v.description(
            'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
          ),
        ),
        entityType: v.pipe(
          v.string(),
          v.description(
            'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
          ),
        ),
        text: v.pipe(v.string(), v.description('Required. The text for this part.')),
        userDefined: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
          ),
        ),
      }),
    ),
    v.description('Represents a part of a training phrase.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentTrainingPhrasePart' }),
)

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrasePart = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Output only. The unique identifier of this training phrase.'),
        ),
        parts: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema),
          v.description(
            'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
          ),
        ),
        timesAddedCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
          ),
        ),
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'EXAMPLE', 'TEMPLATE']),
          v.description('Required. The type of the training phrase.'),
        ),
      }),
    ),
    v.description('Represents an example that the agent is trained on.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1IntentTrainingPhrase' }),
)

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrase = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowV2beta1IntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.string(),
          v.description(
            'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
          ),
        ),
        defaultResponsePlatforms: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('Required. The name of this intent.')),
        endInteraction: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
          ),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
          ),
        ),
        followupIntentInfo: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema),
          v.description(
            'Output only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
          ),
          v.metadata({ readOnly: true }),
        ),
        inputContextNames: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. The list of context names required for this intent to be triggered. Formats: - `projects//agent/sessions/-/contexts/` - `projects//locations//agent/sessions/-/contexts/`',
          ),
        ),
        isFallback: v.pipe(
          v.boolean(),
          v.description('Optional. Indicates whether this is a fallback intent.'),
        ),
        liveAgentHandoff: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
          ),
        ),
        messages: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageSchema),
          v.description(
            'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
          ),
        ),
        mlDisabled: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
          ),
        ),
        mlEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether Machine Learning is enabled for the intent. Note: If `ml_enabled` setting is set to false, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off. DEPRECATED! Please use `ml_disabled` field instead. NOTE: If both `ml_enabled` and `ml_disabled` are either not set or false, then the default value is determined as follows: - Before April 15th, 2018 the default is: ml_enabled = false / ml_disabled = true. - After April 15th, 2018 the default is: ml_enabled = true / ml_disabled = false.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Supported formats: - `projects//agent/intents/` - `projects//locations//agent/intents/`',
          ),
        ),
        outputContexts: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1ContextSchema),
          v.description(
            'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
          ),
        ),
        parameters: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentParameterSchema),
          v.description('Optional. The collection of parameters associated with the intent.'),
        ),
        parentFollowupIntentName: v.pipe(
          v.string(),
          v.description(
            'Optional. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
          ),
        ),
        priority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
          ),
        ),
        resetContexts: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
          ),
        ),
        rootFollowupIntentName: v.pipe(
          v.string(),
          v.description(
            'Output only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. Format: `projects//agent/intents/`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        trainingPhrases: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema),
          v.description('Optional. The collection of examples that the agent is trained on.'),
        ),
        webhookState: v.pipe(
          v.picklist([
            'WEBHOOK_STATE_UNSPECIFIED',
            'WEBHOOK_STATE_ENABLED',
            'WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING',
          ]),
          v.description('Optional. Indicates whether webhooks are enabled for the intent.'),
        ),
      }),
    ),
    v.description(
      "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1Intent' }),
)

export type GoogleCloudDialogflowV2beta1Intent = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1IntentSchema
>

export const GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intents: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentSchema),
          v.description('The collection of updated or created intents.'),
        ),
      }),
    ),
    v.description('The response message for Intents.BatchUpdateIntents.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponse' }),
)

export type GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema
>

export const GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          conversationProfile: v.pipe(
            v.string(),
            v.description(
              'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
            ),
          ),
          createTime: v.pipe(
            v.string(),
            v.description(
              'Timestamp whe the request was created. The time is measured on server side.',
            ),
          ),
          participantRole: v.pipe(
            v.picklist(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']),
            v.description(
              'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
            ),
          ),
          suggestionFeatureType: v.pipe(
            v.picklist([
              'TYPE_UNSPECIFIED',
              'ARTICLE_SUGGESTION',
              'FAQ',
              'SMART_REPLY',
              'CONVERSATION_SUMMARIZATION',
            ]),
            v.description('Required. The type of the suggestion feature to remove.'),
          ),
        }),
      ),
      v.description('Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadata',
    }),
  )

export type GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema
  >

export const GoogleCloudDialogflowV2beta1MessageAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containEntities: v.pipe(
          v.boolean(),
          v.description('Required. Indicates whether the text message contains entities.'),
        ),
        parts: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema),
          v.description(
            'Optional. The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
          ),
        ),
      }),
    ),
    v.description('Represents the result of annotation for the message.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1MessageAnnotation' }),
)

export type GoogleCloudDialogflowV2beta1MessageAnnotation = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1MessageAnnotationSchema
>

export const GoogleCloudDialogflowV2beta1SentimentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        magnitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
          ),
        ),
      }),
    ),
    v.description(
      'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1Sentiment' }),
)

export type GoogleCloudDialogflowV2beta1Sentiment = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SentimentSchema
>

export const GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        queryTextSentiment: v.pipe(
          GoogleCloudDialogflowV2beta1SentimentSchema,
          v.description('The sentiment analysis result for `query_text`.'),
        ),
      }),
    ),
    v.description(
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1SentimentAnalysisResult' }),
)

export type GoogleCloudDialogflowV2beta1SentimentAnalysisResult = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowV2beta1MessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Required. The message content.')),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time when the message was created in Contact Center AI.'),
          v.metadata({ readOnly: true }),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
          ),
        ),
        messageAnnotation: v.pipe(
          GoogleCloudDialogflowV2beta1MessageAnnotationSchema,
          v.description('Output only. The annotation for the message.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
          ),
        ),
        participant: v.pipe(
          v.string(),
          v.description('Output only. The participant that sends this message.'),
          v.metadata({ readOnly: true }),
        ),
        participantRole: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']),
          v.description('Output only. The role of the participant.'),
          v.metadata({ readOnly: true }),
        ),
        sendTime: v.pipe(
          v.string(),
          v.description('Optional. The time when the message was sent.'),
        ),
        sentimentAnalysis: v.pipe(
          GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema,
          v.description('Output only. The sentiment analysis result for the message.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents a message posted into a conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1Message' }),
)

export type GoogleCloudDialogflowV2beta1Message = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1MessageSchema
>

export const GoogleCloudDialogflowV2beta1ConversationEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversation: v.pipe(
          v.string(),
          v.description(
            'Required. The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
          ),
        ),
        errorStatus: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'Optional. More detailed information about an error. Only set for type UNRECOVERABLE_ERROR_IN_PHONE_CALL.',
          ),
        ),
        newMessagePayload: v.pipe(
          GoogleCloudDialogflowV2beta1MessageSchema,
          v.description('Payload of NEW_MESSAGE event.'),
        ),
        type: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'CONVERSATION_STARTED',
            'CONVERSATION_FINISHED',
            'HUMAN_INTERVENTION_NEEDED',
            'NEW_MESSAGE',
            'UNRECOVERABLE_ERROR',
          ]),
          v.description('Required. The type of the event that this notification refers to.'),
        ),
      }),
    ),
    v.description(
      'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1ConversationEvent' }),
)

export type GoogleCloudDialogflowV2beta1ConversationEvent = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1ConversationEventSchema
>

export const GoogleCloudDialogflowV2beta1EventInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Required. The unique identifier of the event.')),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
          ),
        ),
      }),
    ),
    v.description(
      'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1EventInput' }),
)

export type GoogleCloudDialogflowV2beta1EventInput = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1EventInputSchema
>

export const GoogleCloudDialogflowV2beta1ExportAgentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentContent: v.pipe(
          v.string(),
          v.description('Zip compressed raw byte content for agent.'),
        ),
        agentUri: v.pipe(
          v.string(),
          v.description(
            'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
          ),
        ),
      }),
    ),
    v.description('The response message for Agents.ExportAgent.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1ExportAgentResponse' }),
)

export type GoogleCloudDialogflowV2beta1ExportAgentResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1ExportAgentResponseSchema
>

export const GoogleCloudDialogflowV2beta1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
          ),
        ),
      }),
    ),
    v.description('Google Cloud Storage location for the output.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1GcsDestination' }),
)

export type GoogleCloudDialogflowV2beta1GcsDestination = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1GcsDestinationSchema
>

export const GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exportedGcsDestination: v.pipe(
          GoogleCloudDialogflowV2beta1GcsDestinationSchema,
          v.description('Cloud Storage file path of the exported data.'),
        ),
      }),
    ),
    v.description('Metadata related to the Export Data Operations (e.g. ExportDocument).'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1ExportOperationMetadata' }),
)

export type GoogleCloudDialogflowV2beta1ExportOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1FaqAnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answer: v.pipe(
          v.string(),
          v.description('The piece of text from the `source` knowledge base document.'),
        ),
        answerRecord: v.pipe(
          v.string(),
          v.description(
            'The name of answer record, in the format of "projects//locations//answerRecords/"',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map that contains metadata about the answer and the document from which it originates.',
          ),
        ),
        question: v.pipe(v.string(), v.description('The corresponding FAQ question.')),
        source: v.pipe(
          v.string(),
          v.description(
            'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
          ),
        ),
      }),
    ),
    v.description('Represents answer from "frequently asked questions".'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1FaqAnswer' }),
)

export type GoogleCloudDialogflowV2beta1FaqAnswer = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1FaqAnswerSchema
>

export const GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        articleAnswers: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1ArticleAnswerSchema),
          v.description('Output only. Articles ordered by score in descending order.'),
        ),
        contextSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesResponse.context_size field in the request if there aren't that many messages in the conversation.",
          ),
        ),
        latestMessage: v.pipe(
          v.string(),
          v.description(
            'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
          ),
        ),
      }),
    ),
    v.description('The response message for Participants.SuggestArticles.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1SuggestArticlesResponse' }),
)

export type GoogleCloudDialogflowV2beta1SuggestArticlesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema
>

export const GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contextSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
          ),
        ),
        faqAnswers: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1FaqAnswerSchema),
          v.description('Output only. Answers extracted from FAQ documents.'),
        ),
        latestMessage: v.pipe(
          v.string(),
          v.description(
            'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
          ),
        ),
      }),
    ),
    v.description('The request message for Participants.SuggestFaqAnswers.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponse' }),
)

export type GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema
>

export const GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answerRecord: v.pipe(
          v.string(),
          v.description(
            'The name of answer record, in the format of "projects//locations//answerRecords/"',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        reply: v.pipe(v.string(), v.description('The content of the reply.')),
      }),
    ),
    v.description('Represents a smart reply answer.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1SmartReplyAnswer' }),
)

export type GoogleCloudDialogflowV2beta1SmartReplyAnswer = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema
>

export const GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contextSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
          ),
        ),
        latestMessage: v.pipe(
          v.string(),
          v.description(
            'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
          ),
        ),
        smartReplyAnswers: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema),
          v.description(
            'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
          ),
        ),
      }),
    ),
    v.description('The response message for Participants.SuggestSmartReplies.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponse' }),
)

export type GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema
>

export const GoogleCloudDialogflowV2beta1SuggestionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(GoogleRpcStatusSchema, v.description('Error status if the request failed.')),
        suggestArticlesResponse: v.pipe(
          GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema,
          v.description('SuggestArticlesResponse if request is for ARTICLE_SUGGESTION.'),
        ),
        suggestFaqAnswersResponse: v.pipe(
          GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema,
          v.description('SuggestFaqAnswersResponse if request is for FAQ_ANSWER.'),
        ),
        suggestSmartRepliesResponse: v.pipe(
          GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema,
          v.description('SuggestSmartRepliesResponse if request is for SMART_REPLY.'),
        ),
      }),
    ),
    v.description(
      'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1SuggestionResult' }),
)

export type GoogleCloudDialogflowV2beta1SuggestionResult = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SuggestionResultSchema
>

export const GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversation: v.pipe(
          v.string(),
          v.description(
            'The conversation this notification refers to. Format: `projects//conversations/`.',
          ),
        ),
        participant: v.pipe(
          v.string(),
          v.description(
            'The participant that the suggestion is compiled for. And This field is used to call Participants.ListSuggestions API. Format: `projects//conversations//participants/`. It will not be set in legacy workflow. HumanAgentAssistantConfig.name for more information.',
          ),
        ),
        suggestionResults: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1SuggestionResultSchema),
          v.description(
            'The suggestion results payload that this notification refers to. It will only be set when HumanAgentAssistantConfig.SuggestionConfig.group_suggestion_responses sets to true.',
          ),
        ),
      }),
    ),
    v.description(
      'Output only. Represents a notification sent to Pub/Sub subscribers for agent assistant events in a specific conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1HumanAgentAssistantEvent' }),
)

export type GoogleCloudDialogflowV2beta1HumanAgentAssistantEvent = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema
>

export const GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        warnings: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description('Includes details about skipped documents or any other warnings.'),
        ),
      }),
    ),
    v.description('Response message for Documents.ImportDocuments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1ImportDocumentsResponse' }),
)

export type GoogleCloudDialogflowV2beta1ImportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answer: v.pipe(
          v.string(),
          v.description(
            'The piece of text from the `source` knowledge base document that answers this conversational query.',
          ),
        ),
        faqQuestion: v.pipe(
          v.string(),
          v.description(
            'The corresponding FAQ question if the answer was extracted from a FAQ Document, empty otherwise.',
          ),
        ),
        matchConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The system's confidence score that this Knowledge answer is a good match for this conversational query. The range is from 0.0 (completely uncertain) to 1.0 (completely certain). Note: The confidence score is likely to vary somewhat (possibly even for identical requests), as the underlying model is under constant improvement. It may be deprecated in the future. We recommend using `match_confidence_level` which should be generally more stable.",
          ),
        ),
        matchConfidenceLevel: v.pipe(
          v.picklist(['MATCH_CONFIDENCE_LEVEL_UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH']),
          v.description(
            "The system's confidence level that this knowledge answer is a good match for this conversational query. NOTE: The confidence level for a given `` pair may change without notice, as it depends on models that are constantly being improved. However, it will change less frequently than the confidence score below, and should be preferred for referencing the quality of an answer.",
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'Indicates which Knowledge Document this answer was extracted from. Format: `projects//knowledgeBases//documents/`.',
          ),
        ),
      }),
    ),
    v.description('An answer from Knowledge Connector.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswer' }),
)

export type GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswer = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answers: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema),
          v.description('A list of answers from Knowledge Connector.'),
        ),
      }),
    ),
    v.description('Represents the result of querying a Knowledge base.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1KnowledgeAnswers' }),
)

export type GoogleCloudDialogflowV2beta1KnowledgeAnswers = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exportOperationMetadata: v.pipe(
          GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema,
          v.description(
            'Metadata for the Export Data Operation such as the destination of export.',
          ),
        ),
        knowledgeBase: v.pipe(
          v.string(),
          v.description('The name of the knowledge base interacted with during the operation.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']),
          v.description('Required. Output only. The current state of this operation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Metadata in google::longrunning::Operation for Knowledge operations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1KnowledgeOperationMetadata' }),
)

export type GoogleCloudDialogflowV2beta1KnowledgeOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'Optional. The version of the protocol used for this request. This field is AoG-specific.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1OriginalDetectIntentRequest' }),
)

export type GoogleCloudDialogflowV2beta1OriginalDetectIntentRequest = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema
>

export const GoogleCloudDialogflowV2beta1QueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(v.string(), v.description('The action name from the matched intent.')),
        allRequiredParamsPresent: v.pipe(
          v.boolean(),
          v.description(
            "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
          ),
        ),
        cancelsSlotFilling: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
          ),
        ),
        diagnosticInfo: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
          ),
        ),
        fulfillmentMessages: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageSchema),
          v.description('The collection of rich messages to present to the user.'),
        ),
        fulfillmentText: v.pipe(
          v.string(),
          v.description(
            'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
          ),
        ),
        intent: v.pipe(
          GoogleCloudDialogflowV2beta1IntentSchema,
          v.description(
            'The intent that matched the conversational query. Some, not all fields are filled in this message, including but not limited to: `name`, `display_name`, `end_interaction` and `is_fallback`.',
          ),
        ),
        intentDetectionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
          ),
        ),
        knowledgeAnswers: v.pipe(
          GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema,
          v.description(
            'The result from Knowledge Connector (if any), ordered by decreasing `KnowledgeAnswers.match_confidence`.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
          ),
        ),
        outputContexts: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1ContextSchema),
          v.description(
            'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
          ),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
          ),
        ),
        queryText: v.pipe(
          v.string(),
          v.description(
            'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
          ),
        ),
        sentimentAnalysisResult: v.pipe(
          GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema,
          v.description(
            'The sentiment analysis result, which depends on the `sentiment_analysis_request_config` specified in the request.',
          ),
        ),
        speechRecognitionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
          ),
        ),
        webhookPayload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
          ),
        ),
        webhookSource: v.pipe(
          v.string(),
          v.description(
            'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
          ),
        ),
      }),
    ),
    v.description('Represents the result of conversational query or event processing.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1QueryResult' }),
)

export type GoogleCloudDialogflowV2beta1QueryResult = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1QueryResultSchema
>

export const GoogleCloudDialogflowV2beta1SessionEntityTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entities: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema),
          v.description(
            'Required. The collection of entities associated with this session entity type.',
          ),
        ),
        entityOverrideMode: v.pipe(
          v.picklist([
            'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
            'ENTITY_OVERRIDE_MODE_OVERRIDE',
            'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
          ]),
          v.description(
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Required. The unique identifier of this session entity type. Supported formats: - `projects//agent/sessions//entityTypes/` - `projects//locations//agent/sessions//entityTypes/` - `projects//agent/environments//users//sessions//entityTypes/` - `projects//locations//agent/environments/ /users//sessions//entityTypes/` If `Location ID` is not specified we assume default 'us' location. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
          ),
        ),
      }),
    ),
    v.description(
      'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1SessionEntityType' }),
)

export type GoogleCloudDialogflowV2beta1SessionEntityType = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SessionEntityTypeSchema
>

export const GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationProfile: v.pipe(
          v.string(),
          v.description(
            'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp whe the request was created. The time is measured on server side.',
          ),
        ),
        participantRole: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER']),
          v.description(
            'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
          ),
        ),
        suggestionFeatureType: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'ARTICLE_SUGGESTION',
            'FAQ',
            'SMART_REPLY',
            'CONVERSATION_SUMMARIZATION',
          ]),
          v.description('Required. The type of the suggestion feature to add or update.'),
        ),
      }),
    ),
    v.description('Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadata' }),
)

export type GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1WebhookRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alternativeQueryResults: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1QueryResultSchema),
          v.description('Alternative query results from KnowledgeService.'),
        ),
        originalDetectIntentRequest: v.pipe(
          GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema,
          v.description(
            'Optional. The contents of the original request that was passed to `[Streaming]DetectIntent` call.',
          ),
        ),
        queryResult: v.pipe(
          GoogleCloudDialogflowV2beta1QueryResultSchema,
          v.description(
            'The result of the conversational query or event processing. Contains the same value as `[Streaming]DetectIntentResponse.query_result`.',
          ),
        ),
        responseId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
          ),
        ),
        session: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Supported formats: - `projects//agent/sessions/, - `projects//locations//agent/sessions/`, - `projects//agent/environments//users//sessions/`, - `projects//locations//agent/environments//users//sessions/`,',
          ),
        ),
      }),
    ),
    v.description('The request message for a webhook call.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1WebhookRequest' }),
)

export type GoogleCloudDialogflowV2beta1WebhookRequest = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1WebhookRequestSchema
>

export const GoogleCloudDialogflowV2beta1WebhookResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endInteraction: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
          ),
        ),
        followupEventInput: v.pipe(
          GoogleCloudDialogflowV2beta1EventInputSchema,
          v.description(
            'Optional. Invokes the supplied events. When this field is set, Dialogflow ignores the `fulfillment_text`, `fulfillment_messages`, and `payload` fields.',
          ),
        ),
        fulfillmentMessages: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1IntentMessageSchema),
          v.description(
            'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
          ),
        ),
        fulfillmentText: v.pipe(
          v.string(),
          v.description(
            'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
          ),
        ),
        liveAgentHandoff: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
          ),
        ),
        outputContexts: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1ContextSchema),
          v.description(
            'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
          ),
        ),
        payload: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
          ),
        ),
        sessionEntityTypes: v.pipe(
          v.array(GoogleCloudDialogflowV2beta1SessionEntityTypeSchema),
          v.description(
            'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
          ),
        ),
      }),
    ),
    v.description(
      'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV2beta1WebhookResponse' }),
)

export type GoogleCloudDialogflowV2beta1WebhookResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV2beta1WebhookResponseSchema
>

export const GoogleCloudDialogflowV3alpha1TurnSignalsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentEscalated: v.pipe(
          v.boolean(),
          v.description('Whether agent responded with LiveAgentHandoff fulfillment.'),
        ),
        dtmfUsed: v.pipe(v.boolean(), v.description('Whether user was using DTMF input.')),
        failureReasons: v.pipe(
          v.array(v.picklist(['FAILURE_REASON_UNSPECIFIED', 'FAILED_INTENT', 'FAILED_WEBHOOK'])),
          v.description('Failure reasons of the turn.'),
        ),
        noMatch: v.pipe(v.boolean(), v.description('Whether NLU predicted NO_MATCH.')),
        noUserInput: v.pipe(v.boolean(), v.description('Whether user provided no input.')),
        reachedEndPage: v.pipe(
          v.boolean(),
          v.description('Whether turn resulted in End Session page.'),
        ),
        triggeredAbandonmentEvent: v.pipe(
          v.boolean(),
          v.description(
            'Whether agent has triggered the event corresponding to user abandoning the conversation.',
          ),
        ),
        userEscalated: v.pipe(
          v.boolean(),
          v.description('Whether user was specifically asking for a live agent.'),
        ),
        webhookStatuses: v.pipe(
          v.array(v.string()),
          v.description('Human-readable statuses of the webhooks triggered during this turn.'),
        ),
      }),
    ),
    v.description(
      'Collection of all signals that were extracted for a single turn of the conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1TurnSignals' }),
)

export type GoogleCloudDialogflowV3alpha1TurnSignals = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1TurnSignalsSchema
>

export const GoogleCloudDialogflowV3alpha1ConversationSignalsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        turnSignals: v.pipe(
          GoogleCloudDialogflowV3alpha1TurnSignalsSchema,
          v.description('Required. Turn signals for the current turn.'),
        ),
      }),
    ),
    v.description(
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1ConversationSignals' }),
)

export type GoogleCloudDialogflowV3alpha1ConversationSignals = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1ConversationSignalsSchema
>

export const GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']),
          v.description('Required. Output only. The current state of this operation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Metadata in google::longrunning::Operation for Knowledge operations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadata' }),
)

export type GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for CreateDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for DeleteDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for ImportDocuments operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadata' }),
)

export type GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        warnings: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description('Includes details about skipped documents or any other warnings.'),
        ),
      }),
    ),
    v.description('Response message for Documents.ImportDocuments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1ImportDocumentsResponse' }),
)

export type GoogleCloudDialogflowV3alpha1ImportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for ReloadDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericMetadata: v.pipe(
          GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
          v.description('The generic information of the operation.'),
        ),
      }),
    ),
    v.description('Metadata for UpdateDocument operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadata' }),
)

export type GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudLocationLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
          ),
        ),
        locationId: v.pipe(
          v.string(),
          v.description('The canonical id for this location. For example: `"us-east1"`.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata. For example the available capacity at the given location.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
          ),
        ),
      }),
    ),
    v.description('A resource that represents Google Cloud Platform location.'),
  ),
  v.metadata({ ref: 'GoogleCloudLocationLocation' }),
)

export type GoogleCloudLocationLocation = v.InferOutput<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locations: v.pipe(
          v.array(GoogleCloudLocationLocationSchema),
          v.description('A list of locations that matches the specified filter in the request.'),
        ),
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      }),
    ),
    v.description('The response message for Locations.ListLocations.'),
  ),
  v.metadata({ ref: 'GoogleCloudLocationListLocationsResponse' }),
)

export type GoogleCloudLocationListLocationsResponse = v.InferOutput<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'GoogleLongrunningOperation' }),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
        operations: v.pipe(
          v.array(GoogleLongrunningOperationSchema),
          v.description('A list of operations that matches the specified filter in the request.'),
        ),
      }),
    ),
    v.description('The response message for Operations.ListOperations.'),
  ),
  v.metadata({ ref: 'GoogleLongrunningListOperationsResponse' }),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'GoogleProtobufEmpty' }),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
