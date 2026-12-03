import { t } from 'elysia'

export const MoraSchema = t.Object(
  {
    text: t.String({
      title: 'Text',
      description:
        '子音＋母音に対応する文字。\nVOICEVOX ENGINE と異なり、感嘆符・句読点などの記号もモーラに含まれる。\n記号モーラの場合、`text` には記号がそのまま、`vowel` には "pau" が設定される。',
    }),
    consonant: t.Optional(t.String({ title: 'Consonant', description: '子音の音素。' })),
    consonant_length: t.Optional(
      t.Number({
        title: 'AivisSpeech Engine ではサポートされていないフィールドです (常に無視されます)',
        description:
          '子音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
      }),
    ),
    vowel: t.String({ title: 'Vowel', description: '母音の音素。' }),
    vowel_length: t.Number({
      title: 'AivisSpeech Engine ではサポートされていないフィールドです (常に無視されます)',
      description:
        '母音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
    }),
    pitch: t.Number({
      title: 'AivisSpeech Engine ではサポートされていないフィールドです (常に無視されます)',
      description:
        '音高。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
    }),
  },
  { title: 'Mora', description: 'モーラ（子音＋母音）ごとの情報。' },
)

export const AccentPhraseSchema = t.Object(
  {
    moras: t.Array(MoraSchema, { title: 'Moras', description: 'モーラのリスト' }),
    accent: t.Integer({
      maximum: 9007199254740991,
      title: 'Accent',
      description: 'アクセント箇所',
    }),
    pause_mora: t.Optional(MoraSchema),
    is_interrogative: t.Optional(
      t.Boolean({ title: 'Is Interrogative', description: '疑問系かどうか', default: false }),
    ),
  },
  { title: 'AccentPhrase', description: 'アクセント句ごとの情報。' },
)

export const ModelArchitectureSchema = t.UnionEnum(
  ['Style-Bert-VITS2', 'Style-Bert-VITS2 (JP-Extra)'],
  { title: 'ModelArchitecture', default: undefined },
)

export const ModelFormatSchema = t.UnionEnum(['Safetensors', 'ONNX'], {
  title: 'ModelFormat',
  default: undefined,
})

export const AivmManifestVoiceSampleSchema = t.Object(
  {
    audio: t.String({ pattern: '^data:audio/(wav|mp4);base64,[A-Za-z0-9+/=]+$', title: 'Audio' }),
    transcript: t.String({ minLength: 1, title: 'Transcript' }),
  },
  { title: 'AivmManifestVoiceSample', description: 'AIVM マニフェストのボイスサンプル情報' },
)

export const AivmManifestSpeakerStyleSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 20, title: 'Name' }),
    icon: t.Optional(
      t.Union([t.String({ pattern: '^data:image/(jpeg|png);base64,[A-Za-z0-9+/=]+$' }), t.Null()], {
        title: 'Icon',
      }),
    ),
    local_id: t.Integer({ minimum: 0, maximum: 31, title: 'Local Id' }),
    voice_samples: t.Optional(
      t.Array(AivmManifestVoiceSampleSchema, { title: 'Voice Samples', default: [] }),
    ),
  },
  { title: 'AivmManifestSpeakerStyle', description: 'AIVM マニフェストの話者スタイル情報' },
)

export const AivmManifestSpeakerSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 80, title: 'Name' }),
    icon: t.String({ pattern: '^data:image/(jpeg|png);base64,[A-Za-z0-9+/=]+$', title: 'Icon' }),
    supported_languages: t.Array(
      t.String({
        pattern:
          '^[a-z]{2,3}(?:-[A-Z]{4})?(?:-(?:[A-Z]{2}|\\d{3}))?(?:-(?:[A-Za-z0-9]{5,8}|\\d[A-Za-z0-9]{3}))*(?:-[A-Za-z](?:-[A-Za-z0-9]{2,8})+)*(?:-x(?:-[A-Za-z0-9]{1,8})+)?$',
      }),
      { title: 'Supported Languages' },
    ),
    uuid: t.String({ format: 'uuid', title: 'Uuid' }),
    local_id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Local Id' }),
    styles: t.Array(AivmManifestSpeakerStyleSchema, { title: 'Styles' }),
  },
  { title: 'AivmManifestSpeaker', description: 'AIVM マニフェストの話者情報' },
)

export const AivmManifestSchema = t.Object(
  {
    manifest_version: t.Literal('1.0', { title: 'Manifest Version' }),
    name: t.String({ minLength: 1, maxLength: 80, title: 'Name' }),
    description: t.Optional(t.String({ maxLength: 140, title: 'Description', default: '' })),
    creators: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 255 }), { title: 'Creators', default: [] }),
    ),
    license: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()], { title: 'License' })),
    model_architecture: ModelArchitectureSchema,
    model_format: ModelFormatSchema,
    training_epochs: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Training Epochs',
      }),
    ),
    training_steps: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Training Steps',
      }),
    ),
    uuid: t.String({ format: 'uuid', title: 'Uuid' }),
    version: t.String({
      pattern:
        '^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$',
      title: 'Version',
    }),
    speakers: t.Array(AivmManifestSpeakerSchema, { title: 'Speakers' }),
  },
  { title: 'AivmManifest', description: 'AIVM マニフェストのスキーマ' },
)

export const SpeakerStyleSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'スタイル名' }),
    id: t.Integer({ maximum: 9007199254740991, title: 'Id', description: 'スタイル ID' }),
    type: t.Optional(
      t.UnionEnum(['talk', 'singing_teacher', 'frame_decode', 'sing'], {
        title: 'Type',
        description:
          'スタイルの種類。talk: 音声合成クエリの作成と音声合成が可能。singing_teacher: 歌唱音声合成用のクエリの作成が可能。frame_decode: 歌唱音声合成が可能。sing: 歌唱音声合成用のクエリの作成と歌唱音声合成が可能。',
        default: 'talk',
      }),
    ),
  },
  { title: 'SpeakerStyle', description: 'キャラクターのスタイル情報' },
)

export const SpeakerSupportedFeaturesSchema = t.Object(
  {
    permitted_synthesis_morphing: t.Optional(
      t.UnionEnum(['ALL', 'SELF_ONLY', 'NOTHING'], {
        title: 'Permitted Synthesis Morphing',
        description:
          "モーフィング機能への対応。'ALL' は「全て許可」、'SELF_ONLY' は「同じキャラクター内でのみ許可」、'NOTHING' は「全て禁止」",
        default: 'ALL',
      }),
    ),
  },
  { title: 'SpeakerSupportedFeatures', description: 'キャラクターの対応機能の情報' },
)

export const SpeakerSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: '名前' }),
    speaker_uuid: t.String({ title: 'Speaker Uuid', description: 'キャラクターの UUID' }),
    styles: t.Array(SpeakerStyleSchema, { title: 'Styles', description: 'スタイルの一覧' }),
    version: t.String({ title: 'Version', description: 'キャラクターのバージョン' }),
    supported_features: t.Optional(SpeakerSupportedFeaturesSchema),
  },
  { title: 'Speaker', description: 'キャラクター情報' },
)

export const StyleInfoSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'Id', description: 'スタイル ID' }),
    icon: t.String({
      title: 'Icon',
      description: 'このスタイルのアイコンを base64 エンコードしたもの、あるいは URL',
    }),
    portrait: t.Optional(
      t.String({
        title: 'Portrait',
        description:
          'AivisSpeech Engine では常に None を返す (「このスタイルの立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
      }),
    ),
    voice_samples: t.Array(t.String(), {
      title: 'Voice Samples',
      description: 'ボイスサンプルの音声データを base64 エンコードしたもの、あるいは URL',
    }),
    voice_sample_transcripts: t.Optional(
      t.Array(t.String(), {
        title: 'Voice Sample Transcripts',
        description:
          'ボイスサンプルの書き起こしテキスト (voice_samples の配列インデックスと対応し、存在しない場合は空文字列)',
        default: [],
      }),
    ),
  },
  { title: 'StyleInfo', description: 'スタイルの追加情報' },
)

export const SpeakerInfoSchema = t.Object(
  {
    policy: t.String({ title: 'Policy', description: 'policy.md' }),
    portrait: t.String({
      title: 'Portrait',
      description:
        'アイコンを base64 エンコードしたもの、あるいは URL (「立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
    }),
    style_infos: t.Array(StyleInfoSchema, {
      title: 'Style Infos',
      description: 'スタイルの追加情報',
    }),
  },
  { title: 'SpeakerInfo', description: 'キャラクターの追加情報' },
)

export const LibrarySpeakerSchema = t.Object(
  { speaker: SpeakerSchema, speaker_info: SpeakerInfoSchema },
  { title: 'LibrarySpeaker', description: '音声ライブラリに含まれるキャラクターの情報。' },
)

export const AivmInfoSchema = t.Object(
  {
    is_loaded: t.Boolean({
      title: 'Is Loaded',
      description: 'この音声合成モデルがロードされているかどうか',
    }),
    is_update_available: t.Boolean({
      title: 'Is Update Available',
      description: 'この音声合成モデルの新しいバージョンが AivisHub で公開されているかどうか',
    }),
    is_private_model: t.Boolean({
      title: 'Is Private Model',
      description:
        'AivisHub で公開されておらず、ユーザーがローカルからインストールしたモデルの場合は True (ネットワークエラーなどで AivisHub から情報を取得できなかった場合も True を返す)',
    }),
    is_default_model: t.Optional(
      t.Boolean({
        title: 'Is Default Model',
        description: 'AivisHub がデフォルトインストール対象として指定した音声合成モデルかどうか',
        default: false,
      }),
    ),
    latest_version: t.String({
      title: 'Latest Version',
      description:
        'この音声合成モデルの AivisHub で公開されている最新バージョン (AivisHub で公開されていない場合は AIVM マニフェスト記載のバージョン)',
    }),
    file_path: t.String({ title: 'File Path', description: 'AIVMX ファイルのインストール先パス' }),
    file_size: t.Integer({
      maximum: 9007199254740991,
      title: 'File Size',
      description: 'AIVMX ファイルのインストールサイズ (バイト単位)',
    }),
    manifest: AivmManifestSchema,
    speakers: t.Array(LibrarySpeakerSchema, {
      title: 'Speakers',
      description: '話者情報のリスト (VOICEVOX ENGINE 互換)',
    }),
  },
  {
    title: 'AivmInfo',
    description:
      'AIVM (Aivis Voice Model) 仕様に準拠した音声合成モデルのメタデータ情報。\n\nAIVM マニフェストには、音声合成モデルに関連する全てのメタデータが含まれる。\nspeakers フィールド内の話者情報は、VOICEVOX ENGINE との API 互換性のために、\nAIVM マニフェストを基に Speaker / SpeakerStyle / SpeakerInfo / StyleInfo モデルに変換したもの。',
  },
)

export const AudioQuerySchema = t.Object(
  {
    accent_phrases: t.Array(AccentPhraseSchema, {
      title: 'Accent Phrases',
      description: 'アクセント句のリスト。',
    }),
    speedScale: t.Number({
      title: 'Speedscale',
      description:
        '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
    }),
    intonationScale: t.Number({
      title: 'Intonationscale',
      description:
        '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
    }),
    tempoDynamicsScale: t.Optional(
      t.Number({
        title: 'Tempodynamicsscale',
        description:
          '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
        default: 1,
      }),
    ),
    pitchScale: t.Number({
      title: 'Pitchscale',
      description:
        '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
    }),
    volumeScale: t.Number({
      title: 'Volumescale',
      description:
        '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
    }),
    prePhonemeLength: t.Number({
      title: 'Prephonemelength',
      description: '音声の前の無音時間 (秒)。',
    }),
    postPhonemeLength: t.Number({
      title: 'Postphonemelength',
      description: '音声の後の無音時間 (秒)。',
    }),
    pauseLength: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'AivisSpeech Engine ではサポートされていないフィールドです (常に無視されます)',
        description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
      }),
    ),
    pauseLengthScale: t.Optional(
      t.Number({
        title: 'AivisSpeech Engine ではサポートされていないフィールドです (常に無視されます)',
        description: '句読点などの無音時間（倍率）。デフォルト値は 1 。',
        default: 1,
      }),
    ),
    outputSamplingRate: t.Integer({
      maximum: 9007199254740991,
      title: 'Outputsamplingrate',
      description: '音声データの出力サンプリングレート。',
    }),
    outputStereo: t.Boolean({
      title: 'Outputstereo',
      description: '音声データをステレオ出力するか否か。',
    }),
    kana: t.Optional(
      t.String({
        title: 'Kana',
        description:
          '読み上げるテキストを指定する。「読みの AquesTalk 風記法テキスト」ではない点で VOICEVOX ENGINE と仕様が異なる。\nVOICEVOX ENGINE では AquesTalk 風記法テキストが入る読み取り専用フィールドだが (音声合成時には無視される) 、AivisSpeech Engine では音声合成時に漢字や記号が含まれた通常の読み上げテキストも必要なため、苦肉の策で読み上げテキスト指定用のフィールドとして転用した。\nVOICEVOX ENGINE との互換性のため None や空文字列が指定された場合も動作するが、その場合はアクセント句から自動生成されたひらがな文字列が読み上げテキストになるため、不自然なイントネーションになってしまう。\n可能な限り kana に通常の読み上げテキストを指定した上で音声合成 API に渡すことを推奨する。',
      }),
    ),
  },
  { title: 'AudioQuery', description: '音声合成用のクエリ。' },
)

export const BodyInstallModelAivmModelsInstallPostSchema = t.Object(
  {
    file: t.Optional(
      t.Union([t.File(), t.Null()], { title: 'File', description: 'AIVMX ファイル (`.aivmx`)' }),
    ),
    url: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Url', description: 'AIVMX ファイルの URL' }),
    ),
  },
  { title: 'Body_install_model_aivm_models_install_post' },
)

export const CorsPolicyModeSchema = t.UnionEnum(['all', 'localapps'], {
  title: 'CorsPolicyMode',
  description: 'CORS の許可モード。',
  default: undefined,
})

export const BodySettingPostSettingPostSchema = t.Object(
  {
    cors_policy_mode: CorsPolicyModeSchema,
    allow_origin: t.Optional(t.String({ title: 'Allow Origin' })),
  },
  { title: 'Body_setting_post_setting_post' },
)

export const NoteSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id', description: 'ID' })),
    key: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Key', description: '音階' })),
    frame_length: t.Integer({
      maximum: 9007199254740991,
      title: 'Frame Length',
      description: '音符のフレーム長',
    }),
    lyric: t.String({ title: 'Lyric', description: '音符の歌詞' }),
  },
  { title: 'Note', description: '音符ごとの情報。' },
)

export const ScoreSchema = t.Object(
  { notes: t.Array(NoteSchema, { title: 'Notes', description: '音符のリスト' }) },
  { title: 'Score', description: '楽譜情報。' },
)

export const FramePhonemeSchema = t.Object(
  {
    phoneme: t.String({ title: 'Phoneme', description: '音素' }),
    frame_length: t.Integer({
      maximum: 9007199254740991,
      title: 'Frame Length',
      description: '音素のフレーム長',
    }),
    note_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Note Id', description: '音符のID' }),
    ),
  },
  { title: 'FramePhoneme', description: '音素の情報。' },
)

export const FrameAudioQuerySchema = t.Object(
  {
    f0: t.Array(t.Number(), { title: 'F0', description: 'フレームごとの基本周波数' }),
    volume: t.Array(t.Number(), { title: 'Volume', description: 'フレームごとの音量' }),
    phonemes: t.Array(FramePhonemeSchema, { title: 'Phonemes', description: '音素のリスト' }),
    volumeScale: t.Number({ title: 'Volumescale', description: '全体の音量' }),
    outputSamplingRate: t.Integer({
      maximum: 9007199254740991,
      title: 'Outputsamplingrate',
      description: '音声データの出力サンプリングレート',
    }),
    outputStereo: t.Boolean({
      title: 'Outputstereo',
      description: '音声データをステレオ出力するか否か',
    }),
  },
  { title: 'FrameAudioQuery', description: 'フレームごとの音声合成用のクエリ。' },
)

export const BodySingFrameF0SingFrameF0PostSchema = t.Object(
  { score: ScoreSchema, frame_audio_query: FrameAudioQuerySchema },
  { title: 'Body_sing_frame_f0_sing_frame_f0_post' },
)

export const BodySingFrameVolumeSingFrameVolumePostSchema = t.Object(
  { score: ScoreSchema, frame_audio_query: FrameAudioQuerySchema },
  { title: 'Body_sing_frame_volume_sing_frame_volume_post' },
)

export const UpdateInfoSchema = t.Object(
  {
    version: t.String({ title: 'Version', description: 'エンジンのバージョン名' }),
    descriptions: t.Array(t.String(), {
      title: 'Descriptions',
      description: 'アップデートの詳細についての説明',
    }),
    contributors: t.Optional(
      t.Array(t.String(), { title: 'Contributors', description: '貢献者名' }),
    ),
  },
  { title: 'UpdateInfo', description: 'エンジンのアップデート情報。' },
)

export const LicenseInfoSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: '依存ライブラリ名' }),
    version: t.Optional(t.String({ title: 'Version', description: '依存ライブラリのバージョン' })),
    license: t.Optional(
      t.String({ title: 'License', description: '依存ライブラリのライセンス名' }),
    ),
    text: t.String({ title: 'Text', description: '依存ライブラリのライセンス本文' }),
  },
  { title: 'LicenseInfo', description: '依存ライブラリのライセンス情報。' },
)

export const SupportedFeaturesSchema = t.Object(
  {
    adjust_mora_pitch: t.Boolean({
      title: 'Adjust Mora Pitch',
      description: 'モーラごとの音高の調整',
    }),
    adjust_phoneme_length: t.Boolean({
      title: 'Adjust Phoneme Length',
      description: '音素ごとの長さの調整',
    }),
    adjust_speed_scale: t.Boolean({ title: 'Adjust Speed Scale', description: '全体の話速の調整' }),
    adjust_pitch_scale: t.Boolean({ title: 'Adjust Pitch Scale', description: '全体の音高の調整' }),
    adjust_intonation_scale: t.Boolean({
      title: 'Adjust Intonation Scale',
      description: '全体の抑揚の調整',
    }),
    adjust_volume_scale: t.Boolean({
      title: 'Adjust Volume Scale',
      description: '全体の音量の調整',
    }),
    adjust_pause_length: t.Optional(
      t.Boolean({ title: 'Adjust Pause Length', description: '句読点などの無音時間の調整' }),
    ),
    interrogative_upspeak: t.Boolean({
      title: 'Interrogative Upspeak',
      description: '疑問文の自動調整',
    }),
    synthesis_morphing: t.Boolean({
      title: 'Synthesis Morphing',
      description: '2種類のスタイルでモーフィングした音声を合成',
    }),
    sing: t.Optional(t.Boolean({ title: 'Sing', description: '歌唱音声合成' })),
    manage_library: t.Optional(
      t.Boolean({
        title: 'Manage Library',
        description: '音声ライブラリのインストール・アンインストール',
      }),
    ),
    return_resource_url: t.Optional(
      t.Boolean({
        title: 'Return Resource Url',
        description: 'キャラクター情報のリソースを URL で返送',
      }),
    ),
    apply_katakana_english: t.Optional(
      t.Boolean({
        title: 'Apply Katakana English',
        description: '未知の英単語をカタカナ読みに変換',
      }),
    ),
  },
  { title: 'SupportedFeatures', description: 'エンジンが持つ機能の一覧。' },
)

export const EngineManifestSchema = t.Object(
  {
    manifest_version: t.String({
      title: 'Manifest Version',
      description: 'マニフェストのバージョン',
    }),
    name: t.String({ title: 'Name', description: 'エンジン名' }),
    brand_name: t.String({ title: 'Brand Name', description: 'ブランド名' }),
    uuid: t.String({ title: 'Uuid', description: 'エンジンのUUID' }),
    url: t.String({ title: 'Url', description: 'エンジンのURL' }),
    icon: t.String({ title: 'Icon', description: 'エンジンのアイコンをBASE64エンコードしたもの' }),
    default_sampling_rate: t.Integer({
      maximum: 9007199254740991,
      title: 'Default Sampling Rate',
      description: 'デフォルトのサンプリング周波数',
    }),
    frame_rate: t.Number({ title: 'Frame Rate', description: 'エンジンのフレームレート' }),
    terms_of_service: t.String({ title: 'Terms Of Service', description: 'エンジンの利用規約' }),
    update_infos: t.Array(UpdateInfoSchema, {
      title: 'Update Infos',
      description: 'エンジンのアップデート情報',
    }),
    dependency_licenses: t.Array(LicenseInfoSchema, {
      title: 'Dependency Licenses',
      description: '依存関係のライセンス情報',
    }),
    supported_vvlib_manifest_version: t.Optional(
      t.String({
        title: 'Supported Vvlib Manifest Version',
        description: 'エンジンが対応するvvlibのバージョン',
      }),
    ),
    supported_features: SupportedFeaturesSchema,
  },
  { title: 'EngineManifest', description: 'エンジン自体に関する情報。' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
    input: t.Optional(t.Unknown()),
    ctx: t.Optional(t.Object({}, { title: 'Context' })),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const MorphableTargetInfoSchema = t.Object(
  {
    is_morphable: t.Boolean({
      title: 'Is Morphable',
      description: '指定したキャラクターに対してモーフィングの可否',
    }),
  },
  { title: 'MorphableTargetInfo', description: 'モーフィング相手としての情報。' },
)

export const ParseKanaBadRequestSchema = t.Object(
  {
    text: t.String({ title: 'Text', description: 'エラーメッセージ' }),
    error_name: t.String({
      title: 'Error Name',
      description:
        'エラー名\n\n|name|description|\n|---|---|\n| UNKNOWN_TEXT | 判別できない読み仮名があります: {text} |\n| ACCENT_TOP | 句頭にアクセントは置けません: {text} |\n| ACCENT_TWICE | 1つのアクセント句に二つ以上のアクセントは置けません: {text} |\n| ACCENT_NOTFOUND | アクセントを指定していないアクセント句があります: {text} |\n| EMPTY_PHRASE | {position}番目のアクセント句が空白です |\n| INTERROGATION_MARK_NOT_AT_END | アクセント句末以外に「？」は置けません: {text} |\n| INFINITE_LOOP | 処理時に無限ループになってしまいました...バグ報告をお願いします。 |',
    }),
    error_args: t.Record(t.String(), t.String(), {
      title: 'Error Args',
      description: 'エラーを起こした箇所',
    }),
  },
  { title: 'ParseKanaBadRequest', description: '読み仮名のパースに失敗した。' },
)

export const PresetSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'Id', description: 'プリセット ID 。' }),
    name: t.String({ title: 'Name', description: 'プリセット名。' }),
    speaker_uuid: t.String({ title: 'Speaker Uuid', description: 'キャラクターの UUID 。' }),
    style_id: t.Integer({
      maximum: 9007199254740991,
      title: 'Style Id',
      description: 'スタイル ID 。',
    }),
    speedScale: t.Number({
      title: 'Speedscale',
      description:
        '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
    }),
    intonationScale: t.Number({
      title: 'Intonationscale',
      description:
        '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
    }),
    tempoDynamicsScale: t.Optional(
      t.Number({
        title: 'Tempodynamicsscale',
        description:
          '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
        default: 1,
      }),
    ),
    pitchScale: t.Number({
      title: 'Pitchscale',
      description:
        '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
    }),
    volumeScale: t.Number({
      title: 'Volumescale',
      description:
        '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
    }),
    prePhonemeLength: t.Number({
      title: 'Prephonemelength',
      description: '音声の前の無音時間 (秒)。',
    }),
    postPhonemeLength: t.Number({
      title: 'Postphonemelength',
      description: '音声の後の無音時間 (秒)。',
    }),
    pauseLength: t.Optional(
      t.Number({
        title: 'AivisSpeech Engine ではサポートされていないフィールドです (常に無視されます)',
        description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
      }),
    ),
    pauseLengthScale: t.Optional(
      t.Number({
        title: 'AivisSpeech Engine ではサポートされていないフィールドです (常に無視されます)',
        description: '句読点などの無音時間（倍率）。デフォルト値は 1 。',
        default: 1,
      }),
    ),
  },
  { title: 'Preset', description: 'プリセット情報。' },
)

export const SupportedDevicesInfoSchema = t.Object(
  {
    cpu: t.Boolean({ title: 'Cpu', description: 'CPU に対応しているか' }),
    cuda: t.Boolean({ title: 'Cuda', description: 'CUDA (NVIDIA GPU) に対応しているか' }),
    dml: t.Boolean({
      title: 'Dml',
      description: 'DirectML (NVIDIA GPU/Radeon GPU 等) に対応しているか',
    }),
  },
  { title: 'SupportedDevicesInfo', description: '対応しているデバイスの情報。' },
)

export const WordTypesSchema = t.UnionEnum(
  [
    'PROPER_NOUN',
    'LOCATION_NAME',
    'ORGANIZATION_NAME',
    'PERSON_NAME',
    'PERSON_FAMILY_NAME',
    'PERSON_GIVEN_NAME',
    'COMMON_NOUN',
    'VERB',
    'ADJECTIVE',
    'SUFFIX',
  ],
  { title: 'WordTypes', description: '品詞を表す列挙型。', default: undefined },
)

export const UserDictWordSchema = t.Object(
  {
    surface: t.String({ title: 'Surface', description: '表層形' }),
    priority: t.Integer({ minimum: 0, maximum: 10, title: 'Priority', description: '優先度' }),
    context_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Context Id',
        description: '文脈 ID',
        default: 1348,
      }),
    ),
    part_of_speech: t.String({ title: 'Part Of Speech', description: '品詞' }),
    part_of_speech_detail_1: t.String({
      title: 'Part Of Speech Detail 1',
      description: '品詞細分類1',
    }),
    part_of_speech_detail_2: t.String({
      title: 'Part Of Speech Detail 2',
      description: '品詞細分類2',
    }),
    part_of_speech_detail_3: t.String({
      title: 'Part Of Speech Detail 3',
      description: '品詞細分類3',
    }),
    word_type: t.Optional(WordTypesSchema),
    inflectional_type: t.String({ title: 'Inflectional Type', description: '活用型' }),
    inflectional_form: t.String({ title: 'Inflectional Form', description: '活用形' }),
    stem: t.Array(t.String(), { title: 'Stem', description: '原形' }),
    yomi: t.Array(t.String(), { title: 'Yomi', description: '読み' }),
    pronunciation: t.Array(t.String(), { title: 'Pronunciation', description: '発音' }),
    accent_type: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      title: 'Accent Type',
      description: 'アクセント型',
    }),
    mora_count: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        title: 'Mora Count',
        description: 'モーラ数',
        default: [],
      }),
    ),
    accent_associative_rule: t.String({
      title: 'Accent Associative Rule',
      description: 'アクセント結合規則',
    }),
  },
  {
    title: 'UserDictWord',
    description:
      'ユーザー辞書のビルドに必要な単語情報。\n\n単語登録・変更リクエストで受け取った単語情報のバリデーションと JSON への保存に用いる。',
  },
)

export const UserDictWordForCompatSchema = t.Object(
  {
    surface: t.String({ title: 'Surface', description: '表層形' }),
    priority: t.Integer({ minimum: 0, maximum: 10, title: 'Priority', description: '優先度' }),
    context_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Context Id',
        description: '文脈 ID',
        default: 1348,
      }),
    ),
    part_of_speech: t.String({ title: 'Part Of Speech', description: '品詞' }),
    part_of_speech_detail_1: t.String({
      title: 'Part Of Speech Detail 1',
      description: '品詞細分類1',
    }),
    part_of_speech_detail_2: t.String({
      title: 'Part Of Speech Detail 2',
      description: '品詞細分類2',
    }),
    part_of_speech_detail_3: t.String({
      title: 'Part Of Speech Detail 3',
      description: '品詞細分類3',
    }),
    inflectional_type: t.String({ title: 'Inflectional Type', description: '活用型' }),
    inflectional_form: t.String({ title: 'Inflectional Form', description: '活用形' }),
    stem: t.String({ title: 'Stem', description: '原形' }),
    yomi: t.String({ title: 'Yomi', description: '読み' }),
    pronunciation: t.String({ title: 'Pronunciation', description: '発音' }),
    accent_type: t.Integer({
      maximum: 9007199254740991,
      title: 'Accent Type',
      description: 'アクセント型',
    }),
    mora_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Mora Count', description: 'モーラ数' }),
    ),
    accent_associative_rule: t.String({
      title: 'Accent Associative Rule',
      description: 'アクセント結合規則',
    }),
  },
  {
    title: 'UserDictWordForCompat',
    description:
      'UserDictWord とほとんど同じだが、ユーザー辞書関連 API の後方互換性を保つための互換レイヤー。\n\nstem, yomi, pronunciation, accent_type, mora_count はリストではなく文字列/数値で表す。\n既に UserDictWord にバリデーションが実装されていることから、重複するバリデーション定義は削られている。',
  },
)
