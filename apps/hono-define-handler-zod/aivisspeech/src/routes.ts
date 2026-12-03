import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MoraSchema = z
  .object({
    text: z
      .string()
      .meta({
        description:
          '子音＋母音に対応する文字。\nVOICEVOX ENGINE と異なり、感嘆符・句読点などの記号もモーラに含まれる。\n記号モーラの場合、`text` には記号がそのまま、`vowel` には "pau" が設定される。',
      }),
    consonant: z.string().meta({ description: '子音の音素。' }).exactOptional(),
    consonant_length: z
      .number()
      .meta({
        description:
          '子音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
      })
      .exactOptional(),
    vowel: z.string().meta({ description: '母音の音素。' }),
    vowel_length: z
      .number()
      .meta({
        description:
          '母音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
      }),
    pitch: z
      .number()
      .meta({
        description:
          '音高。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
      }),
  })
  .meta({ description: 'モーラ（子音＋母音）ごとの情報。' })

export type Mora = z.infer<typeof MoraSchema>

export const AccentPhraseSchema = z
  .object({
    moras: z.array(MoraSchema).meta({ description: 'モーラのリスト' }),
    accent: z.int().meta({ description: 'アクセント箇所' }),
    pause_mora: MoraSchema.meta({
      description: 'アクセント句の末尾につく無音モーラ。null の場合は無音モーラを付けない。',
    }).exactOptional(),
    is_interrogative: z
      .boolean()
      .default(false)
      .meta({ description: '疑問系かどうか' })
      .exactOptional(),
  })
  .meta({ description: 'アクセント句ごとの情報。' })

export type AccentPhrase = z.infer<typeof AccentPhraseSchema>

export const ModelArchitectureSchema = z.enum(['Style-Bert-VITS2', 'Style-Bert-VITS2 (JP-Extra)'])

export type ModelArchitecture = z.infer<typeof ModelArchitectureSchema>

export const ModelFormatSchema = z.enum(['Safetensors', 'ONNX'])

export type ModelFormat = z.infer<typeof ModelFormatSchema>

export const AivmManifestVoiceSampleSchema = z
  .object({
    audio: z.string().regex(/^data:audio\/(wav|mp4);base64,[A-Za-z0-9+\/=]+$/),
    transcript: z.string().min(1),
  })
  .meta({ description: 'AIVM マニフェストのボイスサンプル情報' })

export type AivmManifestVoiceSample = z.infer<typeof AivmManifestVoiceSampleSchema>

export const AivmManifestSpeakerStyleSchema = z
  .object({
    name: z.string().min(1).max(20),
    icon: z
      .union([z.string().regex(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/), z.null()])
      .exactOptional(),
    local_id: z.int().min(0).max(31),
    voice_samples: z.array(AivmManifestVoiceSampleSchema).default([]).exactOptional(),
  })
  .meta({ description: 'AIVM マニフェストの話者スタイル情報' })

export type AivmManifestSpeakerStyle = z.infer<typeof AivmManifestSpeakerStyleSchema>

export const AivmManifestSpeakerSchema = z
  .object({
    name: z.string().min(1).max(80),
    icon: z.string().regex(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/),
    supported_languages: z.array(
      z
        .string()
        .regex(
          /^[a-z]{2,3}(?:-[A-Z]{4})?(?:-(?:[A-Z]{2}|\d{3}))?(?:-(?:[A-Za-z0-9]{5,8}|\d[A-Za-z0-9]{3}))*(?:-[A-Za-z](?:-[A-Za-z0-9]{2,8})+)*(?:-x(?:-[A-Za-z0-9]{1,8})+)?$/,
        ),
    ),
    uuid: z.uuid(),
    local_id: z.int().min(0),
    styles: z.array(AivmManifestSpeakerStyleSchema),
  })
  .meta({ description: 'AIVM マニフェストの話者情報' })

export type AivmManifestSpeaker = z.infer<typeof AivmManifestSpeakerSchema>

export const AivmManifestSchema = z
  .object({
    manifest_version: z.literal('1.0'),
    name: z.string().min(1).max(80),
    description: z.string().max(140).default('').exactOptional(),
    creators: z.array(z.string().min(1).max(255)).default([]).exactOptional(),
    license: z.union([z.string().min(1), z.null()]).exactOptional(),
    model_architecture: ModelArchitectureSchema,
    model_format: ModelFormatSchema,
    training_epochs: z.union([z.int().min(0), z.null()]).exactOptional(),
    training_steps: z.union([z.int().min(0), z.null()]).exactOptional(),
    uuid: z.uuid(),
    version: z
      .string()
      .regex(
        /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/,
      ),
    speakers: z.array(AivmManifestSpeakerSchema),
  })
  .meta({ description: 'AIVM マニフェストのスキーマ' })

export type AivmManifest = z.infer<typeof AivmManifestSchema>

export const SpeakerStyleSchema = z
  .object({
    name: z.string().meta({ description: 'スタイル名' }),
    id: z.int().meta({ description: 'スタイル ID' }),
    type: z
      .enum(['talk', 'singing_teacher', 'frame_decode', 'sing'])
      .default('talk')
      .meta({
        description:
          'スタイルの種類。talk: 音声合成クエリの作成と音声合成が可能。singing_teacher: 歌唱音声合成用のクエリの作成が可能。frame_decode: 歌唱音声合成が可能。sing: 歌唱音声合成用のクエリの作成と歌唱音声合成が可能。',
      })
      .exactOptional(),
  })
  .meta({ description: 'キャラクターのスタイル情報' })

export type SpeakerStyle = z.infer<typeof SpeakerStyleSchema>

export const SpeakerSupportedFeaturesSchema = z
  .object({
    permitted_synthesis_morphing: z
      .enum(['ALL', 'SELF_ONLY', 'NOTHING'])
      .default('ALL')
      .meta({
        description:
          "モーフィング機能への対応。'ALL' は「全て許可」、'SELF_ONLY' は「同じキャラクター内でのみ許可」、'NOTHING' は「全て禁止」",
      })
      .exactOptional(),
  })
  .meta({ description: 'キャラクターの対応機能の情報' })

export type SpeakerSupportedFeatures = z.infer<typeof SpeakerSupportedFeaturesSchema>

export const SpeakerSchema = z
  .object({
    name: z.string().meta({ description: '名前' }),
    speaker_uuid: z.string().meta({ description: 'キャラクターの UUID' }),
    styles: z.array(SpeakerStyleSchema).meta({ description: 'スタイルの一覧' }),
    version: z.string().meta({ description: 'キャラクターのバージョン' }),
    supported_features: SpeakerSupportedFeaturesSchema.meta({
      description: 'キャラクターの対応機能',
    }).exactOptional(),
  })
  .meta({ description: 'キャラクター情報' })

export type Speaker = z.infer<typeof SpeakerSchema>

export const StyleInfoSchema = z
  .object({
    id: z.int().meta({ description: 'スタイル ID' }),
    icon: z
      .string()
      .meta({ description: 'このスタイルのアイコンを base64 エンコードしたもの、あるいは URL' }),
    portrait: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine では常に None を返す (「このスタイルの立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
      })
      .exactOptional(),
    voice_samples: z
      .array(z.string())
      .meta({
        description: 'ボイスサンプルの音声データを base64 エンコードしたもの、あるいは URL',
      }),
    voice_sample_transcripts: z
      .array(z.string())
      .default([])
      .meta({
        description:
          'ボイスサンプルの書き起こしテキスト (voice_samples の配列インデックスと対応し、存在しない場合は空文字列)',
      })
      .exactOptional(),
  })
  .meta({ description: 'スタイルの追加情報' })

export type StyleInfo = z.infer<typeof StyleInfoSchema>

export const SpeakerInfoSchema = z
  .object({
    policy: z.string().meta({ description: 'policy.md' }),
    portrait: z
      .string()
      .meta({
        description:
          'アイコンを base64 エンコードしたもの、あるいは URL (「立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
      }),
    style_infos: z.array(StyleInfoSchema).meta({ description: 'スタイルの追加情報' }),
  })
  .meta({ description: 'キャラクターの追加情報' })

export type SpeakerInfo = z.infer<typeof SpeakerInfoSchema>

export const LibrarySpeakerSchema = z
  .object({ speaker: SpeakerSchema, speaker_info: SpeakerInfoSchema })
  .meta({ description: '音声ライブラリに含まれるキャラクターの情報。' })

export type LibrarySpeaker = z.infer<typeof LibrarySpeakerSchema>

export const AivmInfoSchema = z
  .object({
    is_loaded: z.boolean().meta({ description: 'この音声合成モデルがロードされているかどうか' }),
    is_update_available: z
      .boolean()
      .meta({
        description: 'この音声合成モデルの新しいバージョンが AivisHub で公開されているかどうか',
      }),
    is_private_model: z
      .boolean()
      .meta({
        description:
          'AivisHub で公開されておらず、ユーザーがローカルからインストールしたモデルの場合は True (ネットワークエラーなどで AivisHub から情報を取得できなかった場合も True を返す)',
      }),
    is_default_model: z
      .boolean()
      .default(false)
      .meta({
        description: 'AivisHub がデフォルトインストール対象として指定した音声合成モデルかどうか',
      })
      .exactOptional(),
    latest_version: z
      .string()
      .meta({
        description:
          'この音声合成モデルの AivisHub で公開されている最新バージョン (AivisHub で公開されていない場合は AIVM マニフェスト記載のバージョン)',
      }),
    file_path: z.string().meta({ description: 'AIVMX ファイルのインストール先パス' }),
    file_size: z.int().meta({ description: 'AIVMX ファイルのインストールサイズ (バイト単位)' }),
    manifest: AivmManifestSchema.meta({ description: 'AIVM マニフェスト' }),
    speakers: z
      .array(LibrarySpeakerSchema)
      .meta({ description: '話者情報のリスト (VOICEVOX ENGINE 互換)' }),
  })
  .meta({
    description:
      'AIVM (Aivis Voice Model) 仕様に準拠した音声合成モデルのメタデータ情報。\n\nAIVM マニフェストには、音声合成モデルに関連する全てのメタデータが含まれる。\nspeakers フィールド内の話者情報は、VOICEVOX ENGINE との API 互換性のために、\nAIVM マニフェストを基に Speaker / SpeakerStyle / SpeakerInfo / StyleInfo モデルに変換したもの。',
  })

export type AivmInfo = z.infer<typeof AivmInfoSchema>

export const AudioQuerySchema = z
  .object({
    accent_phrases: z.array(AccentPhraseSchema).meta({ description: 'アクセント句のリスト。' }),
    speedScale: z
      .number()
      .meta({
        description:
          '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
      }),
    intonationScale: z
      .number()
      .meta({
        description:
          '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
      }),
    tempoDynamicsScale: z
      .number()
      .default(1)
      .meta({
        description:
          '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
      })
      .exactOptional(),
    pitchScale: z
      .number()
      .meta({
        description:
          '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
      }),
    volumeScale: z
      .number()
      .meta({
        description:
          '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
      }),
    prePhonemeLength: z.number().meta({ description: '音声の前の無音時間 (秒)。' }),
    postPhonemeLength: z.number().meta({ description: '音声の後の無音時間 (秒)。' }),
    pauseLength: z
      .union([z.number(), z.null()])
      .meta({
        description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
      })
      .exactOptional(),
    pauseLengthScale: z
      .number()
      .default(1)
      .meta({ description: '句読点などの無音時間（倍率）。デフォルト値は 1 。' })
      .exactOptional(),
    outputSamplingRate: z.int().meta({ description: '音声データの出力サンプリングレート。' }),
    outputStereo: z.boolean().meta({ description: '音声データをステレオ出力するか否か。' }),
    kana: z
      .string()
      .meta({
        description:
          '読み上げるテキストを指定する。「読みの AquesTalk 風記法テキスト」ではない点で VOICEVOX ENGINE と仕様が異なる。\nVOICEVOX ENGINE では AquesTalk 風記法テキストが入る読み取り専用フィールドだが (音声合成時には無視される) 、AivisSpeech Engine では音声合成時に漢字や記号が含まれた通常の読み上げテキストも必要なため、苦肉の策で読み上げテキスト指定用のフィールドとして転用した。\nVOICEVOX ENGINE との互換性のため None や空文字列が指定された場合も動作するが、その場合はアクセント句から自動生成されたひらがな文字列が読み上げテキストになるため、不自然なイントネーションになってしまう。\n可能な限り kana に通常の読み上げテキストを指定した上で音声合成 API に渡すことを推奨する。',
      })
      .exactOptional(),
  })
  .meta({ description: '音声合成用のクエリ。' })

export type AudioQuery = z.infer<typeof AudioQuerySchema>

export const BodyInstallModelAivmModelsInstallPostSchema = z.object({
  file: z
    .union([z.file(), z.null()])
    .meta({ description: 'AIVMX ファイル (`.aivmx`)' })
    .exactOptional(),
  url: z
    .union([z.string(), z.null()])
    .meta({ description: 'AIVMX ファイルの URL' })
    .exactOptional(),
})

export type BodyInstallModelAivmModelsInstallPost = z.infer<
  typeof BodyInstallModelAivmModelsInstallPostSchema
>

export const CorsPolicyModeSchema = z
  .enum(['all', 'localapps'])
  .meta({ description: 'CORS の許可モード。' })

export type CorsPolicyMode = z.infer<typeof CorsPolicyModeSchema>

export const BodySettingPostSettingPostSchema = z.object({
  cors_policy_mode: CorsPolicyModeSchema,
  allow_origin: z.string().exactOptional(),
})

export type BodySettingPostSettingPost = z.infer<typeof BodySettingPostSettingPostSchema>

export const NoteSchema = z
  .object({
    id: z.union([z.string(), z.null()]).meta({ description: 'ID' }).exactOptional(),
    key: z.int().meta({ description: '音階' }).exactOptional(),
    frame_length: z.int().meta({ description: '音符のフレーム長' }),
    lyric: z.string().meta({ description: '音符の歌詞' }),
  })
  .meta({ description: '音符ごとの情報。' })

export type Note = z.infer<typeof NoteSchema>

export const ScoreSchema = z
  .object({ notes: z.array(NoteSchema).meta({ description: '音符のリスト' }) })
  .meta({ description: '楽譜情報。' })

export type Score = z.infer<typeof ScoreSchema>

export const FramePhonemeSchema = z
  .object({
    phoneme: z.string().meta({ description: '音素' }),
    frame_length: z.int().meta({ description: '音素のフレーム長' }),
    note_id: z.union([z.string(), z.null()]).meta({ description: '音符のID' }).exactOptional(),
  })
  .meta({ description: '音素の情報。' })

export type FramePhoneme = z.infer<typeof FramePhonemeSchema>

export const FrameAudioQuerySchema = z
  .object({
    f0: z.array(z.number()).meta({ description: 'フレームごとの基本周波数' }),
    volume: z.array(z.number()).meta({ description: 'フレームごとの音量' }),
    phonemes: z.array(FramePhonemeSchema).meta({ description: '音素のリスト' }),
    volumeScale: z.number().meta({ description: '全体の音量' }),
    outputSamplingRate: z.int().meta({ description: '音声データの出力サンプリングレート' }),
    outputStereo: z.boolean().meta({ description: '音声データをステレオ出力するか否か' }),
  })
  .meta({ description: 'フレームごとの音声合成用のクエリ。' })

export type FrameAudioQuery = z.infer<typeof FrameAudioQuerySchema>

export const BodySingFrameF0SingFrameF0PostSchema = z.object({
  score: ScoreSchema,
  frame_audio_query: FrameAudioQuerySchema,
})

export type BodySingFrameF0SingFrameF0Post = z.infer<typeof BodySingFrameF0SingFrameF0PostSchema>

export const BodySingFrameVolumeSingFrameVolumePostSchema = z.object({
  score: ScoreSchema,
  frame_audio_query: FrameAudioQuerySchema,
})

export type BodySingFrameVolumeSingFrameVolumePost = z.infer<
  typeof BodySingFrameVolumeSingFrameVolumePostSchema
>

export const UpdateInfoSchema = z
  .object({
    version: z.string().meta({ description: 'エンジンのバージョン名' }),
    descriptions: z.array(z.string()).meta({ description: 'アップデートの詳細についての説明' }),
    contributors: z.array(z.string()).meta({ description: '貢献者名' }).exactOptional(),
  })
  .meta({ description: 'エンジンのアップデート情報。' })

export type UpdateInfo = z.infer<typeof UpdateInfoSchema>

export const LicenseInfoSchema = z
  .object({
    name: z.string().meta({ description: '依存ライブラリ名' }),
    version: z.string().meta({ description: '依存ライブラリのバージョン' }).exactOptional(),
    license: z.string().meta({ description: '依存ライブラリのライセンス名' }).exactOptional(),
    text: z.string().meta({ description: '依存ライブラリのライセンス本文' }),
  })
  .meta({ description: '依存ライブラリのライセンス情報。' })

export type LicenseInfo = z.infer<typeof LicenseInfoSchema>

export const SupportedFeaturesSchema = z
  .object({
    adjust_mora_pitch: z.boolean().meta({ description: 'モーラごとの音高の調整' }),
    adjust_phoneme_length: z.boolean().meta({ description: '音素ごとの長さの調整' }),
    adjust_speed_scale: z.boolean().meta({ description: '全体の話速の調整' }),
    adjust_pitch_scale: z.boolean().meta({ description: '全体の音高の調整' }),
    adjust_intonation_scale: z.boolean().meta({ description: '全体の抑揚の調整' }),
    adjust_volume_scale: z.boolean().meta({ description: '全体の音量の調整' }),
    adjust_pause_length: z
      .boolean()
      .meta({ description: '句読点などの無音時間の調整' })
      .exactOptional(),
    interrogative_upspeak: z.boolean().meta({ description: '疑問文の自動調整' }),
    synthesis_morphing: z
      .boolean()
      .meta({ description: '2種類のスタイルでモーフィングした音声を合成' }),
    sing: z.boolean().meta({ description: '歌唱音声合成' }).exactOptional(),
    manage_library: z
      .boolean()
      .meta({ description: '音声ライブラリのインストール・アンインストール' })
      .exactOptional(),
    return_resource_url: z
      .boolean()
      .meta({ description: 'キャラクター情報のリソースを URL で返送' })
      .exactOptional(),
    apply_katakana_english: z
      .boolean()
      .meta({ description: '未知の英単語をカタカナ読みに変換' })
      .exactOptional(),
  })
  .meta({ description: 'エンジンが持つ機能の一覧。' })

export type SupportedFeatures = z.infer<typeof SupportedFeaturesSchema>

export const EngineManifestSchema = z
  .object({
    manifest_version: z.string().meta({ description: 'マニフェストのバージョン' }),
    name: z.string().meta({ description: 'エンジン名' }),
    brand_name: z.string().meta({ description: 'ブランド名' }),
    uuid: z.string().meta({ description: 'エンジンのUUID' }),
    url: z.string().meta({ description: 'エンジンのURL' }),
    icon: z.string().meta({ description: 'エンジンのアイコンをBASE64エンコードしたもの' }),
    default_sampling_rate: z.int().meta({ description: 'デフォルトのサンプリング周波数' }),
    frame_rate: z.number().meta({ description: 'エンジンのフレームレート' }),
    terms_of_service: z.string().meta({ description: 'エンジンの利用規約' }),
    update_infos: z.array(UpdateInfoSchema).meta({ description: 'エンジンのアップデート情報' }),
    dependency_licenses: z
      .array(LicenseInfoSchema)
      .meta({ description: '依存関係のライセンス情報' }),
    supported_vvlib_manifest_version: z
      .string()
      .meta({ description: 'エンジンが対応するvvlibのバージョン' })
      .exactOptional(),
    supported_features: SupportedFeaturesSchema.meta({ description: 'エンジンが持つ機能' }),
  })
  .meta({ description: 'エンジン自体に関する情報。' })

export type EngineManifest = z.infer<typeof EngineManifestSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
  input: z.any().exactOptional(),
  ctx: z.object({}).exactOptional(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const MorphableTargetInfoSchema = z
  .object({
    is_morphable: z
      .boolean()
      .meta({ description: '指定したキャラクターに対してモーフィングの可否' }),
  })
  .meta({ description: 'モーフィング相手としての情報。' })

export type MorphableTargetInfo = z.infer<typeof MorphableTargetInfoSchema>

export const ParseKanaBadRequestSchema = z
  .object({
    text: z.string().meta({ description: 'エラーメッセージ' }),
    error_name: z
      .string()
      .meta({
        description:
          'エラー名\n\n|name|description|\n|---|---|\n| UNKNOWN_TEXT | 判別できない読み仮名があります: {text} |\n| ACCENT_TOP | 句頭にアクセントは置けません: {text} |\n| ACCENT_TWICE | 1つのアクセント句に二つ以上のアクセントは置けません: {text} |\n| ACCENT_NOTFOUND | アクセントを指定していないアクセント句があります: {text} |\n| EMPTY_PHRASE | {position}番目のアクセント句が空白です |\n| INTERROGATION_MARK_NOT_AT_END | アクセント句末以外に「？」は置けません: {text} |\n| INFINITE_LOOP | 処理時に無限ループになってしまいました...バグ報告をお願いします。 |',
      }),
    error_args: z.record(z.string(), z.string()).meta({ description: 'エラーを起こした箇所' }),
  })
  .meta({ description: '読み仮名のパースに失敗した。' })

export type ParseKanaBadRequest = z.infer<typeof ParseKanaBadRequestSchema>

export const PresetSchema = z
  .object({
    id: z.int().meta({ description: 'プリセット ID 。' }),
    name: z.string().meta({ description: 'プリセット名。' }),
    speaker_uuid: z.string().meta({ description: 'キャラクターの UUID 。' }),
    style_id: z.int().meta({ description: 'スタイル ID 。' }),
    speedScale: z
      .number()
      .meta({
        description:
          '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
      }),
    intonationScale: z
      .number()
      .meta({
        description:
          '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
      }),
    tempoDynamicsScale: z
      .number()
      .default(1)
      .meta({
        description:
          '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
      })
      .exactOptional(),
    pitchScale: z
      .number()
      .meta({
        description:
          '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
      }),
    volumeScale: z
      .number()
      .meta({
        description:
          '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
      }),
    prePhonemeLength: z.number().meta({ description: '音声の前の無音時間 (秒)。' }),
    postPhonemeLength: z.number().meta({ description: '音声の後の無音時間 (秒)。' }),
    pauseLength: z
      .number()
      .meta({
        description: '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
      })
      .exactOptional(),
    pauseLengthScale: z
      .number()
      .default(1)
      .meta({ description: '句読点などの無音時間（倍率）。デフォルト値は 1 。' })
      .exactOptional(),
  })
  .meta({ description: 'プリセット情報。' })

export type Preset = z.infer<typeof PresetSchema>

export const SupportedDevicesInfoSchema = z
  .object({
    cpu: z.boolean().meta({ description: 'CPU に対応しているか' }),
    cuda: z.boolean().meta({ description: 'CUDA (NVIDIA GPU) に対応しているか' }),
    dml: z.boolean().meta({ description: 'DirectML (NVIDIA GPU/Radeon GPU 等) に対応しているか' }),
  })
  .meta({ description: '対応しているデバイスの情報。' })

export type SupportedDevicesInfo = z.infer<typeof SupportedDevicesInfoSchema>

export const WordTypesSchema = z
  .enum([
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
  ])
  .meta({ description: '品詞を表す列挙型。' })

export type WordTypes = z.infer<typeof WordTypesSchema>

export const UserDictWordSchema = z
  .object({
    surface: z.string().meta({ description: '表層形' }),
    priority: z.int().min(0).max(10).meta({ description: '優先度' }),
    context_id: z.int().default(1348).meta({ description: '文脈 ID' }).exactOptional(),
    part_of_speech: z.string().meta({ description: '品詞' }),
    part_of_speech_detail_1: z.string().meta({ description: '品詞細分類1' }),
    part_of_speech_detail_2: z.string().meta({ description: '品詞細分類2' }),
    part_of_speech_detail_3: z.string().meta({ description: '品詞細分類3' }),
    word_type: WordTypesSchema.default('PROPER_NOUN')
      .meta({ description: '品詞種別' })
      .exactOptional(),
    inflectional_type: z.string().meta({ description: '活用型' }),
    inflectional_form: z.string().meta({ description: '活用形' }),
    stem: z.array(z.string()).meta({ description: '原形' }),
    yomi: z.array(z.string()).meta({ description: '読み' }),
    pronunciation: z.array(z.string()).meta({ description: '発音' }),
    accent_type: z.array(z.int()).meta({ description: 'アクセント型' }),
    mora_count: z.array(z.int()).default([]).meta({ description: 'モーラ数' }).exactOptional(),
    accent_associative_rule: z.string().meta({ description: 'アクセント結合規則' }),
  })
  .meta({
    description:
      'ユーザー辞書のビルドに必要な単語情報。\n\n単語登録・変更リクエストで受け取った単語情報のバリデーションと JSON への保存に用いる。',
  })

export type UserDictWord = z.infer<typeof UserDictWordSchema>

export const UserDictWordForCompatSchema = z
  .object({
    surface: z.string().meta({ description: '表層形' }),
    priority: z.int().min(0).max(10).meta({ description: '優先度' }),
    context_id: z.int().default(1348).meta({ description: '文脈 ID' }).exactOptional(),
    part_of_speech: z.string().meta({ description: '品詞' }),
    part_of_speech_detail_1: z.string().meta({ description: '品詞細分類1' }),
    part_of_speech_detail_2: z.string().meta({ description: '品詞細分類2' }),
    part_of_speech_detail_3: z.string().meta({ description: '品詞細分類3' }),
    inflectional_type: z.string().meta({ description: '活用型' }),
    inflectional_form: z.string().meta({ description: '活用形' }),
    stem: z.string().meta({ description: '原形' }),
    yomi: z.string().meta({ description: '読み' }),
    pronunciation: z.string().meta({ description: '発音' }),
    accent_type: z.int().meta({ description: 'アクセント型' }),
    mora_count: z.int().meta({ description: 'モーラ数' }).exactOptional(),
    accent_associative_rule: z.string().meta({ description: 'アクセント結合規則' }),
  })
  .meta({
    description:
      'UserDictWord とほとんど同じだが、ユーザー辞書関連 API の後方互換性を保つための互換レイヤー。\n\nstem, yomi, pronunciation, accent_type, mora_count はリストではなく文字列/数値で表す。\n既に UserDictWord にバリデーションが実装されていることから、重複するバリデーション定義は削られている。',
  })

export type UserDictWordForCompat = z.infer<typeof UserDictWordForCompatSchema>

export const postAudioQueryHandler = defineHandler({
  query: z.object({
    text: z.string(),
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    enable_katakana_english: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: AudioQuerySchema,
})

export const postAudioQueryFromPresetHandler = defineHandler({
  query: z.object({
    text: z.string(),
    preset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    enable_katakana_english: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: AudioQuerySchema,
})

export const postAccentPhrasesHandler = defineHandler({
  query: z.object({
    text: z.string(),
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    is_kana: z.stringbool().default(false).exactOptional(),
    enable_katakana_english: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: z.array(AccentPhraseSchema),
})

export const postMoraDataHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: z.array(AccentPhraseSchema),
  response: z.array(AccentPhraseSchema),
})

export const postMoraLengthHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: z.array(AccentPhraseSchema),
  response: z.array(AccentPhraseSchema),
})

export const postMoraPitchHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: z.array(AccentPhraseSchema),
  response: z.array(AccentPhraseSchema),
})

export const postSynthesisHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    enable_interrogative_upspeak: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: AudioQuerySchema,
})

export const postCancellableSynthesisHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    enable_interrogative_upspeak: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: AudioQuerySchema,
})

export const postMultiSynthesisHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    enable_interrogative_upspeak: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: z.array(AudioQuerySchema),
})

export const postSingFrameAudioQueryHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: ScoreSchema,
  response: FrameAudioQuerySchema,
})

export const postSingFrameF0Handler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: BodySingFrameF0SingFrameF0PostSchema,
  response: z.array(z.number()),
})

export const postSingFrameVolumeHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: BodySingFrameVolumeSingFrameVolumePostSchema,
  response: z.array(z.number()),
})

export const postFrameSynthesisHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: FrameAudioQuerySchema,
})

export const postConnectWavesHandler = defineHandler({ json: z.array(z.string()) })

export const postValidateKanaHandler = defineHandler({
  query: z.object({ text: z.string().meta({ description: '判定する対象の文字列' }) }),
  response: z.boolean(),
})

export const postInitializeSpeakerHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    skip_reinit: z
      .stringbool()
      .default(false)
      .meta({ description: '既にロード済みの音声合成モデルの再ロードをスキップするかどうか' })
      .exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
})

export const getIsInitializedSpeakerHandler = defineHandler({
  query: z.object({
    speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: z.boolean(),
})

export const getSupportedDevicesHandler = defineHandler({
  query: z.object({
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: SupportedDevicesInfoSchema,
})

export const postMorphableTargetsHandler = defineHandler({
  query: z.object({
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: z.array(z.int()),
  response: z.array(z.record(z.string(), MorphableTargetInfoSchema)),
})

export const postSynthesisMorphingHandler = defineHandler({
  query: z.object({
    base_speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    target_speaker: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    morph_rate: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(0).max(1),
    ),
    enable_interrogative_upspeak: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  json: AudioQuerySchema,
})

export const getSpeakersHandler = defineHandler({
  query: z.object({
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: z.array(SpeakerSchema),
})

export const getSpeakerInfoHandler = defineHandler({
  query: z.object({
    speaker_uuid: z.string(),
    resource_format: z.enum(['base64', 'url']).default('base64').exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: SpeakerInfoSchema,
})

export const getSingersHandler = defineHandler({
  query: z.object({
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: z.array(SpeakerSchema),
})

export const getSingerInfoHandler = defineHandler({
  query: z.object({
    speaker_uuid: z.string(),
    resource_format: z.enum(['base64', 'url']).default('base64').exactOptional(),
    core_version: z
      .string()
      .meta({
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      })
      .exactOptional(),
  }),
  response: SpeakerInfoSchema,
})

export const getAivmModelsHandler = defineHandler({
  response: z.record(z.string(), AivmInfoSchema),
})

export const postAivmModelsInstallHandler = defineHandler({
  form: z.object({
    file: z
      .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'AIVMX ファイル (`.aivmx`)' })
      .exactOptional(),
    url: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'AIVMX ファイルの URL' })
      .exactOptional(),
  }),
})

export const getAivmModelsAivmModelUuidHandler = defineHandler({
  param: z.object({
    aivm_model_uuid: z
      .string()
      .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
  }),
  response: AivmInfoSchema,
})

export const postAivmModelsAivmModelUuidLoadHandler = defineHandler({
  param: z.object({
    aivm_model_uuid: z
      .string()
      .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
  }),
})

export const postAivmModelsAivmModelUuidUnloadHandler = defineHandler({
  param: z.object({
    aivm_model_uuid: z
      .string()
      .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
  }),
})

export const postAivmModelsAivmModelUuidUpdateHandler = defineHandler({
  param: z.object({
    aivm_model_uuid: z
      .string()
      .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
  }),
})

export const deleteAivmModelsAivmModelUuidUninstallHandler = defineHandler({
  param: z.object({
    aivm_model_uuid: z
      .string()
      .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
  }),
})

export const getPresetsHandler = defineHandler({ response: z.array(PresetSchema) })

export const postAddPresetHandler = defineHandler({
  json: PresetSchema.meta({
    description:
      '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
  }),
  response: z.int(),
})

export const postUpdatePresetHandler = defineHandler({
  json: PresetSchema.meta({
    description: '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
  }),
  response: z.int(),
})

export const postDeletePresetHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: '削除するプリセットのプリセットID' }),
  }),
})

export const getUserDictHandler = defineHandler({
  query: z.object({
    enable_compound_accent: z
      .stringbool()
      .default(false)
      .meta({
        description:
          '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
      })
      .exactOptional(),
  }),
  response: z.record(z.string(), z.union([UserDictWordSchema, UserDictWordForCompatSchema])),
})

export const postUserDictWordHandler = defineHandler({
  query: z.object({
    surface: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: '単語の表層形' }),
    pronunciation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: '単語の発音（カタカナ）' }),
    accent_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .meta({
        description:
          '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
      }),
    word_type: WordTypesSchema.default('PROPER_NOUN')
      .meta({
        description:
          '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
      })
      .exactOptional(),
    priority: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10),
      )
      .default(5)
      .meta({
        description:
          '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
      })
      .exactOptional(),
  }),
  response: z.string(),
})

export const putUserDictWordWordUuidHandler = defineHandler({
  param: z.object({ word_uuid: z.string().meta({ description: '更新する単語の UUID' }) }),
  query: z.object({
    surface: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: '単語の表層形' }),
    pronunciation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: '単語の発音（カタカナ）' }),
    accent_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .meta({
        description:
          '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
      }),
    word_type: WordTypesSchema.default('PROPER_NOUN')
      .meta({
        description:
          '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
      })
      .exactOptional(),
    priority: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10),
      )
      .default(5)
      .meta({
        description:
          '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
      })
      .exactOptional(),
  }),
})

export const deleteUserDictWordWordUuidHandler = defineHandler({
  param: z.object({ word_uuid: z.string().meta({ description: '削除する単語の UUID' }) }),
})

export const postImportUserDictHandler = defineHandler({
  query: z.object({
    override: z
      .stringbool()
      .meta({ description: '重複したエントリがあった場合、上書きするかどうか' }),
  }),
  json: z
    .record(z.string(), z.union([UserDictWordSchema, UserDictWordForCompatSchema]))
    .meta({ description: 'インポートするユーザー辞書のデータ' }),
})

export const getSettingHandler = defineHandler({})

export const postSettingHandler = defineHandler({ form: BodySettingPostSettingPostSchema })

export const getVersionHandler = defineHandler({ response: z.string() })

export const getCoreVersionsHandler = defineHandler({ response: z.array(z.string()) })

export const getEngineManifestHandler = defineHandler({ response: EngineManifestSchema })

export const getHandler = defineHandler({})
