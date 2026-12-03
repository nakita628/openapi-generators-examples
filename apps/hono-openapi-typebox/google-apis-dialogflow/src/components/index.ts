import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudDialogflowCxV3InputAudioConfigSchema = Type.Object(
  {
    audioEncoding: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIO_ENCODING_UNSPECIFIED'),
          Type.Literal('AUDIO_ENCODING_LINEAR_16'),
          Type.Literal('AUDIO_ENCODING_FLAC'),
          Type.Literal('AUDIO_ENCODING_MULAW'),
          Type.Literal('AUDIO_ENCODING_AMR'),
          Type.Literal('AUDIO_ENCODING_AMR_WB'),
          Type.Literal('AUDIO_ENCODING_OGG_OPUS'),
          Type.Literal('AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE'),
        ],
        { description: 'Required. Audio encoding of the audio content to process.' },
      ),
    ),
    enableWordInfo: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
      }),
    ),
    modelVariant: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPEECH_MODEL_VARIANT_UNSPECIFIED'),
          Type.Literal('USE_BEST_AVAILABLE'),
          Type.Literal('USE_STANDARD'),
          Type.Literal('USE_ENHANCED'),
        ],
        { description: 'Optional. Which variant of the Speech model to use.' },
      ),
    ),
    phraseHints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
      }),
    ),
    sampleRateHertz: Type.Optional(
      Type.Integer({
        description:
          'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
      }),
    ),
    singleUtterance: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3InputAudioConfig',
    description: 'Instructs the speech recognizer on how to process the audio content.',
  },
)

export type GoogleCloudDialogflowCxV3InputAudioConfig = Static<
  typeof GoogleCloudDialogflowCxV3InputAudioConfigSchema
>

export const GoogleCloudDialogflowCxV3AudioInputSchema = Type.Object(
  {
    audio: Type.Optional(
      Type.String({
        description:
          'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
      }),
    ),
    config: Type.Optional(GoogleCloudDialogflowCxV3InputAudioConfigSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3AudioInput',
    description: 'Represents the natural speech audio to be processed.',
  },
)

export type GoogleCloudDialogflowCxV3AudioInput = Static<
  typeof GoogleCloudDialogflowCxV3AudioInputSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudDialogflowCxV3TestErrorSchema = Type.Object(
  {
    status: Type.Optional(GoogleRpcStatusSchema),
    testCase: Type.Optional(Type.String({ description: 'The test case resource name.' })),
    testTime: Type.Optional(
      Type.String({ description: 'The timestamp when the test was completed.' }),
    ),
  },
  { ref: 'GoogleCloudDialogflowCxV3TestError', description: 'Error info for running a test.' },
)

export type GoogleCloudDialogflowCxV3TestError = Static<
  typeof GoogleCloudDialogflowCxV3TestErrorSchema
>

export const GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3TestErrorSchema, { description: 'The test errors.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3BatchRunTestCasesMetadata',
    description: 'Metadata returned for the TestCases.BatchRunTestCases long running operation.',
  },
)

export type GoogleCloudDialogflowCxV3BatchRunTestCasesMetadata = Static<
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3DtmfInputSchema = Type.Object(
  {
    digits: Type.Optional(Type.String({ description: 'The dtmf digits.' })),
    finishDigit: Type.Optional(Type.String({ description: 'The finish digit (if any).' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3DtmfInput',
    description: 'Represents the input for dtmf event.',
  },
)

export type GoogleCloudDialogflowCxV3DtmfInput = Static<
  typeof GoogleCloudDialogflowCxV3DtmfInputSchema
>

export const GoogleCloudDialogflowCxV3EventInputSchema = Type.Object(
  { event: Type.Optional(Type.String({ description: 'Name of the event.' })) },
  { ref: 'GoogleCloudDialogflowCxV3EventInput', description: 'Represents the event to trigger.' },
)

export type GoogleCloudDialogflowCxV3EventInput = Static<
  typeof GoogleCloudDialogflowCxV3EventInputSchema
>

export const GoogleCloudDialogflowCxV3IntentInputSchema = Type.Object(
  {
    intent: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3IntentInput',
    description:
      'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
  },
)

export type GoogleCloudDialogflowCxV3IntentInput = Static<
  typeof GoogleCloudDialogflowCxV3IntentInputSchema
>

export const GoogleCloudDialogflowCxV3TextInputSchema = Type.Object(
  {
    text: Type.Optional(
      Type.String({
        description:
          'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3TextInput',
    description: 'Represents the natural language text to be processed.',
  },
)

export type GoogleCloudDialogflowCxV3TextInput = Static<
  typeof GoogleCloudDialogflowCxV3TextInputSchema
>

export const GoogleCloudDialogflowCxV3QueryInputSchema = Type.Object(
  {
    audio: Type.Optional(GoogleCloudDialogflowCxV3AudioInputSchema),
    dtmf: Type.Optional(GoogleCloudDialogflowCxV3DtmfInputSchema),
    event: Type.Optional(GoogleCloudDialogflowCxV3EventInputSchema),
    intent: Type.Optional(GoogleCloudDialogflowCxV3IntentInputSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
      }),
    ),
    text: Type.Optional(GoogleCloudDialogflowCxV3TextInputSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3QueryInput',
    description:
      'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
  },
)

export type GoogleCloudDialogflowCxV3QueryInput = Static<
  typeof GoogleCloudDialogflowCxV3QueryInputSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema = Type.Object(
  {
    enableSentimentAnalysis: Type.Optional(
      Type.Boolean({ description: 'Whether sentiment analysis is enabled.' }),
    ),
    injectedParameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameters that need to be injected into the conversation during intent detection.',
      }),
    ),
    input: Type.Optional(GoogleCloudDialogflowCxV3QueryInputSchema),
    isWebhookEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ConversationTurnUserInput',
    description: 'The input from the human user.',
  },
)

export type GoogleCloudDialogflowCxV3ConversationTurnUserInput = Static<
  typeof GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: "Custom metadata. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessageConversationSuccess',
    description:
      "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessageConversationSuccess = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessageEndInteraction',
    description:
      'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessageEndInteraction = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoff',
    description:
      'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoff = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema = Type.Object(
  {
    allowPlaybackInterruption: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    audio: Type.Optional(
      Type.String({
        description:
          "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegment',
    description: 'Represents one segment of audio.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegment = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSegmentSchema, {
        description: 'Segments this audio response is composed of.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessageMixedAudio',
    description:
      'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessageMixedAudio = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema = Type.Object(
  {
    allowPlaybackInterruption: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    ssml: Type.Optional(
      Type.String({
        description:
          'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The raw text to be synthesized.' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessageOutputAudioText',
    description:
      'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessageOutputAudioText = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema = Type.Object(
  {
    allowPlaybackInterruption: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    audioUri: Type.Optional(
      Type.String({
        description:
          'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessagePlayAudio',
    description: 'Specifies an audio clip to be played by the client as part of the response.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessagePlayAudio = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCall',
    description:
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCall = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageTextSchema = Type.Object(
  {
    allowPlaybackInterruption: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    text: Type.Optional(
      Type.Array(Type.String(), { description: 'Required. A collection of text responses.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessageText',
    description: 'The text response message.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessageText = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageTextSchema
>

export const GoogleCloudDialogflowCxV3ResponseMessageSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.String({
        description:
          'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
      }),
    ),
    conversationSuccess: Type.Optional(
      GoogleCloudDialogflowCxV3ResponseMessageConversationSuccessSchema,
    ),
    endInteraction: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessageEndInteractionSchema),
    liveAgentHandoff: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessageLiveAgentHandoffSchema),
    mixedAudio: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessageMixedAudioSchema),
    outputAudioText: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessageOutputAudioTextSchema),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Returns a response containing a custom, platform-specific payload.',
      }),
    ),
    playAudio: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessagePlayAudioSchema),
    telephonyTransferCall: Type.Optional(
      GoogleCloudDialogflowCxV3ResponseMessageTelephonyTransferCallSchema,
    ),
    text: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessageTextSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ResponseMessage',
    description:
      'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
  },
)

export type GoogleCloudDialogflowCxV3ResponseMessage = Static<
  typeof GoogleCloudDialogflowCxV3ResponseMessageSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema = Type.Cyclic(
  {
    GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: Type.Object(
      {
        caseContent: Type.Optional(
          Type.Array(
            Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema'),
            { description: 'A list of case content.' },
          ),
        ),
        condition: Type.Optional(
          Type.String({
            description:
              'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
          }),
        ),
      },
      {
        description:
          'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
      },
    ),
    GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: Type.Object(
      {
        additionalCases: Type.Optional(
          Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema', {
            description: 'Additional cases to be evaluated.',
          }),
        ),
        message: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessageSchema),
      },
      { description: 'The list of messages or conditional cases to activate for this case.' },
    ),
    GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: Type.Object(
      {
        cases: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema'), {
            description: 'A list of cascading if-else conditions.',
          }),
        ),
      },
      {
        description:
          'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
      },
    ),
  },
  'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema',
  { ref: 'GoogleCloudDialogflowCxV3FulfillmentConditionalCases' },
)

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCases = Static<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema = Type.Cyclic(
  {
    GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: Type.Object(
      {
        cases: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema'), {
            description: 'A list of cascading if-else conditions.',
          }),
        ),
      },
      {
        description:
          'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
      },
    ),
    GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: Type.Object(
      {
        additionalCases: Type.Optional(
          Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema', {
            description: 'Additional cases to be evaluated.',
          }),
        ),
        message: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessageSchema),
      },
      { description: 'The list of messages or conditional cases to activate for this case.' },
    ),
    GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: Type.Object(
      {
        caseContent: Type.Optional(
          Type.Array(
            Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema'),
            { description: 'A list of case content.' },
          ),
        ),
        condition: Type.Optional(
          Type.String({
            description:
              'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
          }),
        ),
      },
      {
        description:
          'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
      },
    ),
  },
  'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema',
  { ref: 'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase' },
)

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCase = Static<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema =
  Type.Cyclic(
    {
      GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema: Type.Object(
        {
          caseContent: Type.Optional(
            Type.Array(
              Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema'),
              { description: 'A list of case content.' },
            ),
          ),
          condition: Type.Optional(
            Type.String({
              description:
                'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
            }),
          ),
        },
        {
          description:
            'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
        },
      ),
      GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema: Type.Object(
        {
          cases: Type.Optional(
            Type.Array(Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseSchema'), {
              description: 'A list of cascading if-else conditions.',
            }),
          ),
        },
        {
          description:
            'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
        },
      ),
      GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema: Type.Object(
        {
          additionalCases: Type.Optional(
            Type.Ref('GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema', {
              description: 'Additional cases to be evaluated.',
            }),
          ),
          message: Type.Optional(GoogleCloudDialogflowCxV3ResponseMessageSchema),
        },
        { description: 'The list of messages or conditional cases to activate for this case.' },
      ),
    },
    'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema',
    { ref: 'GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent' },
  )

export type GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContent = Static<
  typeof GoogleCloudDialogflowCxV3FulfillmentConditionalCasesCaseCaseContentSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema = Type.Object(
  {
    parameter: Type.Optional(Type.String({ description: 'Display name of the parameter.' })),
    value: Type.Optional(
      Type.Any({
        description: 'The new value of the parameter. A null value clears the parameter.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3FulfillmentSetParameterAction',
    description: 'Setting a parameter value.',
  },
)

export type GoogleCloudDialogflowCxV3FulfillmentSetParameterAction = Static<
  typeof GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema
>

export const GoogleCloudDialogflowCxV3FulfillmentSchema = Type.Object(
  {
    conditionalCases: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3FulfillmentConditionalCasesSchema, {
        description: 'Conditional cases for this fulfillment.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema, {
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
    returnPartialResponses: Type.Optional(
      Type.Boolean({
        description:
          'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
      }),
    ),
    setParameterActions: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3FulfillmentSetParameterActionSchema, {
        description: 'Set parameter values before executing the webhook.',
      }),
    ),
    tag: Type.Optional(
      Type.String({
        description:
          'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
      }),
    ),
    webhook: Type.Optional(
      Type.String({
        description: 'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3Fulfillment',
    description:
      "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
  },
)

export type GoogleCloudDialogflowCxV3Fulfillment = Static<
  typeof GoogleCloudDialogflowCxV3FulfillmentSchema
>

export const GoogleCloudDialogflowCxV3EventHandlerSchema = Type.Object(
  {
    event: Type.Optional(
      Type.String({ description: 'Required. The name of the event to handle.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The unique identifier of this event handler.',
        readOnly: true,
      }),
    ),
    targetFlow: Type.Optional(
      Type.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: Type.Optional(
      Type.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    triggerFulfillment: Type.Optional(GoogleCloudDialogflowCxV3FulfillmentSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3EventHandler',
    description:
      'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
  },
)

export type GoogleCloudDialogflowCxV3EventHandler = Static<
  typeof GoogleCloudDialogflowCxV3EventHandlerSchema
>

export const GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema = Type.Object(
  {
    initialPromptFulfillment: Type.Optional(GoogleCloudDialogflowCxV3FulfillmentSchema),
    repromptEventHandlers: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3EventHandlerSchema, {
        description:
          "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3FormParameterFillBehavior',
    description: 'Configuration for how the filling of a parameter should be handled.',
  },
)

export type GoogleCloudDialogflowCxV3FormParameterFillBehavior = Static<
  typeof GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema
>

export const GoogleCloudDialogflowCxV3FormParameterSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.Any({
        description:
          'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the parameter, unique within the form.',
      }),
    ),
    entityType: Type.Optional(
      Type.String({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      }),
    ),
    fillBehavior: Type.Optional(GoogleCloudDialogflowCxV3FormParameterFillBehaviorSchema),
    isList: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the parameter represents a list of values.' }),
    ),
    redact: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      }),
    ),
  },
  { ref: 'GoogleCloudDialogflowCxV3FormParameter', description: 'Represents a form parameter.' },
)

export type GoogleCloudDialogflowCxV3FormParameter = Static<
  typeof GoogleCloudDialogflowCxV3FormParameterSchema
>

export const GoogleCloudDialogflowCxV3FormSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3FormParameterSchema, {
        description: 'Parameters to collect from the user.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3Form',
    description:
      'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
  },
)

export type GoogleCloudDialogflowCxV3Form = Static<typeof GoogleCloudDialogflowCxV3FormSchema>

export const GoogleCloudDialogflowCxV3TransitionRouteSchema = Type.Object(
  {
    condition: Type.Optional(
      Type.String({
        description:
          'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      }),
    ),
    intent: Type.Optional(
      Type.String({
        description:
          'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The unique identifier of this transition route.',
        readOnly: true,
      }),
    ),
    targetFlow: Type.Optional(
      Type.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: Type.Optional(
      Type.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    triggerFulfillment: Type.Optional(GoogleCloudDialogflowCxV3FulfillmentSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3TransitionRoute',
    description:
      'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
  },
)

export type GoogleCloudDialogflowCxV3TransitionRoute = Static<
  typeof GoogleCloudDialogflowCxV3TransitionRouteSchema
>

export const GoogleCloudDialogflowCxV3PageSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the page, unique within the flow.',
      }),
    ),
    entryFulfillment: Type.Optional(GoogleCloudDialogflowCxV3FulfillmentSchema),
    eventHandlers: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3EventHandlerSchema, {
        description:
          'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
      }),
    ),
    form: Type.Optional(GoogleCloudDialogflowCxV3FormSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    transitionRouteGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      }),
    ),
    transitionRoutes: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3TransitionRouteSchema, {
        description:
          'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3Page',
    description:
      'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
  },
)

export type GoogleCloudDialogflowCxV3Page = Static<typeof GoogleCloudDialogflowCxV3PageSchema>

export const GoogleCloudDialogflowCxV3TestRunDifferenceSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the diff, showing the actual output vs expected output.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIFF_TYPE_UNSPECIFIED'),
          Type.Literal('INTENT'),
          Type.Literal('PAGE'),
          Type.Literal('PARAMETERS'),
          Type.Literal('UTTERANCE'),
        ],
        { description: 'The type of diff.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3TestRunDifference',
    description: 'The description of differences between original and replayed agent output.',
  },
)

export type GoogleCloudDialogflowCxV3TestRunDifference = Static<
  typeof GoogleCloudDialogflowCxV3TestRunDifferenceSchema
>

export const GoogleCloudDialogflowCxV3IntentParameterSchema = Type.Object(
  {
    entityType: Type.Optional(
      Type.String({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
      }),
    ),
    isList: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the parameter represents a list of values.' }),
    ),
    redact: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3IntentParameter',
    description: 'Represents an intent parameter.',
  },
)

export type GoogleCloudDialogflowCxV3IntentParameter = Static<
  typeof GoogleCloudDialogflowCxV3IntentParameterSchema
>

export const GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema = Type.Object(
  {
    parameterId: Type.Optional(
      Type.String({
        description:
          'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Required. The text for this part.' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3IntentTrainingPhrasePart',
    description: 'Represents a part of a training phrase.',
  },
)

export type GoogleCloudDialogflowCxV3IntentTrainingPhrasePart = Static<
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Output only. The unique identifier of the training phrase.' }),
    ),
    parts: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3IntentTrainingPhrasePartSchema, {
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
      }),
    ),
    repeatCount: Type.Optional(
      Type.Integer({
        description: 'Indicates how many times this example was added to the intent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3IntentTrainingPhrase',
    description: 'Represents an example that the agent is trained on to identify the intent.',
  },
)

export type GoogleCloudDialogflowCxV3IntentTrainingPhrase = Static<
  typeof GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowCxV3IntentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the intent, unique within the agent.',
      }),
    ),
    isFallback: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys.contextual" means the intent is a contextual intent.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3IntentParameterSchema, {
        description: 'The collection of parameters associated with the intent.',
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      }),
    ),
    trainingPhrases: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3IntentTrainingPhraseSchema, {
        description:
          'The collection of training phrases the agent is trained on to identify the intent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3Intent',
    description:
      "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent. Next ID: 15",
  },
)

export type GoogleCloudDialogflowCxV3Intent = Static<typeof GoogleCloudDialogflowCxV3IntentSchema>

export const GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema = Type.Object(
  {
    currentPage: Type.Optional(GoogleCloudDialogflowCxV3PageSchema),
    diagnosticInfo: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
      }),
    ),
    differences: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3TestRunDifferenceSchema, {
        description:
          'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
        readOnly: true,
      }),
    ),
    sessionParameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The session parameters available to the bot at this point.',
      }),
    ),
    status: Type.Optional(GoogleRpcStatusSchema),
    textResponses: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3ResponseMessageTextSchema, {
        description: 'The text responses from the agent for the turn.',
      }),
    ),
    triggeredIntent: Type.Optional(GoogleCloudDialogflowCxV3IntentSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutput',
    description: 'The output from the virtual agent.',
  },
)

export type GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutput = Static<
  typeof GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema
>

export const GoogleCloudDialogflowCxV3ConversationTurnSchema = Type.Object(
  {
    userInput: Type.Optional(GoogleCloudDialogflowCxV3ConversationTurnUserInputSchema),
    virtualAgentOutput: Type.Optional(
      GoogleCloudDialogflowCxV3ConversationTurnVirtualAgentOutputSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ConversationTurn',
    description:
      'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
  },
)

export type GoogleCloudDialogflowCxV3ConversationTurn = Static<
  typeof GoogleCloudDialogflowCxV3ConversationTurnSchema
>

export const GoogleCloudDialogflowCxV3TestCaseResultSchema = Type.Object(
  {
    conversationTurns: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3ConversationTurnSchema, {
        description:
          'The conversation turns uttered during the test case replay in chronological order.',
      }),
    ),
    environment: Type.Optional(
      Type.String({
        description:
          'Environment where the test was run. If not set, it indicates the draft environment.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
      }),
    ),
    testResult: Type.Optional(
      Type.Union(
        [Type.Literal('TEST_RESULT_UNSPECIFIED'), Type.Literal('PASSED'), Type.Literal('FAILED')],
        { description: 'Whether the test case passed in the agent environment.' },
      ),
    ),
    testTime: Type.Optional(Type.String({ description: 'The time that the test was run.' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3TestCaseResult',
    description: 'Represents a result from running a test case in an agent environment.',
  },
)

export type GoogleCloudDialogflowCxV3TestCaseResult = Static<
  typeof GoogleCloudDialogflowCxV3TestCaseResultSchema
>

export const GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3TestCaseResultSchema, {
        description:
          'The test case results. The detailed conversation turns are empty in this response.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3BatchRunTestCasesResponse',
    description: 'The response message for TestCases.BatchRunTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3BatchRunTestCasesResponse = Static<
  typeof GoogleCloudDialogflowCxV3BatchRunTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3ContinuousTestResultSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
      }),
    ),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGGREGATED_TEST_RESULT_UNSPECIFIED'),
          Type.Literal('PASSED'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
        },
      ),
    ),
    runTime: Type.Optional(
      Type.String({ description: 'Time when the continuous testing run starts.' }),
    ),
    testCaseResults: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of individual test case results names in this continuous test run.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ContinuousTestResult',
    description: 'Represents a result from running a test case in an agent environment.',
  },
)

export type GoogleCloudDialogflowCxV3ContinuousTestResult = Static<
  typeof GoogleCloudDialogflowCxV3ContinuousTestResultSchema
>

export const GoogleCloudDialogflowCxV3TurnSignalsSchema = Type.Object(
  {
    agentEscalated: Type.Optional(
      Type.Boolean({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' }),
    ),
    dtmfUsed: Type.Optional(Type.Boolean({ description: 'Whether user was using DTMF input.' })),
    failureReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('FAILED_INTENT'),
          Type.Literal('FAILED_WEBHOOK'),
        ]),
        { description: 'Failure reasons of the turn.' },
      ),
    ),
    noMatch: Type.Optional(Type.Boolean({ description: 'Whether NLU predicted NO_MATCH.' })),
    noUserInput: Type.Optional(Type.Boolean({ description: 'Whether user provided no input.' })),
    reachedEndPage: Type.Optional(
      Type.Boolean({ description: 'Whether turn resulted in End Session page.' }),
    ),
    userEscalated: Type.Optional(
      Type.Boolean({ description: 'Whether user was specifically asking for a live agent.' }),
    ),
    webhookStatuses: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Human-readable statuses of the webhooks triggered during this turn.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3TurnSignals',
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  },
)

export type GoogleCloudDialogflowCxV3TurnSignals = Static<
  typeof GoogleCloudDialogflowCxV3TurnSignalsSchema
>

export const GoogleCloudDialogflowCxV3ConversationSignalsSchema = Type.Object(
  { turnSignals: Type.Optional(GoogleCloudDialogflowCxV3TurnSignalsSchema) },
  {
    ref: 'GoogleCloudDialogflowCxV3ConversationSignals',
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  },
)

export type GoogleCloudDialogflowCxV3ConversationSignals = Static<
  typeof GoogleCloudDialogflowCxV3ConversationSignalsSchema
>

export const GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
        ],
        {
          description: 'Required. Output only. The current state of this operation.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadata',
    description: 'Metadata in google::longrunning::Operation for Knowledge operations.',
  },
)

export type GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3CreateDocumentOperationMetadata',
    description: 'Metadata for CreateDocument operation.',
  },
)

export type GoogleCloudDialogflowCxV3CreateDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema = Type.Object(
  {
    version: Type.Optional(
      Type.String({
        description:
          'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3CreateVersionOperationMetadata',
    description: 'Metadata associated with the long running operation for Versions.CreateVersion.',
  },
)

export type GoogleCloudDialogflowCxV3CreateVersionOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3CreateVersionOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadata',
    description: 'Metadata for DeleteDocument operation.',
  },
)

export type GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3DeployFlowMetadataSchema = Type.Object(
  {
    testErrors: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3TestErrorSchema, {
        description: 'Errors of running deployment tests.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3DeployFlowMetadata',
    description: 'Metadata returned for the Environments.DeployFlow long running operation.',
  },
)

export type GoogleCloudDialogflowCxV3DeployFlowMetadata = Static<
  typeof GoogleCloudDialogflowCxV3DeployFlowMetadataSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema = Type.Object(
  {
    enableContinuousRun: Type.Optional(
      Type.Boolean({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
      }),
    ),
    enablePredeploymentRun: Type.Optional(
      Type.Boolean({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
      }),
    ),
    testCases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig',
    description: 'The configuration for continuous tests.',
  },
)

export type GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig = Static<
  typeof GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema = Type.Object(
  {
    version: Type.Optional(
      Type.String({
        description: 'Required. Format: projects//locations//agents//flows//versions/.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3EnvironmentVersionConfig',
    description: 'Configuration for the version.',
  },
)

export type GoogleCloudDialogflowCxV3EnvironmentVersionConfig = Static<
  typeof GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema
>

export const GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema = Type.Object(
  {
    allowedCaCerts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
      }),
    ),
    password: Type.Optional(
      Type.String({ description: 'The password for HTTP Basic authentication.' }),
    ),
    requestHeaders: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The HTTP request headers to send together with webhook requests.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The webhook URI for receiving POST requests. It must use https protocol.',
      }),
    ),
    username: Type.Optional(
      Type.String({ description: 'The user name for HTTP Basic authentication.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3WebhookGenericWebService',
    description: 'Represents configuration for a generic web service.',
  },
)

export type GoogleCloudDialogflowCxV3WebhookGenericWebService = Static<
  typeof GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema
>

export const GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema = Type.Object(
  {
    genericWebService: Type.Optional(GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema),
    service: Type.Optional(
      Type.String({
        description:
          'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig',
    description:
      'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
  },
)

export type GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig = Static<
  typeof GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema
>

export const GoogleCloudDialogflowCxV3WebhookSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the webhook is disabled.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the webhook, unique within the agent.',
      }),
    ),
    genericWebService: Type.Optional(GoogleCloudDialogflowCxV3WebhookGenericWebServiceSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
      }),
    ),
    serviceDirectory: Type.Optional(GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfigSchema),
    timeout: Type.Optional(
      Type.String({
        description:
          "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3Webhook',
    description:
      "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
  },
)

export type GoogleCloudDialogflowCxV3Webhook = Static<typeof GoogleCloudDialogflowCxV3WebhookSchema>

export const GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema = Type.Object(
  {
    webhookOverrides: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3WebhookSchema, {
        description:
          'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3EnvironmentWebhookConfig',
    description: 'Configuration for webhooks.',
  },
)

export type GoogleCloudDialogflowCxV3EnvironmentWebhookConfig = Static<
  typeof GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema
>

export const GoogleCloudDialogflowCxV3EnvironmentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the environment. Format: `projects//locations//agents//environments/`.',
      }),
    ),
    testCasesConfig: Type.Optional(GoogleCloudDialogflowCxV3EnvironmentTestCasesConfigSchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Update time of this environment.', readOnly: true }),
    ),
    versionConfigs: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3EnvironmentVersionConfigSchema, {
        description:
          'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
      }),
    ),
    webhookConfig: Type.Optional(GoogleCloudDialogflowCxV3EnvironmentWebhookConfigSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3Environment',
    description:
      'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
  },
)

export type GoogleCloudDialogflowCxV3Environment = Static<
  typeof GoogleCloudDialogflowCxV3EnvironmentSchema
>

export const GoogleCloudDialogflowCxV3DeployFlowResponseSchema = Type.Object(
  {
    deployment: Type.Optional(
      Type.String({
        description:
          'The name of the flow version Deployment. Format: `projects//locations//agents// environments//deployments/`.',
      }),
    ),
    environment: Type.Optional(GoogleCloudDialogflowCxV3EnvironmentSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3DeployFlowResponse',
    description: 'The response message for Environments.DeployFlow.',
  },
)

export type GoogleCloudDialogflowCxV3DeployFlowResponse = Static<
  typeof GoogleCloudDialogflowCxV3DeployFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportAgentResponseSchema = Type.Object(
  {
    agentContent: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for agent.' }),
    ),
    agentUri: Type.Optional(
      Type.String({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ExportAgentResponse',
    description: 'The response message for Agents.ExportAgent.',
  },
)

export type GoogleCloudDialogflowCxV3ExportAgentResponse = Static<
  typeof GoogleCloudDialogflowCxV3ExportAgentResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportFlowResponseSchema = Type.Object(
  {
    flowContent: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for flow.' }),
    ),
    flowUri: Type.Optional(
      Type.String({
        description:
          'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ExportFlowResponse',
    description: 'The response message for Flows.ExportFlow.',
  },
)

export type GoogleCloudDialogflowCxV3ExportFlowResponse = Static<
  typeof GoogleCloudDialogflowCxV3ExportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3ExportTestCasesMetadata',
    description:
      'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
  },
)

export type GoogleCloudDialogflowCxV3ExportTestCasesMetadata = Static<
  typeof GoogleCloudDialogflowCxV3ExportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for test cases.' }),
    ),
    gcsUri: Type.Optional(
      Type.String({
        description:
          'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ExportTestCasesResponse',
    description: 'The response message for TestCases.ExportTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3ExportTestCasesResponse = Static<
  typeof GoogleCloudDialogflowCxV3ExportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadata',
    description: 'Metadata for ImportDocuments operation.',
  },
)

export type GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ImportDocumentsResponse',
    description: 'Response message for Documents.ImportDocuments.',
  },
)

export type GoogleCloudDialogflowCxV3ImportDocumentsResponse = Static<
  typeof GoogleCloudDialogflowCxV3ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowCxV3ImportFlowResponseSchema = Type.Object(
  {
    flow: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ImportFlowResponse',
    description: 'The response message for Flows.ImportFlow.',
  },
)

export type GoogleCloudDialogflowCxV3ImportFlowResponse = Static<
  typeof GoogleCloudDialogflowCxV3ImportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3TestConfigSchema = Type.Object(
  {
    flow: Type.Optional(
      Type.String({
        description:
          'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      }),
    ),
    page: Type.Optional(
      Type.String({
        description:
          'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      }),
    ),
    trackingParameters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Session parameters to be compared when calculating differences.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3TestConfig',
    description: 'Represents configurations for a test case.',
  },
)

export type GoogleCloudDialogflowCxV3TestConfig = Static<
  typeof GoogleCloudDialogflowCxV3TestConfigSchema
>

export const GoogleCloudDialogflowCxV3TestCaseSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({ description: 'Output only. When the test was created.', readOnly: true }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
      }),
    ),
    lastTestResult: Type.Optional(GoogleCloudDialogflowCxV3TestCaseResultSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description: 'Additional freeform notes about the test case. Limit of 400 characters.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
      }),
    ),
    testCaseConversationTurns: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3ConversationTurnSchema, {
        description:
          'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
      }),
    ),
    testConfig: Type.Optional(GoogleCloudDialogflowCxV3TestConfigSchema),
  },
  { ref: 'GoogleCloudDialogflowCxV3TestCase', description: 'Represents a test case.' },
)

export type GoogleCloudDialogflowCxV3TestCase = Static<
  typeof GoogleCloudDialogflowCxV3TestCaseSchema
>

export const GoogleCloudDialogflowCxV3TestCaseErrorSchema = Type.Object(
  {
    status: Type.Optional(GoogleRpcStatusSchema),
    testCase: Type.Optional(GoogleCloudDialogflowCxV3TestCaseSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3TestCaseError',
    description: 'Error info for importing a test.',
  },
)

export type GoogleCloudDialogflowCxV3TestCaseError = Static<
  typeof GoogleCloudDialogflowCxV3TestCaseErrorSchema
>

export const GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3TestCaseErrorSchema, {
        description: 'Errors for failed test cases.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ImportTestCasesMetadata',
    description: 'Metadata returned for the TestCases.ImportTestCases long running operation.',
  },
)

export type GoogleCloudDialogflowCxV3ImportTestCasesMetadata = Static<
  typeof GoogleCloudDialogflowCxV3ImportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ImportTestCasesResponse',
    description: 'The response message for TestCases.ImportTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3ImportTestCasesResponse = Static<
  typeof GoogleCloudDialogflowCxV3ImportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
      }),
    ),
    justCollected: Type.Optional(
      Type.Boolean({
        description:
          'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARAMETER_STATE_UNSPECIFIED'),
          Type.Literal('EMPTY'),
          Type.Literal('INVALID'),
          Type.Literal('FILLED'),
        ],
        {
          description:
            'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
        },
      ),
    ),
    value: Type.Optional(
      Type.Any({
        description:
          'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfo',
    description: 'Represents parameter information.',
  },
)

export type GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfo = Static<
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema
>

export const GoogleCloudDialogflowCxV3PageInfoFormInfoSchema = Type.Object(
  {
    parameterInfo: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3PageInfoFormInfoParameterInfoSchema, {
        description:
          'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
      }),
    ),
  },
  { ref: 'GoogleCloudDialogflowCxV3PageInfoFormInfo', description: 'Represents form information.' },
)

export type GoogleCloudDialogflowCxV3PageInfoFormInfo = Static<
  typeof GoogleCloudDialogflowCxV3PageInfoFormInfoSchema
>

export const GoogleCloudDialogflowCxV3PageInfoSchema = Type.Object(
  {
    currentPage: Type.Optional(
      Type.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
      }),
    ),
    formInfo: Type.Optional(GoogleCloudDialogflowCxV3PageInfoFormInfoSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3PageInfo',
    description: 'Represents page information communicated to and from the webhook.',
  },
)

export type GoogleCloudDialogflowCxV3PageInfo = Static<
  typeof GoogleCloudDialogflowCxV3PageInfoSchema
>

export const GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadata',
    description: 'Metadata for ReloadDocument operation.',
  },
)

export type GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3TestErrorSchema, { description: 'The test errors.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3RunContinuousTestMetadata',
    description: 'Metadata returned for the Environments.RunContinuousTest long running operation.',
  },
)

export type GoogleCloudDialogflowCxV3RunContinuousTestMetadata = Static<
  typeof GoogleCloudDialogflowCxV3RunContinuousTestMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema = Type.Object(
  { continuousTestResult: Type.Optional(GoogleCloudDialogflowCxV3ContinuousTestResultSchema) },
  {
    ref: 'GoogleCloudDialogflowCxV3RunContinuousTestResponse',
    description: 'The response message for Environments.RunContinuousTest.',
  },
)

export type GoogleCloudDialogflowCxV3RunContinuousTestResponse = Static<
  typeof GoogleCloudDialogflowCxV3RunContinuousTestResponseSchema
>

export const GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3RunTestCaseMetadata',
    description:
      'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
  },
)

export type GoogleCloudDialogflowCxV3RunTestCaseMetadata = Static<
  typeof GoogleCloudDialogflowCxV3RunTestCaseMetadataSchema
>

export const GoogleCloudDialogflowCxV3RunTestCaseResponseSchema = Type.Object(
  { result: Type.Optional(GoogleCloudDialogflowCxV3TestCaseResultSchema) },
  {
    ref: 'GoogleCloudDialogflowCxV3RunTestCaseResponse',
    description: 'The response message for TestCases.RunTestCase.',
  },
)

export type GoogleCloudDialogflowCxV3RunTestCaseResponse = Static<
  typeof GoogleCloudDialogflowCxV3RunTestCaseResponseSchema
>

export const GoogleCloudDialogflowCxV3SessionInfoSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
      }),
    ),
    session: Type.Optional(
      Type.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3SessionInfo',
    description: 'Represents session information communicated to and from the webhook.',
  },
)

export type GoogleCloudDialogflowCxV3SessionInfo = Static<
  typeof GoogleCloudDialogflowCxV3SessionInfoSchema
>

export const GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadata',
    description: 'Metadata for UpdateDocument operation.',
  },
)

export type GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.String({
        description:
          'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfo',
    description: 'Represents fulfillment information communicated to the webhook.',
  },
)

export type GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfo = Static<
  typeof GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema =
  Type.Object(
    {
      originalValue: Type.Optional(
        Type.String({
          description: 'Always present. Original text value extracted from user utterance.',
        }),
      ),
      resolvedValue: Type.Optional(
        Type.Any({
          description:
            'Always present. Structured value for the parameter extracted from user utterance.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValue',
      description: 'Represents a value for an intent parameter.',
    },
  )

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValue = Static<
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Always present. The display name of the last matched intent.' }),
    ),
    lastMatchedIntent: Type.Optional(
      Type.String({
        description:
          'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudDialogflowCxV3WebhookRequestIntentInfoIntentParameterValueSchema,
        {
          description:
            "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3WebhookRequestIntentInfo',
    description: 'Represents intent information communicated to the webhook.',
  },
)

export type GoogleCloudDialogflowCxV3WebhookRequestIntentInfo = Static<
  typeof GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema = Type.Object(
  {
    magnitude: Type.Optional(
      Type.Number({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResult',
    description: 'Represents the result of sentiment analysis.',
  },
)

export type GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResult = Static<
  typeof GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3WebhookRequestSchema = Type.Object(
  {
    detectIntentResponseId: Type.Optional(
      Type.String({
        description:
          'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
      }),
    ),
    dtmfDigits: Type.Optional(
      Type.String({
        description: 'If DTMF was provided as input, this field will contain the DTMF digits.',
      }),
    ),
    fulfillmentInfo: Type.Optional(GoogleCloudDialogflowCxV3WebhookRequestFulfillmentInfoSchema),
    intentInfo: Type.Optional(GoogleCloudDialogflowCxV3WebhookRequestIntentInfoSchema),
    languageCode: Type.Optional(
      Type.String({ description: 'The language code specified in the original request.' }),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema, {
        description:
          'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
      }),
    ),
    pageInfo: Type.Optional(GoogleCloudDialogflowCxV3PageInfoSchema),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Custom data set in QueryParameters.payload.',
      }),
    ),
    sentimentAnalysisResult: Type.Optional(
      GoogleCloudDialogflowCxV3WebhookRequestSentimentAnalysisResultSchema,
    ),
    sessionInfo: Type.Optional(GoogleCloudDialogflowCxV3SessionInfoSchema),
    text: Type.Optional(
      Type.String({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      }),
    ),
    transcript: Type.Optional(
      Type.String({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      }),
    ),
    triggerEvent: Type.Optional(
      Type.String({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      }),
    ),
    triggerIntent: Type.Optional(
      Type.String({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3WebhookRequest',
    description:
      'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
  },
)

export type GoogleCloudDialogflowCxV3WebhookRequest = Static<
  typeof GoogleCloudDialogflowCxV3WebhookRequestSchema
>

export const GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema = Type.Object(
  {
    mergeBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('MERGE_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('APPEND'),
          Type.Literal('REPLACE'),
        ],
        { description: 'Merge behavior for `messages`.' },
      ),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3ResponseMessageSchema, {
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponse',
    description: 'Represents a fulfillment response to the user.',
  },
)

export type GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponse = Static<
  typeof GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema
>

export const GoogleCloudDialogflowCxV3WebhookResponseSchema = Type.Object(
  {
    fulfillmentResponse: Type.Optional(
      GoogleCloudDialogflowCxV3WebhookResponseFulfillmentResponseSchema,
    ),
    pageInfo: Type.Optional(GoogleCloudDialogflowCxV3PageInfoSchema),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Value to append directly to QueryResult.webhook_payloads.',
      }),
    ),
    sessionInfo: Type.Optional(GoogleCloudDialogflowCxV3SessionInfoSchema),
    targetFlow: Type.Optional(
      Type.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: Type.Optional(
      Type.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3WebhookResponse',
    description: 'The response message for a webhook call.',
  },
)

export type GoogleCloudDialogflowCxV3WebhookResponse = Static<
  typeof GoogleCloudDialogflowCxV3WebhookResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The Google Cloud Storage URI for the exported objects. A URI is of the form: gs://bucket/object-name-or-prefix Whether a full object name, or just a prefix, its usage depends on the Dialogflow operation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1GcsDestination',
    description:
      'Google Cloud Storage location for a Dialogflow operation that writes or exports objects (e.g. exported agent or transcripts) outside of Dialogflow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1GcsDestination = Static<
  typeof GoogleCloudDialogflowCxV3beta1GcsDestinationSchema
>

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema = Type.Object(
  {
    enableInteractionLogging: Type.Optional(
      Type.Boolean({ description: 'If true, DF Interaction logging is currently enabled.' }),
    ),
    enableStackdriverLogging: Type.Optional(
      Type.Boolean({ description: 'If true, StackDriver logging is currently enabled.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettings',
    description: 'Define behaviors on logging.',
  },
)

export type GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettings = Static<
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema = Type.Object(
  {
    audioExportGcsDestination: Type.Optional(GoogleCloudDialogflowCxV3beta1GcsDestinationSchema),
    loggingSettings: Type.Optional(
      GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1AdvancedSettings',
    description:
      'Hierarchical advanced settings for agent/flow/page/fulfillment/parameter. Settings exposed at lower level overrides the settings exposed at higher level. Overriding occurs at the sub-setting level. For example, the playback_interruption_settings at fulfillment level only overrides the playback_interruption_settings at the agent level, leaving other settings at the agent level unchanged. DTMF settings does not override each other. DTMF settings set at different levels define DTMF detections running in parallel. Hierarchy: Agent->Flow->Page->Fulfillment/Parameter.',
  },
)

export type GoogleCloudDialogflowCxV3beta1AdvancedSettings = Static<
  typeof GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema = Type.Object(
  {
    enableSpeechAdaptation: Type.Optional(
      Type.Boolean({ description: 'Whether to use speech adaptation for speech recognition.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1SpeechToTextSettings',
    description: 'Settings related to speech recognition.',
  },
)

export type GoogleCloudDialogflowCxV3beta1SpeechToTextSettings = Static<
  typeof GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and ssml_gender. For the list of available voices, please refer to [Supported voices and languages](https://cloud.google.com/text-to-speech/docs/voices).',
      }),
    ),
    ssmlGender: Type.Optional(
      Type.Union(
        [
          Type.Literal('SSML_VOICE_GENDER_UNSPECIFIED'),
          Type.Literal('SSML_VOICE_GENDER_MALE'),
          Type.Literal('SSML_VOICE_GENDER_FEMALE'),
          Type.Literal('SSML_VOICE_GENDER_NEUTRAL'),
        ],
        {
          description:
            'Optional. The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement. If a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1VoiceSelectionParams',
    description: 'Description of which voice to use for speech synthesis.',
  },
)

export type GoogleCloudDialogflowCxV3beta1VoiceSelectionParams = Static<
  typeof GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema
>

export const GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema = Type.Object(
  {
    effectsProfileId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given.",
      }),
    ),
    pitch: Type.Optional(
      Type.Number({
        description:
          'Optional. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
      }),
    ),
    speakingRate: Type.Optional(
      Type.Number({
        description:
          'Optional. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
      }),
    ),
    voice: Type.Optional(GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema),
    volumeGainDb: Type.Optional(
      Type.Number({
        description:
          "Optional. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. We strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfig',
    description: 'Configuration of how speech should be synthesized.',
  },
)

export type GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema = Type.Object(
  {
    synthesizeSpeechConfigs: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema, {
        description:
          'Configuration of how speech should be synthesized, mapping from language (https://dialogflow.com/docs/reference/language) to SynthesizeSpeechConfig.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TextToSpeechSettings',
    description: 'Settings related to speech generating.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TextToSpeechSettings = Static<
  typeof GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1AgentSchema = Type.Object(
  {
    advancedSettings: Type.Optional(GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema),
    avatarUri: Type.Optional(
      Type.String({
        description:
          "The URI of the agent's avatar. Avatars are used throughout the Dialogflow console and in the self-hosted [Web Demo](https://cloud.google.com/dialogflow/docs/integrations/web-demo) integration.",
      }),
    ),
    defaultLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The default language of the agent as a language tag. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. This field cannot be set by the Agents.UpdateAgent method.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the agent. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the agent, unique within the location.',
      }),
    ),
    enableSpellCorrection: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if automatic spell correction is enabled in detect intent requests.',
      }),
    ),
    enableStackdriverLogging: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if stackdriver logging is enabled for the agent. Please use agent.advanced_settings instead.',
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the agent is locked for changes. If the agent is locked, modifications to the agent will be rejected except for RestoreAgent.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the agent. Required for the Agents.UpdateAgent method. Agents.CreateAgent populates the name automatically. Format: `projects//locations//agents/`.',
      }),
    ),
    securitySettings: Type.Optional(
      Type.String({
        description:
          'Name of the SecuritySettings reference for the agent. Format: `projects//locations//securitySettings/`.',
      }),
    ),
    speechToTextSettings: Type.Optional(GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema),
    startFlow: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the start flow in this agent. A start flow will be automatically created when the agent is created, and can only be deleted by deleting the agent. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    supportedLanguageCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of all languages supported by the agent (except for the `default_language_code`).',
      }),
    ),
    textToSpeechSettings: Type.Optional(GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Required. The time zone of the agent from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Agent',
    description:
      'Agents are best described as Natural Language Understanding (NLU) modules that transform user requests into actionable data. You can include agents in your app, product, or service to determine user intent and respond to the user in a natural way. After you create an agent, you can add Intents, Entity Types, Flows, Fulfillments, Webhooks, and so on to manage the conversation flows..',
  },
)

export type GoogleCloudDialogflowCxV3beta1Agent = Static<
  typeof GoogleCloudDialogflowCxV3beta1AgentSchema
>

export const GoogleCloudDialogflowCxV3beta1ResourceNameSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display name.' })),
    name: Type.Optional(Type.String({ description: 'Name.' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResourceName',
    description: 'Resource name and display name.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResourceName = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResourceNameSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidationMessageSchema = Type.Object(
  {
    detail: Type.Optional(Type.String({ description: 'The message detail.' })),
    resourceNames: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ResourceNameSchema, {
        description: 'The resource names of the resources where the message is found.',
      }),
    ),
    resourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('AGENT'),
          Type.Literal('INTENT'),
          Type.Literal('INTENT_TRAINING_PHRASE'),
          Type.Literal('INTENT_PARAMETER'),
          Type.Literal('INTENTS'),
          Type.Literal('INTENT_TRAINING_PHRASES'),
          Type.Literal('ENTITY_TYPE'),
          Type.Literal('ENTITY_TYPES'),
          Type.Literal('WEBHOOK'),
          Type.Literal('FLOW'),
          Type.Literal('PAGE'),
          Type.Literal('PAGES'),
          Type.Literal('TRANSITION_ROUTE_GROUP'),
        ],
        { description: 'The type of the resources where the message is found.' },
      ),
    ),
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The names of the resources where the message is found.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('INFO'),
          Type.Literal('WARNING'),
          Type.Literal('ERROR'),
        ],
        { description: 'Indicates the severity of the message.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ValidationMessage',
    description: 'Agent/flow validation message.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ValidationMessage = Static<
  typeof GoogleCloudDialogflowCxV3beta1ValidationMessageSchema
>

export const GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the flow validation result. Format: `projects//locations//agents//flows//validationResult`.',
      }),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Last time the flow was validated.' })),
    validationMessages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ValidationMessageSchema, {
        description: 'Contains all validation messages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1FlowValidationResult',
    description: 'The response message for Flows.GetFlowValidationResult.',
  },
)

export type GoogleCloudDialogflowCxV3beta1FlowValidationResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema
>

export const GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema = Type.Object(
  {
    flowValidationResults: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema, {
        description: 'Contains all flow validation results.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the agent validation result. Format: `projects//locations//agents//validationResult`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1AgentValidationResult',
    description: 'The response message for Agents.GetAgentValidationResult.',
  },
)

export type GoogleCloudDialogflowCxV3beta1AgentValidationResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1AgentValidationResultSchema
>

export const GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema = Type.Object(
  {
    audioEncoding: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIO_ENCODING_UNSPECIFIED'),
          Type.Literal('AUDIO_ENCODING_LINEAR_16'),
          Type.Literal('AUDIO_ENCODING_FLAC'),
          Type.Literal('AUDIO_ENCODING_MULAW'),
          Type.Literal('AUDIO_ENCODING_AMR'),
          Type.Literal('AUDIO_ENCODING_AMR_WB'),
          Type.Literal('AUDIO_ENCODING_OGG_OPUS'),
          Type.Literal('AUDIO_ENCODING_SPEEX_WITH_HEADER_BYTE'),
        ],
        { description: 'Required. Audio encoding of the audio content to process.' },
      ),
    ),
    enableWordInfo: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If `true`, Dialogflow returns SpeechWordInfo in StreamingRecognitionResult with information about the recognized speech words, e.g. start and end time offsets. If false or unspecified, Speech doesn't return any word-level information.",
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Optional. Which Speech model to select for the given request. Select the model best suited to your domain to get best results. If a model is not explicitly specified, then we auto-select a model based on the parameters in the InputAudioConfig. If enhanced speech model is enabled for the agent and an enhanced version of the specified model for the language does not exist, then the speech is recognized using the standard version of the specified model. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics#select-model) for more details. If you specify a model, the following models typically have the best performance: - phone_call (best for Agent Assist and telephony) - latest_short (best for Dialogflow non-telephony) - command_and_search (best for very short utterances and commands)',
      }),
    ),
    modelVariant: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPEECH_MODEL_VARIANT_UNSPECIFIED'),
          Type.Literal('USE_BEST_AVAILABLE'),
          Type.Literal('USE_STANDARD'),
          Type.Literal('USE_ENHANCED'),
        ],
        { description: 'Optional. Which variant of the Speech model to use.' },
      ),
    ),
    phraseHints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of strings containing words and phrases that the speech recognizer should recognize with higher likelihood. See [the Cloud Speech documentation](https://cloud.google.com/speech-to-text/docs/basics#phrase-hints) for more details.',
      }),
    ),
    sampleRateHertz: Type.Optional(
      Type.Integer({
        description:
          'Sample rate (in Hertz) of the audio content sent in the query. Refer to [Cloud Speech API documentation](https://cloud.google.com/speech-to-text/docs/basics) for more details.',
      }),
    ),
    singleUtterance: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If `false` (default), recognition does not cease until the client closes the stream. If `true`, the recognizer will detect a single spoken utterance in input audio. Recognition ceases when it detects the audio's voice has stopped or paused. In this case, once a detected intent is received, the client should close the stream and start a new request with a new stream as needed. Note: This setting is relevant only for streaming methods.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1InputAudioConfig',
    description: 'Instructs the speech recognizer on how to process the audio content.',
  },
)

export type GoogleCloudDialogflowCxV3beta1InputAudioConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1AudioInputSchema = Type.Object(
  {
    audio: Type.Optional(
      Type.String({
        description:
          'The natural language speech audio to be processed. A single request can contain up to 2 minutes of speech audio data. The transcribed text cannot contain more than 256 bytes. For non-streaming audio detect intent, both `config` and `audio` must be provided. For streaming audio detect intent, `config` must be provided in the first request and `audio` must be provided in all following requests.',
      }),
    ),
    config: Type.Optional(GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1AudioInput',
    description: 'Represents the natural speech audio to be processed.',
  },
)

export type GoogleCloudDialogflowCxV3beta1AudioInput = Static<
  typeof GoogleCloudDialogflowCxV3beta1AudioInputSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Format of test case names: `projects//locations/ /agents//testCases/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest',
    description: 'The request message for TestCases.BatchDeleteTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1TestErrorSchema = Type.Object(
  {
    status: Type.Optional(GoogleRpcStatusSchema),
    testCase: Type.Optional(Type.String({ description: 'The test case resource name.' })),
    testTime: Type.Optional(
      Type.String({ description: 'The timestamp when the test was completed.' }),
    ),
  },
  { ref: 'GoogleCloudDialogflowCxV3beta1TestError', description: 'Error info for running a test.' },
)

export type GoogleCloudDialogflowCxV3beta1TestError = Static<
  typeof GoogleCloudDialogflowCxV3beta1TestErrorSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema, {
        description: 'The test errors.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadata',
    description: 'Metadata returned for the TestCases.BatchRunTestCases long running operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.String({
        description:
          'Optional. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      }),
    ),
    testCases: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. Format: `projects//locations//agents//testCases/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest',
    description: 'The request message for TestCases.BatchRunTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1DtmfInputSchema = Type.Object(
  {
    digits: Type.Optional(Type.String({ description: 'The dtmf digits.' })),
    finishDigit: Type.Optional(Type.String({ description: 'The finish digit (if any).' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1DtmfInput',
    description: 'Represents the input for dtmf event.',
  },
)

export type GoogleCloudDialogflowCxV3beta1DtmfInput = Static<
  typeof GoogleCloudDialogflowCxV3beta1DtmfInputSchema
>

export const GoogleCloudDialogflowCxV3beta1EventInputSchema = Type.Object(
  { event: Type.Optional(Type.String({ description: 'Name of the event.' })) },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1EventInput',
    description: 'Represents the event to trigger.',
  },
)

export type GoogleCloudDialogflowCxV3beta1EventInput = Static<
  typeof GoogleCloudDialogflowCxV3beta1EventInputSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentInputSchema = Type.Object(
  {
    intent: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier of the intent. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1IntentInput',
    description:
      'Represents the intent to trigger programmatically rather than as a result of natural language processing.',
  },
)

export type GoogleCloudDialogflowCxV3beta1IntentInput = Static<
  typeof GoogleCloudDialogflowCxV3beta1IntentInputSchema
>

export const GoogleCloudDialogflowCxV3beta1TextInputSchema = Type.Object(
  {
    text: Type.Optional(
      Type.String({
        description:
          'Required. The UTF-8 encoded natural language text to be processed. Text length must not exceed 256 characters.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TextInput',
    description: 'Represents the natural language text to be processed.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TextInput = Static<
  typeof GoogleCloudDialogflowCxV3beta1TextInputSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryInputSchema = Type.Object(
  {
    audio: Type.Optional(GoogleCloudDialogflowCxV3beta1AudioInputSchema),
    dtmf: Type.Optional(GoogleCloudDialogflowCxV3beta1DtmfInputSchema),
    event: Type.Optional(GoogleCloudDialogflowCxV3beta1EventInputSchema),
    intent: Type.Optional(GoogleCloudDialogflowCxV3beta1IntentInputSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. The language of the input. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language.',
      }),
    ),
    text: Type.Optional(GoogleCloudDialogflowCxV3beta1TextInputSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1QueryInput',
    description:
      'Represents the query input. It can contain one of: 1. A conversational query in the form of text. 2. An intent query that specifies which intent to trigger. 3. Natural language speech audio to be processed. 4. An event to be triggered. ',
  },
)

export type GoogleCloudDialogflowCxV3beta1QueryInput = Static<
  typeof GoogleCloudDialogflowCxV3beta1QueryInputSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema = Type.Object(
  {
    enableSentimentAnalysis: Type.Optional(
      Type.Boolean({ description: 'Whether sentiment analysis is enabled.' }),
    ),
    injectedParameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameters that need to be injected into the conversation during intent detection.',
      }),
    ),
    input: Type.Optional(GoogleCloudDialogflowCxV3beta1QueryInputSchema),
    isWebhookEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If webhooks should be allowed to trigger in response to the user utterance. Often if parameters are injected, webhooks should not be enabled.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ConversationTurnUserInput',
    description: 'The input from the human user.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ConversationTurnUserInput = Static<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: "Custom metadata. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccess',
    description:
      "Indicates that the conversation succeeded, i.e., the bot handled the issue that the customer talked to it about. Dialogflow only uses this to determine which conversations should be counted as successful and doesn't process the metadata in this message in any way. Note that Dialogflow also considers conversations that get to the conversation end page as successful even if they don't return ConversationSuccess. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates that the conversation succeeded. * In a webhook response when you determine that you handled the customer issue.",
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccess = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteraction',
    description:
      'Indicates that interaction with the Dialogflow agent has ended. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteraction = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "Custom metadata for your handoff procedure. Dialogflow doesn't impose any structure on this.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoff',
    description:
      'Indicates that the conversation should be handed off to a live agent. Dialogflow only uses this to determine which conversations were handed off to a human agent for measurement purposes. What else to do with this signal is up to you and your handoff procedures. You may set this, for example: * In the entry_fulfillment of a Page if entering the page indicates something went extremely wrong in the conversation. * In a webhook response when you determine that the customer issue can only be handled by a human.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoff = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema = Type.Object(
  {
    allowPlaybackInterruption: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the playback of this segment can be interrupted by the end user's speech and the client should then start the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    audio: Type.Optional(
      Type.String({
        description:
          "Raw audio synthesized from the Dialogflow agent's response using the output config specified in the request.",
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Client-specific URI that points to an audio clip accessible to the client. Dialogflow does not impose any validation on it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegment',
    description: 'Represents one segment of audio.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegment = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema, {
        description: 'Segments this audio response is composed of.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudio',
    description:
      'Represents an audio message that is composed of both segments synthesized from the Dialogflow agent prompts and ones hosted externally at the specified URIs. The external URIs are specified via play_audio. This message is generated by Dialogflow only and not supposed to be defined by the user.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudio = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema = Type.Object(
  {
    allowPlaybackInterruption: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    ssml: Type.Optional(
      Type.String({
        description:
          'The SSML text to be synthesized. For more information, see [SSML](/speech/text-to-speech/docs/ssml).',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The raw text to be synthesized.' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioText',
    description:
      'A text or ssml response that is preferentially used for TTS output audio synthesis, as described in the comment on the ResponseMessage message.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioText = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema = Type.Object(
  {
    allowPlaybackInterruption: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    audioUri: Type.Optional(
      Type.String({
        description:
          'Required. URI of the audio clip. Dialogflow does not impose any validation on this value. It is specific to the client that reads it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudio',
    description: 'Specifies an audio clip to be played by the client as part of the response.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudio = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'Transfer the call to a phone number in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCall',
    description:
      'Represents the signal that telles the client to transfer the phone call connected to the agent to a third-party endpoint.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCall = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema = Type.Object(
  {
    allowPlaybackInterruption: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the playback of this message can be interrupted by the end user's speech and the client can then starts the next Dialogflow request.",
        readOnly: true,
      }),
    ),
    text: Type.Optional(
      Type.Array(Type.String(), { description: 'Required. A collection of text responses.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessageText',
    description: 'The text response message.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessageText = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema
>

export const GoogleCloudDialogflowCxV3beta1ResponseMessageSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.String({
        description:
          'The channel which the response is associated with. Clients can specify the channel via QueryParameters.channel, and only associated channel response will be returned.',
      }),
    ),
    conversationSuccess: Type.Optional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema,
    ),
    endInteraction: Type.Optional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema,
    ),
    liveAgentHandoff: Type.Optional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema,
    ),
    mixedAudio: Type.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema),
    outputAudioText: Type.Optional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema,
    ),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Returns a response containing a custom, platform-specific payload.',
      }),
    ),
    playAudio: Type.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema),
    telephonyTransferCall: Type.Optional(
      GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema,
    ),
    text: Type.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ResponseMessage',
    description:
      'Represents a response message that can be returned by a conversational agent. Response messages are also used for output audio synthesis. The approach is as follows: * If at least one OutputAudioText response is present, then all OutputAudioText responses are linearly concatenated, and the result is used for output audio synthesis. * If the OutputAudioText responses are a mixture of text and SSML, then the concatenated result is treated as SSML; otherwise, the result is treated as either text or SSML as appropriate. The agent designer should ideally use either text or SSML consistently throughout the bot design. * Otherwise, all Text responses are linearly concatenated, and the result is used for output audio synthesis. This approach allows for more sophisticated user experience scenarios, where the text displayed to the user may differ from what is heard.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ResponseMessage = Static<
  typeof GoogleCloudDialogflowCxV3beta1ResponseMessageSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema = Type.Cyclic(
  {
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: Type.Object(
      {
        caseContent: Type.Optional(
          Type.Array(
            Type.Ref(
              'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema',
            ),
            { description: 'A list of case content.' },
          ),
        ),
        condition: Type.Optional(
          Type.String({
            description:
              'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
          }),
        ),
      },
      {
        description:
          'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
      },
    ),
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: Type.Object(
      {
        additionalCases: Type.Optional(
          Type.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema', {
            description: 'Additional cases to be evaluated.',
          }),
        ),
        message: Type.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema),
      },
      { description: 'The list of messages or conditional cases to activate for this case.' },
    ),
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: Type.Object(
      {
        cases: Type.Optional(
          Type.Array(
            Type.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema'),
            { description: 'A list of cascading if-else conditions.' },
          ),
        ),
      },
      {
        description:
          'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
      },
    ),
  },
  'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema',
  { ref: 'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases' },
)

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases = Static<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema = Type.Cyclic(
  {
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: Type.Object(
      {
        cases: Type.Optional(
          Type.Array(
            Type.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema'),
            { description: 'A list of cascading if-else conditions.' },
          ),
        ),
      },
      {
        description:
          'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
      },
    ),
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: Type.Object(
      {
        additionalCases: Type.Optional(
          Type.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema', {
            description: 'Additional cases to be evaluated.',
          }),
        ),
        message: Type.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema),
      },
      { description: 'The list of messages or conditional cases to activate for this case.' },
    ),
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: Type.Object(
      {
        caseContent: Type.Optional(
          Type.Array(
            Type.Ref(
              'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema',
            ),
            { description: 'A list of case content.' },
          ),
        ),
        condition: Type.Optional(
          Type.String({
            description:
              'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
          }),
        ),
      },
      {
        description:
          'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
      },
    ),
  },
  'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema',
  { ref: 'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase' },
)

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase = Static<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema =
  Type.Cyclic(
    {
      GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema: Type.Object(
        {
          caseContent: Type.Optional(
            Type.Array(
              Type.Ref(
                'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema',
              ),
              { description: 'A list of case content.' },
            ),
          ),
          condition: Type.Optional(
            Type.String({
              description:
                'The condition to activate and select this case. Empty means the condition is always true. The condition is evaluated against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
            }),
          ),
        },
        {
          description:
            'Each case has a Boolean condition. When it is evaluated to be True, the corresponding messages will be selected and evaluated recursively.',
        },
      ),
      GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema: Type.Object(
        {
          cases: Type.Optional(
            Type.Array(
              Type.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema'),
              { description: 'A list of cascading if-else conditions.' },
            ),
          ),
        },
        {
          description:
            'A list of cascading if-else conditions. Cases are mutually exclusive. The first one with a matching condition is selected, all the rest ignored.',
        },
      ),
      GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema: Type.Object(
        {
          additionalCases: Type.Optional(
            Type.Ref('GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema', {
              description: 'Additional cases to be evaluated.',
            }),
          ),
          message: Type.Optional(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema),
        },
        { description: 'The list of messages or conditional cases to activate for this case.' },
      ),
    },
    'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema',
    { ref: 'GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent' },
  )

export type GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent = Static<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema = Type.Object(
  {
    parameter: Type.Optional(Type.String({ description: 'Display name of the parameter.' })),
    value: Type.Optional(
      Type.Any({
        description: 'The new value of the parameter. A null value clears the parameter.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterAction',
    description: 'Setting a parameter value.',
  },
)

export type GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterAction = Static<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillmentSchema = Type.Object(
  {
    conditionalCases: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema, {
        description: 'Conditional cases for this fulfillment.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema, {
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
    returnPartialResponses: Type.Optional(
      Type.Boolean({
        description:
          'Whether Dialogflow should return currently queued fulfillment response messages in streaming APIs. If a webhook is specified, it happens before Dialogflow invokes webhook. Warning: 1) This flag only affects streaming API. Responses are still queued and returned once in non-streaming API. 2) The flag can be enabled in any fulfillment but only the first 3 partial responses will be returned. You may only want to apply it to fulfillments that have slow webhooks.',
      }),
    ),
    setParameterActions: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema, {
        description: 'Set parameter values before executing the webhook.',
      }),
    ),
    tag: Type.Optional(
      Type.String({
        description:
          'The value of this field will be populated in the WebhookRequest `fulfillmentInfo.tag` field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes. This field is required if `webhook` is specified.',
      }),
    ),
    webhook: Type.Optional(
      Type.String({
        description: 'The webhook to call. Format: `projects//locations//agents//webhooks/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Fulfillment',
    description:
      "A fulfillment can do one or more of the following actions at the same time: * Generate rich message responses. * Set parameter values. * Call the webhook. Fulfillments can be called at various stages in the Page or Form lifecycle. For example, when a DetectIntentRequest drives a session to enter a new page, the page's entry fulfillment can add a static response to the QueryResult in the returning DetectIntentResponse, call the webhook (for example, to load user data from a database), or both.",
  },
)

export type GoogleCloudDialogflowCxV3beta1Fulfillment = Static<
  typeof GoogleCloudDialogflowCxV3beta1FulfillmentSchema
>

export const GoogleCloudDialogflowCxV3beta1EventHandlerSchema = Type.Object(
  {
    event: Type.Optional(
      Type.String({ description: 'Required. The name of the event to handle.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The unique identifier of this event handler.',
        readOnly: true,
      }),
    ),
    targetFlow: Type.Optional(
      Type.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: Type.Optional(
      Type.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    triggerFulfillment: Type.Optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1EventHandler',
    description:
      'An event handler specifies an event that can be handled during a session. When the specified event happens, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the event, it will be called. * If there is a `target_page` associated with the event, the session will transition into the specified page. * If there is a `target_flow` associated with the event, the session will transition into the specified flow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1EventHandler = Static<
  typeof GoogleCloudDialogflowCxV3beta1EventHandlerSchema
>

export const GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema = Type.Object(
  {
    initialPromptFulfillment: Type.Optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
    repromptEventHandlers: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema, {
        description:
          "The handlers for parameter-level events, used to provide reprompt for the parameter or transition to a different page/flow. The supported events are: * `sys.no-match-`, where N can be from 1 to 6 * `sys.no-match-default` * `sys.no-input-`, where N can be from 1 to 6 * `sys.no-input-default` * `sys.invalid-parameter` `initial_prompt_fulfillment` provides the first prompt for the parameter. If the user's response does not fill the parameter, a no-match/no-input event will be triggered, and the fulfillment associated with the `sys.no-match-1`/`sys.no-input-1` handler (if defined) will be called to provide a prompt. The `sys.no-match-2`/`sys.no-input-2` handler (if defined) will respond to the next no-match/no-input event, and so on. A `sys.no-match-default` or `sys.no-input-default` handler will be used to handle all following no-match/no-input events after all numbered no-match/no-input handlers for the parameter are consumed. A `sys.invalid-parameter` handler can be defined to handle the case where the parameter values have been `invalidated` by webhook. For example, if the user's response fill the parameter, however the parameter was invalidated by webhook, the fulfillment associated with the `sys.invalid-parameter` handler (if defined) will be called to provide a prompt. If the event handler for the corresponding event can't be found on the parameter, `initial_prompt_fulfillment` will be re-prompted.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1FormParameterFillBehavior',
    description: 'Configuration for how the filling of a parameter should be handled.',
  },
)

export type GoogleCloudDialogflowCxV3beta1FormParameterFillBehavior = Static<
  typeof GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema
>

export const GoogleCloudDialogflowCxV3beta1FormParameterSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.Any({
        description:
          'The default value of an optional parameter. If the parameter is required, the default value will be ignored.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the parameter, unique within the form.',
      }),
    ),
    entityType: Type.Optional(
      Type.String({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      }),
    ),
    fillBehavior: Type.Optional(GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema),
    isList: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the parameter represents a list of values.' }),
    ),
    redact: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1FormParameter',
    description: 'Represents a form parameter.',
  },
)

export type GoogleCloudDialogflowCxV3beta1FormParameter = Static<
  typeof GoogleCloudDialogflowCxV3beta1FormParameterSchema
>

export const GoogleCloudDialogflowCxV3beta1FormSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1FormParameterSchema, {
        description: 'Parameters to collect from the user.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Form',
    description:
      'A form is a data model that groups related parameters that can be collected from the user. The process in which the agent prompts the user and collects parameter values from the user is called form filling. A form can be added to a page. When form filling is done, the filled parameters will be written to the session.',
  },
)

export type GoogleCloudDialogflowCxV3beta1Form = Static<
  typeof GoogleCloudDialogflowCxV3beta1FormSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteSchema = Type.Object(
  {
    condition: Type.Optional(
      Type.String({
        description:
          'The condition to evaluate against form parameters or session parameters. See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition). At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      }),
    ),
    intent: Type.Optional(
      Type.String({
        description:
          'The unique identifier of an Intent. Format: `projects//locations//agents//intents/`. Indicates that the transition can only happen when the given intent is matched. At least one of `intent` or `condition` must be specified. When both `intent` and `condition` are specified, the transition can only happen when both are fulfilled.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The unique identifier of this transition route.',
        readOnly: true,
      }),
    ),
    targetFlow: Type.Optional(
      Type.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: Type.Optional(
      Type.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    triggerFulfillment: Type.Optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TransitionRoute',
    description:
      'A transition route specifies a intent that can be matched and/or a data condition that can be evaluated during a session. When a specified transition is matched, the following actions are taken in order: * If there is a `trigger_fulfillment` associated with the transition, it will be called. * If there is a `target_page` associated with the transition, the session will transition into the specified page. * If there is a `target_flow` associated with the transition, the session will transition into the specified flow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TransitionRoute = Static<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteSchema
>

export const GoogleCloudDialogflowCxV3beta1PageSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the page, unique within the flow.',
      }),
    ),
    entryFulfillment: Type.Optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
    eventHandlers: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema, {
        description:
          'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
      }),
    ),
    form: Type.Optional(GoogleCloudDialogflowCxV3beta1FormSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    transitionRouteGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      }),
    ),
    transitionRoutes: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema, {
        description:
          'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Page',
    description:
      'A Dialogflow CX conversation (session) can be described and visualized as a state machine. The states of a CX session are represented by pages. For each flow, you define many pages, where your combined pages can handle a complete conversation on the topics the flow is designed for. At any given moment, exactly one page is the current page, the current page is considered active, and the flow associated with that page is considered active. Every flow has a special start page. When a flow initially becomes active, the start page page becomes the current page. For each conversational turn, the current page will either stay the same or transition to another page. You configure each page to collect information from the end-user that is relevant for the conversational state represented by the page. For more information, see the [Page guide](https://cloud.google.com/dialogflow/cx/docs/concept/page).',
  },
)

export type GoogleCloudDialogflowCxV3beta1Page = Static<
  typeof GoogleCloudDialogflowCxV3beta1PageSchema
>

export const GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the diff, showing the actual output vs expected output.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIFF_TYPE_UNSPECIFIED'),
          Type.Literal('INTENT'),
          Type.Literal('PAGE'),
          Type.Literal('PARAMETERS'),
          Type.Literal('UTTERANCE'),
        ],
        { description: 'The type of diff.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TestRunDifference',
    description: 'The description of differences between original and replayed agent output.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TestRunDifference = Static<
  typeof GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentParameterSchema = Type.Object(
  {
    entityType: Type.Optional(
      Type.String({
        description:
          'Required. The entity type of the parameter. Format: `projects/-/locations/-/agents/-/entityTypes/` for system entity types (for example, `projects/-/locations/-/agents/-/entityTypes/sys.date`), or `projects//locations//agents//entityTypes/` for developer entity types.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier of the parameter. This field is used by training phrases to annotate their parts.',
      }),
    ),
    isList: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the parameter represents a list of values.' }),
    ),
    redact: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the parameter content should be redacted in log. If redaction is enabled, the parameter content will be replaced by parameter name during logging. Note: the parameter content is subject to redaction if either parameter level redaction or entity type level redaction is enabled.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1IntentParameter',
    description: 'Represents an intent parameter.',
  },
)

export type GoogleCloudDialogflowCxV3beta1IntentParameter = Static<
  typeof GoogleCloudDialogflowCxV3beta1IntentParameterSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema = Type.Object(
  {
    parameterId: Type.Optional(
      Type.String({
        description:
          'The parameter used to annotate this part of the training phrase. This field is required for annotated parts of the training phrase.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Required. The text for this part.' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePart',
    description: 'Represents a part of a training phrase.',
  },
)

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePart = Static<
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Output only. The unique identifier of the training phrase.' }),
    ),
    parts: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema, {
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `parameter_id` field is set.',
      }),
    ),
    repeatCount: Type.Optional(
      Type.Integer({
        description: 'Indicates how many times this example was added to the intent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1IntentTrainingPhrase',
    description:
      'Represents an example that the agent is trained on to identify the intent. Next ID: 15',
  },
)

export type GoogleCloudDialogflowCxV3beta1IntentTrainingPhrase = Static<
  typeof GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the intent, unique within the agent.',
      }),
    ),
    isFallback: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys-contextual" means the intent is a contextual intent.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1IntentParameterSchema, {
        description: 'The collection of parameters associated with the intent.',
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      }),
    ),
    trainingPhrases: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema, {
        description:
          'The collection of training phrases the agent is trained on to identify the intent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Intent',
    description:
      "An intent represents a user's intent to interact with a conversational agent. You can provide information for the Dialogflow API to use to match user input to an intent by adding training phrases (i.e., examples of user input) to your intent.",
  },
)

export type GoogleCloudDialogflowCxV3beta1Intent = Static<
  typeof GoogleCloudDialogflowCxV3beta1IntentSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema = Type.Object(
  {
    currentPage: Type.Optional(GoogleCloudDialogflowCxV3beta1PageSchema),
    diagnosticInfo: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Required. Input only. The diagnostic info output for the turn. Required to calculate the testing coverage.',
      }),
    ),
    differences: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema, {
        description:
          'Output only. If this is part of a result conversation turn, the list of differences between the original run and the replay for this output, if any.',
        readOnly: true,
      }),
    ),
    sessionParameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The session parameters available to the bot at this point.',
      }),
    ),
    status: Type.Optional(GoogleRpcStatusSchema),
    textResponses: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema, {
        description: 'The text responses from the agent for the turn.',
      }),
    ),
    triggeredIntent: Type.Optional(GoogleCloudDialogflowCxV3beta1IntentSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutput',
    description: 'The output from the virtual agent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutput = Static<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationTurnSchema = Type.Object(
  {
    userInput: Type.Optional(GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema),
    virtualAgentOutput: Type.Optional(
      GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ConversationTurn',
    description:
      'One interaction between a human and virtual agent. The human provides some input and the virtual agent provides a response.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ConversationTurn = Static<
  typeof GoogleCloudDialogflowCxV3beta1ConversationTurnSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseResultSchema = Type.Object(
  {
    conversationTurns: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema, {
        description:
          'The conversation turns uttered during the test case replay in chronological order.',
      }),
    ),
    environment: Type.Optional(
      Type.String({
        description:
          'Environment where the test was run. If not set, it indicates the draft environment.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name for the test case result. Format: `projects//locations//agents//testCases/ /results/`.',
      }),
    ),
    testResult: Type.Optional(
      Type.Union(
        [Type.Literal('TEST_RESULT_UNSPECIFIED'), Type.Literal('PASSED'), Type.Literal('FAILED')],
        { description: 'Whether the test case passed in the agent environment.' },
      ),
    ),
    testTime: Type.Optional(Type.String({ description: 'The time that the test was run.' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TestCaseResult',
    description: 'Represents a result from running a test case in an agent environment.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TestCaseResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseResultSchema
>

export const GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema, {
        description:
          'The test case results. The detailed conversation turns are empty in this response.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponse',
    description: 'The response message for TestCases.BatchRunTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1BatchRunTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema = Type.Object(
  {
    covered: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not the intent is covered by at least one of the agent's test cases.",
      }),
    ),
    intent: Type.Optional(Type.String({ description: 'The intent full resource name' })),
  },
  { ref: 'GoogleCloudDialogflowCxV3beta1IntentCoverageIntent', description: "The agent's intent." },
)

export type GoogleCloudDialogflowCxV3beta1IntentCoverageIntent = Static<
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema
>

export const GoogleCloudDialogflowCxV3beta1IntentCoverageSchema = Type.Object(
  {
    coverageScore: Type.Optional(
      Type.Number({ description: 'The percent of intents in the agent that are covered.' }),
    ),
    intents: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema, {
        description: 'The list of Intents present in the agent',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1IntentCoverage',
    description:
      "Intent coverage represents the percentage of all possible intents in the agent that are triggered in any of a parent's test cases.",
  },
)

export type GoogleCloudDialogflowCxV3beta1IntentCoverage = Static<
  typeof GoogleCloudDialogflowCxV3beta1IntentCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human-readable name of the transition route group, unique within the flow. The display name can be no longer than 30 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the transition route group. TransitionRouteGroups.CreateTransitionRouteGroup populates the name automatically. Format: `projects//locations//agents//flows//transitionRouteGroups/`.',
      }),
    ),
    transitionRoutes: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema, {
        description: 'Transition routes associated with the TransitionRouteGroup.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroup',
    description:
      'An TransitionRouteGroup represents a group of `TransitionRoutes` to be used by a Page.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroup = Static<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema =
  Type.Object(
    {
      covered: Type.Optional(
        Type.Boolean({
          description:
            "Whether or not the transition route is covered by at least one of the agent's test cases.",
        }),
      ),
      transitionRoute: Type.Optional(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
    },
    {
      ref: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransition',
      description: 'A transition coverage in a transition route group.',
    },
  )

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransition = Static<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema = Type.Object(
  {
    coverageScore: Type.Optional(
      Type.Number({
        description:
          'The percent of transition routes in the transition route group that are covered.',
      }),
    ),
    routeGroup: Type.Optional(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema),
    transitions: Type.Optional(
      Type.Array(
        GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema,
        {
          description: 'The list of transition routes and coverage in the transition route group.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverage',
    description: 'Coverage result message for one transition route group.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverage = Static<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema = Type.Object(
  {
    coverageScore: Type.Optional(
      Type.Number({
        description:
          'The percent of transition routes in all the transition route groups that are covered.',
      }),
    ),
    coverages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema, {
        description: 'Transition route group coverages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverage',
    description:
      "Transition route group coverage represents the percentage of all possible transition routes present within any of a parent's test cases. The results are grouped by the transition route group.",
  },
)

export type GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverage = Static<
  typeof GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1NluSettingsSchema = Type.Object(
  {
    classificationThreshold: Type.Optional(
      Type.Number({
        description:
          'To filter out false positive results and still get variety in matched natural language inputs for your agent, you can tune the machine learning classification threshold. If the returned score value is less than the threshold value, then a no-match event will be triggered. The score values range from 0.0 (completely uncertain) to 1.0 (completely certain). If set to 0.0, the default of 0.3 is used.',
      }),
    ),
    modelTrainingMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODEL_TRAINING_MODE_UNSPECIFIED'),
          Type.Literal('MODEL_TRAINING_MODE_AUTOMATIC'),
          Type.Literal('MODEL_TRAINING_MODE_MANUAL'),
        ],
        { description: 'Indicates NLU model training mode.' },
      ),
    ),
    modelType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODEL_TYPE_UNSPECIFIED'),
          Type.Literal('MODEL_TYPE_STANDARD'),
          Type.Literal('MODEL_TYPE_ADVANCED'),
        ],
        { description: 'Indicates the type of NLU model.' },
      ),
    ),
  },
  { ref: 'GoogleCloudDialogflowCxV3beta1NluSettings', description: 'Settings related to NLU.' },
)

export type GoogleCloudDialogflowCxV3beta1NluSettings = Static<
  typeof GoogleCloudDialogflowCxV3beta1NluSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1FlowSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The description of the flow. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. The human-readable name of the flow.' }),
    ),
    eventHandlers: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema, {
        description:
          "A flow's event handlers serve two purposes: * They are responsible for handling events (e.g. no match, webhook errors) in the flow. * They are inherited by every page's event handlers, which can be used to handle common events regardless of the current page. Event handlers defined in the page have higher priority than those defined in the flow. Unlike transition_routes, these handlers are evaluated on a first-match basis. The first one that matches the event get executed, with the rest being ignored.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the flow. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    nluSettings: Type.Optional(GoogleCloudDialogflowCxV3beta1NluSettingsSchema),
    transitionRouteGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A flow's transition route group serve two purposes: * They are responsible for matching the user's first utterances in the flow. * They are inherited by every page's transition route groups. Transition route groups defined in the page have higher priority than those defined in the flow. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
      }),
    ),
    transitionRoutes: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema, {
        description:
          'A flow\'s transition routes serve two purposes: * They are responsible for matching the user\'s first utterances in the flow. * They are inherited by every page\'s transition routes and can support use cases such as the user saying "help" or "can I talk to a human?", which can be handled in a common way regardless of the current page. Transition routes defined in the page have higher priority than those defined in the flow. TransitionRoutes are evalauted in the following order: * TransitionRoutes with intent specified. * TransitionRoutes with only condition specified. TransitionRoutes with intent specified are inherited by pages in the flow.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Flow',
    description:
      'Flows represents the conversation flows when you build your chatbot agent. A flow consists of many pages connected by the transition routes. Conversations always start with the built-in Start Flow (with an all-0 ID). Transition routes can direct the conversation session from the current flow (parent flow) to another flow (sub flow). When the sub flow is finished, Dialogflow will bring the session back to the parent flow, where the sub flow is started. Usually, when a transition route is followed by a matched intent, the intent will be "consumed". This means the intent won\'t activate more transition routes. However, when the followed transition route moves the conversation session into a different flow, the matched intent can be carried over and to be consumed in the target flow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1Flow = Static<
  typeof GoogleCloudDialogflowCxV3beta1FlowSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema = Type.Object(
  {
    flow: Type.Optional(GoogleCloudDialogflowCxV3beta1FlowSchema),
    page: Type.Optional(GoogleCloudDialogflowCxV3beta1PageSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNode',
    description: 'The source or target of a transition.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNode = Static<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema = Type.Object(
  {
    covered: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not the transition is covered by at least one of the agent's test cases.",
      }),
    ),
    eventHandler: Type.Optional(GoogleCloudDialogflowCxV3beta1EventHandlerSchema),
    index: Type.Optional(
      Type.Integer({
        description: 'The index of a transition in the transition list. Starting from 0.',
      }),
    ),
    source: Type.Optional(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema),
    target: Type.Optional(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema),
    transitionRoute: Type.Optional(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TransitionCoverageTransition',
    description: 'A transition in a page.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TransitionCoverageTransition = Static<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema
>

export const GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema = Type.Object(
  {
    coverageScore: Type.Optional(
      Type.Number({ description: 'The percent of transitions in the agent that are covered.' }),
    ),
    transitions: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema, {
        description: 'The list of Transitions present in the agent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TransitionCoverage',
    description:
      "Transition coverage represents the percentage of all possible page transitions (page-level transition routes and event handlers, excluding transition route groups) present within any of a parent's test cases.",
  },
)

export type GoogleCloudDialogflowCxV3beta1TransitionCoverage = Static<
  typeof GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema
>

export const GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema = Type.Object(
  {
    agent: Type.Optional(
      Type.String({
        description: 'The agent to calculate coverage for. Format: `projects//locations//agents/`.',
      }),
    ),
    intentCoverage: Type.Optional(GoogleCloudDialogflowCxV3beta1IntentCoverageSchema),
    routeGroupCoverage: Type.Optional(
      GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema,
    ),
    transitionCoverage: Type.Optional(GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse',
    description: 'The response message for TestCases.CalculateCoverage.',
  },
)

export type GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ChangelogSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'The action of the change.' })),
    createTime: Type.Optional(Type.String({ description: 'The timestamp of the change.' })),
    displayName: Type.Optional(
      Type.String({ description: 'The affected resource display name of the change.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the changelog. Format: `projects//locations//agents//changelogs/`.',
      }),
    ),
    resource: Type.Optional(
      Type.String({ description: 'The affected resource name of the change.' }),
    ),
    type: Type.Optional(Type.String({ description: 'The affected resource type.' })),
    userEmail: Type.Optional(
      Type.String({ description: 'Email address of the authenticated user.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Changelog',
    description: 'Changelogs represents a change made to a given agent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1Changelog = Static<
  typeof GoogleCloudDialogflowCxV3beta1ChangelogSchema
>

export const GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          "The language to compare the flow versions for. If not specified, the agent's default language is used. [Many languages](https://cloud.google.com/dialogflow/docs/reference/language) are supported. Note: languages must be enabled in the agent before they can be used.",
      }),
    ),
    targetVersion: Type.Optional(
      Type.String({
        description:
          'Required. Name of the target flow version to compare with the base version. Use version ID `0` to indicate the draft version of the specified flow. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1CompareVersionsRequest',
    description: 'The request message for Versions.CompareVersions.',
  },
)

export type GoogleCloudDialogflowCxV3beta1CompareVersionsRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema = Type.Object(
  {
    baseVersionContentJson: Type.Optional(
      Type.String({ description: 'JSON representation of the base version content.' }),
    ),
    compareTime: Type.Optional(
      Type.String({ description: 'The timestamp when the two version compares.' }),
    ),
    targetVersionContentJson: Type.Optional(
      Type.String({ description: 'JSON representation of the target version content.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1CompareVersionsResponse',
    description: 'The response message for Versions.CompareVersions.',
  },
)

export type GoogleCloudDialogflowCxV3beta1CompareVersionsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name for the continuous test result. Format: `projects//locations//agents//environments//continuousTestResults/`.',
      }),
    ),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGGREGATED_TEST_RESULT_UNSPECIFIED'),
          Type.Literal('PASSED'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'The result of this continuous test run, i.e. whether all the tests in this continuous test run pass or not.',
        },
      ),
    ),
    runTime: Type.Optional(
      Type.String({ description: 'Time when the continuous testing run starts.' }),
    ),
    testCaseResults: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of individual test case results names in this continuous test run.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ContinuousTestResult',
    description: 'Represents a result from running a test case in an agent environment.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ContinuousTestResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema
>

export const GoogleCloudDialogflowCxV3beta1TurnSignalsSchema = Type.Object(
  {
    agentEscalated: Type.Optional(
      Type.Boolean({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' }),
    ),
    dtmfUsed: Type.Optional(Type.Boolean({ description: 'Whether user was using DTMF input.' })),
    failureReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('FAILED_INTENT'),
          Type.Literal('FAILED_WEBHOOK'),
        ]),
        { description: 'Failure reasons of the turn.' },
      ),
    ),
    noMatch: Type.Optional(Type.Boolean({ description: 'Whether NLU predicted NO_MATCH.' })),
    noUserInput: Type.Optional(Type.Boolean({ description: 'Whether user provided no input.' })),
    reachedEndPage: Type.Optional(
      Type.Boolean({ description: 'Whether turn resulted in End Session page.' }),
    ),
    userEscalated: Type.Optional(
      Type.Boolean({ description: 'Whether user was specifically asking for a live agent.' }),
    ),
    webhookStatuses: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Human-readable statuses of the webhooks triggered during this turn.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TurnSignals',
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TurnSignals = Static<
  typeof GoogleCloudDialogflowCxV3beta1TurnSignalsSchema
>

export const GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema = Type.Object(
  { turnSignals: Type.Optional(GoogleCloudDialogflowCxV3beta1TurnSignalsSchema) },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ConversationSignals',
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ConversationSignals = Static<
  typeof GoogleCloudDialogflowCxV3beta1ConversationSignalsSchema
>

export const GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
        ],
        {
          description: 'Required. Output only. The current state of this operation.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadata',
    description: 'Metadata in google::longrunning::Operation for Knowledge operations.',
  },
)

export type GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadata',
    description: 'Metadata for CreateDocument operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema = Type.Object(
  {
    version: Type.Optional(
      Type.String({
        description:
          'Name of the created version. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadata',
    description: 'Metadata associated with the long running operation for Versions.CreateVersion.',
  },
)

export type GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1CreateVersionOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadata',
    description: 'Metadata for DeleteDocument operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema = Type.Object(
  {
    testErrors: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema, {
        description: 'Errors of running deployment tests.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1DeployFlowMetadata',
    description: 'Metadata returned for the Environments.DeployFlow long running operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1DeployFlowMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema = Type.Object(
  {
    flowVersion: Type.Optional(
      Type.String({
        description:
          'Required. The flow version to deploy. Format: `projects//locations//agents// flows//versions/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1DeployFlowRequest',
    description: 'The request message for Environments.DeployFlow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1DeployFlowRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema = Type.Object(
  {
    enableContinuousRun: Type.Optional(
      Type.Boolean({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases periodically. Default false. If set to true, run once a day.',
      }),
    ),
    enablePredeploymentRun: Type.Optional(
      Type.Boolean({
        description:
          'Whether to run test cases in TestCasesConfig.test_cases before deploying a flow version to the environment. Default false.',
      }),
    ),
    testCases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of test case names to run. They should be under the same agent. Format of each test case name: `projects//locations/ /agents//testCases/`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfig',
    description: 'The configuration for continuous tests.',
  },
)

export type GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema = Type.Object(
  {
    version: Type.Optional(
      Type.String({
        description: 'Required. Format: projects//locations//agents//flows//versions/.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfig',
    description: 'Configuration for the version.',
  },
)

export type GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema = Type.Object(
  {
    allowedCaCerts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Specifies a list of allowed custom CA certificates (in DER format) for HTTPS verification. This overrides the default SSL trust store. If this is empty or unspecified, Dialogflow will use Google\'s default trust store to verify certificates. N.B. Make sure the HTTPS server certificates are signed with "subject alt name". For instance a certificate can be self-signed using the following command, ``` openssl x509 -req -days 200 -in example.com.csr \\ -signkey example.com.key \\ -out example.com.crt \\ -extfile <(printf "\\nsubjectAltName=\'DNS:www.example.com\'") ```',
      }),
    ),
    password: Type.Optional(
      Type.String({ description: 'The password for HTTP Basic authentication.' }),
    ),
    requestHeaders: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The HTTP request headers to send together with webhook requests.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The webhook URI for receiving POST requests. It must use https protocol.',
      }),
    ),
    username: Type.Optional(
      Type.String({ description: 'The user name for HTTP Basic authentication.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1WebhookGenericWebService',
    description: 'Represents configuration for a generic web service.',
  },
)

export type GoogleCloudDialogflowCxV3beta1WebhookGenericWebService = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema = Type.Object(
  {
    genericWebService: Type.Optional(GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema),
    service: Type.Optional(
      Type.String({
        description:
          'Required. The name of [Service Directory](https://cloud.google.com/service-directory) service. Format: `projects//locations//namespaces//services/`. `Location ID` of the service directory must be the same as the location of the agent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfig',
    description:
      'Represents configuration for a [Service Directory](https://cloud.google.com/service-directory) service.',
  },
)

export type GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the webhook is disabled.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the webhook, unique within the agent.',
      }),
    ),
    genericWebService: Type.Optional(GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
      }),
    ),
    serviceDirectory: Type.Optional(
      GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema,
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Webhook',
    description:
      "Webhooks host the developer's business logic. During a session, webhooks allow the developer to use the data extracted by Dialogflow's natural language processing to generate dynamic responses, validate collected data, or trigger actions on the backend.",
  },
)

export type GoogleCloudDialogflowCxV3beta1Webhook = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema = Type.Object(
  {
    webhookOverrides: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1WebhookSchema, {
        description:
          'The list of webhooks to override for the agent environment. The webhook must exist in the agent. You can override fields in `generic_web_service` and `service_directory`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfig',
    description: 'Configuration for webhooks.',
  },
)

export type GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1EnvironmentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the environment. Format: `projects//locations//agents//environments/`.',
      }),
    ),
    testCasesConfig: Type.Optional(GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Update time of this environment.', readOnly: true }),
    ),
    versionConfigs: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema, {
        description:
          'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
      }),
    ),
    webhookConfig: Type.Optional(GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Environment',
    description:
      'Represents an environment for an agent. You can create multiple versions of your agent and publish them to separate environments. When you edit an agent, you are editing the draft agent. At any point, you can save the draft agent as an agent version, which is an immutable snapshot of your agent. When you save the draft agent, it is published to the default environment. When you create agent versions, you can publish them to custom environments. You can create a variety of custom environments for testing, development, production, etc.',
  },
)

export type GoogleCloudDialogflowCxV3beta1Environment = Static<
  typeof GoogleCloudDialogflowCxV3beta1EnvironmentSchema
>

export const GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema = Type.Object(
  {
    deployment: Type.Optional(
      Type.String({
        description:
          'The name of the flow version deployment. Format: `projects//locations//agents// environments//deployments/`.',
      }),
    ),
    environment: Type.Optional(GoogleCloudDialogflowCxV3beta1EnvironmentSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1DeployFlowResponse',
    description: 'The response message for Environments.DeployFlow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1DeployFlowResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1DeployFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1DeploymentResultSchema = Type.Object(
  {
    deploymentTestResults: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Results of test cases running before the deployment. Format: `projects//locations//agents//testCases//results/`.',
      }),
    ),
    experiment: Type.Optional(
      Type.String({
        description:
          'The name of the experiment triggered by this deployment. Format: projects//locations//agents//environments//experiments/.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1DeploymentResult',
    description: 'Result of the deployment.',
  },
)

export type GoogleCloudDialogflowCxV3beta1DeploymentResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1DeploymentResultSchema
>

export const GoogleCloudDialogflowCxV3beta1DeploymentSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'End time of this deployment.' })),
    flowVersion: Type.Optional(
      Type.String({
        description:
          'The name of the flow version for this deployment. Format: projects//locations//agents//flows//versions/.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the deployment. Format: projects//locations//agents//environments//deployments/.',
      }),
    ),
    result: Type.Optional(GoogleCloudDialogflowCxV3beta1DeploymentResultSchema),
    startTime: Type.Optional(Type.String({ description: 'Start time of this deployment.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The current state of the deployment.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Deployment',
    description:
      'Represents a deployment in an environment. A deployment happens when a flow version configured to be active in the environment. You can configure running pre-deployment steps, e.g. running validation test cases, experiment auto-rollout, etc.',
  },
)

export type GoogleCloudDialogflowCxV3beta1Deployment = Static<
  typeof GoogleCloudDialogflowCxV3beta1DeploymentSchema
>

export const GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema = Type.Object(
  {
    audioEncoding: Type.Optional(
      Type.Union(
        [
          Type.Literal('OUTPUT_AUDIO_ENCODING_UNSPECIFIED'),
          Type.Literal('OUTPUT_AUDIO_ENCODING_LINEAR_16'),
          Type.Literal('OUTPUT_AUDIO_ENCODING_MP3'),
          Type.Literal('OUTPUT_AUDIO_ENCODING_MP3_64_KBPS'),
          Type.Literal('OUTPUT_AUDIO_ENCODING_OGG_OPUS'),
          Type.Literal('OUTPUT_AUDIO_ENCODING_MULAW'),
        ],
        { description: 'Required. Audio encoding of the synthesized audio content.' },
      ),
    ),
    sampleRateHertz: Type.Optional(
      Type.Integer({
        description:
          "Optional. The synthesis sample rate (in hertz) for this audio. If not provided, then the synthesizer will use the default sample rate based on the audio encoding. If this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality).",
      }),
    ),
    synthesizeSpeechConfig: Type.Optional(
      GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1OutputAudioConfig',
    description: 'Instructs the speech synthesizer how to generate the output audio content.',
  },
)

export type GoogleCloudDialogflowCxV3beta1OutputAudioConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema
>

export const GoogleTypeLatLngSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    ref: 'GoogleTypeLatLng',
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export type GoogleTypeLatLng = Static<typeof GoogleTypeLatLngSchema>

export const GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema = Type.Object(
  {
    synonyms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A canonical value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1EntityTypeEntity',
    description: 'An **entity entry** for an associated entity type.',
  },
)

export type GoogleCloudDialogflowCxV3beta1EntityTypeEntity = Static<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema
>

export const GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema, {
        description:
          'Required. The collection of entities to override or supplement the custom entity type.',
      }),
    ),
    entityOverrideMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_OVERRIDE_MODE_UNSPECIFIED'),
          Type.Literal('ENTITY_OVERRIDE_MODE_OVERRIDE'),
          Type.Literal('ENTITY_OVERRIDE_MODE_SUPPLEMENT'),
        ],
        {
          description:
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier of the session entity type. Format: `projects//locations//agents//sessions//entityTypes/` or `projects//locations//agents//environments//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1SessionEntityType',
    description:
      'Session entity types are referred to as **User** entity types and are entities that are built for an individual user such as favorites, preferences, playlists, and so on. You can redefine a session entity type at the session level to extend or replace a custom entity type at the user session level (we refer to the entity types defined at the agent level as "custom entity types"). Note: session entity types apply to all queries, regardless of the language. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
  },
)

export type GoogleCloudDialogflowCxV3beta1SessionEntityType = Static<
  typeof GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryParametersSchema = Type.Object(
  {
    analyzeQueryTextSentiment: Type.Optional(
      Type.Boolean({
        description:
          'Configures whether sentiment analysis should be performed. If not provided, sentiment analysis is not performed.',
      }),
    ),
    channel: Type.Optional(
      Type.String({
        description:
          'The channel which this query is for. If specified, only the ResponseMessage associated with the channel will be returned. If no ResponseMessage is associated with the channel, it falls back to the ResponseMessage with unspecified channel. If unspecified, the ResponseMessage with unspecified channel will be returned.',
      }),
    ),
    currentPage: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the page to override the current page in the session. Format: `projects//locations//agents//flows//pages/`. If `current_page` is specified, the previous state of the session will be ignored by Dialogflow, including the previous page and the previous session parameters. In most cases, current_page and parameters should be configured together to direct a session to a specific state.',
      }),
    ),
    disableWebhook: Type.Optional(
      Type.Boolean({ description: 'Whether to disable webhook calls for this request.' }),
    ),
    flowVersions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of flow versions to override for the request. Format: `projects//locations//agents//flows//versions/`. If version 1 of flow X is included in this list, the traffic of flow X will go through version 1 regardless of the version configuration in the environment. Each flow can have at most one version specified in this list.',
      }),
    ),
    geoLocation: Type.Optional(GoogleTypeLatLngSchema),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "Additional parameters to be put into session parameters. To remove a parameter from the session, clients should explicitly set the parameter value to null. You can reference the session parameters in the agent with the following format: $session.params.parameter-id. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      }),
    ),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'This field can be used to pass custom data into the webhook associated with the agent. Arbitrary JSON objects are supported. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: ``` { "telephony": { "caller_id": "+18558363987" } } ```',
      }),
    ),
    sessionEntityTypes: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema, {
        description:
          'Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session of this query.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'The time zone of this conversational query from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris. If not provided, the time zone specified in the agent is used.',
      }),
    ),
    webhookHeaders: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field can be used to pass HTTP headers for a webhook call. These headers will be sent to webhook along with the headers that have been configured through Dialogflow web console. The headers defined within this field will overwrite the headers configured through Dialogflow console if there is a conflict. Header names are case-insensitive. Google\'s specified headers are not allowed. Including: "Host", "Content-Length", "Connection", "From", "User-Agent", "Accept-Encoding", "If-Modified-Since", "If-None-Match", "X-Forwarded-For", etc.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1QueryParameters',
    description: 'Represents the parameters of a conversational query.',
  },
)

export type GoogleCloudDialogflowCxV3beta1QueryParameters = Static<
  typeof GoogleCloudDialogflowCxV3beta1QueryParametersSchema
>

export const GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema = Type.Object(
  {
    outputAudioConfig: Type.Optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
    queryInput: Type.Optional(GoogleCloudDialogflowCxV3beta1QueryInputSchema),
    queryParams: Type.Optional(GoogleCloudDialogflowCxV3beta1QueryParametersSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1DetectIntentRequest',
    description: "The request to detect user's intent.",
  },
)

export type GoogleCloudDialogflowCxV3beta1DetectIntentRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'The confidence of this match. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation.',
      }),
    ),
    event: Type.Optional(
      Type.String({
        description:
          'The event that matched the query. Filled for `EVENT`, `NO_MATCH` and `NO_INPUT` match types.',
      }),
    ),
    intent: Type.Optional(GoogleCloudDialogflowCxV3beta1IntentSchema),
    matchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MATCH_TYPE_UNSPECIFIED'),
          Type.Literal('INTENT'),
          Type.Literal('DIRECT_INTENT'),
          Type.Literal('PARAMETER_FILLING'),
          Type.Literal('NO_MATCH'),
          Type.Literal('NO_INPUT'),
          Type.Literal('EVENT'),
        ],
        { description: 'Type of this Match.' },
      ),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "The collection of parameters extracted from the query. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      }),
    ),
    resolvedInput: Type.Optional(
      Type.String({
        description:
          'Final text input which was matched during MatchIntent. This value can be different from original input sent in request because of spelling correction or other processing.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Match',
    description: 'Represents one match result of MatchIntent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1Match = Static<
  typeof GoogleCloudDialogflowCxV3beta1MatchSchema
>

export const GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema = Type.Object(
  {
    magnitude: Type.Optional(
      Type.Number({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1SentimentAnalysisResult',
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral.",
  },
)

export type GoogleCloudDialogflowCxV3beta1SentimentAnalysisResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3beta1QueryResultSchema = Type.Object(
  {
    currentPage: Type.Optional(GoogleCloudDialogflowCxV3beta1PageSchema),
    diagnosticInfo: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The free-form diagnostic info. For example, this field could contain webhook call latency. The fields of this data can change without notice, so you should not write code that depends on its structure. One of the fields is called "Alternative Matched Intents", which may aid with debugging. The following describes these intent results: - The list is empty if no intent was matched to end-user input. - Only intents that are referenced in the currently active flow are included. - The matched intent is included. - Other intents that could have matched end-user input, but did not match because they are referenced by intent routes that are out of [scope](https://cloud.google.com/dialogflow/cx/docs/concept/handler#scope), are included. - Other intents referenced by intent routes in scope that matched end-user input, but had a lower confidence score.',
      }),
    ),
    dtmf: Type.Optional(GoogleCloudDialogflowCxV3beta1DtmfInputSchema),
    intent: Type.Optional(GoogleCloudDialogflowCxV3beta1IntentSchema),
    intentDetectionConfidence: Type.Optional(
      Type.Number({
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. This field is deprecated, please use QueryResult.match instead.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes.',
      }),
    ),
    match: Type.Optional(GoogleCloudDialogflowCxV3beta1MatchSchema),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "The collected session parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: * MapKey type: string * MapKey value: parameter name * MapValue type: If parameter's entity type is a composite entity then use map, otherwise, depending on the parameter value type, it could be one of string, number, boolean, null, list or map. * MapValue value: If parameter's entity type is a composite entity then use map from composite entity property names to property values, otherwise, use parameter value.",
      }),
    ),
    responseMessages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema, {
        description:
          'The list of rich messages returned to the client. Responses vary from simple text messages to more sophisticated, structured payloads used to drive complex logic.',
      }),
    ),
    sentimentAnalysisResult: Type.Optional(
      GoogleCloudDialogflowCxV3beta1SentimentAnalysisResultSchema,
    ),
    text: Type.Optional(
      Type.String({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      }),
    ),
    transcript: Type.Optional(
      Type.String({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      }),
    ),
    triggerEvent: Type.Optional(
      Type.String({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      }),
    ),
    triggerIntent: Type.Optional(
      Type.String({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    webhookPayloads: Type.Optional(
      Type.Array(
        Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
        {
          description:
            "The list of webhook payload in WebhookResponse.payload, in the order of call sequence. If some webhook call fails or doesn't return any payload, an empty `Struct` would be used instead.",
        },
      ),
    ),
    webhookStatuses: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'The list of webhook call status in the order of call sequence.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1QueryResult',
    description: 'Represents the result of a conversational query.',
  },
)

export type GoogleCloudDialogflowCxV3beta1QueryResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1QueryResultSchema
>

export const GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema = Type.Object(
  {
    allowCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the partial response can be cancelled when a later response arrives. e.g. if the agent specified some music as partial response, it can be cancelled.',
      }),
    ),
    outputAudio: Type.Optional(
      Type.String({
        description:
          'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
      }),
    ),
    outputAudioConfig: Type.Optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
    queryResult: Type.Optional(GoogleCloudDialogflowCxV3beta1QueryResultSchema),
    responseId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
      }),
    ),
    responseType: Type.Optional(
      Type.Union(
        [Type.Literal('RESPONSE_TYPE_UNSPECIFIED'), Type.Literal('PARTIAL'), Type.Literal('FINAL')],
        { description: 'Response type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1DetectIntentResponse',
    description: 'The message returned from the DetectIntent method.',
  },
)

export type GoogleCloudDialogflowCxV3beta1DetectIntentResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'Required. The word or phrase to be excluded.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhrase',
    description: 'An excluded entity phrase that should not be matched.',
  },
)

export type GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhrase = Static<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema
>

export const GoogleCloudDialogflowCxV3beta1EntityTypeSchema = Type.Object(
  {
    autoExpansionMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTO_EXPANSION_MODE_UNSPECIFIED'),
          Type.Literal('AUTO_EXPANSION_MODE_DEFAULT'),
        ],
        { description: 'Indicates whether the entity type can be automatically expanded.' },
      ),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human-readable name of the entity type, unique within the agent.',
      }),
    ),
    enableFuzzyExtraction: Type.Optional(
      Type.Boolean({ description: 'Enables fuzzy entity extraction during classification.' }),
    ),
    entities: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema, {
        description: 'The collection of entity entries associated with the entity type.',
      }),
    ),
    excludedPhrases: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EntityTypeExcludedPhraseSchema, {
        description:
          "Collection of exceptional words and phrases that shouldn't be matched. For example, if you have a size entity type with entry `giant`(an adjective), you might consider adding `giants`(a noun) as an exclusion. If the kind of entity type is `KIND_MAP`, then the phrases specified by entities and excluded phrases should be mutually exclusive.",
      }),
    ),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('KIND_UNSPECIFIED'),
          Type.Literal('KIND_MAP'),
          Type.Literal('KIND_LIST'),
          Type.Literal('KIND_REGEXP'),
        ],
        { description: 'Required. Indicates the kind of entity type.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType. Format: `projects//locations//agents//entityTypes/`.',
      }),
    ),
    redact: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether parameters of the entity type should be redacted in log. If redaction is enabled, page parameters and intent parameters referring to the entity type will be replaced by parameter name during logging.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1EntityType',
    description:
      'Entities are extracted from user input and represent parameters that are meaningful to your application. For example, a date range, a proper name such as a geographic location or landmark, and so on. Entities represent actionable data for your application. When you define an entity, you can also include synonyms that all map to that entity. For example, "soft drink", "soda", "pop", and so on. There are three types of entities: * **System** - entities that are defined by the Dialogflow API for common data types such as date, time, currency, and so on. A system entity is represented by the `EntityType` type. * **Custom** - entities that are defined by you that represent actionable data that is meaningful to your application. For example, you could define a `pizza.sauce` entity for red or white pizza sauce, a `pizza.cheese` entity for the different types of cheese on a pizza, a `pizza.topping` entity for different toppings, and so on. A custom entity is represented by the `EntityType` type. * **User** - entities that are built for an individual user such as favorites, preferences, playlists, and so on. A user entity is represented by the SessionEntityType type. For more information about entity types, see the [Dialogflow documentation](https://cloud.google.com/dialogflow/docs/entities-overview).',
  },
)

export type GoogleCloudDialogflowCxV3beta1EntityType = Static<
  typeof GoogleCloudDialogflowCxV3beta1EntityTypeSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema = Type.Object(
  {
    isControlGroup: Type.Optional(
      Type.Boolean({ description: 'Whether the variant is for the control group.' }),
    ),
    trafficAllocation: Type.Optional(
      Type.Number({
        description:
          'Percentage of the traffic which should be routed to this version of flow. Traffic allocation for a single flow must sum up to 1.0.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The name of the flow version. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1VersionVariantsVariant',
    description: 'A single flow version with specified traffic allocation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1VersionVariantsVariant = Static<
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionVariantsSchema = Type.Object(
  {
    variants: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema, {
        description: 'A list of flow version variants.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1VersionVariants',
    description: 'A list of flow version variants.',
  },
)

export type GoogleCloudDialogflowCxV3beta1VersionVariants = Static<
  typeof GoogleCloudDialogflowCxV3beta1VersionVariantsSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema = Type.Object(
  {
    condition: Type.Optional(
      Type.String({
        description:
          'The condition defines which subset of sessions are selected for this experiment. If not specified, all sessions are eligible. E.g. "query_input.language_code=en" See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      }),
    ),
    versionVariants: Type.Optional(GoogleCloudDialogflowCxV3beta1VersionVariantsSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExperimentDefinition',
    description: 'Definition of the experiment.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExperimentDefinition = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema = Type.Object(
  {
    confidenceLevel: Type.Optional(
      Type.Number({
        description:
          'The confidence level used to construct the interval, i.e. there is X% chance that the true value is within this interval.',
      }),
    ),
    lowerBound: Type.Optional(Type.Number({ description: 'Lower bound of the interval.' })),
    ratio: Type.Optional(
      Type.Number({
        description:
          "The percent change between an experiment metric's value and the value for its control.",
      }),
    ),
    upperBound: Type.Optional(Type.Number({ description: 'Upper bound of the interval.' })),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceInterval',
    description:
      'A confidence interval is a range of possible values for the experiment objective you are trying to measure.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceInterval = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema = Type.Object(
  {
    confidenceInterval: Type.Optional(
      GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema,
    ),
    count: Type.Optional(Type.Number({ description: 'Count value of a metric.' })),
    countType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COUNT_TYPE_UNSPECIFIED'),
          Type.Literal('TOTAL_NO_MATCH_COUNT'),
          Type.Literal('TOTAL_TURN_COUNT'),
          Type.Literal('AVERAGE_TURN_COUNT'),
        ],
        {
          description:
            'Count-based metric type. Only one of type or count_type is specified in each Metric.',
        },
      ),
    ),
    ratio: Type.Optional(Type.Number({ description: 'Ratio value of a metric.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_UNSPECIFIED'),
          Type.Literal('CONTAINED_SESSION_NO_CALLBACK_RATE'),
          Type.Literal('LIVE_AGENT_HANDOFF_RATE'),
          Type.Literal('CALLBACK_SESSION_RATE'),
          Type.Literal('ABANDONED_SESSION_RATE'),
          Type.Literal('SESSION_END_RATE'),
        ],
        {
          description:
            'Ratio-based metric type. Only one of type or count_type is specified in each Metric.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExperimentResultMetric',
    description: 'Metric and corresponding confidence intervals.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResultMetric = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema = Type.Object(
  {
    metrics: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema, {
        description: 'The metrics and corresponding confidence intervals in the inference result.',
      }),
    ),
    sessionCount: Type.Optional(
      Type.Integer({ description: 'Number of sessions that were allocated to this version.' }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The name of the flow Version. Format: `projects//locations//agents//flows//versions/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetrics',
    description: 'Version variant and associated metrics.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetrics = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentResultSchema = Type.Object(
  {
    lastUpdateTime: Type.Optional(
      Type.String({
        description:
          "The last time the experiment's stats data was updated. Will have default value if stats have never been computed for this experiment.",
      }),
    ),
    versionMetrics: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema, {
        description: 'Version variants and metrics.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExperimentResult',
    description:
      'The inference result which includes an objective metric to optimize and the confidence interval.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExperimentResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentResultSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The name of the rollout step;' })),
    minDuration: Type.Optional(
      Type.String({
        description:
          'The minimum time that this step should last. Should be longer than 1 hour. If not set, the default minimum duration for each step will be 1 hour.',
      }),
    ),
    trafficPercent: Type.Optional(
      Type.Integer({
        description:
          'The percentage of traffic allocated to the flow version of this rollout step. (0%, 100%].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStep',
    description: 'A single rollout step with specified traffic allocation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStep = Static<
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutConfigSchema = Type.Object(
  {
    failureCondition: Type.Optional(
      Type.String({
        description:
          'The conditions that are used to evaluate the failure of a rollout step. If not specified, no rollout steps will fail. E.g. "containment_rate < 10% OR average_turn_count < 3". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      }),
    ),
    rolloutCondition: Type.Optional(
      Type.String({
        description:
          'The conditions that are used to evaluate the success of a rollout step. If not specified, all rollout steps will proceed to the next one unless failure conditions are met. E.g. "containment_rate > 60% AND callback_rate < 20%". See the [conditions reference](https://cloud.google.com/dialogflow/cx/docs/reference/condition).',
      }),
    ),
    rolloutSteps: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema, {
        description:
          'Steps to roll out a flow version. Steps should be sorted by percentage in ascending order.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RolloutConfig',
    description: 'The configuration for auto rollout.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RolloutConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1RolloutConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1RolloutStateSchema = Type.Object(
  {
    startTime: Type.Optional(Type.String({ description: 'Start time of the current step.' })),
    step: Type.Optional(
      Type.String({ description: 'Display name of the current auto rollout step.' }),
    ),
    stepIndex: Type.Optional(
      Type.Integer({ description: 'Index of the current step in the auto rollout steps list.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RolloutState',
    description: 'State of the auto-rollout process.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RolloutState = Static<
  typeof GoogleCloudDialogflowCxV3beta1RolloutStateSchema
>

export const GoogleCloudDialogflowCxV3beta1VariantsHistorySchema = Type.Object(
  {
    updateTime: Type.Optional(Type.String({ description: 'Update time of the variants.' })),
    versionVariants: Type.Optional(GoogleCloudDialogflowCxV3beta1VersionVariantsSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1VariantsHistory',
    description: 'The history of variants update.',
  },
)

export type GoogleCloudDialogflowCxV3beta1VariantsHistory = Static<
  typeof GoogleCloudDialogflowCxV3beta1VariantsHistorySchema
>

export const GoogleCloudDialogflowCxV3beta1ExperimentSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Creation time of this experiment.' })),
    definition: Type.Optional(GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema),
    description: Type.Optional(
      Type.String({ description: 'The human-readable description of the experiment.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human-readable name of the experiment (unique in an environment). Limit of 64 characters.',
      }),
    ),
    endTime: Type.Optional(Type.String({ description: 'End time of this experiment.' })),
    experimentLength: Type.Optional(
      Type.String({
        description:
          'Maximum number of days to run the experiment. If auto-rollout is not enabled, default value and maximum will be 30 days. If auto-rollout is enabled, default value and maximum will be 6 days.',
      }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({ description: 'Last update time of this experiment.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the experiment. Format: projects//locations//agents//environments//experiments/..',
      }),
    ),
    result: Type.Optional(GoogleCloudDialogflowCxV3beta1ExperimentResultSchema),
    rolloutConfig: Type.Optional(GoogleCloudDialogflowCxV3beta1RolloutConfigSchema),
    rolloutFailureReason: Type.Optional(
      Type.String({
        description:
          'The reason why rollout has failed. Should only be set when state is ROLLOUT_FAILED.',
      }),
    ),
    rolloutState: Type.Optional(GoogleCloudDialogflowCxV3beta1RolloutStateSchema),
    startTime: Type.Optional(Type.String({ description: 'Start time of this experiment.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('DRAFT'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('ROLLOUT_FAILED'),
        ],
        {
          description:
            'The current state of the experiment. Transition triggered by Experiments.StartExperiment: DRAFT->RUNNING. Transition triggered by Experiments.CancelExperiment: DRAFT->DONE or RUNNING->DONE.',
        },
      ),
    ),
    variantsHistory: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1VariantsHistorySchema, {
        description: 'The history of updates to the experiment variants.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1Experiment',
    description: 'Represents an experiment in an environment.',
  },
)

export type GoogleCloudDialogflowCxV3beta1Experiment = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExperimentSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema = Type.Object(
  {
    agentUri: Type.Optional(
      Type.String({
        description:
          "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the agent to. The format of this URI must be `gs:///`. If left unspecified, the serialized agent is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
    dataFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_FORMAT_UNSPECIFIED'),
          Type.Literal('BLOB'),
          Type.Literal('JSON_PACKAGE'),
        ],
        {
          description:
            'Optional. The data format of the exported agent. If not specified, `BLOB` is assumed.',
        },
      ),
    ),
    environment: Type.Optional(
      Type.String({
        description:
          'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExportAgentRequest',
    description: 'The request message for Agents.ExportAgent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExportAgentRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema = Type.Object(
  {
    agentContent: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for agent.' }),
    ),
    agentUri: Type.Optional(
      Type.String({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in ExportAgentRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExportAgentResponse',
    description: 'The response message for Agents.ExportAgent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExportAgentResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExportAgentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema = Type.Object(
  {
    flowUri: Type.Optional(
      Type.String({
        description:
          "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the flow to. The format of this URI must be `gs:///`. If left unspecified, the serialized flow is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
    includeReferencedFlows: Type.Optional(
      Type.Boolean({
        description: 'Optional. Whether to export flows referenced by the specified flow.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExportFlowRequest',
    description: 'The request message for Flows.ExportFlow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExportFlowRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema = Type.Object(
  {
    flowContent: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for flow.' }),
    ),
    flowUri: Type.Optional(
      Type.String({
        description:
          'The URI to a file containing the exported flow. This field is populated only if `flow_uri` is specified in ExportFlowRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExportFlowResponse',
    description: 'The response message for Flows.ExportFlow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExportFlowResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadata',
    description:
      'Metadata returned for the TestCases.ExportTestCases long running operation. This message currently has no fields.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema = Type.Object(
  {
    dataFormat: Type.Optional(
      Type.Union(
        [Type.Literal('DATA_FORMAT_UNSPECIFIED'), Type.Literal('BLOB'), Type.Literal('JSON')],
        {
          description:
            'The data format of the exported test cases. If not specified, `BLOB` is assumed.',
        },
      ),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'The filter expression used to filter exported test cases, see [API Filtering](https://aip.dev/160). The expression is case insensitive and supports the following syntax: name = [OR name = ] ... For example: * "name = t1 OR name = t2" matches the test case with the exact resource name "t1" or "t2".',
      }),
    ),
    gcsUri: Type.Optional(
      Type.String({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the test cases to. The format of this URI must be `gs:///`. If unspecified, the serialized test cases is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest',
    description: 'The request message for TestCases.ExportTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for test cases.' }),
    ),
    gcsUri: Type.Optional(
      Type.String({
        description:
          'The URI to a file containing the exported test cases. This field is populated only if `gcs_uri` is specified in ExportTestCasesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ExportTestCasesResponse',
    description: 'The response message for TestCases.ExportTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ExportTestCasesResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ExportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema = Type.Object(
  {
    persistParameterChanges: Type.Optional(
      Type.Boolean({ description: 'Persist session parameter changes from `query_params`.' }),
    ),
    queryInput: Type.Optional(GoogleCloudDialogflowCxV3beta1QueryInputSchema),
    queryParams: Type.Optional(GoogleCloudDialogflowCxV3beta1QueryParametersSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1MatchIntentRequest',
    description: 'Request of MatchIntent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1MatchIntentRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema = Type.Object(
  {
    match: Type.Optional(GoogleCloudDialogflowCxV3beta1MatchSchema),
    matchIntentRequest: Type.Optional(GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema),
    outputAudioConfig: Type.Optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1FulfillIntentRequest',
    description: 'Request of FulfillIntent',
  },
)

export type GoogleCloudDialogflowCxV3beta1FulfillIntentRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema = Type.Object(
  {
    outputAudio: Type.Optional(
      Type.String({
        description:
          'The audio data bytes encoded as specified in the request. Note: The output audio is generated based on the values of default platform text responses found in the `query_result.response_messages` field. If multiple default text responses exist, they will be concatenated when generating audio. If no default platform text responses exist, the generated audio content will be empty. In some scenarios, multiple output audio fields may be present in the response structure. In these cases, only the top-most-level audio output has content.',
      }),
    ),
    outputAudioConfig: Type.Optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
    queryResult: Type.Optional(GoogleCloudDialogflowCxV3beta1QueryResultSchema),
    responseId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique identifier of the response. It can be used to locate a response in the training example set or for reporting issues.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1FulfillIntentResponse',
    description: 'Response of FulfillIntent',
  },
)

export type GoogleCloudDialogflowCxV3beta1FulfillIntentResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadata',
    description: 'Metadata for ImportDocuments operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ImportDocumentsResponse',
    description: 'Response message for Documents.ImportDocuments.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ImportDocumentsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema = Type.Object(
  {
    flowContent: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for flow.' }),
    ),
    flowUri: Type.Optional(
      Type.String({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import flow from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
    importOption: Type.Optional(
      Type.Union(
        [Type.Literal('IMPORT_OPTION_UNSPECIFIED'), Type.Literal('KEEP'), Type.Literal('FALLBACK')],
        { description: 'Flow import mode. If not specified, `KEEP` is assumed.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ImportFlowRequest',
    description: 'The request message for Flows.ImportFlow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ImportFlowRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema = Type.Object(
  {
    flow: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the new flow. Format: `projects//locations//agents//flows/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ImportFlowResponse',
    description: 'The response message for Flows.ImportFlow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ImportFlowResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ImportFlowResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1TestConfigSchema = Type.Object(
  {
    flow: Type.Optional(
      Type.String({
        description:
          'Flow name to start the test case with. Format: `projects//locations//agents//flows/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      }),
    ),
    page: Type.Optional(
      Type.String({
        description:
          'The page to start the test case with. Format: `projects//locations//agents//flows//pages/`. Only one of `flow` and `page` should be set to indicate the starting point of the test case. If both are set, `page` takes precedence over `flow`. If neither is set, the test case will start with start page on the default start flow.',
      }),
    ),
    trackingParameters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Session parameters to be compared when calculating differences.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TestConfig',
    description: 'Represents configurations for a test case.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TestConfig = Static<
  typeof GoogleCloudDialogflowCxV3beta1TestConfigSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({ description: 'Output only. When the test was created.', readOnly: true }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
      }),
    ),
    lastTestResult: Type.Optional(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description: 'Additional freeform notes about the test case. Limit of 400 characters.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
      }),
    ),
    testCaseConversationTurns: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema, {
        description:
          'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
      }),
    ),
    testConfig: Type.Optional(GoogleCloudDialogflowCxV3beta1TestConfigSchema),
  },
  { ref: 'GoogleCloudDialogflowCxV3beta1TestCase', description: 'Represents a test case.' },
)

export type GoogleCloudDialogflowCxV3beta1TestCase = Static<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseSchema
>

export const GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema = Type.Object(
  {
    status: Type.Optional(GoogleRpcStatusSchema),
    testCase: Type.Optional(GoogleCloudDialogflowCxV3beta1TestCaseSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TestCaseError',
    description: 'Error info for importing a test.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TestCaseError = Static<
  typeof GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TestCaseErrorSchema, {
        description: 'Errors for failed test cases.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadata',
    description: 'Metadata returned for the TestCases.ImportTestCases long running operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for test cases.' }),
    ),
    gcsUri: Type.Optional(
      Type.String({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import test cases from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest',
    description: 'The request message for TestCases.ImportTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the new test cases. Format: `projects//locations//agents//testCases/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ImportTestCasesResponse',
    description: 'The response message for TestCases.ImportTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ImportTestCasesResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ImportTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema = Type.Object(
  {
    agents: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1AgentSchema, {
        description:
          'The list of agents. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListAgentsResponse',
    description: 'The response message for Agents.ListAgents.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListAgentsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema = Type.Object(
  {
    changelogs: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ChangelogSchema, {
        description:
          'The list of changelogs. There will be a maximum number of items returned based on the page_size field in the request. The changelogs will be ordered by timestamp.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListChangelogsResponse',
    description: 'The response message for Changelogs.ListChangelogs.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListChangelogsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema = Type.Object(
  {
    continuousTestResults: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema, {
        description: 'The list of continuous test results.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse',
    description: 'The response message for Environments.ListTestCaseResults.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1DeploymentSchema, {
        description:
          "The list of deployments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse',
    description: 'The response message for Deployments.ListDeployments.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema = Type.Object(
  {
    entityTypes: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EntityTypeSchema, {
        description:
          'The list of entity types. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListEntityTypesResponse',
    description: 'The response message for EntityTypes.ListEntityTypes.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListEntityTypesResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListEntityTypesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema, {
        description:
          "The list of environments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse',
    description: 'The response message for Environments.ListEnvironments.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema = Type.Object(
  {
    experiments: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ExperimentSchema, {
        description:
          "The list of experiments. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListExperimentsResponse',
    description: 'The response message for Experiments.ListExperiments.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListExperimentsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema = Type.Object(
  {
    flows: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1FlowSchema, {
        description:
          'The list of flows. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListFlowsResponse',
    description: 'The response message for Flows.ListFlows.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListFlowsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema = Type.Object(
  {
    intents: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1IntentSchema, {
        description:
          'The list of intents. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListIntentsResponse',
    description: 'The response message for Intents.ListIntents.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListIntentsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    pages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1PageSchema, {
        description:
          'The list of pages. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListPagesResponse',
    description: 'The response message for Pages.ListPages.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListPagesResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema = Type.Object(
  {
    audioExportPattern: Type.Optional(
      Type.String({ description: 'Filename pattern for exported audio.' }),
    ),
    audioFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIO_FORMAT_UNSPECIFIED'),
          Type.Literal('MULAW'),
          Type.Literal('MP3'),
          Type.Literal('OGG'),
        ],
        {
          description:
            'File format for exported audio file. Currently only in telephony recordings.',
        },
      ),
    ),
    enableAudioRedaction: Type.Optional(
      Type.Boolean({ description: 'Enable audio redaction if it is true.' }),
    ),
    gcsBucket: Type.Optional(
      Type.String({
        description:
          'Cloud Storage bucket to export audio record to. Setting this field would grant the Storage Object Creator role to the Dialogflow Service Agent. API caller that tries to modify this field should have the permission of storage.buckets.setIamPolicy.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettings',
    description: 'Settings for exporting audio.',
  },
)

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettings = Static<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema =
  Type.Object(
    {
      enableInsightsExport: Type.Optional(
        Type.Boolean({
          description:
            'If enabled, we will automatically exports conversations to Insights and Insights runs its analyzers.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettings',
      description:
        'Settings for exporting conversations to [Insights](https://cloud.google.com/contact-center/insights/docs).',
    },
  )

export type GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettings = Static<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema = Type.Object(
  {
    audioExportSettings: Type.Optional(
      GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema,
    ),
    deidentifyTemplate: Type.Optional(
      Type.String({
        description:
          "[DLP](https://cloud.google.com/dlp/docs) deidentify template name. Use this template to define de-identification configuration for the content. The `DLP De-identify Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, Dialogflow replaces sensitive info with `[redacted]` text. The template name will have one of the following formats: `projects//locations//deidentifyTemplates/` OR `organizations//locations//deidentifyTemplates/` Note: `deidentify_template` must be located in the same region as the `SecuritySettings`.",
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human-readable name of the security settings, unique within the location.',
      }),
    ),
    insightsExportSettings: Type.Optional(
      GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema,
    ),
    inspectTemplate: Type.Optional(
      Type.String({
        description:
          "[DLP](https://cloud.google.com/dlp/docs) inspect template name. Use this template to define inspect base settings. The `DLP Inspect Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, we use the default DLP inspect config. The template name will have one of the following formats: `projects//locations//inspectTemplates/` OR `organizations//locations//inspectTemplates/` Note: `inspect_template` must be located in the same region as the `SecuritySettings`.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the settings. Required for the SecuritySettingsService.UpdateSecuritySettings method. SecuritySettingsService.CreateSecuritySettings populates the name automatically. Format: `projects//locations//securitySettings/`.',
      }),
    ),
    purgeDataTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PURGE_DATA_TYPE_UNSPECIFIED'),
          Type.Literal('DIALOGFLOW_HISTORY'),
        ]),
        { description: 'List of types of data to remove when retention settings triggers purge.' },
      ),
    ),
    redactionScope: Type.Optional(
      Type.Union(
        [Type.Literal('REDACTION_SCOPE_UNSPECIFIED'), Type.Literal('REDACT_DISK_STORAGE')],
        {
          description:
            'Defines the data for which Dialogflow applies redaction. Dialogflow does not redact data that it does not have access to – for example, Cloud logging.',
        },
      ),
    ),
    redactionStrategy: Type.Optional(
      Type.Union(
        [Type.Literal('REDACTION_STRATEGY_UNSPECIFIED'), Type.Literal('REDACT_WITH_SERVICE')],
        { description: 'Strategy that defines how we do redaction.' },
      ),
    ),
    retentionWindowDays: Type.Optional(
      Type.Integer({
        description:
          "Retains data in interaction logging for the specified number of days. This does not apply to Cloud logging, which is owned by the user - not Dialogflow. User must set a value lower than Dialogflow's default 365d TTL (30 days for Agent Assist traffic), higher value will be ignored and use default. Setting a value higher than that has no effect. A missing value or setting to 0 also means we use default TTL.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1SecuritySettings',
    description:
      'Represents the settings related to security issues, such as data redaction and data retention. It may take hours for updates on the settings to propagate to all the related components and take effect.',
  },
)

export type GoogleCloudDialogflowCxV3beta1SecuritySettings = Static<
  typeof GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema
>

export const GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    securitySettings: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema, {
        description: 'The list of security settings.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse',
    description: 'The response message for SecuritySettings.ListSecuritySettings.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    sessionEntityTypes: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema, {
        description:
          'The list of session entity types. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse',
    description: 'The response message for SessionEntityTypes.ListSessionEntityTypes.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    testCaseResults: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema, {
        description: 'The list of test case results.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse',
    description: 'The response message for TestCases.ListTestCaseResults.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    testCases: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TestCaseSchema, {
        description:
          'The list of test cases. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListTestCasesResponse',
    description: 'The response message for TestCases.ListTestCases.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListTestCasesResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    transitionRouteGroups: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema, {
        description:
          "The list of transition route groups. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse',
    description: 'The response message for TransitionRouteGroups.ListTransitionRouteGroups.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1VersionSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Create time of the version.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the version. The maximum length is 500 characters. If exceeded, the request is rejected.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The human-readable name of the version. Limit of 64 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Format: projects//locations//agents//flows//versions/. Version ID is a self-increasing number generated by Dialogflow upon version creation.',
      }),
    ),
    nluSettings: Type.Optional(GoogleCloudDialogflowCxV3beta1NluSettingsSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'Output only. The state of this version. This field is read-only and cannot be set by create and update methods.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'GoogleCloudDialogflowCxV3beta1Version', description: 'Represents a version of a flow.' },
)

export type GoogleCloudDialogflowCxV3beta1Version = Static<
  typeof GoogleCloudDialogflowCxV3beta1VersionSchema
>

export const GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    versions: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1VersionSchema, {
        description:
          "A list of versions. There will be a maximum number of items returned based on the page_size field in the request. The list may in some cases be empty or contain fewer entries than page_size even if this isn't the last page.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListVersionsResponse',
    description: 'The response message for Versions.ListVersions.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListVersionsResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    webhooks: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1WebhookSchema, {
        description:
          'The list of webhooks. There will be a maximum number of items returned based on the page_size field in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ListWebhooksResponse',
    description: 'The response message for Webhooks.ListWebhooks.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ListWebhooksResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema = Type.Object(
  {
    allowOverrideAgentResources: Type.Optional(
      Type.Boolean({
        description:
          "This field is used to prevent accidental overwrite of other agent resources, which can potentially impact other flow's behavior. If `allow_override_agent_resources` is false, conflicted agent-level resources will not be overridden (i.e. intents, entities, webhooks).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1LoadVersionRequest',
    description: 'The request message for Versions.LoadVersion.',
  },
)

export type GoogleCloudDialogflowCxV3beta1LoadVersionRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1LoadVersionRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1EnvironmentSchema, {
        description:
          'Represents a list of snapshots for an environment. Time of the snapshots is stored in `update_time`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponse',
    description: 'The response message for Environments.LookupEnvironmentHistory.',
  },
)

export type GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema = Type.Object(
  {
    currentPage: Type.Optional(GoogleCloudDialogflowCxV3beta1PageSchema),
    matches: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1MatchSchema, {
        description:
          'Match results, if more than one, ordered descendingly by the confidence we have that the particular intent matches the query.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      }),
    ),
    transcript: Type.Optional(
      Type.String({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      }),
    ),
    triggerEvent: Type.Optional(
      Type.String({
        description:
          'If an event was provided as input, this field will contain a copy of the event name.',
      }),
    ),
    triggerIntent: Type.Optional(
      Type.String({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1MatchIntentResponse',
    description: 'Response of MatchIntent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1MatchIntentResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Always present for WebhookRequest. Required for WebhookResponse. The human-readable name of the parameter, unique within the form. This field cannot be modified by the webhook.',
      }),
    ),
    justCollected: Type.Optional(
      Type.Boolean({
        description:
          'Optional for WebhookRequest. Ignored for WebhookResponse. Indicates if the parameter value was just collected on the last conversation turn.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'Optional for both WebhookRequest and WebhookResponse. Indicates whether the parameter is required. Optional parameters will not trigger prompts; however, they are filled if the user specifies them. Required parameters must be filled before form filling concludes.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARAMETER_STATE_UNSPECIFIED'),
          Type.Literal('EMPTY'),
          Type.Literal('INVALID'),
          Type.Literal('FILLED'),
        ],
        {
          description:
            'Always present for WebhookRequest. Required for WebhookResponse. The state of the parameter. This field can be set to INVALID by the webhook to invalidate the parameter; other values set by the webhook will be ignored.',
        },
      ),
    ),
    value: Type.Optional(
      Type.Any({
        description:
          'Optional for both WebhookRequest and WebhookResponse. The value of the parameter. This field can be set by the webhook to change the parameter value.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfo',
    description: 'Represents parameter information.',
  },
)

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfo = Static<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema = Type.Object(
  {
    parameterInfo: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1PageInfoFormInfoParameterInfoSchema, {
        description:
          'Optional for both WebhookRequest and WebhookResponse. The parameters contained in the form. Note that the webhook cannot add or remove any form parameter.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1PageInfoFormInfo',
    description: 'Represents form information.',
  },
)

export type GoogleCloudDialogflowCxV3beta1PageInfoFormInfo = Static<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1PageInfoSchema = Type.Object(
  {
    currentPage: Type.Optional(
      Type.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the current page. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The display name of the current page.',
      }),
    ),
    formInfo: Type.Optional(GoogleCloudDialogflowCxV3beta1PageInfoFormInfoSchema),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1PageInfo',
    description: 'Represents page information communicated to and from the webhook.',
  },
)

export type GoogleCloudDialogflowCxV3beta1PageInfo = Static<
  typeof GoogleCloudDialogflowCxV3beta1PageInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadata',
    description: 'Metadata for ReloadDocument operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema = Type.Object(
  {
    agentContent: Type.Optional(
      Type.String({ description: 'Uncompressed raw byte content for agent.' }),
    ),
    agentUri: Type.Optional(
      Type.String({
        description:
          "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to restore agent from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
      }),
    ),
    restoreOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESTORE_OPTION_UNSPECIFIED'),
          Type.Literal('KEEP'),
          Type.Literal('FALLBACK'),
        ],
        { description: 'Agent restore mode. If not specified, `KEEP` is assumed.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RestoreAgentRequest',
    description: 'The request message for Agents.RestoreAgent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RestoreAgentRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1RestoreAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1TestErrorSchema, {
        description: 'The test errors.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadata',
    description: 'Metadata returned for the Environments.RunContinuousTest long running operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RunContinuousTestRequest',
    description: 'The request message for Environments.RunContinuousTest.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema = Type.Object(
  { continuousTestResult: Type.Optional(GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema) },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RunContinuousTestResponse',
    description: 'The response message for Environments.RunContinuousTest.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RunContinuousTestResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1RunContinuousTestResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RunTestCaseMetadata',
    description:
      'Metadata returned for the TestCases.RunTestCase long running operation. This message currently has no fields.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RunTestCaseMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.String({
        description:
          'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RunTestCaseRequest',
    description: 'The request message for TestCases.RunTestCase.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RunTestCaseRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema = Type.Object(
  { result: Type.Optional(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema) },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1RunTestCaseResponse',
    description: 'The response message for TestCases.RunTestCase.',
  },
)

export type GoogleCloudDialogflowCxV3beta1RunTestCaseResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1RunTestCaseResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1SessionInfoSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Optional for WebhookRequest. Optional for WebhookResponse. All parameters collected from forms and intents during the session. Parameters can be created, updated, or removed by the webhook. To remove a parameter from the session, the webhook should explicitly set the parameter value to null in WebhookResponse. The map is keyed by parameters' display names.",
      }),
    ),
    session: Type.Optional(
      Type.String({
        description:
          'Always present for WebhookRequest. Ignored for WebhookResponse. The unique identifier of the session. This field can be used by the webhook to identify a session. Format: `projects//locations//agents//sessions/` or `projects//locations//agents//environments//sessions/` if environment is specified.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1SessionInfo',
    description: 'Represents session information communicated to and from the webhook.',
  },
)

export type GoogleCloudDialogflowCxV3beta1SessionInfo = Static<
  typeof GoogleCloudDialogflowCxV3beta1SessionInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3beta1StartExperimentRequest',
    description: 'The request message for Experiments.StartExperiment.',
  },
)

export type GoogleCloudDialogflowCxV3beta1StartExperimentRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1StartExperimentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3beta1StopExperimentRequest',
    description: 'The request message for Experiments.StopExperiment.',
  },
)

export type GoogleCloudDialogflowCxV3beta1StopExperimentRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1StopExperimentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowCxV3beta1TrainFlowRequest',
    description: 'The request message for Flows.TrainFlow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1TrainFlowRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1TrainFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowCxV3beta1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadata',
    description: 'Metadata for UpdateDocument operation.',
  },
)

export type GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowCxV3beta1UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({ description: "If not specified, the agent's default language is used." }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ValidateAgentRequest',
    description: 'The request message for Agents.ValidateAgent.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ValidateAgentRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1ValidateAgentRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({ description: "If not specified, the agent's default language is used." }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1ValidateFlowRequest',
    description: 'The request message for Flows.ValidateFlow.',
  },
)

export type GoogleCloudDialogflowCxV3beta1ValidateFlowRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1ValidateFlowRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.String({
        description:
          'Always present. The value of the Fulfillment.tag field will be populated in this field by Dialogflow when the associated webhook is called. The tag is typically used by the webhook service to identify which fulfillment is being called, but it could be used for other purposes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfo',
    description: 'Represents fulfillment information communicated to the webhook.',
  },
)

export type GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfo = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema =
  Type.Object(
    {
      originalValue: Type.Optional(
        Type.String({
          description: 'Always present. Original text value extracted from user utterance.',
        }),
      ),
      resolvedValue: Type.Optional(
        Type.Any({
          description:
            'Always present. Structured value for the parameter extracted from user utterance.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValue',
      description: 'Represents a value for an intent parameter.',
    },
  )

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValue = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'The confidence of the matched intent. Values range from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Always present. The display name of the last matched intent.' }),
    ),
    lastMatchedIntent: Type.Optional(
      Type.String({
        description:
          'Always present. The unique identifier of the last matched intent. Format: `projects//locations//agents//intents/`.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoIntentParameterValueSchema,
        {
          description:
            "Parameters identified as a result of intent matching. This is a map of the name of the identified parameter to the value of the parameter identified from the user's utterance. All parameters defined in the matched intent that are identified will be surfaced here.",
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfo',
    description: 'Represents intent information communicated to the webhook.',
  },
)

export type GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfo = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema =
  Type.Object(
    {
      magnitude: Type.Optional(
        Type.Number({
          description:
            'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
        }),
      ),
      score: Type.Optional(
        Type.Number({
          description:
            'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResult',
      description: 'Represents the result of sentiment analysis.',
    },
  )

export type GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResult = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookRequestSchema = Type.Object(
  {
    detectIntentResponseId: Type.Optional(
      Type.String({
        description:
          'Always present. The unique identifier of the DetectIntentResponse that will be returned to the API caller.',
      }),
    ),
    dtmfDigits: Type.Optional(
      Type.String({
        description: 'If DTMF was provided as input, this field will contain the DTMF digits.',
      }),
    ),
    fulfillmentInfo: Type.Optional(
      GoogleCloudDialogflowCxV3beta1WebhookRequestFulfillmentInfoSchema,
    ),
    intentInfo: Type.Optional(GoogleCloudDialogflowCxV3beta1WebhookRequestIntentInfoSchema),
    languageCode: Type.Optional(
      Type.String({ description: 'The language code specified in the original request.' }),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema, {
        description:
          'The list of rich message responses to present to the user. Webhook can choose to append or replace this list in WebhookResponse.fulfillment_response;',
      }),
    ),
    pageInfo: Type.Optional(GoogleCloudDialogflowCxV3beta1PageInfoSchema),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Custom data set in QueryParameters.payload.',
      }),
    ),
    sentimentAnalysisResult: Type.Optional(
      GoogleCloudDialogflowCxV3beta1WebhookRequestSentimentAnalysisResultSchema,
    ),
    sessionInfo: Type.Optional(GoogleCloudDialogflowCxV3beta1SessionInfoSchema),
    text: Type.Optional(
      Type.String({
        description:
          'If natural language text was provided as input, this field will contain a copy of the text.',
      }),
    ),
    transcript: Type.Optional(
      Type.String({
        description:
          'If natural language speech audio was provided as input, this field will contain the transcript for the audio.',
      }),
    ),
    triggerEvent: Type.Optional(
      Type.String({
        description:
          'If an event was provided as input, this field will contain the name of the event.',
      }),
    ),
    triggerIntent: Type.Optional(
      Type.String({
        description:
          'If an intent was provided as input, this field will contain a copy of the intent identifier. Format: `projects//locations//agents//intents/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1WebhookRequest',
    description:
      'The request message for a webhook call. The request is sent as a JSON object and the field names will be presented in camel cases. You may see undocumented fields in an actual request. These fields are used internally by Dialogflow and should be ignored.',
  },
)

export type GoogleCloudDialogflowCxV3beta1WebhookRequest = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookRequestSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema = Type.Object(
  {
    mergeBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('MERGE_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('APPEND'),
          Type.Literal('REPLACE'),
        ],
        { description: 'Merge behavior for `messages`.' },
      ),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudDialogflowCxV3beta1ResponseMessageSchema, {
        description: 'The list of rich message responses to present to the user.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponse',
    description: 'Represents a fulfillment response to the user.',
  },
)

export type GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema
>

export const GoogleCloudDialogflowCxV3beta1WebhookResponseSchema = Type.Object(
  {
    fulfillmentResponse: Type.Optional(
      GoogleCloudDialogflowCxV3beta1WebhookResponseFulfillmentResponseSchema,
    ),
    pageInfo: Type.Optional(GoogleCloudDialogflowCxV3beta1PageInfoSchema),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Value to append directly to QueryResult.webhook_payloads.',
      }),
    ),
    sessionInfo: Type.Optional(GoogleCloudDialogflowCxV3beta1SessionInfoSchema),
    targetFlow: Type.Optional(
      Type.String({
        description:
          'The target flow to transition to. Format: `projects//locations//agents//flows/`.',
      }),
    ),
    targetPage: Type.Optional(
      Type.String({
        description:
          'The target page to transition to. Format: `projects//locations//agents//flows//pages/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowCxV3beta1WebhookResponse',
    description: 'The response message for a webhook call.',
  },
)

export type GoogleCloudDialogflowCxV3beta1WebhookResponse = Static<
  typeof GoogleCloudDialogflowCxV3beta1WebhookResponseSchema
>

export const GoogleCloudDialogflowV2AnnotatedMessagePartSchema = Type.Object(
  {
    entityType: Type.Optional(
      Type.String({
        description:
          'The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
      }),
    ),
    formattedValue: Type.Optional(
      Type.Any({
        description:
          'The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
      }),
    ),
    text: Type.Optional(
      Type.String({ description: 'A part of a message possibly annotated with an entity.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2AnnotatedMessagePart',
    description:
      'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
  },
)

export type GoogleCloudDialogflowV2AnnotatedMessagePart = Static<
  typeof GoogleCloudDialogflowV2AnnotatedMessagePartSchema
>

export const GoogleCloudDialogflowV2ArticleAnswerSchema = Type.Object(
  {
    answerRecord: Type.Optional(
      Type.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({
        description:
          "Article match confidence. The system's confidence score that this article is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      }),
    ),
    snippets: Type.Optional(Type.Array(Type.String(), { description: 'Article snippets.' })),
    title: Type.Optional(Type.String({ description: 'The article title.' })),
    uri: Type.Optional(Type.String({ description: 'The article URI.' })),
  },
  { ref: 'GoogleCloudDialogflowV2ArticleAnswer', description: 'Represents article answer.' },
)

export type GoogleCloudDialogflowV2ArticleAnswer = Static<
  typeof GoogleCloudDialogflowV2ArticleAnswerSchema
>

export const GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema = Type.Object(
  {
    trainingModelType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODEL_TYPE_UNSPECIFIED'),
          Type.Literal('SMART_REPLY_DUAL_ENCODER_MODEL'),
          Type.Literal('SMART_REPLY_BERT_MODEL'),
        ],
        {
          description:
            'Optional. Type of the article suggestion model. If not provided, model_type is used.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2ArticleSuggestionModelMetadata',
    description: 'Metadata for article suggestion models.',
  },
)

export type GoogleCloudDialogflowV2ArticleSuggestionModelMetadata = Static<
  typeof GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema
>

export const GoogleCloudDialogflowV2EntityTypeEntitySchema = Type.Object(
  {
    synonyms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2EntityTypeEntity',
    description: 'An **entity entry** for an associated entity type.',
  },
)

export type GoogleCloudDialogflowV2EntityTypeEntity = Static<
  typeof GoogleCloudDialogflowV2EntityTypeEntitySchema
>

export const GoogleCloudDialogflowV2EntityTypeSchema = Type.Object(
  {
    autoExpansionMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTO_EXPANSION_MODE_UNSPECIFIED'),
          Type.Literal('AUTO_EXPANSION_MODE_DEFAULT'),
        ],
        {
          description: 'Optional. Indicates whether the entity type can be automatically expanded.',
        },
      ),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. The name of the entity type.' }),
    ),
    enableFuzzyExtraction: Type.Optional(
      Type.Boolean({
        description: 'Optional. Enables fuzzy entity extraction during classification.',
      }),
    ),
    entities: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2EntityTypeEntitySchema, {
        description: 'Optional. The collection of entity entries associated with the entity type.',
      }),
    ),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('KIND_UNSPECIFIED'),
          Type.Literal('KIND_MAP'),
          Type.Literal('KIND_LIST'),
          Type.Literal('KIND_REGEXP'),
        ],
        { description: 'Required. Indicates the kind of entity type.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Format: `projects//agent/entityTypes/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2EntityType',
    description:
      'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
  },
)

export type GoogleCloudDialogflowV2EntityType = Static<
  typeof GoogleCloudDialogflowV2EntityTypeSchema
>

export const GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema = Type.Object(
  {
    entityTypes: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2EntityTypeSchema, {
        description: 'The collection of updated or created entity types.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2BatchUpdateEntityTypesResponse',
    description: 'The response message for EntityTypes.BatchUpdateEntityTypes.',
  },
)

export type GoogleCloudDialogflowV2BatchUpdateEntityTypesResponse = Static<
  typeof GoogleCloudDialogflowV2BatchUpdateEntityTypesResponseSchema
>

export const GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema = Type.Object(
  {
    followupIntentName: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
      }),
    ),
    parentFollowupIntentName: Type.Optional(
      Type.String({
        description:
          "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentFollowupIntentInfo',
    description: 'Represents a single followup intent in the chain.',
  },
)

export type GoogleCloudDialogflowV2IntentFollowupIntentInfo = Static<
  typeof GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema = Type.Object(
  { uri: Type.Optional(Type.String({ description: 'Required. The HTTP or HTTPS scheme URI.' })) },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriAction',
    description: 'Opens the given URI.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriAction = Static<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema = Type.Object(
  {
    openUriAction: Type.Optional(
      GoogleCloudDialogflowV2IntentMessageBasicCardButtonOpenUriActionSchema,
    ),
    title: Type.Optional(Type.String({ description: 'Required. The title of the button.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageBasicCardButton',
    description: 'The button object that appears at the bottom of a card.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageBasicCardButton = Static<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema
>

export const GoogleCloudDialogflowV2IntentMessageImageSchema = Type.Object(
  {
    accessibilityText: Type.Optional(
      Type.String({
        description:
          'Optional. A text description of the image to be used for accessibility, e.g., screen readers.',
      }),
    ),
    imageUri: Type.Optional(
      Type.String({ description: 'Optional. The public URI to an image file.' }),
    ),
  },
  { ref: 'GoogleCloudDialogflowV2IntentMessageImage', description: 'The image response message.' },
)

export type GoogleCloudDialogflowV2IntentMessageImage = Static<
  typeof GoogleCloudDialogflowV2IntentMessageImageSchema
>

export const GoogleCloudDialogflowV2IntentMessageBasicCardSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema, {
        description: 'Optional. The collection of card buttons.',
      }),
    ),
    formattedText: Type.Optional(
      Type.String({ description: 'Required, unless image is present. The body text of the card.' }),
    ),
    image: Type.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    subtitle: Type.Optional(Type.String({ description: 'Optional. The subtitle of the card.' })),
    title: Type.Optional(Type.String({ description: 'Optional. The title of the card.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageBasicCard',
    description: 'The basic card message. Useful for displaying information.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageBasicCard = Static<
  typeof GoogleCloudDialogflowV2IntentMessageBasicCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  Type.Object(
    {
      url: Type.Optional(Type.String({ description: 'Required. URL' })),
      urlTypeHint: Type.Optional(
        Type.Union(
          [
            Type.Literal('URL_TYPE_HINT_UNSPECIFIED'),
            Type.Literal('AMP_ACTION'),
            Type.Literal('AMP_CONTENT'),
          ],
          {
            description:
              'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
          },
        ),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction',
      description: 'Actions on Google action to open a given url.',
    },
  )

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  Static<
    typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema
  >

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  Type.Object(
    {
      description: Type.Optional(
        Type.String({
          description: 'Optional. Description of the carousel item. Maximum of four lines of text.',
        }),
      ),
      footer: Type.Optional(
        Type.String({
          description:
            'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
        }),
      ),
      image: Type.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
      openUriAction: Type.Optional(
        GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema,
      ),
      title: Type.Optional(
        Type.String({
          description: 'Required. Title of the carousel item. Maximum of two lines of text.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItem',
      description: 'Browsing carousel tile',
    },
  )

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItem = Static<
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema = Type.Object(
  {
    imageDisplayOptions: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMAGE_DISPLAY_OPTIONS_UNSPECIFIED'),
          Type.Literal('GRAY'),
          Type.Literal('WHITE'),
          Type.Literal('CROPPED'),
          Type.Literal('BLURRED_BACKGROUND'),
        ],
        {
          description:
            'Optional. Settings for displaying the image. Applies to every image in items.',
        },
      ),
    ),
    items: Type.Optional(
      Type.Array(
        GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
        {
          description:
            'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageBrowseCarouselCard',
    description:
      'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
  },
)

export type GoogleCloudDialogflowV2IntentMessageBrowseCarouselCard = Static<
  typeof GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageCardButtonSchema = Type.Object(
  {
    postback: Type.Optional(
      Type.String({
        description: 'Optional. The text to send back to the Dialogflow API or a URI to open.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Optional. The text to show on the button.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageCardButton',
    description: 'Contains information about a button.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageCardButton = Static<
  typeof GoogleCloudDialogflowV2IntentMessageCardButtonSchema
>

export const GoogleCloudDialogflowV2IntentMessageCardSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageCardButtonSchema, {
        description: 'Optional. The collection of card buttons.',
      }),
    ),
    imageUri: Type.Optional(
      Type.String({ description: 'Optional. The public URI to an image file for the card.' }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'Optional. The subtitle of the card.' })),
    title: Type.Optional(Type.String({ description: 'Optional. The title of the card.' })),
  },
  { ref: 'GoogleCloudDialogflowV2IntentMessageCard', description: 'The card response message.' },
)

export type GoogleCloudDialogflowV2IntentMessageCard = Static<
  typeof GoogleCloudDialogflowV2IntentMessageCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Required. A unique key that will be sent back to the agent if this response is given.',
      }),
    ),
    synonyms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageSelectItemInfo',
    description: 'Additional info about the select item for when it is triggered in a dialog.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageSelectItemInfo = Static<
  typeof GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema
>

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. The body text of the card.' }),
    ),
    image: Type.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    info: Type.Optional(GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema),
    title: Type.Optional(Type.String({ description: 'Required. Title of the carousel item.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageCarouselSelectItem',
    description: 'An item in the carousel.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageCarouselSelectItem = Static<
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageCarouselSelectItemSchema, {
        description: 'Required. Carousel items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageCarouselSelect',
    description: 'The card for presenting a carousel of options to select from.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageCarouselSelect = Static<
  typeof GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema
>

export const GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema = Type.Object(
  {
    destinationName: Type.Optional(
      Type.String({
        description: 'Required. The name of the app or site this chip is linking to.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The URI of the app or site to open when the user taps the suggestion chip.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageLinkOutSuggestion',
    description:
      'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageLinkOutSuggestion = Static<
  typeof GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema
>

export const GoogleCloudDialogflowV2IntentMessageListSelectItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. The main text describing the item.' }),
    ),
    image: Type.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    info: Type.Optional(GoogleCloudDialogflowV2IntentMessageSelectItemInfoSchema),
    title: Type.Optional(Type.String({ description: 'Required. The title of the list item.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageListSelectItem',
    description: 'An item in the list.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageListSelectItem = Static<
  typeof GoogleCloudDialogflowV2IntentMessageListSelectItemSchema
>

export const GoogleCloudDialogflowV2IntentMessageListSelectSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageListSelectItemSchema, {
        description: 'Required. List items.',
      }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'Optional. Subtitle of the list.' })),
    title: Type.Optional(Type.String({ description: 'Optional. The overall title of the list.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageListSelect',
    description: 'The card for presenting a list of options to select from.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageListSelect = Static<
  typeof GoogleCloudDialogflowV2IntentMessageListSelectSchema
>

export const GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema =
  Type.Object(
    {
      contentUrl: Type.Optional(
        Type.String({ description: 'Required. Url where the media is stored.' }),
      ),
      description: Type.Optional(
        Type.String({ description: 'Optional. Description of media card.' }),
      ),
      icon: Type.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
      largeImage: Type.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
      name: Type.Optional(Type.String({ description: 'Required. Name of media card.' })),
    },
    {
      ref: 'GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObject',
      description: 'Response media object for media content card.',
    },
  )

export type GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObject = Static<
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema
>

export const GoogleCloudDialogflowV2IntentMessageMediaContentSchema = Type.Object(
  {
    mediaObjects: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageMediaContentResponseMediaObjectSchema, {
        description: 'Required. List of media objects.',
      }),
    ),
    mediaType: Type.Optional(
      Type.Union([Type.Literal('RESPONSE_MEDIA_TYPE_UNSPECIFIED'), Type.Literal('AUDIO')], {
        description: 'Optional. What type of media is the content (ie "audio").',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageMediaContent',
    description: 'The media content card for Actions on Google.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageMediaContent = Static<
  typeof GoogleCloudDialogflowV2IntentMessageMediaContentSchema
>

export const GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema = Type.Object(
  {
    quickReplies: Type.Optional(
      Type.Array(Type.String(), { description: 'Optional. The collection of quick replies.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Optional. The title of the collection of quick replies.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageQuickReplies',
    description: 'The quick replies response message.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageQuickReplies = Static<
  typeof GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema
>

export const GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema = Type.Object(
  {
    displayText: Type.Optional(Type.String({ description: 'Optional. The text to display.' })),
    ssml: Type.Optional(
      Type.String({
        description:
          'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
      }),
    ),
    textToSpeech: Type.Optional(
      Type.String({
        description:
          'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageSimpleResponse',
    description: 'The simple response message containing speech or text.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageSimpleResponse = Static<
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema
>

export const GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema = Type.Object(
  {
    simpleResponses: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageSimpleResponseSchema, {
        description: 'Required. The list of simple responses.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageSimpleResponses',
    description:
      'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageSimpleResponses = Static<
  typeof GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema
>

export const GoogleCloudDialogflowV2IntentMessageSuggestionSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({ description: 'Required. The text shown the in the suggestion chip.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageSuggestion',
    description:
      'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageSuggestion = Static<
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionSchema
>

export const GoogleCloudDialogflowV2IntentMessageSuggestionsSchema = Type.Object(
  {
    suggestions: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageSuggestionSchema, {
        description: 'Required. The list of suggested replies.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageSuggestions',
    description: 'The collection of suggestions.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageSuggestions = Static<
  typeof GoogleCloudDialogflowV2IntentMessageSuggestionsSchema
>

export const GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema = Type.Object(
  {
    header: Type.Optional(Type.String({ description: 'Required. Column heading.' })),
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('LEADING'),
          Type.Literal('CENTER'),
          Type.Literal('TRAILING'),
        ],
        { description: 'Optional. Defines text alignment for all cells in this column.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageColumnProperties',
    description: 'Column properties for TableCard.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageColumnProperties = Static<
  typeof GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardCellSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'Required. Text in this cell.' })) },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageTableCardCell',
    description: 'Cell of TableCardRow.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageTableCardCell = Static<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardCellSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardRowSchema = Type.Object(
  {
    cells: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageTableCardCellSchema, {
        description: 'Optional. List of cells that make up this row.',
      }),
    ),
    dividerAfter: Type.Optional(
      Type.Boolean({ description: 'Optional. Whether to add a visual divider after this row.' }),
    ),
  },
  { ref: 'GoogleCloudDialogflowV2IntentMessageTableCardRow', description: 'Row of TableCard.' },
)

export type GoogleCloudDialogflowV2IntentMessageTableCardRow = Static<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardRowSchema
>

export const GoogleCloudDialogflowV2IntentMessageTableCardSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageBasicCardButtonSchema, {
        description: 'Optional. List of buttons for the card.',
      }),
    ),
    columnProperties: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageColumnPropertiesSchema, {
        description: 'Optional. Display properties for the columns in this table.',
      }),
    ),
    image: Type.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    rows: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageTableCardRowSchema, {
        description: 'Optional. Rows in this table of data.',
      }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'Optional. Subtitle to the title.' })),
    title: Type.Optional(Type.String({ description: 'Required. Title of the card.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessageTableCard',
    description: 'Table card for Actions on Google.',
  },
)

export type GoogleCloudDialogflowV2IntentMessageTableCard = Static<
  typeof GoogleCloudDialogflowV2IntentMessageTableCardSchema
>

export const GoogleCloudDialogflowV2IntentMessageTextSchema = Type.Object(
  {
    text: Type.Optional(
      Type.Array(Type.String(), {
        description: "Optional. The collection of the agent's responses.",
      }),
    ),
  },
  { ref: 'GoogleCloudDialogflowV2IntentMessageText', description: 'The text response message.' },
)

export type GoogleCloudDialogflowV2IntentMessageText = Static<
  typeof GoogleCloudDialogflowV2IntentMessageTextSchema
>

export const GoogleCloudDialogflowV2IntentMessageSchema = Type.Object(
  {
    basicCard: Type.Optional(GoogleCloudDialogflowV2IntentMessageBasicCardSchema),
    browseCarouselCard: Type.Optional(GoogleCloudDialogflowV2IntentMessageBrowseCarouselCardSchema),
    card: Type.Optional(GoogleCloudDialogflowV2IntentMessageCardSchema),
    carouselSelect: Type.Optional(GoogleCloudDialogflowV2IntentMessageCarouselSelectSchema),
    image: Type.Optional(GoogleCloudDialogflowV2IntentMessageImageSchema),
    linkOutSuggestion: Type.Optional(GoogleCloudDialogflowV2IntentMessageLinkOutSuggestionSchema),
    listSelect: Type.Optional(GoogleCloudDialogflowV2IntentMessageListSelectSchema),
    mediaContent: Type.Optional(GoogleCloudDialogflowV2IntentMessageMediaContentSchema),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'A custom platform-specific response.',
      }),
    ),
    platform: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_UNSPECIFIED'),
          Type.Literal('FACEBOOK'),
          Type.Literal('SLACK'),
          Type.Literal('TELEGRAM'),
          Type.Literal('KIK'),
          Type.Literal('SKYPE'),
          Type.Literal('LINE'),
          Type.Literal('VIBER'),
          Type.Literal('ACTIONS_ON_GOOGLE'),
          Type.Literal('GOOGLE_HANGOUTS'),
        ],
        { description: 'Optional. The platform that this message is intended for.' },
      ),
    ),
    quickReplies: Type.Optional(GoogleCloudDialogflowV2IntentMessageQuickRepliesSchema),
    simpleResponses: Type.Optional(GoogleCloudDialogflowV2IntentMessageSimpleResponsesSchema),
    suggestions: Type.Optional(GoogleCloudDialogflowV2IntentMessageSuggestionsSchema),
    tableCard: Type.Optional(GoogleCloudDialogflowV2IntentMessageTableCardSchema),
    text: Type.Optional(GoogleCloudDialogflowV2IntentMessageTextSchema),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentMessage',
    description:
      'A rich response message. Corresponds to the intent `Response` field in the Dialogflow console. For more information, see [Rich response messages](https://cloud.google.com/dialogflow/docs/intents-rich-messages).',
  },
)

export type GoogleCloudDialogflowV2IntentMessage = Static<
  typeof GoogleCloudDialogflowV2IntentMessageSchema
>

export const GoogleCloudDialogflowV2ContextSchema = Type.Object(
  {
    lifespanCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier of the context. Format: `projects//agent/sessions//contexts/`, or `projects//agent/environments//users//sessions//contexts/`. The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2Context',
    description:
      'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
  },
)

export type GoogleCloudDialogflowV2Context = Static<typeof GoogleCloudDialogflowV2ContextSchema>

export const GoogleCloudDialogflowV2IntentParameterSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description:
          'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. The name of the parameter.' }),
    ),
    entityTypeDisplayName: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
      }),
    ),
    isList: Type.Optional(
      Type.Boolean({
        description: 'Optional. Indicates whether the parameter represents a list of values.',
      }),
    ),
    mandatory: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The unique identifier of this parameter.' })),
    prompts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
      }),
    ),
  },
  { ref: 'GoogleCloudDialogflowV2IntentParameter', description: 'Represents intent parameters.' },
)

export type GoogleCloudDialogflowV2IntentParameter = Static<
  typeof GoogleCloudDialogflowV2IntentParameterSchema
>

export const GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
      }),
    ),
    entityType: Type.Optional(
      Type.String({
        description:
          'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Required. The text for this part.' })),
    userDefined: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentTrainingPhrasePart',
    description: 'Represents a part of a training phrase.',
  },
)

export type GoogleCloudDialogflowV2IntentTrainingPhrasePart = Static<
  typeof GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowV2IntentTrainingPhraseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Output only. The unique identifier of this training phrase.' }),
    ),
    parts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentTrainingPhrasePartSchema, {
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
      }),
    ),
    timesAddedCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('EXAMPLE'), Type.Literal('TEMPLATE')],
        { description: 'Required. The type of the training phrase.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2IntentTrainingPhrase',
    description: 'Represents an example that the agent is trained on.',
  },
)

export type GoogleCloudDialogflowV2IntentTrainingPhrase = Static<
  typeof GoogleCloudDialogflowV2IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowV2IntentSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
      }),
    ),
    defaultResponsePlatforms: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PLATFORM_UNSPECIFIED'),
          Type.Literal('FACEBOOK'),
          Type.Literal('SLACK'),
          Type.Literal('TELEGRAM'),
          Type.Literal('KIK'),
          Type.Literal('SKYPE'),
          Type.Literal('LINE'),
          Type.Literal('VIBER'),
          Type.Literal('ACTIONS_ON_GOOGLE'),
          Type.Literal('GOOGLE_HANGOUTS'),
        ]),
        {
          description:
            'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
        },
      ),
    ),
    displayName: Type.Optional(Type.String({ description: 'Required. The name of this intent.' })),
    endInteraction: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
      }),
    ),
    followupIntentInfo: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentFollowupIntentInfoSchema, {
        description:
          'Output only. Read-only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
        readOnly: true,
      }),
    ),
    inputContextNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of context names required for this intent to be triggered. Format: `projects//agent/sessions/-/contexts/`.',
      }),
    ),
    isFallback: Type.Optional(
      Type.Boolean({ description: 'Optional. Indicates whether this is a fallback intent.' }),
    ),
    liveAgentHandoff: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageSchema, {
        description:
          'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
      }),
    ),
    mlDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Format: `projects//agent/intents/`.',
      }),
    ),
    outputContexts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2ContextSchema, {
        description:
          'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentParameterSchema, {
        description: 'Optional. The collection of parameters associated with the intent.',
      }),
    ),
    parentFollowupIntentName: Type.Optional(
      Type.String({
        description:
          'Read-only after creation. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      }),
    ),
    resetContexts: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
      }),
    ),
    rootFollowupIntentName: Type.Optional(
      Type.String({
        description:
          'Output only. Read-only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. We populate this field only in the output. Format: `projects//agent/intents/`.',
        readOnly: true,
      }),
    ),
    trainingPhrases: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentTrainingPhraseSchema, {
        description: 'Optional. The collection of examples that the agent is trained on.',
      }),
    ),
    webhookState: Type.Optional(
      Type.Union(
        [
          Type.Literal('WEBHOOK_STATE_UNSPECIFIED'),
          Type.Literal('WEBHOOK_STATE_ENABLED'),
          Type.Literal('WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING'),
        ],
        { description: 'Optional. Indicates whether webhooks are enabled for the intent.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2Intent',
    description:
      "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
  },
)

export type GoogleCloudDialogflowV2Intent = Static<typeof GoogleCloudDialogflowV2IntentSchema>

export const GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema = Type.Object(
  {
    intents: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentSchema, {
        description: 'The collection of updated or created intents.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2BatchUpdateIntentsResponse',
    description: 'The response message for Intents.BatchUpdateIntents.',
  },
)

export type GoogleCloudDialogflowV2BatchUpdateIntentsResponse = Static<
  typeof GoogleCloudDialogflowV2BatchUpdateIntentsResponseSchema
>

export const GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema =
  Type.Object(
    {
      conversationProfile: Type.Optional(
        Type.String({
          description:
            'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
        }),
      ),
      createTime: Type.Optional(
        Type.String({
          description:
            'Timestamp whe the request was created. The time is measured on server side.',
        }),
      ),
      participantRole: Type.Optional(
        Type.Union(
          [
            Type.Literal('ROLE_UNSPECIFIED'),
            Type.Literal('HUMAN_AGENT'),
            Type.Literal('AUTOMATED_AGENT'),
            Type.Literal('END_USER'),
          ],
          {
            description:
              'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
          },
        ),
      ),
      suggestionFeatureType: Type.Optional(
        Type.Union(
          [
            Type.Literal('TYPE_UNSPECIFIED'),
            Type.Literal('ARTICLE_SUGGESTION'),
            Type.Literal('FAQ'),
            Type.Literal('SMART_REPLY'),
          ],
          { description: 'Required. The type of the suggestion feature to remove.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadata',
      description: 'Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.',
    },
  )

export type GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2ClearSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2MessageAnnotationSchema = Type.Object(
  {
    containEntities: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the text message contains entities.' }),
    ),
    parts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2AnnotatedMessagePartSchema, {
        description:
          'The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2MessageAnnotation',
    description: 'Represents the result of annotation for the message.',
  },
)

export type GoogleCloudDialogflowV2MessageAnnotation = Static<
  typeof GoogleCloudDialogflowV2MessageAnnotationSchema
>

export const GoogleCloudDialogflowV2SentimentSchema = Type.Object(
  {
    magnitude: Type.Optional(
      Type.Number({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2Sentiment',
    description:
      'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
  },
)

export type GoogleCloudDialogflowV2Sentiment = Static<typeof GoogleCloudDialogflowV2SentimentSchema>

export const GoogleCloudDialogflowV2SentimentAnalysisResultSchema = Type.Object(
  { queryTextSentiment: Type.Optional(GoogleCloudDialogflowV2SentimentSchema) },
  {
    ref: 'GoogleCloudDialogflowV2SentimentAnalysisResult',
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
  },
)

export type GoogleCloudDialogflowV2SentimentAnalysisResult = Static<
  typeof GoogleCloudDialogflowV2SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowV2MessageSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Required. The message content.' })),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the message was created in Contact Center AI.',
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      }),
    ),
    messageAnnotation: Type.Optional(GoogleCloudDialogflowV2MessageAnnotationSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
    participant: Type.Optional(
      Type.String({
        description: 'Output only. The participant that sends this message.',
        readOnly: true,
      }),
    ),
    participantRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('HUMAN_AGENT'),
          Type.Literal('AUTOMATED_AGENT'),
          Type.Literal('END_USER'),
        ],
        { description: 'Output only. The role of the participant.', readOnly: true },
      ),
    ),
    sendTime: Type.Optional(
      Type.String({ description: 'Optional. The time when the message was sent.' }),
    ),
    sentimentAnalysis: Type.Optional(GoogleCloudDialogflowV2SentimentAnalysisResultSchema),
  },
  {
    ref: 'GoogleCloudDialogflowV2Message',
    description: 'Represents a message posted into a conversation.',
  },
)

export type GoogleCloudDialogflowV2Message = Static<typeof GoogleCloudDialogflowV2MessageSchema>

export const GoogleCloudDialogflowV2ConversationEventSchema = Type.Object(
  {
    conversation: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
      }),
    ),
    errorStatus: Type.Optional(GoogleRpcStatusSchema),
    newMessagePayload: Type.Optional(GoogleCloudDialogflowV2MessageSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('CONVERSATION_STARTED'),
          Type.Literal('CONVERSATION_FINISHED'),
          Type.Literal('HUMAN_INTERVENTION_NEEDED'),
          Type.Literal('NEW_MESSAGE'),
          Type.Literal('UNRECOVERABLE_ERROR'),
        ],
        { description: 'The type of the event that this notification refers to.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2ConversationEvent',
    description:
      'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
  },
)

export type GoogleCloudDialogflowV2ConversationEvent = Static<
  typeof GoogleCloudDialogflowV2ConversationEventSchema
>

export const GoogleCloudDialogflowV2InputDatasetSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.String({
        description:
          'Required. ConversationDataset resource name. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2InputDataset',
    description: 'InputDataset used to create model or do evaluation. NextID:5',
  },
)

export type GoogleCloudDialogflowV2InputDataset = Static<
  typeof GoogleCloudDialogflowV2InputDatasetSchema
>

export const GoogleCloudDialogflowV2SmartReplyModelMetadataSchema = Type.Object(
  {
    trainingModelType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODEL_TYPE_UNSPECIFIED'),
          Type.Literal('SMART_REPLY_DUAL_ENCODER_MODEL'),
          Type.Literal('SMART_REPLY_BERT_MODEL'),
        ],
        {
          description:
            'Optional. Type of the smart reply model. If not provided, model_type is used.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2SmartReplyModelMetadata',
    description: 'Metadata for smart reply models.',
  },
)

export type GoogleCloudDialogflowV2SmartReplyModelMetadata = Static<
  typeof GoogleCloudDialogflowV2SmartReplyModelMetadataSchema
>

export const GoogleCloudDialogflowV2ConversationModelSchema = Type.Object(
  {
    articleSuggestionModelMetadata: Type.Optional(
      GoogleCloudDialogflowV2ArticleSuggestionModelMetadataSchema,
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation time of this model.', readOnly: true }),
    ),
    datasets: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2InputDatasetSchema, {
        description: 'Required. Datasets used to create model.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display name of the model. At most 64 bytes long.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Language code for the conversation model. If not specified, the language is en-US. Language at ConversationModel should be set for all non en-us languages. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'ConversationModel resource name. Format: `projects//conversationModels/`',
      }),
    ),
    smartReplyModelMetadata: Type.Optional(GoogleCloudDialogflowV2SmartReplyModelMetadataSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('UNDEPLOYED'),
          Type.Literal('DEPLOYING'),
          Type.Literal('DEPLOYED'),
          Type.Literal('UNDEPLOYING'),
          Type.Literal('DELETING'),
          Type.Literal('FAILED'),
          Type.Literal('PENDING'),
        ],
        {
          description:
            'Output only. State of the model. A model can only serve prediction requests after it gets deployed.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2ConversationModel',
    description: 'Represents a conversation model.',
  },
)

export type GoogleCloudDialogflowV2ConversationModel = Static<
  typeof GoogleCloudDialogflowV2ConversationModelSchema
>

export const GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema = Type.Object(
  {
    conversationDataset: Type.Optional(
      Type.String({
        description:
          'The resource name of the conversation dataset that will be created. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadata',
    description: 'Metadata for ConversationDatasets.',
  },
)

export type GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2CreateConversationDatasetOperationMetadataSchema
>

export const GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema =
  Type.Object(
    {
      conversationModel: Type.Optional(
        Type.String({
          description:
            'The resource name of the conversation model. Format: `projects//locations//conversationModels/`',
        }),
      ),
      conversationModelEvaluation: Type.Optional(
        Type.String({
          description:
            'The resource name of the conversation model. Format: `projects//locations//conversationModels//evaluations/`',
        }),
      ),
      createTime: Type.Optional(
        Type.String({
          description:
            'Timestamp when the request to create conversation model was submitted. The time is measured on server side.',
        }),
      ),
      state: Type.Optional(
        Type.Union(
          [
            Type.Literal('STATE_UNSPECIFIED'),
            Type.Literal('INITIALIZING'),
            Type.Literal('RUNNING'),
            Type.Literal('CANCELLED'),
            Type.Literal('SUCCEEDED'),
            Type.Literal('FAILED'),
          ],
          { description: 'State of CreateConversationModel operation.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadata',
      description: 'Metadata for a ConversationModels.CreateConversationModelEvaluation operation.',
    },
  )

export type GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2CreateConversationModelEvaluationOperationMetadataSchema
>

export const GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema = Type.Object(
  {
    conversationModel: Type.Optional(
      Type.String({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Timestamp when the request to create conversation model is submitted. The time is measured on server side.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
          Type.Literal('CANCELLING'),
          Type.Literal('TRAINING'),
        ],
        { description: 'State of CreateConversationModel operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2CreateConversationModelOperationMetadata',
    description: 'Metadata for a ConversationModels.CreateConversationModel operation.',
  },
)

export type GoogleCloudDialogflowV2CreateConversationModelOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2CreateConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadata',
    description: 'Metadata for ConversationDatasets.',
  },
)

export type GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2DeleteConversationDatasetOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema = Type.Object(
  {
    conversationModel: Type.Optional(
      Type.String({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Timestamp when delete conversation model request was created. The time is measured on server side.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2DeleteConversationModelOperationMetadata',
    description: 'Metadata for a ConversationModels.DeleteConversationModel operation.',
  },
)

export type GoogleCloudDialogflowV2DeleteConversationModelOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2DeleteConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema = Type.Object(
  {
    conversationModel: Type.Optional(
      Type.String({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Timestamp when request to deploy conversation model was submitted. The time is measured on server side.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2DeployConversationModelOperationMetadata',
    description: 'Metadata for a ConversationModels.DeployConversationModel operation.',
  },
)

export type GoogleCloudDialogflowV2DeployConversationModelOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2DeployConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2EventInputSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Required. The unique identifier of the event.' }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2EventInput',
    description:
      'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
  },
)

export type GoogleCloudDialogflowV2EventInput = Static<
  typeof GoogleCloudDialogflowV2EventInputSchema
>

export const GoogleCloudDialogflowV2ExportAgentResponseSchema = Type.Object(
  {
    agentContent: Type.Optional(
      Type.String({ description: 'Zip compressed raw byte content for agent.' }),
    ),
    agentUri: Type.Optional(
      Type.String({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2ExportAgentResponse',
    description: 'The response message for Agents.ExportAgent.',
  },
)

export type GoogleCloudDialogflowV2ExportAgentResponse = Static<
  typeof GoogleCloudDialogflowV2ExportAgentResponseSchema
>

export const GoogleCloudDialogflowV2GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2GcsDestination',
    description: 'Google Cloud Storage location for the output.',
  },
)

export type GoogleCloudDialogflowV2GcsDestination = Static<
  typeof GoogleCloudDialogflowV2GcsDestinationSchema
>

export const GoogleCloudDialogflowV2ExportOperationMetadataSchema = Type.Object(
  { exportedGcsDestination: Type.Optional(GoogleCloudDialogflowV2GcsDestinationSchema) },
  {
    ref: 'GoogleCloudDialogflowV2ExportOperationMetadata',
    description: 'Metadata related to the Export Data Operations (e.g. ExportDocument).',
  },
)

export type GoogleCloudDialogflowV2ExportOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2ExportOperationMetadataSchema
>

export const GoogleCloudDialogflowV2FaqAnswerSchema = Type.Object(
  {
    answer: Type.Optional(
      Type.String({ description: 'The piece of text from the `source` knowledge base document.' }),
    ),
    answerRecord: Type.Optional(
      Type.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      }),
    ),
    question: Type.Optional(Type.String({ description: 'The corresponding FAQ question.' })),
    source: Type.Optional(
      Type.String({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2FaqAnswer',
    description: 'Represents answer from "frequently asked questions".',
  },
)

export type GoogleCloudDialogflowV2FaqAnswer = Static<typeof GoogleCloudDialogflowV2FaqAnswerSchema>

export const GoogleCloudDialogflowV2SuggestArticlesResponseSchema = Type.Object(
  {
    articleAnswers: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2ArticleAnswerSchema, {
        description: 'Articles ordered by score in descending order.',
      }),
    ),
    contextSize: Type.Optional(
      Type.Integer({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    latestMessage: Type.Optional(
      Type.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2SuggestArticlesResponse',
    description: 'The response message for Participants.SuggestArticles.',
  },
)

export type GoogleCloudDialogflowV2SuggestArticlesResponse = Static<
  typeof GoogleCloudDialogflowV2SuggestArticlesResponseSchema
>

export const GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema = Type.Object(
  {
    contextSize: Type.Optional(
      Type.Integer({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    faqAnswers: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2FaqAnswerSchema, {
        description: 'Answers extracted from FAQ documents.',
      }),
    ),
    latestMessage: Type.Optional(
      Type.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2SuggestFaqAnswersResponse',
    description: 'The request message for Participants.SuggestFaqAnswers.',
  },
)

export type GoogleCloudDialogflowV2SuggestFaqAnswersResponse = Static<
  typeof GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema
>

export const GoogleCloudDialogflowV2SmartReplyAnswerSchema = Type.Object(
  {
    answerRecord: Type.Optional(
      Type.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({
        description:
          "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    reply: Type.Optional(Type.String({ description: 'The content of the reply.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2SmartReplyAnswer',
    description: 'Represents a smart reply answer.',
  },
)

export type GoogleCloudDialogflowV2SmartReplyAnswer = Static<
  typeof GoogleCloudDialogflowV2SmartReplyAnswerSchema
>

export const GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema = Type.Object(
  {
    contextSize: Type.Optional(
      Type.Integer({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    latestMessage: Type.Optional(
      Type.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
    smartReplyAnswers: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2SmartReplyAnswerSchema, {
        description:
          'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2SuggestSmartRepliesResponse',
    description: 'The response message for Participants.SuggestSmartReplies.',
  },
)

export type GoogleCloudDialogflowV2SuggestSmartRepliesResponse = Static<
  typeof GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema
>

export const GoogleCloudDialogflowV2SuggestionResultSchema = Type.Object(
  {
    error: Type.Optional(GoogleRpcStatusSchema),
    suggestArticlesResponse: Type.Optional(GoogleCloudDialogflowV2SuggestArticlesResponseSchema),
    suggestFaqAnswersResponse: Type.Optional(
      GoogleCloudDialogflowV2SuggestFaqAnswersResponseSchema,
    ),
    suggestSmartRepliesResponse: Type.Optional(
      GoogleCloudDialogflowV2SuggestSmartRepliesResponseSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2SuggestionResult',
    description:
      'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
  },
)

export type GoogleCloudDialogflowV2SuggestionResult = Static<
  typeof GoogleCloudDialogflowV2SuggestionResultSchema
>

export const GoogleCloudDialogflowV2HumanAgentAssistantEventSchema = Type.Object(
  {
    conversation: Type.Optional(
      Type.String({
        description:
          'The conversation this notification refers to. Format: `projects//conversations/`.',
      }),
    ),
    participant: Type.Optional(
      Type.String({
        description:
          'The participant that the suggestion is compiled for. Format: `projects//conversations//participants/`. It will not be set in legacy workflow.',
      }),
    ),
    suggestionResults: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2SuggestionResultSchema, {
        description: 'The suggestion results payload that this notification refers to.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2HumanAgentAssistantEvent',
    description:
      'Represents a notification sent to Cloud Pub/Sub subscribers for human agent assistant events in a specific conversation.',
  },
)

export type GoogleCloudDialogflowV2HumanAgentAssistantEvent = Static<
  typeof GoogleCloudDialogflowV2HumanAgentAssistantEventSchema
>

export const GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema = Type.Object(
  {
    conversationDataset: Type.Optional(
      Type.String({
        description:
          'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Timestamp when import conversation data request was created. The time is measured on server side.',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures are failures that don't fail the whole long running operation, e.g. single files that couldn't be read.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2ImportConversationDataOperationMetadata',
    description: 'Metadata for a ConversationDatasets.ImportConversationData operation.',
  },
)

export type GoogleCloudDialogflowV2ImportConversationDataOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationMetadataSchema
>

export const GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema = Type.Object(
  {
    conversationDataset: Type.Optional(
      Type.String({
        description:
          'The resource name of the imported conversation dataset. Format: `projects//locations//conversationDatasets/`',
      }),
    ),
    importCount: Type.Optional(
      Type.Integer({ description: 'Number of conversations imported successfully.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2ImportConversationDataOperationResponse',
    description:
      'Response used for ConversationDatasets.ImportConversationData long running operation.',
  },
)

export type GoogleCloudDialogflowV2ImportConversationDataOperationResponse = Static<
  typeof GoogleCloudDialogflowV2ImportConversationDataOperationResponseSchema
>

export const GoogleCloudDialogflowV2ImportDocumentsResponseSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2ImportDocumentsResponse',
    description: 'Response message for Documents.ImportDocuments.',
  },
)

export type GoogleCloudDialogflowV2ImportDocumentsResponse = Static<
  typeof GoogleCloudDialogflowV2ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema = Type.Object(
  {
    exportOperationMetadata: Type.Optional(GoogleCloudDialogflowV2ExportOperationMetadataSchema),
    knowledgeBase: Type.Optional(
      Type.String({
        description: 'The name of the knowledge base interacted with during the operation.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
        ],
        { description: 'Output only. The current state of this operation.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2KnowledgeOperationMetadata',
    description: 'Metadata in google::longrunning::Operation for Knowledge operations.',
  },
)

export type GoogleCloudDialogflowV2KnowledgeOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2KnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Optional. The version of the protocol used for this request. This field is AoG-specific.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2OriginalDetectIntentRequest',
    description:
      'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
  },
)

export type GoogleCloudDialogflowV2OriginalDetectIntentRequest = Static<
  typeof GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema
>

export const GoogleCloudDialogflowV2QueryResultSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'The action name from the matched intent.' })),
    allRequiredParamsPresent: Type.Optional(
      Type.Boolean({
        description:
          "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
      }),
    ),
    cancelsSlotFilling: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
      }),
    ),
    diagnosticInfo: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
      }),
    ),
    fulfillmentMessages: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageSchema, {
        description: 'The collection of rich messages to present to the user.',
      }),
    ),
    fulfillmentText: Type.Optional(
      Type.String({
        description:
          'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
      }),
    ),
    intent: Type.Optional(GoogleCloudDialogflowV2IntentSchema),
    intentDetectionConfidence: Type.Optional(
      Type.Number({
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
      }),
    ),
    outputContexts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2ContextSchema, {
        description:
          'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
    queryText: Type.Optional(
      Type.String({
        description:
          'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
      }),
    ),
    sentimentAnalysisResult: Type.Optional(GoogleCloudDialogflowV2SentimentAnalysisResultSchema),
    speechRecognitionConfidence: Type.Optional(
      Type.Number({
        description:
          "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
      }),
    ),
    webhookPayload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
      }),
    ),
    webhookSource: Type.Optional(
      Type.String({
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2QueryResult',
    description: 'Represents the result of conversational query or event processing.',
  },
)

export type GoogleCloudDialogflowV2QueryResult = Static<
  typeof GoogleCloudDialogflowV2QueryResultSchema
>

export const GoogleCloudDialogflowV2SessionEntityTypeSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2EntityTypeEntitySchema, {
        description:
          'Required. The collection of entities associated with this session entity type.',
      }),
    ),
    entityOverrideMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_OVERRIDE_MODE_UNSPECIFIED'),
          Type.Literal('ENTITY_OVERRIDE_MODE_OVERRIDE'),
          Type.Literal('ENTITY_OVERRIDE_MODE_SUPPLEMENT'),
        ],
        {
          description:
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier of this session entity type. Format: `projects//agent/sessions//entityTypes/`, or `projects//agent/environments//users//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2SessionEntityType',
    description:
      'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
  },
)

export type GoogleCloudDialogflowV2SessionEntityType = Static<
  typeof GoogleCloudDialogflowV2SessionEntityTypeSchema
>

export const GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema = Type.Object(
  {
    conversationProfile: Type.Optional(
      Type.String({
        description:
          'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Timestamp whe the request was created. The time is measured on server side.',
      }),
    ),
    participantRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('HUMAN_AGENT'),
          Type.Literal('AUTOMATED_AGENT'),
          Type.Literal('END_USER'),
        ],
        {
          description:
            'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
        },
      ),
    ),
    suggestionFeatureType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('ARTICLE_SUGGESTION'),
          Type.Literal('FAQ'),
          Type.Literal('SMART_REPLY'),
        ],
        { description: 'Required. The type of the suggestion feature to add or update.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadata',
    description: 'Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.',
  },
)

export type GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2SetSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema = Type.Object(
  {
    conversationModel: Type.Optional(
      Type.String({
        description:
          'The resource name of the conversation model. Format: `projects//conversationModels/`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Timestamp when the request to undeploy conversation model was submitted. The time is measured on server side.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2UndeployConversationModelOperationMetadata',
    description: 'Metadata for a ConversationModels.UndeployConversationModel operation.',
  },
)

export type GoogleCloudDialogflowV2UndeployConversationModelOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2UndeployConversationModelOperationMetadataSchema
>

export const GoogleCloudDialogflowV2WebhookRequestSchema = Type.Object(
  {
    originalDetectIntentRequest: Type.Optional(
      GoogleCloudDialogflowV2OriginalDetectIntentRequestSchema,
    ),
    queryResult: Type.Optional(GoogleCloudDialogflowV2QueryResultSchema),
    responseId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
      }),
    ),
    session: Type.Optional(
      Type.String({
        description:
          'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Format: `projects//agent/sessions/`, or `projects//agent/environments//users//sessions/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2WebhookRequest',
    description: 'The request message for a webhook call.',
  },
)

export type GoogleCloudDialogflowV2WebhookRequest = Static<
  typeof GoogleCloudDialogflowV2WebhookRequestSchema
>

export const GoogleCloudDialogflowV2WebhookResponseSchema = Type.Object(
  {
    followupEventInput: Type.Optional(GoogleCloudDialogflowV2EventInputSchema),
    fulfillmentMessages: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2IntentMessageSchema, {
        description:
          'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
      }),
    ),
    fulfillmentText: Type.Optional(
      Type.String({
        description:
          'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
      }),
    ),
    outputContexts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2ContextSchema, {
        description:
          'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
      }),
    ),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
      }),
    ),
    sessionEntityTypes: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2SessionEntityTypeSchema, {
        description:
          'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2WebhookResponse',
    description:
      'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
  },
)

export type GoogleCloudDialogflowV2WebhookResponse = Static<
  typeof GoogleCloudDialogflowV2WebhookResponseSchema
>

export const GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema = Type.Object(
  {
    entityType: Type.Optional(
      Type.String({
        description:
          'Optional. The [Dialogflow system entity type](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. If this is empty, Dialogflow could not annotate the phrase part with a system entity.',
      }),
    ),
    formattedValue: Type.Optional(
      Type.Any({
        description:
          'Optional. The [Dialogflow system entity formatted value ](https://cloud.google.com/dialogflow/docs/reference/system-entities) of this message part. For example for a system entity of type `@sys.unit-currency`, this may contain: { "amount": 5, "currency": "USD" } ',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'Required. A part of a message possibly annotated with an entity.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1AnnotatedMessagePart',
    description:
      'Represents a part of a message possibly annotated with an entity. The part can be an entity or purely a part of the message between two entities or message start/end.',
  },
)

export type GoogleCloudDialogflowV2beta1AnnotatedMessagePart = Static<
  typeof GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema
>

export const GoogleCloudDialogflowV2beta1ArticleAnswerSchema = Type.Object(
  {
    answerRecord: Type.Optional(
      Type.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      }),
    ),
    snippets: Type.Optional(
      Type.Array(Type.String(), { description: 'Output only. Article snippets.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The article title.' })),
    uri: Type.Optional(Type.String({ description: 'The article URI.' })),
  },
  { ref: 'GoogleCloudDialogflowV2beta1ArticleAnswer', description: 'Represents article answer.' },
)

export type GoogleCloudDialogflowV2beta1ArticleAnswer = Static<
  typeof GoogleCloudDialogflowV2beta1ArticleAnswerSchema
>

export const GoogleCloudDialogflowV2beta1EntityTypeEntitySchema = Type.Object(
  {
    synonyms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. A collection of value synonyms. For example, if the entity type is *vegetable*, and `value` is *scallions*, a synonym could be *green onions*. For `KIND_LIST` entity types: * This collection must contain exactly one synonym equal to `value`.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Required. The primary value associated with this entity entry. For example, if the entity type is *vegetable*, the value could be *scallions*. For `KIND_MAP` entity types: * A reference value to be used in place of synonyms. For `KIND_LIST` entity types: * A string that can contain references to other entity types (with or without aliases).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1EntityTypeEntity',
    description: 'An **entity entry** for an associated entity type.',
  },
)

export type GoogleCloudDialogflowV2beta1EntityTypeEntity = Static<
  typeof GoogleCloudDialogflowV2beta1EntityTypeEntitySchema
>

export const GoogleCloudDialogflowV2beta1EntityTypeSchema = Type.Object(
  {
    autoExpansionMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTO_EXPANSION_MODE_UNSPECIFIED'),
          Type.Literal('AUTO_EXPANSION_MODE_DEFAULT'),
        ],
        {
          description: 'Optional. Indicates whether the entity type can be automatically expanded.',
        },
      ),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. The name of the entity type.' }),
    ),
    enableFuzzyExtraction: Type.Optional(
      Type.Boolean({
        description: 'Optional. Enables fuzzy entity extraction during classification.',
      }),
    ),
    entities: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema, {
        description: 'Optional. The collection of entity entries associated with the entity type.',
      }),
    ),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('KIND_UNSPECIFIED'),
          Type.Literal('KIND_MAP'),
          Type.Literal('KIND_LIST'),
          Type.Literal('KIND_REGEXP'),
        ],
        { description: 'Required. Indicates the kind of entity type.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the entity type. Required for EntityTypes.UpdateEntityType and EntityTypes.BatchUpdateEntityTypes methods. Supported formats: - `projects//agent/entityTypes/` - `projects//locations//agent/entityTypes/`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1EntityType',
    description:
      'Each intent parameter has a type, called the entity type, which dictates exactly how data from an end-user expression is extracted. Dialogflow provides predefined system entities that can match many common types of data. For example, there are system entities for matching dates, times, colors, email addresses, and so on. You can also create your own custom entities for matching custom data. For example, you could define a vegetable entity that can match the types of vegetables available for purchase with a grocery store agent. For more information, see the [Entity guide](https://cloud.google.com/dialogflow/docs/entities-overview).',
  },
)

export type GoogleCloudDialogflowV2beta1EntityType = Static<
  typeof GoogleCloudDialogflowV2beta1EntityTypeSchema
>

export const GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema = Type.Object(
  {
    entityTypes: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1EntityTypeSchema, {
        description: 'The collection of updated or created entity types.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponse',
    description: 'The response message for EntityTypes.BatchUpdateEntityTypes.',
  },
)

export type GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponse = Static<
  typeof GoogleCloudDialogflowV2beta1BatchUpdateEntityTypesResponseSchema
>

export const GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema = Type.Object(
  {
    followupIntentName: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the followup intent. Format: `projects//agent/intents/`.',
      }),
    ),
    parentFollowupIntentName: Type.Optional(
      Type.String({
        description:
          "The unique identifier of the followup intent's parent. Format: `projects//agent/intents/`.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentFollowupIntentInfo',
    description: 'Represents a single followup intent in the chain.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentFollowupIntentInfo = Static<
  typeof GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema =
  Type.Object(
    { uri: Type.Optional(Type.String({ description: 'Required. The HTTP or HTTPS scheme URI.' })) },
    {
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriAction',
      description: 'Opens the given URI.',
    },
  )

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriAction = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema = Type.Object(
  {
    openUriAction: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonOpenUriActionSchema,
    ),
    title: Type.Optional(Type.String({ description: 'Required. The title of the button.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageBasicCardButton',
    description: 'The button object that appears at the bottom of a card.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCardButton = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageImageSchema = Type.Object(
  {
    accessibilityText: Type.Optional(
      Type.String({
        description:
          'A text description of the image to be used for accessibility, e.g., screen readers. Required if image_uri is set for CarouselSelect.',
      }),
    ),
    imageUri: Type.Optional(
      Type.String({ description: 'Optional. The public URI to an image file.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageImage',
    description: 'The image response message.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageImage = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageImageSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema, {
        description: 'Optional. The collection of card buttons.',
      }),
    ),
    formattedText: Type.Optional(
      Type.String({ description: 'Required, unless image is present. The body text of the card.' }),
    ),
    image: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    subtitle: Type.Optional(Type.String({ description: 'Optional. The subtitle of the card.' })),
    title: Type.Optional(Type.String({ description: 'Optional. The title of the card.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageBasicCard',
    description: 'The basic card message. Useful for displaying information.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageBasicCard = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema =
  Type.Object(
    {
      url: Type.Optional(Type.String({ description: 'Required. URL' })),
      urlTypeHint: Type.Optional(
        Type.Union(
          [
            Type.Literal('URL_TYPE_HINT_UNSPECIFIED'),
            Type.Literal('AMP_ACTION'),
            Type.Literal('AMP_CONTENT'),
          ],
          {
            description:
              'Optional. Specifies the type of viewer that is used when opening the URL. Defaults to opening via web browser.',
          },
        ),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction',
      description: 'Actions on Google action to open a given url.',
    },
  )

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlAction =
  Static<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema =
  Type.Object(
    {
      description: Type.Optional(
        Type.String({
          description: 'Optional. Description of the carousel item. Maximum of four lines of text.',
        }),
      ),
      footer: Type.Optional(
        Type.String({
          description:
            'Optional. Text that appears at the bottom of the Browse Carousel Card. Maximum of one line of text.',
        }),
      ),
      image: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
      openUriAction: Type.Optional(
        GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemOpenUrlActionSchema,
      ),
      title: Type.Optional(
        Type.String({
          description: 'Required. Title of the carousel item. Maximum of two lines of text.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItem',
      description: 'Browsing carousel tile',
    },
  )

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItem =
  Static<
    typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema = Type.Object(
  {
    imageDisplayOptions: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMAGE_DISPLAY_OPTIONS_UNSPECIFIED'),
          Type.Literal('GRAY'),
          Type.Literal('WHITE'),
          Type.Literal('CROPPED'),
          Type.Literal('BLURRED_BACKGROUND'),
        ],
        {
          description:
            'Optional. Settings for displaying the image. Applies to every image in items.',
        },
      ),
    ),
    items: Type.Optional(
      Type.Array(
        GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardBrowseCarouselCardItemSchema,
        {
          description:
            'Required. List of items in the Browse Carousel Card. Minimum of two items, maximum of ten.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCard',
    description:
      'Browse Carousel Card for Actions on Google. https://developers.google.com/actions/assistant/responses#browsing_carousel',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCard = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema = Type.Object(
  {
    postback: Type.Optional(
      Type.String({
        description: 'Optional. The text to send back to the Dialogflow API or a URI to open.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Optional. The text to show on the button.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageCardButton',
    description: 'Optional. Contains information about a button.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageCardButton = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCardSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageCardButtonSchema, {
        description: 'Optional. The collection of card buttons.',
      }),
    ),
    imageUri: Type.Optional(
      Type.String({ description: 'Optional. The public URI to an image file for the card.' }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'Optional. The subtitle of the card.' })),
    title: Type.Optional(Type.String({ description: 'Optional. The title of the card.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageCard',
    description: 'The card response message.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageCard = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Required. A unique key that will be sent back to the agent if this response is given.',
      }),
    ),
    synonyms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of synonyms that can also be used to trigger this item in dialog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfo',
    description: 'Additional info about the select item for when it is triggered in a dialog.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfo = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. The body text of the card.' }),
    ),
    image: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    info: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema),
    title: Type.Optional(Type.String({ description: 'Required. Title of the carousel item.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItem',
    description: 'An item in the carousel.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItem = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectItemSchema, {
        description: 'Required. Carousel items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageCarouselSelect',
    description: 'The card for presenting a carousel of options to select from.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageCarouselSelect = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema = Type.Object(
  {
    destinationName: Type.Optional(
      Type.String({
        description: 'Required. The name of the app or site this chip is linking to.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The URI of the app or site to open when the user taps the suggestion chip.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestion',
    description:
      'The suggestion chip message that allows the user to jump out to the app or website associated with this agent.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestion = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. The main text describing the item.' }),
    ),
    image: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    info: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageSelectItemInfoSchema),
    title: Type.Optional(Type.String({ description: 'Required. The title of the list item.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageListSelectItem',
    description: 'An item in the list.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageListSelectItem = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageListSelectItemSchema, {
        description: 'Required. List items.',
      }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'Optional. Subtitle of the list.' })),
    title: Type.Optional(Type.String({ description: 'Optional. The overall title of the list.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageListSelect',
    description: 'The card for presenting a list of options to select from.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageListSelect = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema =
  Type.Object(
    {
      contentUrl: Type.Optional(
        Type.String({ description: 'Required. Url where the media is stored.' }),
      ),
      description: Type.Optional(
        Type.String({ description: 'Optional. Description of media card.' }),
      ),
      icon: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
      largeImage: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
      name: Type.Optional(Type.String({ description: 'Required. Name of media card.' })),
    },
    {
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObject',
      description: 'Response media object for media content card.',
    },
  )

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObject = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema = Type.Object(
  {
    mediaObjects: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageMediaContentResponseMediaObjectSchema, {
        description: 'Required. List of media objects.',
      }),
    ),
    mediaType: Type.Optional(
      Type.Union([Type.Literal('RESPONSE_MEDIA_TYPE_UNSPECIFIED'), Type.Literal('AUDIO')], {
        description: 'Optional. What type of media is the content (ie "audio").',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageMediaContent',
    description: 'The media content card for Actions on Google.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageMediaContent = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema = Type.Object(
  {
    quickReplies: Type.Optional(
      Type.Array(Type.String(), { description: 'Optional. The collection of quick replies.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Optional. The title of the collection of quick replies.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageQuickReplies',
    description: 'The quick replies response message.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageQuickReplies = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema = Type.Object(
  {
    fileUri: Type.Optional(
      Type.String({
        description:
          'Required. Publicly reachable URI of the file. The RBM platform determines the MIME type of the file from the content-type field in the HTTP headers when the platform fetches the file. The content-type field must be present and accurate in the HTTP response from the URL.',
      }),
    ),
    height: Type.Optional(
      Type.Union(
        [
          Type.Literal('HEIGHT_UNSPECIFIED'),
          Type.Literal('SHORT'),
          Type.Literal('MEDIUM'),
          Type.Literal('TALL'),
        ],
        {
          description:
            'Required for cards with vertical orientation. The height of the media within a rich card with a vertical layout. For a standalone card with horizontal layout, height is not customizable, and this field is ignored.',
        },
      ),
    ),
    thumbnailUri: Type.Optional(
      Type.String({
        description:
          "Optional. Publicly reachable URI of the thumbnail.If you don't provide a thumbnail URI, the RBM platform displays a blank placeholder thumbnail until the user's device downloads the file. Depending on the user's setting, the file may not download automatically and may require the user to tap a download button.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMedia',
    description:
      "Rich Business Messaging (RBM) Media displayed in Cards The following media-types are currently supported: Image Types * image/jpeg * image/jpg' * image/gif * image/png Video Types * video/h263 * video/m4v * video/mp4 * video/mpeg * video/mpeg4 * video/webm",
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMedia = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema =
  Type.Object(
    {
      phoneNumber: Type.Optional(
        Type.String({
          description:
            'Required. The phone number to fill in the default dialer app. This field should be in [E.164](https://en.wikipedia.org/wiki/E.164) format. An example of a correctly formatted phone number: +15556767888.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDial',
      description:
        "Opens the user's default dialer app with the specified phone number but does not dial automatically.",
    },
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDial =
  Static<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema =
  Type.Object(
    {
      uri: Type.Optional(
        Type.String({ description: 'Required. The uri to open on the user device' }),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUri',
      description:
        "Opens the user's default web browser app to the specified uri If the user has an app installed that is registered as the default handler for the URL, then this app will be opened instead, and its icon will be used in the suggested action UI.",
    },
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUri =
  Static<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocation',
      description:
        "Opens the device's location chooser so the user can pick a location to send back to the agent.",
    },
  )

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocation =
  Static<
    typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema
  >

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema = Type.Object(
  {
    dial: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionDialSchema,
    ),
    openUrl: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionOpenUriSchema,
    ),
    postbackData: Type.Optional(
      Type.String({
        description:
          'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested action. This data will be also forwarded to webhook to allow performing custom business logic.',
      }),
    ),
    shareLocation: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionRbmSuggestedActionShareLocationSchema,
    ),
    text: Type.Optional(Type.String({ description: 'Text to display alongside the action.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedAction',
    description:
      'Rich Business Messaging (RBM) suggested client-side action that the user can choose from the card.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedAction = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema = Type.Object(
  {
    postbackData: Type.Optional(
      Type.String({
        description:
          'Opaque payload that the Dialogflow receives in a user event when the user taps the suggested reply. This data will be also forwarded to webhook to allow performing custom business logic.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Suggested reply text.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReply',
    description:
      'Rich Business Messaging (RBM) suggested reply that the user can click instead of typing in their own response.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReply = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema = Type.Object(
  {
    action: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedActionSchema),
    reply: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestedReplySchema),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestion',
    description:
      'Rich Business Messaging (RBM) suggestion. Suggestions allow user to easily select/click a predefined response or perform an action (like opening a web uri).',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestion = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the card (at most 2000 bytes). At least one of the title, description or media must be set.',
      }),
    ),
    media: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentRbmMediaSchema),
    suggestions: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema, {
        description: 'Optional. List of suggestions to include in the card.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title of the card (at most 200 bytes). At least one of the title, description or media must be set.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmCardContent',
    description: 'Rich Business Messaging (RBM) Card content',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCardContent = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema = Type.Object(
  {
    cardContents: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema, {
        description:
          'Required. The cards in the carousel. A carousel must have at least 2 cards and at most 10.',
      }),
    ),
    cardWidth: Type.Optional(
      Type.Union(
        [Type.Literal('CARD_WIDTH_UNSPECIFIED'), Type.Literal('SMALL'), Type.Literal('MEDIUM')],
        { description: 'Required. The width of the cards in the carousel.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCard',
    description:
      'Carousel Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. If you want to show a single card with more control over the layout, please use RbmStandaloneCard instead.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCard = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema = Type.Object(
  {
    cardContent: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmCardContentSchema),
    cardOrientation: Type.Optional(
      Type.Union(
        [
          Type.Literal('CARD_ORIENTATION_UNSPECIFIED'),
          Type.Literal('HORIZONTAL'),
          Type.Literal('VERTICAL'),
        ],
        { description: 'Required. Orientation of the card.' },
      ),
    ),
    thumbnailImageAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('THUMBNAIL_IMAGE_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('LEFT'),
          Type.Literal('RIGHT'),
        ],
        {
          description:
            'Required if orientation is horizontal. Image preview alignment for standalone cards with horizontal layout.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCard',
    description:
      'Standalone Rich Business Messaging (RBM) rich card. Rich cards allow you to respond to users with more vivid content, e.g. with media and suggestions. You can group multiple rich cards into one using RbmCarouselCard but carousel cards will give you less control over the card layout.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCard = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema = Type.Object(
  {
    rbmSuggestion: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageRbmSuggestionSchema, {
        description: 'Optional. One or more suggestions to show to the user.',
      }),
    ),
    text: Type.Optional(
      Type.String({ description: 'Required. Text sent and displayed to the user.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageRbmText',
    description: 'Rich Business Messaging (RBM) text response with suggestions.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageRbmText = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema = Type.Object(
  {
    displayText: Type.Optional(Type.String({ description: 'Optional. The text to display.' })),
    ssml: Type.Optional(
      Type.String({
        description:
          'One of text_to_speech or ssml must be provided. Structured spoken response to the user in the SSML format. Mutually exclusive with text_to_speech.',
      }),
    ),
    textToSpeech: Type.Optional(
      Type.String({
        description:
          'One of text_to_speech or ssml must be provided. The plain text of the speech output. Mutually exclusive with ssml.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageSimpleResponse',
    description: 'The simple response message containing speech or text.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponse = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema = Type.Object(
  {
    simpleResponses: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageSimpleResponseSchema, {
        description: 'Required. The list of simple responses.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageSimpleResponses',
    description:
      'The collection of simple response candidates. This message in `QueryResult.fulfillment_messages` and `WebhookResponse.fulfillment_messages` should contain only one `SimpleResponse`.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageSimpleResponses = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({ description: 'Required. The text shown the in the suggestion chip.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageSuggestion',
    description:
      'The suggestion chip message that the user can tap to quickly post a reply to the conversation.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestion = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema = Type.Object(
  {
    suggestions: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageSuggestionSchema, {
        description: 'Required. The list of suggested replies.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageSuggestions',
    description: 'The collection of suggestions.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageSuggestions = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema = Type.Object(
  {
    header: Type.Optional(Type.String({ description: 'Required. Column heading.' })),
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('LEADING'),
          Type.Literal('CENTER'),
          Type.Literal('TRAILING'),
        ],
        { description: 'Optional. Defines text alignment for all cells in this column.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageColumnProperties',
    description: 'Column properties for TableCard.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageColumnProperties = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'Required. Text in this cell.' })) },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageTableCardCell',
    description: 'Cell of TableCardRow.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardCell = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema = Type.Object(
  {
    cells: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageTableCardCellSchema, {
        description: 'Optional. List of cells that make up this row.',
      }),
    ),
    dividerAfter: Type.Optional(
      Type.Boolean({ description: 'Optional. Whether to add a visual divider after this row.' }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageTableCardRow',
    description: 'Row of TableCard.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageTableCardRow = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageBasicCardButtonSchema, {
        description: 'Optional. List of buttons for the card.',
      }),
    ),
    columnProperties: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageColumnPropertiesSchema, {
        description: 'Optional. Display properties for the columns in this table.',
      }),
    ),
    image: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    rows: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageTableCardRowSchema, {
        description: 'Optional. Rows in this table of data.',
      }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'Optional. Subtitle to the title.' })),
    title: Type.Optional(Type.String({ description: 'Required. Title of the card.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageTableCard',
    description: 'Table card for Actions on Google.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageTableCard = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema = Type.Object(
  {
    audioUri: Type.Optional(
      Type.String({
        description:
          'Required. URI to a Google Cloud Storage object containing the audio to play, e.g., "gs://bucket/object". The object must contain a single channel (mono) of linear PCM audio (2 bytes / sample) at 8kHz. This object must be readable by the `service-@gcp-sa-dialogflow.iam.gserviceaccount.com` service account where is the number of the Telephony Gateway project (usually the same as the Dialogflow agent project). If the Google Cloud Storage bucket is in the Telephony Gateway project, this permission is added by default when enabling the Dialogflow V2 API. For audio from other sources, consider using the `TelephonySynthesizeSpeech` message with SSML.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudio',
    description: 'Plays audio from a file in Telephony Gateway.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudio = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema = Type.Object(
  {
    ssml: Type.Optional(
      Type.String({
        description:
          'The SSML to be synthesized. For more information, see [SSML](https://developers.google.com/actions/reference/ssml).',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The raw text to be synthesized.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeech',
    description:
      'Synthesizes speech and plays back the synthesized audio to the caller in Telephony Gateway. Telephony Gateway takes the synthesizer settings from `DetectIntentResponse.output_audio_config` which can either be set at request-level or can come from the agent-level synthesizer config.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeech = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'Required. The phone number to transfer the call to in [E.164 format](https://en.wikipedia.org/wiki/E.164). We currently only allow transferring to US numbers (+1xxxyyyzzzz).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCall',
    description: 'Transfers the call in Telephony Gateway.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCall = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageTextSchema = Type.Object(
  {
    text: Type.Optional(
      Type.Array(Type.String(), {
        description: "Optional. The collection of the agent's responses.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessageText',
    description: 'The text response message.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessageText = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageTextSchema
>

export const GoogleCloudDialogflowV2beta1IntentMessageSchema = Type.Object(
  {
    basicCard: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageBasicCardSchema),
    browseCarouselCard: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageBrowseCarouselCardSchema,
    ),
    card: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageCardSchema),
    carouselSelect: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageCarouselSelectSchema),
    image: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageImageSchema),
    linkOutSuggestion: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageLinkOutSuggestionSchema,
    ),
    listSelect: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageListSelectSchema),
    mediaContent: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageMediaContentSchema),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'A custom platform-specific response.',
      }),
    ),
    platform: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_UNSPECIFIED'),
          Type.Literal('FACEBOOK'),
          Type.Literal('SLACK'),
          Type.Literal('TELEGRAM'),
          Type.Literal('KIK'),
          Type.Literal('SKYPE'),
          Type.Literal('LINE'),
          Type.Literal('VIBER'),
          Type.Literal('ACTIONS_ON_GOOGLE'),
          Type.Literal('TELEPHONY'),
          Type.Literal('GOOGLE_HANGOUTS'),
        ],
        { description: 'Optional. The platform that this message is intended for.' },
      ),
    ),
    quickReplies: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageQuickRepliesSchema),
    rbmCarouselRichCard: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmCarouselCardSchema,
    ),
    rbmStandaloneRichCard: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageRbmStandaloneCardSchema,
    ),
    rbmText: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageRbmTextSchema),
    simpleResponses: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageSimpleResponsesSchema),
    suggestions: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageSuggestionsSchema),
    tableCard: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageTableCardSchema),
    telephonyPlayAudio: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageTelephonyPlayAudioSchema,
    ),
    telephonySynthesizeSpeech: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageTelephonySynthesizeSpeechSchema,
    ),
    telephonyTransferCall: Type.Optional(
      GoogleCloudDialogflowV2beta1IntentMessageTelephonyTransferCallSchema,
    ),
    text: Type.Optional(GoogleCloudDialogflowV2beta1IntentMessageTextSchema),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentMessage',
    description: 'Corresponds to the `Response` field in the Dialogflow console.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentMessage = Static<
  typeof GoogleCloudDialogflowV2beta1IntentMessageSchema
>

export const GoogleCloudDialogflowV2beta1ContextSchema = Type.Object(
  {
    lifespanCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of conversational query requests after which the context expires. The default is `0`. If set to `0`, the context expires immediately. Contexts expire automatically after 20 minutes if there are no matching queries.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier of the context. Supported formats: - `projects//agent/sessions//contexts/`, - `projects//locations//agent/sessions//contexts/`, - `projects//agent/environments//users//sessions//contexts/`, - `projects//locations//agent/environments//users//sessions//contexts/`, The `Context ID` is always converted to lowercase, may only contain characters in a-zA-Z0-9_-% and may be at most 250 bytes long. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. The following context names are reserved for internal use by Dialogflow. You should not use these contexts or create contexts with these names: * `__system_counters__` * `*_id_dialog_context` * `*_dialog_params_size`",
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "Optional. The collection of parameters associated with this context. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1Context',
    description:
      'Dialogflow contexts are similar to natural language context. If a person says to you "they are orange", you need context in order to understand what "they" is referring to. Similarly, for Dialogflow to handle an end-user expression like that, it needs to be provided with context in order to correctly match an intent. Using contexts, you can control the flow of a conversation. You can configure contexts for an intent by setting input and output contexts, which are identified by string names. When an intent is matched, any configured output contexts for that intent become active. While any contexts are active, Dialogflow is more likely to match intents that are configured with input contexts that correspond to the currently active contexts. For more information about context, see the [Contexts guide](https://cloud.google.com/dialogflow/docs/contexts-overview).',
  },
)

export type GoogleCloudDialogflowV2beta1Context = Static<
  typeof GoogleCloudDialogflowV2beta1ContextSchema
>

export const GoogleCloudDialogflowV2beta1IntentParameterSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description:
          'Optional. The default value to use when the `value` yields an empty result. Default values can be extracted from contexts by using the following syntax: `#context_name.parameter_name`.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. The name of the parameter.' }),
    ),
    entityTypeDisplayName: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the entity type, prefixed with `@`, that describes values of the parameter. If the parameter is required, this must be provided.',
      }),
    ),
    isList: Type.Optional(
      Type.Boolean({
        description: 'Optional. Indicates whether the parameter represents a list of values.',
      }),
    ),
    mandatory: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether the parameter is required. That is, whether the intent cannot be completed without collecting the parameter value.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The unique identifier of this parameter.' })),
    prompts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The collection of prompts that the agent can present to the user in order to collect a value for the parameter.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Optional. The definition of the parameter value. It can be: - a constant string, - a parameter value defined as `$parameter_name`, - an original parameter value defined as `$parameter_name.original`, - a parameter value from some context defined as `#context_name.parameter_name`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentParameter',
    description: 'Represents intent parameters.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentParameter = Static<
  typeof GoogleCloudDialogflowV2beta1IntentParameterSchema
>

export const GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          'Optional. The parameter name for the value extracted from the annotated part of the example. This field is required for annotated parts of the training phrase.',
      }),
    ),
    entityType: Type.Optional(
      Type.String({
        description:
          'Optional. The entity type name prefixed with `@`. This field is required for annotated parts of the training phrase.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Required. The text for this part.' })),
    userDefined: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether the text was manually annotated. This field is set to true when the Dialogflow Console is used to manually annotate the part. When creating an annotated part with the API, you must set this to true.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentTrainingPhrasePart',
    description: 'Represents a part of a training phrase.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrasePart = Static<
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema
>

export const GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Output only. The unique identifier of this training phrase.' }),
    ),
    parts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentTrainingPhrasePartSchema, {
        description:
          'Required. The ordered list of training phrase parts. The parts are concatenated in order to form the training phrase. Note: The API does not automatically annotate training phrases like the Dialogflow Console does. Note: Do not forget to include whitespace at part boundaries, so the training phrase is well formatted when the parts are concatenated. If the training phrase does not need to be annotated with parameters, you just need a single part with only the Part.text field set. If you want to annotate the training phrase, you must create multiple parts, where the fields of each part are populated in one of two ways: - `Part.text` is set to a part of the phrase that has no parameters. - `Part.text` is set to a part of the phrase that you want to annotate, and the `entity_type`, `alias`, and `user_defined` fields are all set.',
      }),
    ),
    timesAddedCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Indicates how many times this example was added to the intent. Each time a developer adds an existing sample by editing an intent or training, this counter is increased.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('EXAMPLE'), Type.Literal('TEMPLATE')],
        { description: 'Required. The type of the training phrase.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1IntentTrainingPhrase',
    description: 'Represents an example that the agent is trained on.',
  },
)

export type GoogleCloudDialogflowV2beta1IntentTrainingPhrase = Static<
  typeof GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema
>

export const GoogleCloudDialogflowV2beta1IntentSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the action associated with the intent. Note: The action name must not contain whitespaces.',
      }),
    ),
    defaultResponsePlatforms: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PLATFORM_UNSPECIFIED'),
          Type.Literal('FACEBOOK'),
          Type.Literal('SLACK'),
          Type.Literal('TELEGRAM'),
          Type.Literal('KIK'),
          Type.Literal('SKYPE'),
          Type.Literal('LINE'),
          Type.Literal('VIBER'),
          Type.Literal('ACTIONS_ON_GOOGLE'),
          Type.Literal('TELEPHONY'),
          Type.Literal('GOOGLE_HANGOUTS'),
        ]),
        {
          description:
            'Optional. The list of platforms for which the first responses will be copied from the messages in PLATFORM_UNSPECIFIED (i.e. default platform).',
        },
      ),
    ),
    displayName: Type.Optional(Type.String({ description: 'Required. The name of this intent.' })),
    endInteraction: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The collection of event names that trigger the intent. If the collection of input contexts is not empty, all of the contexts must be present in the active user session for an event to trigger this intent. Event names are limited to 150 characters.',
      }),
    ),
    followupIntentInfo: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentFollowupIntentInfoSchema, {
        description:
          'Output only. Information about all followup intents that have this intent as a direct or indirect parent. We populate this field only in the output.',
        readOnly: true,
      }),
    ),
    inputContextNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of context names required for this intent to be triggered. Formats: - `projects//agent/sessions/-/contexts/` - `projects//locations//agent/sessions/-/contexts/`',
      }),
    ),
    isFallback: Type.Optional(
      Type.Boolean({ description: 'Optional. Indicates whether this is a fallback intent.' }),
    ),
    liveAgentHandoff: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema, {
        description:
          'Optional. The collection of rich messages corresponding to the `Response` field in the Dialogflow console.',
      }),
    ),
    mlDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether Machine Learning is disabled for the intent. Note: If `ml_disabled` setting is set to true, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off.',
      }),
    ),
    mlEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether Machine Learning is enabled for the intent. Note: If `ml_enabled` setting is set to false, then this intent is not taken into account during inference in `ML ONLY` match mode. Also, auto-markup in the UI is turned off. DEPRECATED! Please use `ml_disabled` field instead. NOTE: If both `ml_enabled` and `ml_disabled` are either not set or false, then the default value is determined as follows: - Before April 15th, 2018 the default is: ml_enabled = false / ml_disabled = true. - After April 15th, 2018 the default is: ml_enabled = true / ml_disabled = false.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. The unique identifier of this intent. Required for Intents.UpdateIntent and Intents.BatchUpdateIntents methods. Supported formats: - `projects//agent/intents/` - `projects//locations//agent/intents/`',
      }),
    ),
    outputContexts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1ContextSchema, {
        description:
          'Optional. The collection of contexts that are activated when the intent is matched. Context messages in this collection should not set the parameters field. Setting the `lifespan_count` to 0 will reset the context when the intent is matched. Format: `projects//agent/sessions/-/contexts/`.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentParameterSchema, {
        description: 'Optional. The collection of parameters associated with the intent.',
      }),
    ),
    parentFollowupIntentName: Type.Optional(
      Type.String({
        description:
          'Optional. The unique identifier of the parent intent in the chain of followup intents. You can set this field when creating an intent, for example with CreateIntent or BatchUpdateIntents, in order to make this intent a followup intent. It identifies the parent followup intent. Format: `projects//agent/intents/`.',
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'Optional. The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
      }),
    ),
    resetContexts: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether to delete all contexts in the current session when this intent is matched.',
      }),
    ),
    rootFollowupIntentName: Type.Optional(
      Type.String({
        description:
          'Output only. The unique identifier of the root intent in the chain of followup intents. It identifies the correct followup intents chain for this intent. Format: `projects//agent/intents/`.',
        readOnly: true,
      }),
    ),
    trainingPhrases: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentTrainingPhraseSchema, {
        description: 'Optional. The collection of examples that the agent is trained on.',
      }),
    ),
    webhookState: Type.Optional(
      Type.Union(
        [
          Type.Literal('WEBHOOK_STATE_UNSPECIFIED'),
          Type.Literal('WEBHOOK_STATE_ENABLED'),
          Type.Literal('WEBHOOK_STATE_ENABLED_FOR_SLOT_FILLING'),
        ],
        { description: 'Optional. Indicates whether webhooks are enabled for the intent.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1Intent',
    description:
      "An intent categorizes an end-user's intention for one conversation turn. For each agent, you define many intents, where your combined intents can handle a complete conversation. When an end-user writes or says something, referred to as an end-user expression or end-user input, Dialogflow matches the end-user input to the best intent in your agent. Matching an intent is also known as intent classification. For more information, see the [intent guide](https://cloud.google.com/dialogflow/docs/intents-overview).",
  },
)

export type GoogleCloudDialogflowV2beta1Intent = Static<
  typeof GoogleCloudDialogflowV2beta1IntentSchema
>

export const GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema = Type.Object(
  {
    intents: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentSchema, {
        description: 'The collection of updated or created intents.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponse',
    description: 'The response message for Intents.BatchUpdateIntents.',
  },
)

export type GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponse = Static<
  typeof GoogleCloudDialogflowV2beta1BatchUpdateIntentsResponseSchema
>

export const GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema =
  Type.Object(
    {
      conversationProfile: Type.Optional(
        Type.String({
          description:
            'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
        }),
      ),
      createTime: Type.Optional(
        Type.String({
          description:
            'Timestamp whe the request was created. The time is measured on server side.',
        }),
      ),
      participantRole: Type.Optional(
        Type.Union(
          [
            Type.Literal('ROLE_UNSPECIFIED'),
            Type.Literal('HUMAN_AGENT'),
            Type.Literal('AUTOMATED_AGENT'),
            Type.Literal('END_USER'),
          ],
          {
            description:
              'Required. The participant role to remove the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
          },
        ),
      ),
      suggestionFeatureType: Type.Optional(
        Type.Union(
          [
            Type.Literal('TYPE_UNSPECIFIED'),
            Type.Literal('ARTICLE_SUGGESTION'),
            Type.Literal('FAQ'),
            Type.Literal('SMART_REPLY'),
            Type.Literal('CONVERSATION_SUMMARIZATION'),
          ],
          { description: 'Required. The type of the suggestion feature to remove.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadata',
      description: 'Metadata for a ConversationProfile.ClearSuggestionFeatureConfig operation.',
    },
  )

export type GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2beta1ClearSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1MessageAnnotationSchema = Type.Object(
  {
    containEntities: Type.Optional(
      Type.Boolean({
        description: 'Required. Indicates whether the text message contains entities.',
      }),
    ),
    parts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1AnnotatedMessagePartSchema, {
        description:
          'Optional. The collection of annotated message parts ordered by their position in the message. You can recover the annotated message by concatenating [AnnotatedMessagePart.text].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1MessageAnnotation',
    description: 'Represents the result of annotation for the message.',
  },
)

export type GoogleCloudDialogflowV2beta1MessageAnnotation = Static<
  typeof GoogleCloudDialogflowV2beta1MessageAnnotationSchema
>

export const GoogleCloudDialogflowV2beta1SentimentSchema = Type.Object(
  {
    magnitude: Type.Optional(
      Type.Number({
        description:
          'A non-negative number in the [0, +inf) range, which represents the absolute magnitude of sentiment, regardless of score (positive or negative).',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'Sentiment score between -1.0 (negative sentiment) and 1.0 (positive sentiment).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1Sentiment',
    description:
      'The sentiment, such as positive/negative feeling or association, for a unit of analysis, such as the query text. See: https://cloud.google.com/natural-language/docs/basics#interpreting_sentiment_analysis_values for how to interpret the result.',
  },
)

export type GoogleCloudDialogflowV2beta1Sentiment = Static<
  typeof GoogleCloudDialogflowV2beta1SentimentSchema
>

export const GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema = Type.Object(
  { queryTextSentiment: Type.Optional(GoogleCloudDialogflowV2beta1SentimentSchema) },
  {
    ref: 'GoogleCloudDialogflowV2beta1SentimentAnalysisResult',
    description:
      "The result of sentiment analysis. Sentiment analysis inspects user input and identifies the prevailing subjective opinion, especially to determine a user's attitude as positive, negative, or neutral. For Participants.DetectIntent, it needs to be configured in DetectIntentRequest.query_params. For Participants.StreamingDetectIntent, it needs to be configured in StreamingDetectIntentRequest.query_params. And for Participants.AnalyzeContent and Participants.StreamingAnalyzeContent, it needs to be configured in ConversationProfile.human_agent_assistant_config",
  },
)

export type GoogleCloudDialogflowV2beta1SentimentAnalysisResult = Static<
  typeof GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema
>

export const GoogleCloudDialogflowV2beta1MessageSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Required. The message content.' })),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the message was created in Contact Center AI.',
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The message language. This should be a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      }),
    ),
    messageAnnotation: Type.Optional(GoogleCloudDialogflowV2beta1MessageAnnotationSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. The unique identifier of the message. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
    participant: Type.Optional(
      Type.String({
        description: 'Output only. The participant that sends this message.',
        readOnly: true,
      }),
    ),
    participantRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('HUMAN_AGENT'),
          Type.Literal('AUTOMATED_AGENT'),
          Type.Literal('END_USER'),
        ],
        { description: 'Output only. The role of the participant.', readOnly: true },
      ),
    ),
    sendTime: Type.Optional(
      Type.String({ description: 'Optional. The time when the message was sent.' }),
    ),
    sentimentAnalysis: Type.Optional(GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1Message',
    description: 'Represents a message posted into a conversation.',
  },
)

export type GoogleCloudDialogflowV2beta1Message = Static<
  typeof GoogleCloudDialogflowV2beta1MessageSchema
>

export const GoogleCloudDialogflowV2beta1ConversationEventSchema = Type.Object(
  {
    conversation: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier of the conversation this notification refers to. Format: `projects//conversations/`.',
      }),
    ),
    errorStatus: Type.Optional(GoogleRpcStatusSchema),
    newMessagePayload: Type.Optional(GoogleCloudDialogflowV2beta1MessageSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('CONVERSATION_STARTED'),
          Type.Literal('CONVERSATION_FINISHED'),
          Type.Literal('HUMAN_INTERVENTION_NEEDED'),
          Type.Literal('NEW_MESSAGE'),
          Type.Literal('UNRECOVERABLE_ERROR'),
        ],
        { description: 'Required. The type of the event that this notification refers to.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1ConversationEvent',
    description:
      'Represents a notification sent to Pub/Sub subscribers for conversation lifecycle events.',
  },
)

export type GoogleCloudDialogflowV2beta1ConversationEvent = Static<
  typeof GoogleCloudDialogflowV2beta1ConversationEventSchema
>

export const GoogleCloudDialogflowV2beta1EventInputSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. The language of this query. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes. Note that queries in the same session do not necessarily need to specify the same language. This field is ignored when used in the context of a WebhookResponse.followup_event_input field, because the language was already defined in the originating detect intent request.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Required. The unique identifier of the event.' }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "The collection of parameters associated with the event. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1EventInput',
    description:
      'Events allow for matching intents by event name instead of the natural language input. For instance, input `` can trigger a personalized welcome response. The parameter `name` may be used by the agent in the response: `"Hello #welcome_event.name! What can I do for you today?"`.',
  },
)

export type GoogleCloudDialogflowV2beta1EventInput = Static<
  typeof GoogleCloudDialogflowV2beta1EventInputSchema
>

export const GoogleCloudDialogflowV2beta1ExportAgentResponseSchema = Type.Object(
  {
    agentContent: Type.Optional(
      Type.String({ description: 'Zip compressed raw byte content for agent.' }),
    ),
    agentUri: Type.Optional(
      Type.String({
        description:
          'The URI to a file containing the exported agent. This field is populated only if `agent_uri` is specified in `ExportAgentRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1ExportAgentResponse',
    description: 'The response message for Agents.ExportAgent.',
  },
)

export type GoogleCloudDialogflowV2beta1ExportAgentResponse = Static<
  typeof GoogleCloudDialogflowV2beta1ExportAgentResponseSchema
>

export const GoogleCloudDialogflowV2beta1GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The Google Cloud Storage URIs for the output. A URI is of the form: gs://bucket/object-prefix-or-name Whether a prefix or name is used depends on the use case. The requesting user must have "write-permission" to the bucket.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1GcsDestination',
    description: 'Google Cloud Storage location for the output.',
  },
)

export type GoogleCloudDialogflowV2beta1GcsDestination = Static<
  typeof GoogleCloudDialogflowV2beta1GcsDestinationSchema
>

export const GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema = Type.Object(
  { exportedGcsDestination: Type.Optional(GoogleCloudDialogflowV2beta1GcsDestinationSchema) },
  {
    ref: 'GoogleCloudDialogflowV2beta1ExportOperationMetadata',
    description: 'Metadata related to the Export Data Operations (e.g. ExportDocument).',
  },
)

export type GoogleCloudDialogflowV2beta1ExportOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1FaqAnswerSchema = Type.Object(
  {
    answer: Type.Optional(
      Type.String({ description: 'The piece of text from the `source` knowledge base document.' }),
    ),
    answerRecord: Type.Optional(
      Type.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query, range from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map that contains metadata about the answer and the document from which it originates.',
      }),
    ),
    question: Type.Optional(Type.String({ description: 'The corresponding FAQ question.' })),
    source: Type.Optional(
      Type.String({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//locations//agent/knowledgeBases//documents/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1FaqAnswer',
    description: 'Represents answer from "frequently asked questions".',
  },
)

export type GoogleCloudDialogflowV2beta1FaqAnswer = Static<
  typeof GoogleCloudDialogflowV2beta1FaqAnswerSchema
>

export const GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema = Type.Object(
  {
    articleAnswers: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1ArticleAnswerSchema, {
        description: 'Output only. Articles ordered by score in descending order.',
      }),
    ),
    contextSize: Type.Optional(
      Type.Integer({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestArticlesResponse.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    latestMessage: Type.Optional(
      Type.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1SuggestArticlesResponse',
    description: 'The response message for Participants.SuggestArticles.',
  },
)

export type GoogleCloudDialogflowV2beta1SuggestArticlesResponse = Static<
  typeof GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema
>

export const GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema = Type.Object(
  {
    contextSize: Type.Optional(
      Type.Integer({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestFaqAnswersRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    faqAnswers: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1FaqAnswerSchema, {
        description: 'Output only. Answers extracted from FAQ documents.',
      }),
    ),
    latestMessage: Type.Optional(
      Type.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponse',
    description: 'The request message for Participants.SuggestFaqAnswers.',
  },
)

export type GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponse = Static<
  typeof GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema
>

export const GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema = Type.Object(
  {
    answerRecord: Type.Optional(
      Type.String({
        description:
          'The name of answer record, in the format of "projects//locations//answerRecords/"',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({
        description:
          "Smart reply confidence. The system's confidence score that this reply is a good match for this conversation, as a value from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    reply: Type.Optional(Type.String({ description: 'The content of the reply.' })),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1SmartReplyAnswer',
    description: 'Represents a smart reply answer.',
  },
)

export type GoogleCloudDialogflowV2beta1SmartReplyAnswer = Static<
  typeof GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema
>

export const GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema = Type.Object(
  {
    contextSize: Type.Optional(
      Type.Integer({
        description:
          "Number of messages prior to and including latest_message to compile the suggestion. It may be smaller than the SuggestSmartRepliesRequest.context_size field in the request if there aren't that many messages in the conversation.",
      }),
    ),
    latestMessage: Type.Optional(
      Type.String({
        description:
          'The name of the latest conversation message used to compile suggestion for. Format: `projects//locations//conversations//messages/`.',
      }),
    ),
    smartReplyAnswers: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1SmartReplyAnswerSchema, {
        description:
          'Output only. Multiple reply options provided by smart reply service. The order is based on the rank of the model prediction. The maximum number of the returned replies is set in SmartReplyConfig.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponse',
    description: 'The response message for Participants.SuggestSmartReplies.',
  },
)

export type GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponse = Static<
  typeof GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema
>

export const GoogleCloudDialogflowV2beta1SuggestionResultSchema = Type.Object(
  {
    error: Type.Optional(GoogleRpcStatusSchema),
    suggestArticlesResponse: Type.Optional(
      GoogleCloudDialogflowV2beta1SuggestArticlesResponseSchema,
    ),
    suggestFaqAnswersResponse: Type.Optional(
      GoogleCloudDialogflowV2beta1SuggestFaqAnswersResponseSchema,
    ),
    suggestSmartRepliesResponse: Type.Optional(
      GoogleCloudDialogflowV2beta1SuggestSmartRepliesResponseSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1SuggestionResult',
    description:
      'One response of different type of suggestion response which is used in the response of Participants.AnalyzeContent and Participants.AnalyzeContent, as well as HumanAgentAssistantEvent.',
  },
)

export type GoogleCloudDialogflowV2beta1SuggestionResult = Static<
  typeof GoogleCloudDialogflowV2beta1SuggestionResultSchema
>

export const GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema = Type.Object(
  {
    conversation: Type.Optional(
      Type.String({
        description:
          'The conversation this notification refers to. Format: `projects//conversations/`.',
      }),
    ),
    participant: Type.Optional(
      Type.String({
        description:
          'The participant that the suggestion is compiled for. And This field is used to call Participants.ListSuggestions API. Format: `projects//conversations//participants/`. It will not be set in legacy workflow. HumanAgentAssistantConfig.name for more information.',
      }),
    ),
    suggestionResults: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1SuggestionResultSchema, {
        description:
          'The suggestion results payload that this notification refers to. It will only be set when HumanAgentAssistantConfig.SuggestionConfig.group_suggestion_responses sets to true.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1HumanAgentAssistantEvent',
    description:
      'Output only. Represents a notification sent to Pub/Sub subscribers for agent assistant events in a specific conversation.',
  },
)

export type GoogleCloudDialogflowV2beta1HumanAgentAssistantEvent = Static<
  typeof GoogleCloudDialogflowV2beta1HumanAgentAssistantEventSchema
>

export const GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1ImportDocumentsResponse',
    description: 'Response message for Documents.ImportDocuments.',
  },
)

export type GoogleCloudDialogflowV2beta1ImportDocumentsResponse = Static<
  typeof GoogleCloudDialogflowV2beta1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema = Type.Object(
  {
    answer: Type.Optional(
      Type.String({
        description:
          'The piece of text from the `source` knowledge base document that answers this conversational query.',
      }),
    ),
    faqQuestion: Type.Optional(
      Type.String({
        description:
          'The corresponding FAQ question if the answer was extracted from a FAQ Document, empty otherwise.',
      }),
    ),
    matchConfidence: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this Knowledge answer is a good match for this conversational query. The range is from 0.0 (completely uncertain) to 1.0 (completely certain). Note: The confidence score is likely to vary somewhat (possibly even for identical requests), as the underlying model is under constant improvement. It may be deprecated in the future. We recommend using `match_confidence_level` which should be generally more stable.",
      }),
    ),
    matchConfidenceLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('MATCH_CONFIDENCE_LEVEL_UNSPECIFIED'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
        ],
        {
          description:
            "The system's confidence level that this knowledge answer is a good match for this conversational query. NOTE: The confidence level for a given `` pair may change without notice, as it depends on models that are constantly being improved. However, it will change less frequently than the confidence score below, and should be preferred for referencing the quality of an answer.",
        },
      ),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'Indicates which Knowledge Document this answer was extracted from. Format: `projects//knowledgeBases//documents/`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswer',
    description: 'An answer from Knowledge Connector.',
  },
)

export type GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswer = Static<
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema = Type.Object(
  {
    answers: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1KnowledgeAnswersAnswerSchema, {
        description: 'A list of answers from Knowledge Connector.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1KnowledgeAnswers',
    description: 'Represents the result of querying a Knowledge base.',
  },
)

export type GoogleCloudDialogflowV2beta1KnowledgeAnswers = Static<
  typeof GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema
>

export const GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema = Type.Object(
  {
    exportOperationMetadata: Type.Optional(
      GoogleCloudDialogflowV2beta1ExportOperationMetadataSchema,
    ),
    knowledgeBase: Type.Optional(
      Type.String({
        description: 'The name of the knowledge base interacted with during the operation.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
        ],
        {
          description: 'Required. Output only. The current state of this operation.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1KnowledgeOperationMetadata',
    description: 'Metadata in google::longrunning::Operation for Knowledge operations.',
  },
)

export type GoogleCloudDialogflowV2beta1KnowledgeOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2beta1KnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Optional. This field is set to the value of the `QueryParameters.payload` field passed in the request. Some integrations that query a Dialogflow agent may provide additional information in the payload. In particular, for the Dialogflow Phone Gateway integration, this field has the form: { "telephony": { "caller_id": "+18558363987" } } Note: The caller ID field (`caller_id`) will be redacted for Trial Edition agents and populated with the caller ID in [E.164 format](https://en.wikipedia.org/wiki/E.164) for Essentials Edition agents.',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The source of this request, e.g., `google`, `facebook`, `slack`. It is set by Dialogflow-owned servers.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Optional. The version of the protocol used for this request. This field is AoG-specific.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1OriginalDetectIntentRequest',
    description:
      'Represents the contents of the original request that was passed to the `[Streaming]DetectIntent` call.',
  },
)

export type GoogleCloudDialogflowV2beta1OriginalDetectIntentRequest = Static<
  typeof GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema
>

export const GoogleCloudDialogflowV2beta1QueryResultSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'The action name from the matched intent.' })),
    allRequiredParamsPresent: Type.Optional(
      Type.Boolean({
        description:
          "This field is set to: - `false` if the matched intent has required parameters and not all of the required parameter values have been collected. - `true` if all required parameter values have been collected, or if the matched intent doesn't contain any required parameters.",
      }),
    ),
    cancelsSlotFilling: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the conversational query triggers a cancellation for slot filling. For more information, see the [cancel slot filling documentation](https://cloud.google.com/dialogflow/es/docs/intents-actions-parameters#cancel).',
      }),
    ),
    diagnosticInfo: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Free-form diagnostic information for the associated detect intent request. The fields of this data can change without notice, so you should not write code that depends on its structure. The data may contain: - webhook call latency - webhook errors',
      }),
    ),
    fulfillmentMessages: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema, {
        description: 'The collection of rich messages to present to the user.',
      }),
    ),
    fulfillmentText: Type.Optional(
      Type.String({
        description:
          'The text to be pronounced to the user or shown on the screen. Note: This is a legacy field, `fulfillment_messages` should be preferred.',
      }),
    ),
    intent: Type.Optional(GoogleCloudDialogflowV2beta1IntentSchema),
    intentDetectionConfidence: Type.Optional(
      Type.Number({
        description:
          'The intent detection confidence. Values range from 0.0 (completely uncertain) to 1.0 (completely certain). This value is for informational purpose only and is only used to help match the best intent within the classification threshold. This value may change for the same end-user expression at any time due to a model retraining or change in implementation. If there are `multiple knowledge_answers` messages, this value is set to the greatest `knowledgeAnswers.match_confidence` value in the list.',
      }),
    ),
    knowledgeAnswers: Type.Optional(GoogleCloudDialogflowV2beta1KnowledgeAnswersSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The language that was triggered during intent detection. See [Language Support](https://cloud.google.com/dialogflow/docs/reference/language) for a list of the currently supported language codes.',
      }),
    ),
    outputContexts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1ContextSchema, {
        description:
          'The collection of output contexts. If applicable, `output_contexts.parameters` contains entries with name `.original` containing the original parameter values before the query.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "The collection of extracted parameters. Depending on your protocol or client library language, this is a map, associative array, symbol table, dictionary, or JSON object composed of a collection of (MapKey, MapValue) pairs: - MapKey type: string - MapKey value: parameter name - MapValue type: - If parameter's entity type is a composite entity: map - Else: depending on parameter value type, could be one of string, number, boolean, null, list or map - MapValue value: - If parameter's entity type is a composite entity: map from composite entity property names to property values - Else: parameter value",
      }),
    ),
    queryText: Type.Optional(
      Type.String({
        description:
          'The original conversational query text: - If natural language text was provided as input, `query_text` contains a copy of the input. - If natural language speech audio was provided as input, `query_text` contains the speech recognition result. If speech recognizer produced multiple alternatives, a particular one is picked. - If automatic spell correction is enabled, `query_text` will contain the corrected user input.',
      }),
    ),
    sentimentAnalysisResult: Type.Optional(
      GoogleCloudDialogflowV2beta1SentimentAnalysisResultSchema,
    ),
    speechRecognitionConfidence: Type.Optional(
      Type.Number({
        description:
          "The Speech recognition confidence between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. The default of 0.0 is a sentinel value indicating that confidence was not set. This field is not guaranteed to be accurate or set. In particular this field isn't set for StreamingDetectIntent since the streaming endpoint has separate confidence estimates per portion of the audio in StreamingRecognitionResult.",
      }),
    ),
    webhookPayload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `payload` field returned in the webhook response.',
      }),
    ),
    webhookSource: Type.Optional(
      Type.String({
        description:
          'If the query was fulfilled by a webhook call, this field is set to the value of the `source` field returned in the webhook response.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1QueryResult',
    description: 'Represents the result of conversational query or event processing.',
  },
)

export type GoogleCloudDialogflowV2beta1QueryResult = Static<
  typeof GoogleCloudDialogflowV2beta1QueryResultSchema
>

export const GoogleCloudDialogflowV2beta1SessionEntityTypeSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1EntityTypeEntitySchema, {
        description:
          'Required. The collection of entities associated with this session entity type.',
      }),
    ),
    entityOverrideMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_OVERRIDE_MODE_UNSPECIFIED'),
          Type.Literal('ENTITY_OVERRIDE_MODE_OVERRIDE'),
          Type.Literal('ENTITY_OVERRIDE_MODE_SUPPLEMENT'),
        ],
        {
          description:
            'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier of this session entity type. Supported formats: - `projects//agent/sessions//entityTypes/` - `projects//locations//agent/sessions//entityTypes/` - `projects//agent/environments//users//sessions//entityTypes/` - `projects//locations//agent/environments/ /users//sessions//entityTypes/` If `Location ID` is not specified we assume default 'us' location. If `Environment ID` is not specified, we assume default 'draft' environment. If `User ID` is not specified, we assume default '-' user. `` must be the display name of an existing entity type in the same agent that will be overridden or supplemented.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1SessionEntityType',
    description:
      'A session represents a conversation between a Dialogflow agent and an end-user. You can create special entities, called session entities, during a session. Session entities can extend or replace custom entity types and only exist during the session that they were created for. All session data, including session entities, is stored by Dialogflow for 20 minutes. For more information, see the [session entity guide](https://cloud.google.com/dialogflow/docs/entities-session).',
  },
)

export type GoogleCloudDialogflowV2beta1SessionEntityType = Static<
  typeof GoogleCloudDialogflowV2beta1SessionEntityTypeSchema
>

export const GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema =
  Type.Object(
    {
      conversationProfile: Type.Optional(
        Type.String({
          description:
            'The resource name of the conversation profile. Format: `projects//locations//conversationProfiles/`',
        }),
      ),
      createTime: Type.Optional(
        Type.String({
          description:
            'Timestamp whe the request was created. The time is measured on server side.',
        }),
      ),
      participantRole: Type.Optional(
        Type.Union(
          [
            Type.Literal('ROLE_UNSPECIFIED'),
            Type.Literal('HUMAN_AGENT'),
            Type.Literal('AUTOMATED_AGENT'),
            Type.Literal('END_USER'),
          ],
          {
            description:
              'Required. The participant role to add or update the suggestion feature config. Only HUMAN_AGENT or END_USER can be used.',
          },
        ),
      ),
      suggestionFeatureType: Type.Optional(
        Type.Union(
          [
            Type.Literal('TYPE_UNSPECIFIED'),
            Type.Literal('ARTICLE_SUGGESTION'),
            Type.Literal('FAQ'),
            Type.Literal('SMART_REPLY'),
            Type.Literal('CONVERSATION_SUMMARIZATION'),
          ],
          { description: 'Required. The type of the suggestion feature to add or update.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadata',
      description: 'Metadata for a ConversationProfile.SetSuggestionFeatureConfig operation.',
    },
  )

export type GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadata = Static<
  typeof GoogleCloudDialogflowV2beta1SetSuggestionFeatureConfigOperationMetadataSchema
>

export const GoogleCloudDialogflowV2beta1WebhookRequestSchema = Type.Object(
  {
    alternativeQueryResults: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1QueryResultSchema, {
        description: 'Alternative query results from KnowledgeService.',
      }),
    ),
    originalDetectIntentRequest: Type.Optional(
      GoogleCloudDialogflowV2beta1OriginalDetectIntentRequestSchema,
    ),
    queryResult: Type.Optional(GoogleCloudDialogflowV2beta1QueryResultSchema),
    responseId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the response. Contains the same value as `[Streaming]DetectIntentResponse.response_id`.',
      }),
    ),
    session: Type.Optional(
      Type.String({
        description:
          'The unique identifier of detectIntent request session. Can be used to identify end-user inside webhook implementation. Supported formats: - `projects//agent/sessions/, - `projects//locations//agent/sessions/`, - `projects//agent/environments//users//sessions/`, - `projects//locations//agent/environments//users//sessions/`,',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1WebhookRequest',
    description: 'The request message for a webhook call.',
  },
)

export type GoogleCloudDialogflowV2beta1WebhookRequest = Static<
  typeof GoogleCloudDialogflowV2beta1WebhookRequestSchema
>

export const GoogleCloudDialogflowV2beta1WebhookResponseSchema = Type.Object(
  {
    endInteraction: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates that this intent ends an interaction. Some integrations (e.g., Actions on Google or Dialogflow phone gateway) use this information to close interaction with an end user. Default is false.',
      }),
    ),
    followupEventInput: Type.Optional(GoogleCloudDialogflowV2beta1EventInputSchema),
    fulfillmentMessages: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1IntentMessageSchema, {
        description:
          'Optional. The rich response messages intended for the end-user. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_messages sent to the integration or API caller.',
      }),
    ),
    fulfillmentText: Type.Optional(
      Type.String({
        description:
          'Optional. The text response message intended for the end-user. It is recommended to use `fulfillment_messages.text.text[0]` instead. When provided, Dialogflow uses this field to populate QueryResult.fulfillment_text sent to the integration or API caller.',
      }),
    ),
    liveAgentHandoff: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that a live agent should be brought in to handle the interaction with the user. In most cases, when you set this flag to true, you would also want to set end_interaction to true as well. Default is false.',
      }),
    ),
    outputContexts: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1ContextSchema, {
        description:
          'Optional. The collection of output contexts that will overwrite currently active contexts for the session and reset their lifespans. When provided, Dialogflow uses this field to populate QueryResult.output_contexts sent to the integration or API caller.',
      }),
    ),
    payload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Optional. This field can be used to pass custom data from your webhook to the integration or API caller. Arbitrary JSON objects are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_payload sent to the integration or API caller. This field is also used by the [Google Assistant integration](https://cloud.google.com/dialogflow/docs/integrations/aog) for rich response messages. See the format definition at [Google Assistant Dialogflow webhook format](https://developers.google.com/assistant/actions/build/json/dialogflow-webhook-json)',
      }),
    ),
    sessionEntityTypes: Type.Optional(
      Type.Array(GoogleCloudDialogflowV2beta1SessionEntityTypeSchema, {
        description:
          'Optional. Additional session entity types to replace or extend developer entity types with. The entity synonyms apply to all languages and persist for the session. Setting this data from a webhook overwrites the session entity types that have been set using `detectIntent`, `streamingDetectIntent` or SessionEntityType management methods.',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'Optional. A custom field used to identify the webhook source. Arbitrary strings are supported. When provided, Dialogflow uses this field to populate QueryResult.webhook_source sent to the integration or API caller.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV2beta1WebhookResponse',
    description:
      'The response message for a webhook call. This response is validated by the Dialogflow server. If validation fails, an error will be returned in the QueryResult.diagnostic_info field. Setting JSON fields to an empty value with the wrong type is a common error. To avoid this error: - Use `""` for empty strings - Use `{}` or `null` for empty objects - Use `[]` or `null` for empty arrays For more information, see the [Protocol Buffers Language Guide](https://developers.google.com/protocol-buffers/docs/proto3#json).',
  },
)

export type GoogleCloudDialogflowV2beta1WebhookResponse = Static<
  typeof GoogleCloudDialogflowV2beta1WebhookResponseSchema
>

export const GoogleCloudDialogflowV3alpha1TurnSignalsSchema = Type.Object(
  {
    agentEscalated: Type.Optional(
      Type.Boolean({ description: 'Whether agent responded with LiveAgentHandoff fulfillment.' }),
    ),
    dtmfUsed: Type.Optional(Type.Boolean({ description: 'Whether user was using DTMF input.' })),
    failureReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('FAILED_INTENT'),
          Type.Literal('FAILED_WEBHOOK'),
        ]),
        { description: 'Failure reasons of the turn.' },
      ),
    ),
    noMatch: Type.Optional(Type.Boolean({ description: 'Whether NLU predicted NO_MATCH.' })),
    noUserInput: Type.Optional(Type.Boolean({ description: 'Whether user provided no input.' })),
    reachedEndPage: Type.Optional(
      Type.Boolean({ description: 'Whether turn resulted in End Session page.' }),
    ),
    triggeredAbandonmentEvent: Type.Optional(
      Type.Boolean({
        description:
          'Whether agent has triggered the event corresponding to user abandoning the conversation.',
      }),
    ),
    userEscalated: Type.Optional(
      Type.Boolean({ description: 'Whether user was specifically asking for a live agent.' }),
    ),
    webhookStatuses: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Human-readable statuses of the webhooks triggered during this turn.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV3alpha1TurnSignals',
    description:
      'Collection of all signals that were extracted for a single turn of the conversation.',
  },
)

export type GoogleCloudDialogflowV3alpha1TurnSignals = Static<
  typeof GoogleCloudDialogflowV3alpha1TurnSignalsSchema
>

export const GoogleCloudDialogflowV3alpha1ConversationSignalsSchema = Type.Object(
  { turnSignals: Type.Optional(GoogleCloudDialogflowV3alpha1TurnSignalsSchema) },
  {
    ref: 'GoogleCloudDialogflowV3alpha1ConversationSignals',
    description:
      'This message is used to hold all the Conversation Signals data, which will be converted to JSON and exported to BigQuery.',
  },
)

export type GoogleCloudDialogflowV3alpha1ConversationSignals = Static<
  typeof GoogleCloudDialogflowV3alpha1ConversationSignalsSchema
>

export const GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
        ],
        {
          description: 'Required. Output only. The current state of this operation.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadata',
    description: 'Metadata in google::longrunning::Operation for Knowledge operations.',
  },
)

export type GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadata = Static<
  typeof GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadata',
    description: 'Metadata for CreateDocument operation.',
  },
)

export type GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowV3alpha1CreateDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadata',
    description: 'Metadata for DeleteDocument operation.',
  },
)

export type GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowV3alpha1DeleteDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadata',
    description: 'Metadata for ImportDocuments operation.',
  },
)

export type GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadata = Static<
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'Includes details about skipped documents or any other warnings.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV3alpha1ImportDocumentsResponse',
    description: 'Response message for Documents.ImportDocuments.',
  },
)

export type GoogleCloudDialogflowV3alpha1ImportDocumentsResponse = Static<
  typeof GoogleCloudDialogflowV3alpha1ImportDocumentsResponseSchema
>

export const GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadata',
    description: 'Metadata for ReloadDocument operation.',
  },
)

export type GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowV3alpha1ReloadDocumentOperationMetadataSchema
>

export const GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema = Type.Object(
  {
    genericMetadata: Type.Optional(
      GoogleCloudDialogflowV3alpha1GenericKnowledgeOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadata',
    description: 'Metadata for UpdateDocument operation.',
  },
)

export type GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadata = Static<
  typeof GoogleCloudDialogflowV3alpha1UpdateDocumentOperationMetadataSchema
>

export const GoogleCloudLocationLocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudLocationLocation',
    description: 'A resource that represents Google Cloud Platform location.',
  },
)

export type GoogleCloudLocationLocation = Static<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(GoogleCloudLocationLocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'GoogleCloudLocationListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type GoogleCloudLocationListLocationsResponse = Static<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
