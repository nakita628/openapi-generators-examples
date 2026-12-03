import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MoraSchema = Schema.Struct({
  text: Schema.String.annotate({
    description:
      '子音＋母音に対応する文字。\nVOICEVOX ENGINE と異なり、感嘆符・句読点などの記号もモーラに含まれる。\n記号モーラの場合、`text` には記号がそのまま、`vowel` には "pau" が設定される。',
  }),
  consonant: Schema.optionalKey(Schema.String.annotate({ description: '子音の音素。' })),
  consonant_length: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '子音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
    }),
  ),
  vowel: Schema.String.annotate({ description: '母音の音素。' }),
  vowel_length: Schema.Number.annotate({
    description:
      '母音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
  }),
  pitch: Schema.Number.annotate({
    description:
      '音高。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
  }),
}).annotate({ description: 'モーラ（子音＋母音）ごとの情報。' })

export type Mora = Schema.Schema.Type<typeof MoraSchema>

export const AccentPhraseSchema = Schema.Struct({
  moras: Schema.Array(MoraSchema).annotate({ description: 'モーラのリスト' }),
  accent: Schema.Number.check(Schema.isInt()).annotate({ description: 'アクセント箇所' }),
  pause_mora: Schema.optionalKey(
    MoraSchema.annotate({
      description: 'アクセント句の末尾につく無音モーラ。null の場合は無音モーラを付けない。',
    }),
  ),
  is_interrogative: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: '疑問系かどうか' },
  ),
}).annotate({ description: 'アクセント句ごとの情報。' })

export type AccentPhrase = Schema.Schema.Type<typeof AccentPhraseSchema>

export const ModelArchitectureSchema = Schema.Literals([
  'Style-Bert-VITS2',
  'Style-Bert-VITS2 (JP-Extra)',
])

export type ModelArchitecture = Schema.Schema.Type<typeof ModelArchitectureSchema>

export const ModelFormatSchema = Schema.Literals(['Safetensors', 'ONNX'])

export type ModelFormat = Schema.Schema.Type<typeof ModelFormatSchema>

export const AivmManifestVoiceSampleSchema = Schema.Struct({
  audio: Schema.String.check(Schema.isPattern(/^data:audio\/(wav|mp4);base64,[A-Za-z0-9+\/=]+$/)),
  transcript: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
}).annotate({ description: 'AIVM マニフェストのボイスサンプル情報' })

export type AivmManifestVoiceSample = Schema.Schema.Type<typeof AivmManifestVoiceSampleSchema>

export const AivmManifestSpeakerStyleSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(Schema.isPattern(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/)),
      Schema.Null,
    ]),
  ),
  local_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(31),
  ),
  voice_samples: Schema.Array(AivmManifestVoiceSampleSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
}).annotate({ description: 'AIVM マニフェストの話者スタイル情報' })

export type AivmManifestSpeakerStyle = Schema.Schema.Type<typeof AivmManifestSpeakerStyleSchema>

export const AivmManifestSpeakerSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ),
  icon: Schema.String.check(Schema.isPattern(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/)),
  supported_languages: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        /^[a-z]{2,3}(?:-[A-Z]{4})?(?:-(?:[A-Z]{2}|\d{3}))?(?:-(?:[A-Za-z0-9]{5,8}|\d[A-Za-z0-9]{3}))*(?:-[A-Za-z](?:-[A-Za-z0-9]{2,8})+)*(?:-x(?:-[A-Za-z0-9]{1,8})+)?$/,
      ),
    ),
  ),
  uuid: Schema.String.check(Schema.isUUID()),
  local_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  styles: Schema.Array(AivmManifestSpeakerStyleSchema),
}).annotate({ description: 'AIVM マニフェストの話者情報' })

export type AivmManifestSpeaker = Schema.Schema.Type<typeof AivmManifestSpeakerSchema>

export const AivmManifestSchema = Schema.Struct({
  manifest_version: Schema.Literal('1.0'),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  creators: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  license: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      Schema.Null,
    ]),
  ),
  model_architecture: ModelArchitectureSchema,
  model_format: ModelFormatSchema,
  training_epochs: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      Schema.Null,
    ]),
  ),
  training_steps: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      Schema.Null,
    ]),
  ),
  uuid: Schema.String.check(Schema.isUUID()),
  version: Schema.String.check(
    Schema.isPattern(
      /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/,
    ),
  ),
  speakers: Schema.Array(AivmManifestSpeakerSchema),
}).annotate({ description: 'AIVM マニフェストのスキーマ' })

export type AivmManifest = Schema.Schema.Type<typeof AivmManifestSchema>

export const SpeakerStyleSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'スタイル名' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'スタイル ID' }),
  type: Schema.Literals(['talk', 'singing_teacher', 'frame_decode', 'sing'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('talk')))
    .annotate({
      description:
        'スタイルの種類。talk: 音声合成クエリの作成と音声合成が可能。singing_teacher: 歌唱音声合成用のクエリの作成が可能。frame_decode: 歌唱音声合成が可能。sing: 歌唱音声合成用のクエリの作成と歌唱音声合成が可能。',
    }),
}).annotate({ description: 'キャラクターのスタイル情報' })

export type SpeakerStyle = Schema.Schema.Type<typeof SpeakerStyleSchema>

export const SpeakerSupportedFeaturesSchema = Schema.Struct({
  permitted_synthesis_morphing: Schema.Literals(['ALL', 'SELF_ONLY', 'NOTHING'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ALL')))
    .annotate({
      description:
        "モーフィング機能への対応。'ALL' は「全て許可」、'SELF_ONLY' は「同じキャラクター内でのみ許可」、'NOTHING' は「全て禁止」",
    }),
}).annotate({ description: 'キャラクターの対応機能の情報' })

export type SpeakerSupportedFeatures = Schema.Schema.Type<typeof SpeakerSupportedFeaturesSchema>

export const SpeakerSchema = Schema.Struct({
  name: Schema.String.annotate({ description: '名前' }),
  speaker_uuid: Schema.String.annotate({ description: 'キャラクターの UUID' }),
  styles: Schema.Array(SpeakerStyleSchema).annotate({ description: 'スタイルの一覧' }),
  version: Schema.String.annotate({ description: 'キャラクターのバージョン' }),
  supported_features: Schema.optionalKey(
    SpeakerSupportedFeaturesSchema.annotate({ description: 'キャラクターの対応機能' }),
  ),
}).annotate({ description: 'キャラクター情報' })

export type Speaker = Schema.Schema.Type<typeof SpeakerSchema>

export const StyleInfoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'スタイル ID' }),
  icon: Schema.String.annotate({
    description: 'このスタイルのアイコンを base64 エンコードしたもの、あるいは URL',
  }),
  portrait: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'AivisSpeech Engine では常に None を返す (「このスタイルの立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
    }),
  ),
  voice_samples: Schema.Array(Schema.String).annotate({
    description: 'ボイスサンプルの音声データを base64 エンコードしたもの、あるいは URL',
  }),
  voice_sample_transcripts: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'ボイスサンプルの書き起こしテキスト (voice_samples の配列インデックスと対応し、存在しない場合は空文字列)',
    }),
}).annotate({ description: 'スタイルの追加情報' })

export type StyleInfo = Schema.Schema.Type<typeof StyleInfoSchema>

export const SpeakerInfoSchema = Schema.Struct({
  policy: Schema.String.annotate({ description: 'policy.md' }),
  portrait: Schema.String.annotate({
    description:
      'アイコンを base64 エンコードしたもの、あるいは URL (「立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
  }),
  style_infos: Schema.Array(StyleInfoSchema).annotate({ description: 'スタイルの追加情報' }),
}).annotate({ description: 'キャラクターの追加情報' })

export type SpeakerInfo = Schema.Schema.Type<typeof SpeakerInfoSchema>

export const LibrarySpeakerSchema = Schema.Struct({
  speaker: SpeakerSchema,
  speaker_info: SpeakerInfoSchema,
}).annotate({ description: '音声ライブラリに含まれるキャラクターの情報。' })

export type LibrarySpeaker = Schema.Schema.Type<typeof LibrarySpeakerSchema>

export const AivmInfoSchema = Schema.Struct({
  is_loaded: Schema.Boolean.annotate({
    description: 'この音声合成モデルがロードされているかどうか',
  }),
  is_update_available: Schema.Boolean.annotate({
    description: 'この音声合成モデルの新しいバージョンが AivisHub で公開されているかどうか',
  }),
  is_private_model: Schema.Boolean.annotate({
    description:
      'AivisHub で公開されておらず、ユーザーがローカルからインストールしたモデルの場合は True (ネットワークエラーなどで AivisHub から情報を取得できなかった場合も True を返す)',
  }),
  is_default_model: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'AivisHub がデフォルトインストール対象として指定した音声合成モデルかどうか' },
  ),
  latest_version: Schema.String.annotate({
    description:
      'この音声合成モデルの AivisHub で公開されている最新バージョン (AivisHub で公開されていない場合は AIVM マニフェスト記載のバージョン)',
  }),
  file_path: Schema.String.annotate({ description: 'AIVMX ファイルのインストール先パス' }),
  file_size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'AIVMX ファイルのインストールサイズ (バイト単位)',
  }),
  manifest: AivmManifestSchema.annotate({ description: 'AIVM マニフェスト' }),
  speakers: Schema.Array(LibrarySpeakerSchema).annotate({
    description: '話者情報のリスト (VOICEVOX ENGINE 互換)',
  }),
}).annotate({
  description:
    'AIVM (Aivis Voice Model) 仕様に準拠した音声合成モデルのメタデータ情報。\n\nAIVM マニフェストには、音声合成モデルに関連する全てのメタデータが含まれる。\nspeakers フィールド内の話者情報は、VOICEVOX ENGINE との API 互換性のために、\nAIVM マニフェストを基に Speaker / SpeakerStyle / SpeakerInfo / StyleInfo モデルに変換したもの。',
})

export type AivmInfo = Schema.Schema.Type<typeof AivmInfoSchema>

export const AudioQuerySchema = Schema.Struct({
  accent_phrases: Schema.Array(AccentPhraseSchema).annotate({
    description: 'アクセント句のリスト。',
  }),
  speedScale: Schema.Number.annotate({
    description:
      '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
  }),
  intonationScale: Schema.Number.annotate({
    description:
      '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
  }),
  tempoDynamicsScale: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description:
      '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
  }),
  pitchScale: Schema.Number.annotate({
    description:
      '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
  }),
  volumeScale: Schema.Number.annotate({
    description:
      '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
  }),
  prePhonemeLength: Schema.Number.annotate({ description: '音声の前の無音時間 (秒)。' }),
  postPhonemeLength: Schema.Number.annotate({ description: '音声の後の無音時間 (秒)。' }),
  pauseLength: Schema.optionalKey(
    Schema.Union([Schema.Number, Schema.Null]).annotate({
      description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
    }),
  ),
  pauseLengthScale: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description: '句読点などの無音時間（倍率）。デフォルト値は 1 。',
  }),
  outputSamplingRate: Schema.Number.check(Schema.isInt()).annotate({
    description: '音声データの出力サンプリングレート。',
  }),
  outputStereo: Schema.Boolean.annotate({ description: '音声データをステレオ出力するか否か。' }),
  kana: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '読み上げるテキストを指定する。「読みの AquesTalk 風記法テキスト」ではない点で VOICEVOX ENGINE と仕様が異なる。\nVOICEVOX ENGINE では AquesTalk 風記法テキストが入る読み取り専用フィールドだが (音声合成時には無視される) 、AivisSpeech Engine では音声合成時に漢字や記号が含まれた通常の読み上げテキストも必要なため、苦肉の策で読み上げテキスト指定用のフィールドとして転用した。\nVOICEVOX ENGINE との互換性のため None や空文字列が指定された場合も動作するが、その場合はアクセント句から自動生成されたひらがな文字列が読み上げテキストになるため、不自然なイントネーションになってしまう。\n可能な限り kana に通常の読み上げテキストを指定した上で音声合成 API に渡すことを推奨する。',
    }),
  ),
}).annotate({ description: '音声合成用のクエリ。' })

export type AudioQuery = Schema.Schema.Type<typeof AudioQuerySchema>

export const BodyInstallModelAivmModelsInstallPostSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.Union([Schema.instanceOf(File), Schema.Null]).annotate({
      description: 'AIVMX ファイル (`.aivmx`)',
    }),
  ),
  url: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({ description: 'AIVMX ファイルの URL' }),
  ),
})

export type BodyInstallModelAivmModelsInstallPost = Schema.Schema.Type<
  typeof BodyInstallModelAivmModelsInstallPostSchema
>

export const CorsPolicyModeSchema = Schema.Literals(['all', 'localapps']).annotate({
  description: 'CORS の許可モード。',
})

export type CorsPolicyMode = Schema.Schema.Type<typeof CorsPolicyModeSchema>

export const BodySettingPostSettingPostSchema = Schema.Struct({
  cors_policy_mode: CorsPolicyModeSchema,
  allow_origin: Schema.optionalKey(Schema.String),
})

export type BodySettingPostSettingPost = Schema.Schema.Type<typeof BodySettingPostSettingPostSchema>

export const NoteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({ description: 'ID' }),
  ),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: '音階' })),
  frame_length: Schema.Number.check(Schema.isInt()).annotate({ description: '音符のフレーム長' }),
  lyric: Schema.String.annotate({ description: '音符の歌詞' }),
}).annotate({ description: '音符ごとの情報。' })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const ScoreSchema = Schema.Struct({
  notes: Schema.Array(NoteSchema).annotate({ description: '音符のリスト' }),
}).annotate({ description: '楽譜情報。' })

export type Score = Schema.Schema.Type<typeof ScoreSchema>

export const FramePhonemeSchema = Schema.Struct({
  phoneme: Schema.String.annotate({ description: '音素' }),
  frame_length: Schema.Number.check(Schema.isInt()).annotate({ description: '音素のフレーム長' }),
  note_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({ description: '音符のID' }),
  ),
}).annotate({ description: '音素の情報。' })

export type FramePhoneme = Schema.Schema.Type<typeof FramePhonemeSchema>

export const FrameAudioQuerySchema = Schema.Struct({
  f0: Schema.Array(Schema.Number).annotate({ description: 'フレームごとの基本周波数' }),
  volume: Schema.Array(Schema.Number).annotate({ description: 'フレームごとの音量' }),
  phonemes: Schema.Array(FramePhonemeSchema).annotate({ description: '音素のリスト' }),
  volumeScale: Schema.Number.annotate({ description: '全体の音量' }),
  outputSamplingRate: Schema.Number.check(Schema.isInt()).annotate({
    description: '音声データの出力サンプリングレート',
  }),
  outputStereo: Schema.Boolean.annotate({ description: '音声データをステレオ出力するか否か' }),
}).annotate({ description: 'フレームごとの音声合成用のクエリ。' })

export type FrameAudioQuery = Schema.Schema.Type<typeof FrameAudioQuerySchema>

export const BodySingFrameF0SingFrameF0PostSchema = Schema.Struct({
  score: ScoreSchema,
  frame_audio_query: FrameAudioQuerySchema,
})

export type BodySingFrameF0SingFrameF0Post = Schema.Schema.Type<
  typeof BodySingFrameF0SingFrameF0PostSchema
>

export const BodySingFrameVolumeSingFrameVolumePostSchema = Schema.Struct({
  score: ScoreSchema,
  frame_audio_query: FrameAudioQuerySchema,
})

export type BodySingFrameVolumeSingFrameVolumePost = Schema.Schema.Type<
  typeof BodySingFrameVolumeSingFrameVolumePostSchema
>

export const UpdateInfoSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'エンジンのバージョン名' }),
  descriptions: Schema.Array(Schema.String).annotate({
    description: 'アップデートの詳細についての説明',
  }),
  contributors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: '貢献者名' }),
  ),
}).annotate({ description: 'エンジンのアップデート情報。' })

export type UpdateInfo = Schema.Schema.Type<typeof UpdateInfoSchema>

export const LicenseInfoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: '依存ライブラリ名' }),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: '依存ライブラリのバージョン' }),
  ),
  license: Schema.optionalKey(
    Schema.String.annotate({ description: '依存ライブラリのライセンス名' }),
  ),
  text: Schema.String.annotate({ description: '依存ライブラリのライセンス本文' }),
}).annotate({ description: '依存ライブラリのライセンス情報。' })

export type LicenseInfo = Schema.Schema.Type<typeof LicenseInfoSchema>

export const SupportedFeaturesSchema = Schema.Struct({
  adjust_mora_pitch: Schema.Boolean.annotate({ description: 'モーラごとの音高の調整' }),
  adjust_phoneme_length: Schema.Boolean.annotate({ description: '音素ごとの長さの調整' }),
  adjust_speed_scale: Schema.Boolean.annotate({ description: '全体の話速の調整' }),
  adjust_pitch_scale: Schema.Boolean.annotate({ description: '全体の音高の調整' }),
  adjust_intonation_scale: Schema.Boolean.annotate({ description: '全体の抑揚の調整' }),
  adjust_volume_scale: Schema.Boolean.annotate({ description: '全体の音量の調整' }),
  adjust_pause_length: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '句読点などの無音時間の調整' }),
  ),
  interrogative_upspeak: Schema.Boolean.annotate({ description: '疑問文の自動調整' }),
  synthesis_morphing: Schema.Boolean.annotate({
    description: '2種類のスタイルでモーフィングした音声を合成',
  }),
  sing: Schema.optionalKey(Schema.Boolean.annotate({ description: '歌唱音声合成' })),
  manage_library: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '音声ライブラリのインストール・アンインストール' }),
  ),
  return_resource_url: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'キャラクター情報のリソースを URL で返送' }),
  ),
  apply_katakana_english: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '未知の英単語をカタカナ読みに変換' }),
  ),
}).annotate({ description: 'エンジンが持つ機能の一覧。' })

export type SupportedFeatures = Schema.Schema.Type<typeof SupportedFeaturesSchema>

export const EngineManifestSchema = Schema.Struct({
  manifest_version: Schema.String.annotate({ description: 'マニフェストのバージョン' }),
  name: Schema.String.annotate({ description: 'エンジン名' }),
  brand_name: Schema.String.annotate({ description: 'ブランド名' }),
  uuid: Schema.String.annotate({ description: 'エンジンのUUID' }),
  url: Schema.String.annotate({ description: 'エンジンのURL' }),
  icon: Schema.String.annotate({ description: 'エンジンのアイコンをBASE64エンコードしたもの' }),
  default_sampling_rate: Schema.Number.check(Schema.isInt()).annotate({
    description: 'デフォルトのサンプリング周波数',
  }),
  frame_rate: Schema.Number.annotate({ description: 'エンジンのフレームレート' }),
  terms_of_service: Schema.String.annotate({ description: 'エンジンの利用規約' }),
  update_infos: Schema.Array(UpdateInfoSchema).annotate({
    description: 'エンジンのアップデート情報',
  }),
  dependency_licenses: Schema.Array(LicenseInfoSchema).annotate({
    description: '依存関係のライセンス情報',
  }),
  supported_vvlib_manifest_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'エンジンが対応するvvlibのバージョン' }),
  ),
  supported_features: SupportedFeaturesSchema.annotate({ description: 'エンジンが持つ機能' }),
}).annotate({ description: 'エンジン自体に関する情報。' })

export type EngineManifest = Schema.Schema.Type<typeof EngineManifestSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
  input: Schema.optionalKey(Schema.Unknown),
  ctx: Schema.optionalKey(Schema.Struct({})),
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const MorphableTargetInfoSchema = Schema.Struct({
  is_morphable: Schema.Boolean.annotate({
    description: '指定したキャラクターに対してモーフィングの可否',
  }),
}).annotate({ description: 'モーフィング相手としての情報。' })

export type MorphableTargetInfo = Schema.Schema.Type<typeof MorphableTargetInfoSchema>

export const ParseKanaBadRequestSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'エラーメッセージ' }),
  error_name: Schema.String.annotate({
    description:
      'エラー名\n\n|name|description|\n|---|---|\n| UNKNOWN_TEXT | 判別できない読み仮名があります: {text} |\n| ACCENT_TOP | 句頭にアクセントは置けません: {text} |\n| ACCENT_TWICE | 1つのアクセント句に二つ以上のアクセントは置けません: {text} |\n| ACCENT_NOTFOUND | アクセントを指定していないアクセント句があります: {text} |\n| EMPTY_PHRASE | {position}番目のアクセント句が空白です |\n| INTERROGATION_MARK_NOT_AT_END | アクセント句末以外に「？」は置けません: {text} |\n| INFINITE_LOOP | 処理時に無限ループになってしまいました...バグ報告をお願いします。 |',
  }),
  error_args: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'エラーを起こした箇所',
  }),
}).annotate({ description: '読み仮名のパースに失敗した。' })

export type ParseKanaBadRequest = Schema.Schema.Type<typeof ParseKanaBadRequestSchema>

export const PresetSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'プリセット ID 。' }),
  name: Schema.String.annotate({ description: 'プリセット名。' }),
  speaker_uuid: Schema.String.annotate({ description: 'キャラクターの UUID 。' }),
  style_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'スタイル ID 。' }),
  speedScale: Schema.Number.annotate({
    description:
      '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
  }),
  intonationScale: Schema.Number.annotate({
    description:
      '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
  }),
  tempoDynamicsScale: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description:
      '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
  }),
  pitchScale: Schema.Number.annotate({
    description:
      '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
  }),
  volumeScale: Schema.Number.annotate({
    description:
      '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
  }),
  prePhonemeLength: Schema.Number.annotate({ description: '音声の前の無音時間 (秒)。' }),
  postPhonemeLength: Schema.Number.annotate({ description: '音声の後の無音時間 (秒)。' }),
  pauseLength: Schema.optionalKey(
    Schema.Number.annotate({
      description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
    }),
  ),
  pauseLengthScale: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description: '句読点などの無音時間（倍率）。デフォルト値は 1 。',
  }),
}).annotate({ description: 'プリセット情報。' })

export type Preset = Schema.Schema.Type<typeof PresetSchema>

export const SupportedDevicesInfoSchema = Schema.Struct({
  cpu: Schema.Boolean.annotate({ description: 'CPU に対応しているか' }),
  cuda: Schema.Boolean.annotate({ description: 'CUDA (NVIDIA GPU) に対応しているか' }),
  dml: Schema.Boolean.annotate({
    description: 'DirectML (NVIDIA GPU/Radeon GPU 等) に対応しているか',
  }),
}).annotate({ description: '対応しているデバイスの情報。' })

export type SupportedDevicesInfo = Schema.Schema.Type<typeof SupportedDevicesInfoSchema>

export const WordTypesSchema = Schema.Literals([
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
]).annotate({ description: '品詞を表す列挙型。' })

export type WordTypes = Schema.Schema.Type<typeof WordTypesSchema>

export const UserDictWordSchema = Schema.Struct({
  surface: Schema.String.annotate({ description: '表層形' }),
  priority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10),
  ).annotate({ description: '優先度' }),
  context_id: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1348)))
    .annotate({ description: '文脈 ID' }),
  part_of_speech: Schema.String.annotate({ description: '品詞' }),
  part_of_speech_detail_1: Schema.String.annotate({ description: '品詞細分類1' }),
  part_of_speech_detail_2: Schema.String.annotate({ description: '品詞細分類2' }),
  part_of_speech_detail_3: Schema.String.annotate({ description: '品詞細分類3' }),
  word_type: WordTypesSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('PROPER_NOUN')),
  ).annotate({ description: '品詞種別' }),
  inflectional_type: Schema.String.annotate({ description: '活用型' }),
  inflectional_form: Schema.String.annotate({ description: '活用形' }),
  stem: Schema.Array(Schema.String).annotate({ description: '原形' }),
  yomi: Schema.Array(Schema.String).annotate({ description: '読み' }),
  pronunciation: Schema.Array(Schema.String).annotate({ description: '発音' }),
  accent_type: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'アクセント型',
  }),
  mora_count: Schema.Array(Schema.Number.check(Schema.isInt()))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'モーラ数' }),
  accent_associative_rule: Schema.String.annotate({ description: 'アクセント結合規則' }),
}).annotate({
  description:
    'ユーザー辞書のビルドに必要な単語情報。\n\n単語登録・変更リクエストで受け取った単語情報のバリデーションと JSON への保存に用いる。',
})

export type UserDictWord = Schema.Schema.Type<typeof UserDictWordSchema>

export const UserDictWordForCompatSchema = Schema.Struct({
  surface: Schema.String.annotate({ description: '表層形' }),
  priority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10),
  ).annotate({ description: '優先度' }),
  context_id: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1348)))
    .annotate({ description: '文脈 ID' }),
  part_of_speech: Schema.String.annotate({ description: '品詞' }),
  part_of_speech_detail_1: Schema.String.annotate({ description: '品詞細分類1' }),
  part_of_speech_detail_2: Schema.String.annotate({ description: '品詞細分類2' }),
  part_of_speech_detail_3: Schema.String.annotate({ description: '品詞細分類3' }),
  inflectional_type: Schema.String.annotate({ description: '活用型' }),
  inflectional_form: Schema.String.annotate({ description: '活用形' }),
  stem: Schema.String.annotate({ description: '原形' }),
  yomi: Schema.String.annotate({ description: '読み' }),
  pronunciation: Schema.String.annotate({ description: '発音' }),
  accent_type: Schema.Number.check(Schema.isInt()).annotate({ description: 'アクセント型' }),
  mora_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'モーラ数' }),
  ),
  accent_associative_rule: Schema.String.annotate({ description: 'アクセント結合規則' }),
}).annotate({
  description:
    'UserDictWord とほとんど同じだが、ユーザー辞書関連 API の後方互換性を保つための互換レイヤー。\n\nstem, yomi, pronunciation, accent_type, mora_count はリストではなく文字列/数値で表す。\n既に UserDictWord にバリデーションが実装されていることから、重複するバリデーション定義は削られている。',
})

export type UserDictWordForCompat = Schema.Schema.Type<typeof UserDictWordForCompatSchema>

export const postAudioQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String,
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      enable_katakana_english: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudioQuerySchema),
})

export const postAudioQueryFromPresetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String,
      preset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      enable_katakana_english: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudioQuerySchema),
})

export const postAccentPhrasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String,
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      is_kana: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      enable_katakana_english: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)),
})

export const postMoraDataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)),
})

export const postMoraLengthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)),
})

export const postMoraPitchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)),
})

export const postSynthesisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      enable_interrogative_upspeak: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AudioQuerySchema),
})

export const postCancellableSynthesisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      enable_interrogative_upspeak: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AudioQuerySchema),
})

export const postMultiSynthesisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      enable_interrogative_upspeak: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(AudioQuerySchema)),
})

export const postSingFrameAudioQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ScoreSchema),
  response: Schema.toStandardSchemaV1(FrameAudioQuerySchema),
})

export const postSingFrameF0Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BodySingFrameF0SingFrameF0PostSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number)),
})

export const postSingFrameVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BodySingFrameVolumeSingFrameVolumePostSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number)),
})

export const postFrameSynthesisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FrameAudioQuerySchema),
})

export const postConnectWavesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postValidateKanaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ text: Schema.String.annotate({ description: '判定する対象の文字列' }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postInitializeSpeakerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      skip_reinit: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: '既にロード済みの音声合成モデルの再ロードをスキップするかどうか',
        }),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
})

export const getIsInitializedSpeakerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getSupportedDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SupportedDevicesInfoSchema),
})

export const postMorphableTargetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Record(Schema.String, MorphableTargetInfoSchema)),
  ),
})

export const postSynthesisMorphingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      base_speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      target_speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      morph_rate: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      enable_interrogative_upspeak: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AudioQuerySchema),
})

export const getSpeakersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SpeakerSchema)),
})

export const getSpeakerInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker_uuid: Schema.String,
      resource_format: Schema.Literals(['base64', 'url']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('base64')),
      ),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpeakerInfoSchema),
})

export const getSingersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SpeakerSchema)),
})

export const getSingerInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker_uuid: Schema.String,
      resource_format: Schema.Literals(['base64', 'url']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('base64')),
      ),
      core_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpeakerInfoSchema),
})

export const getAivmModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, AivmInfoSchema)),
})

export const postAivmModelsInstallHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Union([
          Schema.instanceOf(File),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({ description: 'AIVMX ファイル (`.aivmx`)' }),
      ),
      url: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({ description: 'AIVMX ファイルの URL' }),
      ),
    }),
  ),
})

export const getAivmModelsAivmModelUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aivm_model_uuid: Schema.String.annotate({
        description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AivmInfoSchema),
})

export const postAivmModelsAivmModelUuidLoadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aivm_model_uuid: Schema.String.annotate({
        description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
      }),
    }),
  ),
})

export const postAivmModelsAivmModelUuidUnloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aivm_model_uuid: Schema.String.annotate({
        description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
      }),
    }),
  ),
})

export const postAivmModelsAivmModelUuidUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aivm_model_uuid: Schema.String.annotate({
        description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
      }),
    }),
  ),
})

export const deleteAivmModelsAivmModelUuidUninstallHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aivm_model_uuid: Schema.String.annotate({
        description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
      }),
    }),
  ),
})

export const getPresetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PresetSchema)),
})

export const postAddPresetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    PresetSchema.annotate({
      description:
        '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const postUpdatePresetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    PresetSchema.annotate({
      description: '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const postDeletePresetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: '削除するプリセットのプリセットID' }),
    }),
  ),
})

export const getUserDictHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      enable_compound_accent: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Union([UserDictWordSchema, UserDictWordForCompatSchema])),
  ),
})

export const postUserDictWordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      surface: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).annotate({ description: '単語の表層形' }),
      pronunciation: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).annotate({ description: '単語の発音（カタカナ）' }),
      accent_type: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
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
        ),
      ).annotate({
        description:
          '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
      }),
      word_type: WordTypesSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('PROPER_NOUN')),
      ).annotate({
        description:
          '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
      }),
      priority: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
        .annotate({
          description:
            '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putUserDictWordWordUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ word_uuid: Schema.String.annotate({ description: '更新する単語の UUID' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      surface: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).annotate({ description: '単語の表層形' }),
      pronunciation: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).annotate({ description: '単語の発音（カタカナ）' }),
      accent_type: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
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
        ),
      ).annotate({
        description:
          '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
      }),
      word_type: WordTypesSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('PROPER_NOUN')),
      ).annotate({
        description:
          '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
      }),
      priority: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
        .annotate({
          description:
            '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
        }),
    }),
  ),
})

export const deleteUserDictWordWordUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ word_uuid: Schema.String.annotate({ description: '削除する単語の UUID' }) }),
  ),
})

export const postImportUserDictHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      override: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ description: '重複したエントリがあった場合、上書きするかどうか' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Union([UserDictWordSchema, UserDictWordForCompatSchema]),
    ).annotate({ description: 'インポートするユーザー辞書のデータ' }),
  ),
})

export const getSettingHandler = defineHandler({})

export const postSettingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(BodySettingPostSettingPostSchema),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getCoreVersionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getEngineManifestHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EngineManifestSchema),
})

export const getHandler = defineHandler({})
