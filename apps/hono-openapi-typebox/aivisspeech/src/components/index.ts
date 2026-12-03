import { Type, type Static } from 'typebox'

export const MoraSchema = Type.Object(
  {
    text: Type.String({
      description:
        '子音＋母音に対応する文字。\nVOICEVOX ENGINE と異なり、感嘆符・句読点などの記号もモーラに含まれる。\n記号モーラの場合、`text` には記号がそのまま、`vowel` には "pau" が設定される。',
    }),
    consonant: Type.Optional(Type.String({ description: '子音の音素。' })),
    consonant_length: Type.Optional(
      Type.Number({
        description:
          '子音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
      }),
    ),
    vowel: Type.String({ description: '母音の音素。' }),
    vowel_length: Type.Number({
      description:
        '母音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
    }),
    pitch: Type.Number({
      description:
        '音高。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
    }),
  },
  { ref: 'Mora', description: 'モーラ（子音＋母音）ごとの情報。' },
)

export type Mora = Static<typeof MoraSchema>

export const AccentPhraseSchema = Type.Object(
  {
    moras: Type.Array(MoraSchema, { description: 'モーラのリスト' }),
    accent: Type.Integer({ description: 'アクセント箇所' }),
    pause_mora: Type.Optional(MoraSchema),
    is_interrogative: Type.Optional(
      Type.Boolean({ description: '疑問系かどうか', default: false }),
    ),
  },
  { ref: 'AccentPhrase', description: 'アクセント句ごとの情報。' },
)

export type AccentPhrase = Static<typeof AccentPhraseSchema>

export const ModelArchitectureSchema = Type.Union(
  [Type.Literal('Style-Bert-VITS2'), Type.Literal('Style-Bert-VITS2 (JP-Extra)')],
  { ref: 'ModelArchitecture' },
)

export type ModelArchitecture = Static<typeof ModelArchitectureSchema>

export const ModelFormatSchema = Type.Union([Type.Literal('Safetensors'), Type.Literal('ONNX')], {
  ref: 'ModelFormat',
})

export type ModelFormat = Static<typeof ModelFormatSchema>

export const AivmManifestVoiceSampleSchema = Type.Object(
  {
    audio: Type.String({ pattern: '^data:audio/(wav|mp4);base64,[A-Za-z0-9+/=]+$' }),
    transcript: Type.String({ minLength: 1 }),
  },
  { ref: 'AivmManifestVoiceSample', description: 'AIVM マニフェストのボイスサンプル情報' },
)

export type AivmManifestVoiceSample = Static<typeof AivmManifestVoiceSampleSchema>

export const AivmManifestSpeakerStyleSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 20 }),
    icon: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^data:image/(jpeg|png);base64,[A-Za-z0-9+/=]+$' }),
        Type.Null(),
      ]),
    ),
    local_id: Type.Integer({ minimum: 0, maximum: 31 }),
    voice_samples: Type.Optional(Type.Array(AivmManifestVoiceSampleSchema, { default: [] })),
  },
  { ref: 'AivmManifestSpeakerStyle', description: 'AIVM マニフェストの話者スタイル情報' },
)

export type AivmManifestSpeakerStyle = Static<typeof AivmManifestSpeakerStyleSchema>

export const AivmManifestSpeakerSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 80 }),
    icon: Type.String({ pattern: '^data:image/(jpeg|png);base64,[A-Za-z0-9+/=]+$' }),
    supported_languages: Type.Array(
      Type.String({
        pattern:
          '^[a-z]{2,3}(?:-[A-Z]{4})?(?:-(?:[A-Z]{2}|\\d{3}))?(?:-(?:[A-Za-z0-9]{5,8}|\\d[A-Za-z0-9]{3}))*(?:-[A-Za-z](?:-[A-Za-z0-9]{2,8})+)*(?:-x(?:-[A-Za-z0-9]{1,8})+)?$',
      }),
    ),
    uuid: Type.String({ format: 'uuid' }),
    local_id: Type.Integer({ minimum: 0 }),
    styles: Type.Array(AivmManifestSpeakerStyleSchema),
  },
  { ref: 'AivmManifestSpeaker', description: 'AIVM マニフェストの話者情報' },
)

export type AivmManifestSpeaker = Static<typeof AivmManifestSpeakerSchema>

export const AivmManifestSchema = Type.Object(
  {
    manifest_version: Type.Literal('1.0'),
    name: Type.String({ minLength: 1, maxLength: 80 }),
    description: Type.Optional(Type.String({ maxLength: 140, default: '' })),
    creators: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 255 }), { default: [] }),
    ),
    license: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    model_architecture: ModelArchitectureSchema,
    model_format: ModelFormatSchema,
    training_epochs: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    training_steps: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    uuid: Type.String({ format: 'uuid' }),
    version: Type.String({
      pattern:
        '^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$',
    }),
    speakers: Type.Array(AivmManifestSpeakerSchema),
  },
  { ref: 'AivmManifest', description: 'AIVM マニフェストのスキーマ' },
)

export type AivmManifest = Static<typeof AivmManifestSchema>

export const SpeakerStyleSchema = Type.Object(
  {
    name: Type.String({ description: 'スタイル名' }),
    id: Type.Integer({ description: 'スタイル ID' }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('talk'),
          Type.Literal('singing_teacher'),
          Type.Literal('frame_decode'),
          Type.Literal('sing'),
        ],
        {
          description:
            'スタイルの種類。talk: 音声合成クエリの作成と音声合成が可能。singing_teacher: 歌唱音声合成用のクエリの作成が可能。frame_decode: 歌唱音声合成が可能。sing: 歌唱音声合成用のクエリの作成と歌唱音声合成が可能。',
          default: 'talk',
        },
      ),
    ),
  },
  { ref: 'SpeakerStyle', description: 'キャラクターのスタイル情報' },
)

export type SpeakerStyle = Static<typeof SpeakerStyleSchema>

export const SpeakerSupportedFeaturesSchema = Type.Object(
  {
    permitted_synthesis_morphing: Type.Optional(
      Type.Union([Type.Literal('ALL'), Type.Literal('SELF_ONLY'), Type.Literal('NOTHING')], {
        description:
          "モーフィング機能への対応。'ALL' は「全て許可」、'SELF_ONLY' は「同じキャラクター内でのみ許可」、'NOTHING' は「全て禁止」",
        default: 'ALL',
      }),
    ),
  },
  { ref: 'SpeakerSupportedFeatures', description: 'キャラクターの対応機能の情報' },
)

export type SpeakerSupportedFeatures = Static<typeof SpeakerSupportedFeaturesSchema>

export const SpeakerSchema = Type.Object(
  {
    name: Type.String({ description: '名前' }),
    speaker_uuid: Type.String({ description: 'キャラクターの UUID' }),
    styles: Type.Array(SpeakerStyleSchema, { description: 'スタイルの一覧' }),
    version: Type.String({ description: 'キャラクターのバージョン' }),
    supported_features: Type.Optional(SpeakerSupportedFeaturesSchema),
  },
  { ref: 'Speaker', description: 'キャラクター情報' },
)

export type Speaker = Static<typeof SpeakerSchema>

export const StyleInfoSchema = Type.Object(
  {
    id: Type.Integer({ description: 'スタイル ID' }),
    icon: Type.String({
      description: 'このスタイルのアイコンを base64 エンコードしたもの、あるいは URL',
    }),
    portrait: Type.Optional(
      Type.String({
        description:
          'AivisSpeech Engine では常に None を返す (「このスタイルの立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
      }),
    ),
    voice_samples: Type.Array(Type.String(), {
      description: 'ボイスサンプルの音声データを base64 エンコードしたもの、あるいは URL',
    }),
    voice_sample_transcripts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'ボイスサンプルの書き起こしテキスト (voice_samples の配列インデックスと対応し、存在しない場合は空文字列)',
        default: [],
      }),
    ),
  },
  { ref: 'StyleInfo', description: 'スタイルの追加情報' },
)

export type StyleInfo = Static<typeof StyleInfoSchema>

export const SpeakerInfoSchema = Type.Object(
  {
    policy: Type.String({ description: 'policy.md' }),
    portrait: Type.String({
      description:
        'アイコンを base64 エンコードしたもの、あるいは URL (「立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
    }),
    style_infos: Type.Array(StyleInfoSchema, { description: 'スタイルの追加情報' }),
  },
  { ref: 'SpeakerInfo', description: 'キャラクターの追加情報' },
)

export type SpeakerInfo = Static<typeof SpeakerInfoSchema>

export const LibrarySpeakerSchema = Type.Object(
  { speaker: SpeakerSchema, speaker_info: SpeakerInfoSchema },
  { ref: 'LibrarySpeaker', description: '音声ライブラリに含まれるキャラクターの情報。' },
)

export type LibrarySpeaker = Static<typeof LibrarySpeakerSchema>

export const AivmInfoSchema = Type.Object(
  {
    is_loaded: Type.Boolean({ description: 'この音声合成モデルがロードされているかどうか' }),
    is_update_available: Type.Boolean({
      description: 'この音声合成モデルの新しいバージョンが AivisHub で公開されているかどうか',
    }),
    is_private_model: Type.Boolean({
      description:
        'AivisHub で公開されておらず、ユーザーがローカルからインストールしたモデルの場合は True (ネットワークエラーなどで AivisHub から情報を取得できなかった場合も True を返す)',
    }),
    is_default_model: Type.Optional(
      Type.Boolean({
        description: 'AivisHub がデフォルトインストール対象として指定した音声合成モデルかどうか',
        default: false,
      }),
    ),
    latest_version: Type.String({
      description:
        'この音声合成モデルの AivisHub で公開されている最新バージョン (AivisHub で公開されていない場合は AIVM マニフェスト記載のバージョン)',
    }),
    file_path: Type.String({ description: 'AIVMX ファイルのインストール先パス' }),
    file_size: Type.Integer({ description: 'AIVMX ファイルのインストールサイズ (バイト単位)' }),
    manifest: AivmManifestSchema,
    speakers: Type.Array(LibrarySpeakerSchema, {
      description: '話者情報のリスト (VOICEVOX ENGINE 互換)',
    }),
  },
  {
    ref: 'AivmInfo',
    description:
      'AIVM (Aivis Voice Model) 仕様に準拠した音声合成モデルのメタデータ情報。\n\nAIVM マニフェストには、音声合成モデルに関連する全てのメタデータが含まれる。\nspeakers フィールド内の話者情報は、VOICEVOX ENGINE との API 互換性のために、\nAIVM マニフェストを基に Speaker / SpeakerStyle / SpeakerInfo / StyleInfo モデルに変換したもの。',
  },
)

export type AivmInfo = Static<typeof AivmInfoSchema>

export const AudioQuerySchema = Type.Object(
  {
    accent_phrases: Type.Array(AccentPhraseSchema, { description: 'アクセント句のリスト。' }),
    speedScale: Type.Number({
      description:
        '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
    }),
    intonationScale: Type.Number({
      description:
        '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
    }),
    tempoDynamicsScale: Type.Optional(
      Type.Number({
        description:
          '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
        default: 1,
      }),
    ),
    pitchScale: Type.Number({
      description:
        '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
    }),
    volumeScale: Type.Number({
      description:
        '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
    }),
    prePhonemeLength: Type.Number({ description: '音声の前の無音時間 (秒)。' }),
    postPhonemeLength: Type.Number({ description: '音声の後の無音時間 (秒)。' }),
    pauseLength: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
      }),
    ),
    pauseLengthScale: Type.Optional(
      Type.Number({ description: '句読点などの無音時間（倍率）。デフォルト値は 1 。', default: 1 }),
    ),
    outputSamplingRate: Type.Integer({ description: '音声データの出力サンプリングレート。' }),
    outputStereo: Type.Boolean({ description: '音声データをステレオ出力するか否か。' }),
    kana: Type.Optional(
      Type.String({
        description:
          '読み上げるテキストを指定する。「読みの AquesTalk 風記法テキスト」ではない点で VOICEVOX ENGINE と仕様が異なる。\nVOICEVOX ENGINE では AquesTalk 風記法テキストが入る読み取り専用フィールドだが (音声合成時には無視される) 、AivisSpeech Engine では音声合成時に漢字や記号が含まれた通常の読み上げテキストも必要なため、苦肉の策で読み上げテキスト指定用のフィールドとして転用した。\nVOICEVOX ENGINE との互換性のため None や空文字列が指定された場合も動作するが、その場合はアクセント句から自動生成されたひらがな文字列が読み上げテキストになるため、不自然なイントネーションになってしまう。\n可能な限り kana に通常の読み上げテキストを指定した上で音声合成 API に渡すことを推奨する。',
      }),
    ),
  },
  { ref: 'AudioQuery', description: '音声合成用のクエリ。' },
)

export type AudioQuery = Static<typeof AudioQuerySchema>

export const BodyInstallModelAivmModelsInstallPostSchema = Type.Object(
  {
    file: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'AIVMX ファイル (`.aivmx`)' }),
    ),
    url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'AIVMX ファイルの URL' }),
    ),
  },
  { ref: 'Body_install_model_aivm_models_install_post' },
)

export type BodyInstallModelAivmModelsInstallPost = Static<
  typeof BodyInstallModelAivmModelsInstallPostSchema
>

export const CorsPolicyModeSchema = Type.Union([Type.Literal('all'), Type.Literal('localapps')], {
  ref: 'CorsPolicyMode',
  description: 'CORS の許可モード。',
})

export type CorsPolicyMode = Static<typeof CorsPolicyModeSchema>

export const BodySettingPostSettingPostSchema = Type.Object(
  { cors_policy_mode: CorsPolicyModeSchema, allow_origin: Type.Optional(Type.String()) },
  { ref: 'Body_setting_post_setting_post' },
)

export type BodySettingPostSettingPost = Static<typeof BodySettingPostSettingPostSchema>

export const NoteSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()], { description: 'ID' })),
    key: Type.Optional(Type.Integer({ description: '音階' })),
    frame_length: Type.Integer({ description: '音符のフレーム長' }),
    lyric: Type.String({ description: '音符の歌詞' }),
  },
  { ref: 'Note', description: '音符ごとの情報。' },
)

export type Note = Static<typeof NoteSchema>

export const ScoreSchema = Type.Object(
  { notes: Type.Array(NoteSchema, { description: '音符のリスト' }) },
  { ref: 'Score', description: '楽譜情報。' },
)

export type Score = Static<typeof ScoreSchema>

export const FramePhonemeSchema = Type.Object(
  {
    phoneme: Type.String({ description: '音素' }),
    frame_length: Type.Integer({ description: '音素のフレーム長' }),
    note_id: Type.Optional(Type.Union([Type.String(), Type.Null()], { description: '音符のID' })),
  },
  { ref: 'FramePhoneme', description: '音素の情報。' },
)

export type FramePhoneme = Static<typeof FramePhonemeSchema>

export const FrameAudioQuerySchema = Type.Object(
  {
    f0: Type.Array(Type.Number(), { description: 'フレームごとの基本周波数' }),
    volume: Type.Array(Type.Number(), { description: 'フレームごとの音量' }),
    phonemes: Type.Array(FramePhonemeSchema, { description: '音素のリスト' }),
    volumeScale: Type.Number({ description: '全体の音量' }),
    outputSamplingRate: Type.Integer({ description: '音声データの出力サンプリングレート' }),
    outputStereo: Type.Boolean({ description: '音声データをステレオ出力するか否か' }),
  },
  { ref: 'FrameAudioQuery', description: 'フレームごとの音声合成用のクエリ。' },
)

export type FrameAudioQuery = Static<typeof FrameAudioQuerySchema>

export const BodySingFrameF0SingFrameF0PostSchema = Type.Object(
  { score: ScoreSchema, frame_audio_query: FrameAudioQuerySchema },
  { ref: 'Body_sing_frame_f0_sing_frame_f0_post' },
)

export type BodySingFrameF0SingFrameF0Post = Static<typeof BodySingFrameF0SingFrameF0PostSchema>

export const BodySingFrameVolumeSingFrameVolumePostSchema = Type.Object(
  { score: ScoreSchema, frame_audio_query: FrameAudioQuerySchema },
  { ref: 'Body_sing_frame_volume_sing_frame_volume_post' },
)

export type BodySingFrameVolumeSingFrameVolumePost = Static<
  typeof BodySingFrameVolumeSingFrameVolumePostSchema
>

export const UpdateInfoSchema = Type.Object(
  {
    version: Type.String({ description: 'エンジンのバージョン名' }),
    descriptions: Type.Array(Type.String(), { description: 'アップデートの詳細についての説明' }),
    contributors: Type.Optional(Type.Array(Type.String(), { description: '貢献者名' })),
  },
  { ref: 'UpdateInfo', description: 'エンジンのアップデート情報。' },
)

export type UpdateInfo = Static<typeof UpdateInfoSchema>

export const LicenseInfoSchema = Type.Object(
  {
    name: Type.String({ description: '依存ライブラリ名' }),
    version: Type.Optional(Type.String({ description: '依存ライブラリのバージョン' })),
    license: Type.Optional(Type.String({ description: '依存ライブラリのライセンス名' })),
    text: Type.String({ description: '依存ライブラリのライセンス本文' }),
  },
  { ref: 'LicenseInfo', description: '依存ライブラリのライセンス情報。' },
)

export type LicenseInfo = Static<typeof LicenseInfoSchema>

export const SupportedFeaturesSchema = Type.Object(
  {
    adjust_mora_pitch: Type.Boolean({ description: 'モーラごとの音高の調整' }),
    adjust_phoneme_length: Type.Boolean({ description: '音素ごとの長さの調整' }),
    adjust_speed_scale: Type.Boolean({ description: '全体の話速の調整' }),
    adjust_pitch_scale: Type.Boolean({ description: '全体の音高の調整' }),
    adjust_intonation_scale: Type.Boolean({ description: '全体の抑揚の調整' }),
    adjust_volume_scale: Type.Boolean({ description: '全体の音量の調整' }),
    adjust_pause_length: Type.Optional(Type.Boolean({ description: '句読点などの無音時間の調整' })),
    interrogative_upspeak: Type.Boolean({ description: '疑問文の自動調整' }),
    synthesis_morphing: Type.Boolean({
      description: '2種類のスタイルでモーフィングした音声を合成',
    }),
    sing: Type.Optional(Type.Boolean({ description: '歌唱音声合成' })),
    manage_library: Type.Optional(
      Type.Boolean({ description: '音声ライブラリのインストール・アンインストール' }),
    ),
    return_resource_url: Type.Optional(
      Type.Boolean({ description: 'キャラクター情報のリソースを URL で返送' }),
    ),
    apply_katakana_english: Type.Optional(
      Type.Boolean({ description: '未知の英単語をカタカナ読みに変換' }),
    ),
  },
  { ref: 'SupportedFeatures', description: 'エンジンが持つ機能の一覧。' },
)

export type SupportedFeatures = Static<typeof SupportedFeaturesSchema>

export const EngineManifestSchema = Type.Object(
  {
    manifest_version: Type.String({ description: 'マニフェストのバージョン' }),
    name: Type.String({ description: 'エンジン名' }),
    brand_name: Type.String({ description: 'ブランド名' }),
    uuid: Type.String({ description: 'エンジンのUUID' }),
    url: Type.String({ description: 'エンジンのURL' }),
    icon: Type.String({ description: 'エンジンのアイコンをBASE64エンコードしたもの' }),
    default_sampling_rate: Type.Integer({ description: 'デフォルトのサンプリング周波数' }),
    frame_rate: Type.Number({ description: 'エンジンのフレームレート' }),
    terms_of_service: Type.String({ description: 'エンジンの利用規約' }),
    update_infos: Type.Array(UpdateInfoSchema, { description: 'エンジンのアップデート情報' }),
    dependency_licenses: Type.Array(LicenseInfoSchema, { description: '依存関係のライセンス情報' }),
    supported_vvlib_manifest_version: Type.Optional(
      Type.String({ description: 'エンジンが対応するvvlibのバージョン' }),
    ),
    supported_features: SupportedFeaturesSchema,
  },
  { ref: 'EngineManifest', description: 'エンジン自体に関する情報。' },
)

export type EngineManifest = Static<typeof EngineManifestSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
    input: Type.Optional(Type.Any()),
    ctx: Type.Optional(Type.Object({})),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const MorphableTargetInfoSchema = Type.Object(
  { is_morphable: Type.Boolean({ description: '指定したキャラクターに対してモーフィングの可否' }) },
  { ref: 'MorphableTargetInfo', description: 'モーフィング相手としての情報。' },
)

export type MorphableTargetInfo = Static<typeof MorphableTargetInfoSchema>

export const ParseKanaBadRequestSchema = Type.Object(
  {
    text: Type.String({ description: 'エラーメッセージ' }),
    error_name: Type.String({
      description:
        'エラー名\n\n|name|description|\n|---|---|\n| UNKNOWN_TEXT | 判別できない読み仮名があります: {text} |\n| ACCENT_TOP | 句頭にアクセントは置けません: {text} |\n| ACCENT_TWICE | 1つのアクセント句に二つ以上のアクセントは置けません: {text} |\n| ACCENT_NOTFOUND | アクセントを指定していないアクセント句があります: {text} |\n| EMPTY_PHRASE | {position}番目のアクセント句が空白です |\n| INTERROGATION_MARK_NOT_AT_END | アクセント句末以外に「？」は置けません: {text} |\n| INFINITE_LOOP | 処理時に無限ループになってしまいました...バグ報告をお願いします。 |',
    }),
    error_args: Type.Record(Type.String(), Type.String(), { description: 'エラーを起こした箇所' }),
  },
  { ref: 'ParseKanaBadRequest', description: '読み仮名のパースに失敗した。' },
)

export type ParseKanaBadRequest = Static<typeof ParseKanaBadRequestSchema>

export const PresetSchema = Type.Object(
  {
    id: Type.Integer({ description: 'プリセット ID 。' }),
    name: Type.String({ description: 'プリセット名。' }),
    speaker_uuid: Type.String({ description: 'キャラクターの UUID 。' }),
    style_id: Type.Integer({ description: 'スタイル ID 。' }),
    speedScale: Type.Number({
      description:
        '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
    }),
    intonationScale: Type.Number({
      description:
        '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
    }),
    tempoDynamicsScale: Type.Optional(
      Type.Number({
        description:
          '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
        default: 1,
      }),
    ),
    pitchScale: Type.Number({
      description:
        '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
    }),
    volumeScale: Type.Number({
      description:
        '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
    }),
    prePhonemeLength: Type.Number({ description: '音声の前の無音時間 (秒)。' }),
    postPhonemeLength: Type.Number({ description: '音声の後の無音時間 (秒)。' }),
    pauseLength: Type.Optional(
      Type.Number({
        description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
      }),
    ),
    pauseLengthScale: Type.Optional(
      Type.Number({ description: '句読点などの無音時間（倍率）。デフォルト値は 1 。', default: 1 }),
    ),
  },
  { ref: 'Preset', description: 'プリセット情報。' },
)

export type Preset = Static<typeof PresetSchema>

export const SupportedDevicesInfoSchema = Type.Object(
  {
    cpu: Type.Boolean({ description: 'CPU に対応しているか' }),
    cuda: Type.Boolean({ description: 'CUDA (NVIDIA GPU) に対応しているか' }),
    dml: Type.Boolean({ description: 'DirectML (NVIDIA GPU/Radeon GPU 等) に対応しているか' }),
  },
  { ref: 'SupportedDevicesInfo', description: '対応しているデバイスの情報。' },
)

export type SupportedDevicesInfo = Static<typeof SupportedDevicesInfoSchema>

export const WordTypesSchema = Type.Union(
  [
    Type.Literal('PROPER_NOUN'),
    Type.Literal('LOCATION_NAME'),
    Type.Literal('ORGANIZATION_NAME'),
    Type.Literal('PERSON_NAME'),
    Type.Literal('PERSON_FAMILY_NAME'),
    Type.Literal('PERSON_GIVEN_NAME'),
    Type.Literal('COMMON_NOUN'),
    Type.Literal('VERB'),
    Type.Literal('ADJECTIVE'),
    Type.Literal('SUFFIX'),
  ],
  { ref: 'WordTypes', description: '品詞を表す列挙型。' },
)

export type WordTypes = Static<typeof WordTypesSchema>

export const UserDictWordSchema = Type.Object(
  {
    surface: Type.String({ description: '表層形' }),
    priority: Type.Integer({ minimum: 0, maximum: 10, description: '優先度' }),
    context_id: Type.Optional(Type.Integer({ description: '文脈 ID', default: 1348 })),
    part_of_speech: Type.String({ description: '品詞' }),
    part_of_speech_detail_1: Type.String({ description: '品詞細分類1' }),
    part_of_speech_detail_2: Type.String({ description: '品詞細分類2' }),
    part_of_speech_detail_3: Type.String({ description: '品詞細分類3' }),
    word_type: Type.Optional(Type.Intersect([WordTypesSchema], { default: 'PROPER_NOUN' })),
    inflectional_type: Type.String({ description: '活用型' }),
    inflectional_form: Type.String({ description: '活用形' }),
    stem: Type.Array(Type.String(), { description: '原形' }),
    yomi: Type.Array(Type.String(), { description: '読み' }),
    pronunciation: Type.Array(Type.String(), { description: '発音' }),
    accent_type: Type.Array(Type.Integer(), { description: 'アクセント型' }),
    mora_count: Type.Optional(Type.Array(Type.Integer(), { description: 'モーラ数', default: [] })),
    accent_associative_rule: Type.String({ description: 'アクセント結合規則' }),
  },
  {
    ref: 'UserDictWord',
    description:
      'ユーザー辞書のビルドに必要な単語情報。\n\n単語登録・変更リクエストで受け取った単語情報のバリデーションと JSON への保存に用いる。',
  },
)

export type UserDictWord = Static<typeof UserDictWordSchema>

export const UserDictWordForCompatSchema = Type.Object(
  {
    surface: Type.String({ description: '表層形' }),
    priority: Type.Integer({ minimum: 0, maximum: 10, description: '優先度' }),
    context_id: Type.Optional(Type.Integer({ description: '文脈 ID', default: 1348 })),
    part_of_speech: Type.String({ description: '品詞' }),
    part_of_speech_detail_1: Type.String({ description: '品詞細分類1' }),
    part_of_speech_detail_2: Type.String({ description: '品詞細分類2' }),
    part_of_speech_detail_3: Type.String({ description: '品詞細分類3' }),
    inflectional_type: Type.String({ description: '活用型' }),
    inflectional_form: Type.String({ description: '活用形' }),
    stem: Type.String({ description: '原形' }),
    yomi: Type.String({ description: '読み' }),
    pronunciation: Type.String({ description: '発音' }),
    accent_type: Type.Integer({ description: 'アクセント型' }),
    mora_count: Type.Optional(Type.Integer({ description: 'モーラ数' })),
    accent_associative_rule: Type.String({ description: 'アクセント結合規則' }),
  },
  {
    ref: 'UserDictWordForCompat',
    description:
      'UserDictWord とほとんど同じだが、ユーザー辞書関連 API の後方互換性を保つための互換レイヤー。\n\nstem, yomi, pronunciation, accent_type, mora_count はリストではなく文字列/数値で表す。\n既に UserDictWord にバリデーションが実装されていることから、重複するバリデーション定義は削られている。',
  },
)

export type UserDictWordForCompat = Static<typeof UserDictWordForCompatSchema>
