import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  configurations_listParams: t.Object({ project_id: t.String() }),
  configurations_createParams: t.Object({ project_id: t.String() }),
  configurations_getParams: t.Object({ project_id: t.String(), agent_id: t.String() }),
  configurations_updateParams: t.Object({ project_id: t.String(), agent_id: t.String() }),
  configurations_deleteParams: t.Object({ project_id: t.String(), agent_id: t.String() }),
  variables_listParams: t.Object({ project_id: t.String() }),
  variables_createParams: t.Object({ project_id: t.String() }),
  variables_getParams: t.Object({ project_id: t.String(), variable_id: t.String() }),
  variables_deleteParams: t.Object({ project_id: t.String(), variable_id: t.String() }),
  variables_updateParams: t.Object({ project_id: t.String(), variable_id: t.String() }),
  media_transcribeQuery: t.Object({
    callback: t.Optional(t.String()),
    callback_method: t.Optional(
      t.UnionEnum(['POST', 'PUT'], {
        title: 'V1ListenPostParametersCallbackMethod',
        default: 'POST',
      }),
    ),
    extra: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ListenPostParametersExtra' }),
    ),
    sentiment: t.Optional(t.Boolean({ default: false })),
    summarize: t.Optional(
      t.Union(
        [
          t.Literal('v2', { title: 'V1ListenPostParametersSummarize0' }),
          t.Boolean({ default: false }),
        ],
        { title: 'V1ListenPostParametersSummarize' },
      ),
    ),
    tag: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ListenPostParametersTag' }),
    ),
    topics: t.Optional(t.Boolean({ default: false })),
    custom_topic: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ListenPostParametersCustomTopic' }),
    ),
    custom_topic_mode: t.Optional(
      t.UnionEnum(['extended', 'strict'], {
        title: 'V1ListenPostParametersCustomTopicMode',
        default: 'extended',
      }),
    ),
    intents: t.Optional(t.Boolean({ default: false })),
    custom_intent: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ListenPostParametersCustomIntent' }),
    ),
    custom_intent_mode: t.Optional(
      t.UnionEnum(['extended', 'strict'], {
        title: 'V1ListenPostParametersCustomIntentMode',
        default: 'extended',
      }),
    ),
    detect_entities: t.Optional(t.Boolean({ default: false })),
    detect_language: t.Optional(
      t.Union([t.Boolean({ default: false }), t.Array(t.String())], {
        title: 'V1ListenPostParametersDetectLanguage',
      }),
    ),
    diarize: t.Optional(t.Boolean({ default: false })),
    diarize_model: t.Optional(
      t.UnionEnum(['latest', 'v1', 'v2'], {
        title: 'V1ListenPostParametersDiarizeModel',
        default: undefined,
      }),
    ),
    dictation: t.Optional(t.Boolean({ default: false })),
    encoding: t.Optional(
      t.UnionEnum(['linear16', 'flac', 'mulaw', 'amr-nb', 'amr-wb', 'opus', 'speex', 'g729'], {
        title: 'V1ListenPostParametersEncoding',
        default: undefined,
      }),
    ),
    filler_words: t.Optional(t.Boolean({ default: false })),
    keyterm: t.Optional(t.Array(t.String())),
    keywords: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ListenPostParametersKeywords' }),
    ),
    language: t.Optional(t.String({ default: 'en' })),
    language_hint: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ListenPostParametersLanguageHint' }),
    ),
    measurements: t.Optional(t.Boolean({ default: false })),
    model: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'nova-3',
              'nova-3-general',
              'nova-3-medical',
              'nova-2',
              'nova-2-general',
              'nova-2-meeting',
              'nova-2-finance',
              'nova-2-conversationalai',
              'nova-2-voicemail',
              'nova-2-video',
              'nova-2-medical',
              'nova-2-drivethru',
              'nova-2-automotive',
              'nova',
              'nova-general',
              'nova-phonecall',
              'nova-medical',
              'enhanced',
              'enhanced-general',
              'enhanced-meeting',
              'enhanced-phonecall',
              'enhanced-finance',
              'base',
              'meeting',
              'phonecall',
              'finance',
              'conversationalai',
              'voicemail',
              'video',
            ],
            {
              title: 'V1ListenPostParametersModel0',
              description: 'Our public models available to all accounts',
              default: undefined,
            },
          ),
          t.String(),
        ],
        { title: 'V1ListenPostParametersModel', default: 'base-general' },
      ),
    ),
    multichannel: t.Optional(t.Boolean({ default: false })),
    numerals: t.Optional(t.Boolean({ default: false })),
    paragraphs: t.Optional(t.Boolean({ default: false })),
    profanity_filter: t.Optional(t.Boolean({ default: false })),
    punctuate: t.Optional(t.Boolean({ default: false })),
    redact: t.Optional(
      t.Union(
        [
          t.String(),
          t.Array(
            t.UnionEnum(['pci', 'pii', 'numbers'], {
              title: 'V1ListenPostParametersRedactSchemaOneOf1Items',
              default: undefined,
            }),
            { title: 'V1ListenPostParametersRedact1' },
          ),
        ],
        { title: 'V1ListenPostParametersRedact', default: false },
      ),
    ),
    redact_usage: t.Optional(t.Boolean({ default: false })),
    replace: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ListenPostParametersReplace' }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ListenPostParametersSearch' }),
    ),
    smart_format: t.Optional(t.Boolean({ default: false })),
    utterances: t.Optional(t.Boolean({ default: false })),
    utt_split: t.Optional(t.Number({ format: 'double', default: 0.8 })),
    version: t.Optional(
      t.Union(
        [
          t.Literal('latest', {
            title: 'V1ListenPostParametersVersion0',
            description: 'Use the latest version of a model',
          }),
          t.String(),
        ],
        { title: 'V1ListenPostParametersVersion', default: 'latest' },
      ),
    ),
    mip_opt_out: t.Optional(t.Boolean({ default: false })),
  }),
  audio_generateQuery: t.Object({
    callback: t.Optional(t.String()),
    callback_method: t.Optional(
      t.UnionEnum(['POST', 'PUT'], {
        title: 'V1SpeakPostParametersCallbackMethod',
        default: 'POST',
      }),
    ),
    mip_opt_out: t.Optional(t.Boolean({ default: false })),
    tag: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1SpeakPostParametersTag' }),
    ),
    bit_rate: t.Optional(
      t.Union(
        [
          t.UnionEnum(['32000', '48000'], {
            title: 'V1SpeakPostParametersBitRate0',
            description: 'Encoding - mp3(default). Supported bitrates - 32000, 48000(default) bps.',
            default: undefined,
          }),
          t.Number({ format: 'double', minimum: 4000, maximum: 650000 }),
          t.Number({ format: 'double', minimum: 4000, maximum: 192000 }),
        ],
        { title: 'V1SpeakPostParametersBitRate', default: 48000 },
      ),
    ),
    container: t.Optional(
      t.Union(
        [
          t.Literal('none', {
            title: 'V1SpeakPostParametersContainer0',
            description: 'No container.',
          }),
          t.Literal('wav', {
            title: 'V1SpeakPostParametersContainer1',
            description:
              'Encoding - linear16. Supported container - wav (default), or no container.',
          }),
          t.Literal('wav', {
            title: 'V1SpeakPostParametersContainer2',
            description: 'Encoding - mulaw. Supported container - wav (default), or no container.',
          }),
          t.Literal('wav', {
            title: 'V1SpeakPostParametersContainer3',
            description: 'Encoding - alaw. Supported container - wav (default), or no container.',
          }),
          t.Literal('ogg', {
            title: 'V1SpeakPostParametersContainer4',
            description: 'Encoding - opus. Supported container - ogg (default).',
          }),
        ],
        { title: 'V1SpeakPostParametersContainer', default: 'wav' },
      ),
    ),
    encoding: t.Optional(
      t.Union(
        [
          t.Literal('linear16', {
            title: 'V1SpeakPostParametersEncoding0',
            description:
              'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
          }),
          t.Literal('flac', {
            title: 'V1SpeakPostParametersEncoding1',
            description: 'Encoding - flac. Lossless audio format for high-quality compression.',
          }),
          t.Literal('mulaw', {
            title: 'V1SpeakPostParametersEncoding2',
            description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.',
          }),
          t.Literal('alaw', {
            title: 'V1SpeakPostParametersEncoding3',
            description: 'Encoding - alaw. Similar to mulaw but used in international telephony.',
          }),
          t.Literal('mp3', {
            title: 'V1SpeakPostParametersEncoding4',
            description: 'Encoding - mp3. Popular compressed audio format for music and streaming.',
          }),
          t.Literal('opus', {
            title: 'V1SpeakPostParametersEncoding5',
            description:
              'Encoding - opus. High-compression audio format optimized for real-time communications.',
          }),
          t.Literal('aac', {
            title: 'V1SpeakPostParametersEncoding6',
            description:
              'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
          }),
        ],
        { title: 'V1SpeakPostParametersEncoding', default: 'mp3' },
      ),
    ),
    model: t.Optional(
      t.UnionEnum(
        [
          'aura-angus-en',
          'aura-arcas-en',
          'aura-asteria-en',
          'aura-athena-en',
          'aura-helios-en',
          'aura-hera-en',
          'aura-luna-en',
          'aura-orion-en',
          'aura-orpheus-en',
          'aura-perseus-en',
          'aura-stella-en',
          'aura-zeus-en',
          'aura-2-amalthea-en',
          'aura-2-andromeda-en',
          'aura-2-apollo-en',
          'aura-2-arcas-en',
          'aura-2-aries-en',
          'aura-2-asteria-en',
          'aura-2-athena-en',
          'aura-2-atlas-en',
          'aura-2-aurora-en',
          'aura-2-callista-en',
          'aura-2-cora-en',
          'aura-2-cordelia-en',
          'aura-2-delia-en',
          'aura-2-draco-en',
          'aura-2-electra-en',
          'aura-2-harmonia-en',
          'aura-2-helena-en',
          'aura-2-hera-en',
          'aura-2-hermes-en',
          'aura-2-hyperion-en',
          'aura-2-iris-en',
          'aura-2-janus-en',
          'aura-2-juno-en',
          'aura-2-jupiter-en',
          'aura-2-luna-en',
          'aura-2-mars-en',
          'aura-2-minerva-en',
          'aura-2-neptune-en',
          'aura-2-odysseus-en',
          'aura-2-ophelia-en',
          'aura-2-orion-en',
          'aura-2-orpheus-en',
          'aura-2-pandora-en',
          'aura-2-phoebe-en',
          'aura-2-pluto-en',
          'aura-2-saturn-en',
          'aura-2-selene-en',
          'aura-2-thalia-en',
          'aura-2-theia-en',
          'aura-2-vesta-en',
          'aura-2-zeus-en',
          'aura-2-agustina-es',
          'aura-2-alvaro-es',
          'aura-2-antonia-es',
          'aura-2-aquila-es',
          'aura-2-carina-es',
          'aura-2-celeste-es',
          'aura-2-diana-es',
          'aura-2-estrella-es',
          'aura-2-gloria-es',
          'aura-2-javier-es',
          'aura-2-luciano-es',
          'aura-2-nestor-es',
          'aura-2-olivia-es',
          'aura-2-selena-es',
          'aura-2-silvia-es',
          'aura-2-sirio-es',
          'aura-2-valerio-es',
          'aura-2-aurelia-de',
          'aura-2-elara-de',
          'aura-2-fabian-de',
          'aura-2-julius-de',
          'aura-2-kara-de',
          'aura-2-lara-de',
          'aura-2-viktoria-de',
          'aura-2-beatrix-nl',
          'aura-2-cornelia-nl',
          'aura-2-daphne-nl',
          'aura-2-hestia-nl',
          'aura-2-lars-nl',
          'aura-2-leda-nl',
          'aura-2-rhea-nl',
          'aura-2-roman-nl',
          'aura-2-sander-nl',
          'aura-2-agathe-fr',
          'aura-2-hector-fr',
          'aura-2-cesare-it',
          'aura-2-cinzia-it',
          'aura-2-demetra-it',
          'aura-2-dionisio-it',
          'aura-2-elio-it',
          'aura-2-flavio-it',
          'aura-2-livia-it',
          'aura-2-maia-it',
          'aura-2-melia-it',
          'aura-2-ama-ja',
          'aura-2-ebisu-ja',
          'aura-2-fujin-ja',
          'aura-2-izanami-ja',
          'aura-2-uzume-ja',
        ],
        { title: 'V1SpeakPostParametersModel', default: 'aura-asteria-en' },
      ),
    ),
    sample_rate: t.Optional(
      t.Union(
        [
          t.UnionEnum(['8000', '16000', '24000', '32000', '48000'], {
            title: 'V1SpeakPostParametersSampleRate0',
            description:
              'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 48000 Hz.',
            default: undefined,
          }),
          t.UnionEnum(['8000', '16000'], {
            title: 'V1SpeakPostParametersSampleRate1',
            description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
            default: undefined,
          }),
          t.UnionEnum(['8000', '16000'], {
            title: 'V1SpeakPostParametersSampleRate2',
            description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
            default: undefined,
          }),
          t.Literal('22050', {
            title: 'V1SpeakPostParametersSampleRate3',
            description: 'Encoding - mp3. Sample rate is fixed and not configurable (22050 Hz).',
          }),
          t.Literal('48000', {
            title: 'V1SpeakPostParametersSampleRate4',
            description: 'Encoding - opus. Sample rate is fixed at 48000 Hz.',
          }),
        ],
        { title: 'V1SpeakPostParametersSampleRate', default: 24000 },
      ),
    ),
    speed: t.Optional(t.Number({ format: 'double', minimum: 0.7, maximum: 1.5, default: 1 })),
  }),
  text_analyzeQuery: t.Object({
    callback: t.Optional(t.String()),
    callback_method: t.Optional(
      t.UnionEnum(['POST', 'PUT'], {
        title: 'V1ReadPostParametersCallbackMethod',
        default: 'POST',
      }),
    ),
    sentiment: t.Optional(t.Boolean({ default: false })),
    summarize: t.Optional(
      t.Union(
        [
          t.Literal('v2', { title: 'V1ReadPostParametersSummarize0' }),
          t.Boolean({ default: false }),
        ],
        { title: 'V1ReadPostParametersSummarize' },
      ),
    ),
    tag: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ReadPostParametersTag' }),
    ),
    topics: t.Optional(t.Boolean({ default: false })),
    custom_topic: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ReadPostParametersCustomTopic' }),
    ),
    custom_topic_mode: t.Optional(
      t.UnionEnum(['extended', 'strict'], {
        title: 'V1ReadPostParametersCustomTopicMode',
        default: 'extended',
      }),
    ),
    intents: t.Optional(t.Boolean({ default: false })),
    custom_intent: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V1ReadPostParametersCustomIntent' }),
    ),
    custom_intent_mode: t.Optional(
      t.UnionEnum(['extended', 'strict'], {
        title: 'V1ReadPostParametersCustomIntentMode',
        default: 'extended',
      }),
    ),
    language: t.Optional(t.String({ default: 'en' })),
  }),
  projects_getParams: t.Object({ project_id: t.String() }),
  projects_getQuery: t.Object({
    limit: t.Optional(t.Number({ format: 'double', minimum: 1, maximum: 1000, default: 10 })),
    page: t.Optional(t.Number({ format: 'double' })),
  }),
  projects_deleteParams: t.Object({ project_id: t.String() }),
  projects_updateParams: t.Object({ project_id: t.String() }),
  projects_leaveParams: t.Object({ project_id: t.String() }),
  models_list_2Params: t.Object({ project_id: t.String() }),
  models_list_2Query: t.Object({ include_outdated: t.Optional(t.Boolean()) }),
  models_getParams: t.Object({ project_id: t.String(), model_id: t.String() }),
  models_list_3Query: t.Object({ include_outdated: t.Optional(t.Boolean()) }),
  models_get_2Params: t.Object({ model_id: t.String() }),
  keys_listParams: t.Object({ project_id: t.String() }),
  keys_listQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['active', 'expired'], {
        title: 'V1ProjectsProjectIdKeysGetParametersStatus',
        default: undefined,
      }),
    ),
  }),
  keys_createParams: t.Object({ project_id: t.String() }),
  keys_getParams: t.Object({ project_id: t.String(), key_id: t.String() }),
  keys_deleteParams: t.Object({ project_id: t.String(), key_id: t.String() }),
  members_listParams: t.Object({ project_id: t.String() }),
  members_deleteParams: t.Object({ project_id: t.String(), member_id: t.String() }),
  scopes_listParams: t.Object({ project_id: t.String(), member_id: t.String() }),
  scopes_updateParams: t.Object({ project_id: t.String(), member_id: t.String() }),
  invites_listParams: t.Object({ project_id: t.String() }),
  invites_createParams: t.Object({ project_id: t.String() }),
  invites_deleteParams: t.Object({ project_id: t.String(), email: t.String() }),
  requests_listParams: t.Object({ project_id: t.String() }),
  requests_listQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Number({ format: 'double', minimum: 1, maximum: 1000, default: 10 })),
    page: t.Optional(t.Number({ format: 'double' })),
    accessor: t.Optional(t.String()),
    request_id: t.Optional(t.String()),
    deployment: t.Optional(
      t.UnionEnum(['hosted', 'beta', 'self-hosted'], {
        title: 'V1ProjectsProjectIdRequestsGetParametersDeployment',
        description: 'Deployment type for the requests',
        default: undefined,
      }),
    ),
    endpoint: t.Optional(
      t.UnionEnum(['listen', 'read', 'speak', 'agent'], {
        title: 'V1ProjectsProjectIdRequestsGetParametersEndpoint',
        default: undefined,
      }),
    ),
    method: t.Optional(
      t.UnionEnum(['sync', 'async', 'streaming'], {
        title: 'V1ProjectsProjectIdRequestsGetParametersMethod',
        description: 'Method type for the request',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['succeeded', 'failed'], {
        title: 'V1ProjectsProjectIdRequestsGetParametersStatus',
        default: undefined,
      }),
    ),
  }),
  requests_getParams: t.Object({ project_id: t.String(), request_id: t.String() }),
  usage_getParams: t.Object({ project_id: t.String() }),
  usage_getQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    accessor: t.Optional(t.String()),
    alternatives: t.Optional(t.Boolean()),
    callback_method: t.Optional(t.Boolean()),
    callback: t.Optional(t.Boolean()),
    channels: t.Optional(t.Boolean()),
    custom_intent_mode: t.Optional(t.Boolean()),
    custom_intent: t.Optional(t.Boolean()),
    custom_topic_mode: t.Optional(t.Boolean()),
    custom_topic: t.Optional(t.Boolean()),
    deployment: t.Optional(
      t.UnionEnum(['hosted', 'beta', 'self-hosted'], {
        title: 'V1ProjectsProjectIdUsageGetParametersDeployment',
        description: 'Deployment type for the requests',
        default: undefined,
      }),
    ),
    detect_entities: t.Optional(t.Boolean()),
    detect_language: t.Optional(t.Boolean()),
    diarize: t.Optional(t.Boolean()),
    dictation: t.Optional(t.Boolean()),
    encoding: t.Optional(t.Boolean()),
    endpoint: t.Optional(
      t.UnionEnum(['listen', 'read', 'speak', 'agent'], {
        title: 'V1ProjectsProjectIdUsageGetParametersEndpoint',
        default: undefined,
      }),
    ),
    extra: t.Optional(t.Boolean()),
    filler_words: t.Optional(t.Boolean()),
    intents: t.Optional(t.Boolean()),
    keyterm: t.Optional(t.Boolean()),
    keywords: t.Optional(t.Boolean()),
    language: t.Optional(t.Boolean()),
    measurements: t.Optional(t.Boolean()),
    method: t.Optional(
      t.UnionEnum(['sync', 'async', 'streaming'], {
        title: 'V1ProjectsProjectIdUsageGetParametersMethod',
        description: 'Method type for the request',
        default: undefined,
      }),
    ),
    model: t.Optional(t.String()),
    multichannel: t.Optional(t.Boolean()),
    numerals: t.Optional(t.Boolean()),
    paragraphs: t.Optional(t.Boolean()),
    profanity_filter: t.Optional(t.Boolean()),
    punctuate: t.Optional(t.Boolean()),
    redact: t.Optional(t.Boolean()),
    replace: t.Optional(t.Boolean()),
    sample_rate: t.Optional(t.Boolean()),
    search: t.Optional(t.Boolean()),
    sentiment: t.Optional(t.Boolean()),
    smart_format: t.Optional(t.Boolean()),
    summarize: t.Optional(t.Boolean()),
    tag: t.Optional(t.String()),
    topics: t.Optional(t.Boolean()),
    utt_split: t.Optional(t.Boolean()),
    utterances: t.Optional(t.Boolean()),
    version: t.Optional(t.Boolean()),
  }),
  fields_listParams: t.Object({ project_id: t.String() }),
  fields_listQuery: t.Object({ start: t.Optional(t.Date()), end: t.Optional(t.Date()) }),
  breakdown_getParams: t.Object({ project_id: t.String() }),
  breakdown_getQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    grouping: t.Optional(
      t.UnionEnum(
        ['accessor', 'endpoint', 'feature_set', 'models', 'method', 'tags', 'deployment'],
        { title: 'V1ProjectsProjectIdUsageBreakdownGetParametersGrouping', default: undefined },
      ),
    ),
    accessor: t.Optional(t.String()),
    alternatives: t.Optional(t.Boolean()),
    callback_method: t.Optional(t.Boolean()),
    callback: t.Optional(t.Boolean()),
    channels: t.Optional(t.Boolean()),
    custom_intent_mode: t.Optional(t.Boolean()),
    custom_intent: t.Optional(t.Boolean()),
    custom_topic_mode: t.Optional(t.Boolean()),
    custom_topic: t.Optional(t.Boolean()),
    deployment: t.Optional(
      t.UnionEnum(['hosted', 'beta', 'self-hosted'], {
        title: 'V1ProjectsProjectIdUsageBreakdownGetParametersDeployment',
        description: 'Deployment type for the requests',
        default: undefined,
      }),
    ),
    detect_entities: t.Optional(t.Boolean()),
    detect_language: t.Optional(t.Boolean()),
    diarize: t.Optional(t.Boolean()),
    dictation: t.Optional(t.Boolean()),
    encoding: t.Optional(t.Boolean()),
    endpoint: t.Optional(
      t.UnionEnum(['listen', 'read', 'speak', 'agent'], {
        title: 'V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint',
        default: undefined,
      }),
    ),
    extra: t.Optional(t.Boolean()),
    filler_words: t.Optional(t.Boolean()),
    intents: t.Optional(t.Boolean()),
    keyterm: t.Optional(t.Boolean()),
    keywords: t.Optional(t.Boolean()),
    language: t.Optional(t.Boolean()),
    measurements: t.Optional(t.Boolean()),
    method: t.Optional(
      t.UnionEnum(['sync', 'async', 'streaming'], {
        title: 'V1ProjectsProjectIdUsageBreakdownGetParametersMethod',
        description: 'Method type for the request',
        default: undefined,
      }),
    ),
    model: t.Optional(t.String()),
    multichannel: t.Optional(t.Boolean()),
    numerals: t.Optional(t.Boolean()),
    paragraphs: t.Optional(t.Boolean()),
    profanity_filter: t.Optional(t.Boolean()),
    punctuate: t.Optional(t.Boolean()),
    redact: t.Optional(t.Boolean()),
    replace: t.Optional(t.Boolean()),
    sample_rate: t.Optional(t.Boolean()),
    search: t.Optional(t.Boolean()),
    sentiment: t.Optional(t.Boolean()),
    smart_format: t.Optional(t.Boolean()),
    summarize: t.Optional(t.Boolean()),
    tag: t.Optional(t.String()),
    topics: t.Optional(t.Boolean()),
    utt_split: t.Optional(t.Boolean()),
    utterances: t.Optional(t.Boolean()),
    version: t.Optional(t.Boolean()),
  }),
  balances_listParams: t.Object({ project_id: t.String() }),
  balances_getParams: t.Object({ project_id: t.String(), balance_id: t.String() }),
  breakdown_listParams: t.Object({ project_id: t.String() }),
  breakdown_listQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    accessor: t.Optional(t.String()),
    deployment: t.Optional(
      t.UnionEnum(['hosted', 'beta', 'self-hosted'], {
        title: 'V1ProjectsProjectIdBillingBreakdownGetParametersDeployment',
        description: 'Deployment type for the requests',
        default: undefined,
      }),
    ),
    tag: t.Optional(t.String()),
    line_item: t.Optional(t.String()),
    grouping: t.Optional(
      t.Array(
        t.UnionEnum(['accessor', 'deployment', 'line_item', 'tags'], {
          title: 'V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems',
          default: undefined,
        }),
      ),
    ),
  }),
  fields_list_2Params: t.Object({ project_id: t.String() }),
  fields_list_2Query: t.Object({ start: t.Optional(t.Date()), end: t.Optional(t.Date()) }),
  purchases_listParams: t.Object({ project_id: t.String() }),
  purchases_listQuery: t.Object({
    limit: t.Optional(t.Number({ format: 'double', minimum: 1, maximum: 1000, default: 10 })),
  }),
  distributionCredentials_listParams: t.Object({ project_id: t.String() }),
  distributionCredentials_createParams: t.Object({ project_id: t.String() }),
  distributionCredentials_createQuery: t.Object({
    scopes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'self-hosted:products',
            'self-hosted:product:api',
            'self-hosted:product:engine',
            'self-hosted:product:license-proxy',
            'self-hosted:product:dgtools',
            'self-hosted:product:billing',
            'self-hosted:product:hotpepper',
            'self-hosted:product:metrics-server',
          ],
          {
            title:
              'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems',
            default: undefined,
          },
        ),
        { default: ['self-hosted:products'] },
      ),
    ),
    provider: t.Optional(
      t.Literal('quay', {
        title: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider',
        default: 'quay',
      }),
    ),
  }),
  distributionCredentials_getParams: t.Object({
    project_id: t.String(),
    distribution_credentials_id: t.String(),
  }),
  distributionCredentials_deleteParams: t.Object({
    project_id: t.String(),
    distribution_credentials_id: t.String(),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
