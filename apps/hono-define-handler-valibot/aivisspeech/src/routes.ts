import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MoraSchema = v.pipe(
  v.object({
    text: v.pipe(
      v.string(),
      v.description(
        '子音＋母音に対応する文字。\nVOICEVOX ENGINE と異なり、感嘆符・句読点などの記号もモーラに含まれる。\n記号モーラの場合、`text` には記号がそのまま、`vowel` には "pau" が設定される。',
      ),
    ),
    consonant: v.optional(v.pipe(v.string(), v.description('子音の音素。'))),
    consonant_length: v.optional(
      v.pipe(
        v.number(),
        v.description(
          '子音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
        ),
      ),
    ),
    vowel: v.pipe(v.string(), v.description('母音の音素。')),
    vowel_length: v.pipe(
      v.number(),
      v.description(
        '母音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
      ),
    ),
    pitch: v.pipe(
      v.number(),
      v.description(
        '音高。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
      ),
    ),
  }),
  v.description('モーラ（子音＋母音）ごとの情報。'),
)

export type Mora = v.InferOutput<typeof MoraSchema>

export const AccentPhraseSchema = v.pipe(
  v.object({
    moras: v.pipe(v.array(MoraSchema), v.description('モーラのリスト')),
    accent: v.pipe(v.pipe(v.number(), v.integer()), v.description('アクセント箇所')),
    pause_mora: v.optional(
      v.pipe(
        MoraSchema,
        v.description('アクセント句の末尾につく無音モーラ。null の場合は無音モーラを付けない。'),
      ),
    ),
    is_interrogative: v.pipe(v.optional(v.boolean(), false), v.description('疑問系かどうか')),
  }),
  v.description('アクセント句ごとの情報。'),
)

export type AccentPhrase = v.InferOutput<typeof AccentPhraseSchema>

export const ModelArchitectureSchema = v.picklist([
  'Style-Bert-VITS2',
  'Style-Bert-VITS2 (JP-Extra)',
])

export type ModelArchitecture = v.InferOutput<typeof ModelArchitectureSchema>

export const ModelFormatSchema = v.picklist(['Safetensors', 'ONNX'])

export type ModelFormat = v.InferOutput<typeof ModelFormatSchema>

export const AivmManifestVoiceSampleSchema = v.pipe(
  v.object({
    audio: v.pipe(v.string(), v.regex(/^data:audio\/(wav|mp4);base64,[A-Za-z0-9+\/=]+$/)),
    transcript: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.description('AIVM マニフェストのボイスサンプル情報'),
)

export type AivmManifestVoiceSample = v.InferOutput<typeof AivmManifestVoiceSampleSchema>

export const AivmManifestSpeakerStyleSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
    icon: v.optional(
      v.union([
        v.pipe(v.string(), v.regex(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/)),
        v.null(),
      ]),
    ),
    local_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(31)),
    voice_samples: v.optional(v.array(AivmManifestVoiceSampleSchema), []),
  }),
  v.description('AIVM マニフェストの話者スタイル情報'),
)

export type AivmManifestSpeakerStyle = v.InferOutput<typeof AivmManifestSpeakerStyleSchema>

export const AivmManifestSpeakerSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
    icon: v.pipe(v.string(), v.regex(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/)),
    supported_languages: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^[a-z]{2,3}(?:-[A-Z]{4})?(?:-(?:[A-Z]{2}|\d{3}))?(?:-(?:[A-Za-z0-9]{5,8}|\d[A-Za-z0-9]{3}))*(?:-[A-Za-z](?:-[A-Za-z0-9]{2,8})+)*(?:-x(?:-[A-Za-z0-9]{1,8})+)?$/,
        ),
      ),
    ),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    local_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
    styles: v.array(AivmManifestSpeakerStyleSchema),
  }),
  v.description('AIVM マニフェストの話者情報'),
)

export type AivmManifestSpeaker = v.InferOutput<typeof AivmManifestSpeakerSchema>

export const AivmManifestSchema = v.pipe(
  v.object({
    manifest_version: v.literal('1.0'),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(140)), ''),
    creators: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))), []),
    license: v.optional(v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()])),
    model_architecture: ModelArchitectureSchema,
    model_format: ModelFormatSchema,
    training_epochs: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    ),
    training_steps: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version: v.pipe(
      v.string(),
      v.regex(
        /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/,
      ),
    ),
    speakers: v.array(AivmManifestSpeakerSchema),
  }),
  v.description('AIVM マニフェストのスキーマ'),
)

export type AivmManifest = v.InferOutput<typeof AivmManifestSchema>

export const SpeakerStyleSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('スタイル名')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('スタイル ID')),
    type: v.pipe(
      v.optional(v.picklist(['talk', 'singing_teacher', 'frame_decode', 'sing']), 'talk'),
      v.description(
        'スタイルの種類。talk: 音声合成クエリの作成と音声合成が可能。singing_teacher: 歌唱音声合成用のクエリの作成が可能。frame_decode: 歌唱音声合成が可能。sing: 歌唱音声合成用のクエリの作成と歌唱音声合成が可能。',
      ),
    ),
  }),
  v.description('キャラクターのスタイル情報'),
)

export type SpeakerStyle = v.InferOutput<typeof SpeakerStyleSchema>

export const SpeakerSupportedFeaturesSchema = v.pipe(
  v.object({
    permitted_synthesis_morphing: v.pipe(
      v.optional(v.picklist(['ALL', 'SELF_ONLY', 'NOTHING']), 'ALL'),
      v.description(
        "モーフィング機能への対応。'ALL' は「全て許可」、'SELF_ONLY' は「同じキャラクター内でのみ許可」、'NOTHING' は「全て禁止」",
      ),
    ),
  }),
  v.description('キャラクターの対応機能の情報'),
)

export type SpeakerSupportedFeatures = v.InferOutput<typeof SpeakerSupportedFeaturesSchema>

export const SpeakerSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('名前')),
    speaker_uuid: v.pipe(v.string(), v.description('キャラクターの UUID')),
    styles: v.pipe(v.array(SpeakerStyleSchema), v.description('スタイルの一覧')),
    version: v.pipe(v.string(), v.description('キャラクターのバージョン')),
    supported_features: v.optional(
      v.pipe(SpeakerSupportedFeaturesSchema, v.description('キャラクターの対応機能')),
    ),
  }),
  v.description('キャラクター情報'),
)

export type Speaker = v.InferOutput<typeof SpeakerSchema>

export const StyleInfoSchema = v.pipe(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('スタイル ID')),
    icon: v.pipe(
      v.string(),
      v.description('このスタイルのアイコンを base64 エンコードしたもの、あるいは URL'),
    ),
    portrait: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine では常に None を返す (「このスタイルの立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
        ),
      ),
    ),
    voice_samples: v.pipe(
      v.array(v.string()),
      v.description('ボイスサンプルの音声データを base64 エンコードしたもの、あるいは URL'),
    ),
    voice_sample_transcripts: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'ボイスサンプルの書き起こしテキスト (voice_samples の配列インデックスと対応し、存在しない場合は空文字列)',
      ),
    ),
  }),
  v.description('スタイルの追加情報'),
)

export type StyleInfo = v.InferOutput<typeof StyleInfoSchema>

export const SpeakerInfoSchema = v.pipe(
  v.object({
    policy: v.pipe(v.string(), v.description('policy.md')),
    portrait: v.pipe(
      v.string(),
      v.description(
        'アイコンを base64 エンコードしたもの、あるいは URL (「立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
      ),
    ),
    style_infos: v.pipe(v.array(StyleInfoSchema), v.description('スタイルの追加情報')),
  }),
  v.description('キャラクターの追加情報'),
)

export type SpeakerInfo = v.InferOutput<typeof SpeakerInfoSchema>

export const LibrarySpeakerSchema = v.pipe(
  v.object({ speaker: SpeakerSchema, speaker_info: SpeakerInfoSchema }),
  v.description('音声ライブラリに含まれるキャラクターの情報。'),
)

export type LibrarySpeaker = v.InferOutput<typeof LibrarySpeakerSchema>

export const AivmInfoSchema = v.pipe(
  v.object({
    is_loaded: v.pipe(v.boolean(), v.description('この音声合成モデルがロードされているかどうか')),
    is_update_available: v.pipe(
      v.boolean(),
      v.description('この音声合成モデルの新しいバージョンが AivisHub で公開されているかどうか'),
    ),
    is_private_model: v.pipe(
      v.boolean(),
      v.description(
        'AivisHub で公開されておらず、ユーザーがローカルからインストールしたモデルの場合は True (ネットワークエラーなどで AivisHub から情報を取得できなかった場合も True を返す)',
      ),
    ),
    is_default_model: v.pipe(
      v.optional(v.boolean(), false),
      v.description('AivisHub がデフォルトインストール対象として指定した音声合成モデルかどうか'),
    ),
    latest_version: v.pipe(
      v.string(),
      v.description(
        'この音声合成モデルの AivisHub で公開されている最新バージョン (AivisHub で公開されていない場合は AIVM マニフェスト記載のバージョン)',
      ),
    ),
    file_path: v.pipe(v.string(), v.description('AIVMX ファイルのインストール先パス')),
    file_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('AIVMX ファイルのインストールサイズ (バイト単位)'),
    ),
    manifest: v.pipe(AivmManifestSchema, v.description('AIVM マニフェスト')),
    speakers: v.pipe(
      v.array(LibrarySpeakerSchema),
      v.description('話者情報のリスト (VOICEVOX ENGINE 互換)'),
    ),
  }),
  v.description(
    'AIVM (Aivis Voice Model) 仕様に準拠した音声合成モデルのメタデータ情報。\n\nAIVM マニフェストには、音声合成モデルに関連する全てのメタデータが含まれる。\nspeakers フィールド内の話者情報は、VOICEVOX ENGINE との API 互換性のために、\nAIVM マニフェストを基に Speaker / SpeakerStyle / SpeakerInfo / StyleInfo モデルに変換したもの。',
  ),
)

export type AivmInfo = v.InferOutput<typeof AivmInfoSchema>

export const AudioQuerySchema = v.pipe(
  v.object({
    accent_phrases: v.pipe(v.array(AccentPhraseSchema), v.description('アクセント句のリスト。')),
    speedScale: v.pipe(
      v.number(),
      v.description(
        '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
      ),
    ),
    intonationScale: v.pipe(
      v.number(),
      v.description(
        '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
      ),
    ),
    tempoDynamicsScale: v.pipe(
      v.optional(v.number(), 1),
      v.description(
        '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
      ),
    ),
    pitchScale: v.pipe(
      v.number(),
      v.description(
        '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
      ),
    ),
    volumeScale: v.pipe(
      v.number(),
      v.description(
        '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
      ),
    ),
    prePhonemeLength: v.pipe(v.number(), v.description('音声の前の無音時間 (秒)。')),
    postPhonemeLength: v.pipe(v.number(), v.description('音声の後の無音時間 (秒)。')),
    pauseLength: v.optional(
      v.pipe(
        v.union([v.number(), v.null()]),
        v.description('句読点などの無音時間。null のときは無視される。デフォルト値は null 。'),
      ),
    ),
    pauseLengthScale: v.pipe(
      v.optional(v.number(), 1),
      v.description('句読点などの無音時間（倍率）。デフォルト値は 1 。'),
    ),
    outputSamplingRate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('音声データの出力サンプリングレート。'),
    ),
    outputStereo: v.pipe(v.boolean(), v.description('音声データをステレオ出力するか否か。')),
    kana: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '読み上げるテキストを指定する。「読みの AquesTalk 風記法テキスト」ではない点で VOICEVOX ENGINE と仕様が異なる。\nVOICEVOX ENGINE では AquesTalk 風記法テキストが入る読み取り専用フィールドだが (音声合成時には無視される) 、AivisSpeech Engine では音声合成時に漢字や記号が含まれた通常の読み上げテキストも必要なため、苦肉の策で読み上げテキスト指定用のフィールドとして転用した。\nVOICEVOX ENGINE との互換性のため None や空文字列が指定された場合も動作するが、その場合はアクセント句から自動生成されたひらがな文字列が読み上げテキストになるため、不自然なイントネーションになってしまう。\n可能な限り kana に通常の読み上げテキストを指定した上で音声合成 API に渡すことを推奨する。',
        ),
      ),
    ),
  }),
  v.description('音声合成用のクエリ。'),
)

export type AudioQuery = v.InferOutput<typeof AudioQuerySchema>

export const BodyInstallModelAivmModelsInstallPostSchema = v.partial(
  v.object({
    file: v.pipe(v.union([v.file(), v.null()]), v.description('AIVMX ファイル (`.aivmx`)')),
    url: v.pipe(v.union([v.string(), v.null()]), v.description('AIVMX ファイルの URL')),
  }),
)

export type BodyInstallModelAivmModelsInstallPost = v.InferOutput<
  typeof BodyInstallModelAivmModelsInstallPostSchema
>

export const CorsPolicyModeSchema = v.pipe(
  v.picklist(['all', 'localapps']),
  v.description('CORS の許可モード。'),
)

export type CorsPolicyMode = v.InferOutput<typeof CorsPolicyModeSchema>

export const BodySettingPostSettingPostSchema = v.object({
  cors_policy_mode: CorsPolicyModeSchema,
  allow_origin: v.optional(v.string()),
})

export type BodySettingPostSettingPost = v.InferOutput<typeof BodySettingPostSettingPostSchema>

export const NoteSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.union([v.string(), v.null()]), v.description('ID'))),
    key: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('音階'))),
    frame_length: v.pipe(v.pipe(v.number(), v.integer()), v.description('音符のフレーム長')),
    lyric: v.pipe(v.string(), v.description('音符の歌詞')),
  }),
  v.description('音符ごとの情報。'),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const ScoreSchema = v.pipe(
  v.object({ notes: v.pipe(v.array(NoteSchema), v.description('音符のリスト')) }),
  v.description('楽譜情報。'),
)

export type Score = v.InferOutput<typeof ScoreSchema>

export const FramePhonemeSchema = v.pipe(
  v.object({
    phoneme: v.pipe(v.string(), v.description('音素')),
    frame_length: v.pipe(v.pipe(v.number(), v.integer()), v.description('音素のフレーム長')),
    note_id: v.optional(v.pipe(v.union([v.string(), v.null()]), v.description('音符のID'))),
  }),
  v.description('音素の情報。'),
)

export type FramePhoneme = v.InferOutput<typeof FramePhonemeSchema>

export const FrameAudioQuerySchema = v.pipe(
  v.object({
    f0: v.pipe(v.array(v.number()), v.description('フレームごとの基本周波数')),
    volume: v.pipe(v.array(v.number()), v.description('フレームごとの音量')),
    phonemes: v.pipe(v.array(FramePhonemeSchema), v.description('音素のリスト')),
    volumeScale: v.pipe(v.number(), v.description('全体の音量')),
    outputSamplingRate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('音声データの出力サンプリングレート'),
    ),
    outputStereo: v.pipe(v.boolean(), v.description('音声データをステレオ出力するか否か')),
  }),
  v.description('フレームごとの音声合成用のクエリ。'),
)

export type FrameAudioQuery = v.InferOutput<typeof FrameAudioQuerySchema>

export const BodySingFrameF0SingFrameF0PostSchema = v.object({
  score: ScoreSchema,
  frame_audio_query: FrameAudioQuerySchema,
})

export type BodySingFrameF0SingFrameF0Post = v.InferOutput<
  typeof BodySingFrameF0SingFrameF0PostSchema
>

export const BodySingFrameVolumeSingFrameVolumePostSchema = v.object({
  score: ScoreSchema,
  frame_audio_query: FrameAudioQuerySchema,
})

export type BodySingFrameVolumeSingFrameVolumePost = v.InferOutput<
  typeof BodySingFrameVolumeSingFrameVolumePostSchema
>

export const UpdateInfoSchema = v.pipe(
  v.object({
    version: v.pipe(v.string(), v.description('エンジンのバージョン名')),
    descriptions: v.pipe(v.array(v.string()), v.description('アップデートの詳細についての説明')),
    contributors: v.optional(v.pipe(v.array(v.string()), v.description('貢献者名'))),
  }),
  v.description('エンジンのアップデート情報。'),
)

export type UpdateInfo = v.InferOutput<typeof UpdateInfoSchema>

export const LicenseInfoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('依存ライブラリ名')),
    version: v.optional(v.pipe(v.string(), v.description('依存ライブラリのバージョン'))),
    license: v.optional(v.pipe(v.string(), v.description('依存ライブラリのライセンス名'))),
    text: v.pipe(v.string(), v.description('依存ライブラリのライセンス本文')),
  }),
  v.description('依存ライブラリのライセンス情報。'),
)

export type LicenseInfo = v.InferOutput<typeof LicenseInfoSchema>

export const SupportedFeaturesSchema = v.pipe(
  v.object({
    adjust_mora_pitch: v.pipe(v.boolean(), v.description('モーラごとの音高の調整')),
    adjust_phoneme_length: v.pipe(v.boolean(), v.description('音素ごとの長さの調整')),
    adjust_speed_scale: v.pipe(v.boolean(), v.description('全体の話速の調整')),
    adjust_pitch_scale: v.pipe(v.boolean(), v.description('全体の音高の調整')),
    adjust_intonation_scale: v.pipe(v.boolean(), v.description('全体の抑揚の調整')),
    adjust_volume_scale: v.pipe(v.boolean(), v.description('全体の音量の調整')),
    adjust_pause_length: v.optional(
      v.pipe(v.boolean(), v.description('句読点などの無音時間の調整')),
    ),
    interrogative_upspeak: v.pipe(v.boolean(), v.description('疑問文の自動調整')),
    synthesis_morphing: v.pipe(
      v.boolean(),
      v.description('2種類のスタイルでモーフィングした音声を合成'),
    ),
    sing: v.optional(v.pipe(v.boolean(), v.description('歌唱音声合成'))),
    manage_library: v.optional(
      v.pipe(v.boolean(), v.description('音声ライブラリのインストール・アンインストール')),
    ),
    return_resource_url: v.optional(
      v.pipe(v.boolean(), v.description('キャラクター情報のリソースを URL で返送')),
    ),
    apply_katakana_english: v.optional(
      v.pipe(v.boolean(), v.description('未知の英単語をカタカナ読みに変換')),
    ),
  }),
  v.description('エンジンが持つ機能の一覧。'),
)

export type SupportedFeatures = v.InferOutput<typeof SupportedFeaturesSchema>

export const EngineManifestSchema = v.pipe(
  v.object({
    manifest_version: v.pipe(v.string(), v.description('マニフェストのバージョン')),
    name: v.pipe(v.string(), v.description('エンジン名')),
    brand_name: v.pipe(v.string(), v.description('ブランド名')),
    uuid: v.pipe(v.string(), v.description('エンジンのUUID')),
    url: v.pipe(v.string(), v.description('エンジンのURL')),
    icon: v.pipe(v.string(), v.description('エンジンのアイコンをBASE64エンコードしたもの')),
    default_sampling_rate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('デフォルトのサンプリング周波数'),
    ),
    frame_rate: v.pipe(v.number(), v.description('エンジンのフレームレート')),
    terms_of_service: v.pipe(v.string(), v.description('エンジンの利用規約')),
    update_infos: v.pipe(v.array(UpdateInfoSchema), v.description('エンジンのアップデート情報')),
    dependency_licenses: v.pipe(
      v.array(LicenseInfoSchema),
      v.description('依存関係のライセンス情報'),
    ),
    supported_vvlib_manifest_version: v.optional(
      v.pipe(v.string(), v.description('エンジンが対応するvvlibのバージョン')),
    ),
    supported_features: v.pipe(SupportedFeaturesSchema, v.description('エンジンが持つ機能')),
  }),
  v.description('エンジン自体に関する情報。'),
)

export type EngineManifest = v.InferOutput<typeof EngineManifestSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
  input: v.optional(v.any()),
  ctx: v.optional(v.object({})),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const MorphableTargetInfoSchema = v.pipe(
  v.object({
    is_morphable: v.pipe(
      v.boolean(),
      v.description('指定したキャラクターに対してモーフィングの可否'),
    ),
  }),
  v.description('モーフィング相手としての情報。'),
)

export type MorphableTargetInfo = v.InferOutput<typeof MorphableTargetInfoSchema>

export const ParseKanaBadRequestSchema = v.pipe(
  v.object({
    text: v.pipe(v.string(), v.description('エラーメッセージ')),
    error_name: v.pipe(
      v.string(),
      v.description(
        'エラー名\n\n|name|description|\n|---|---|\n| UNKNOWN_TEXT | 判別できない読み仮名があります: {text} |\n| ACCENT_TOP | 句頭にアクセントは置けません: {text} |\n| ACCENT_TWICE | 1つのアクセント句に二つ以上のアクセントは置けません: {text} |\n| ACCENT_NOTFOUND | アクセントを指定していないアクセント句があります: {text} |\n| EMPTY_PHRASE | {position}番目のアクセント句が空白です |\n| INTERROGATION_MARK_NOT_AT_END | アクセント句末以外に「？」は置けません: {text} |\n| INFINITE_LOOP | 処理時に無限ループになってしまいました...バグ報告をお願いします。 |',
      ),
    ),
    error_args: v.pipe(v.record(v.string(), v.string()), v.description('エラーを起こした箇所')),
  }),
  v.description('読み仮名のパースに失敗した。'),
)

export type ParseKanaBadRequest = v.InferOutput<typeof ParseKanaBadRequestSchema>

export const PresetSchema = v.pipe(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('プリセット ID 。')),
    name: v.pipe(v.string(), v.description('プリセット名。')),
    speaker_uuid: v.pipe(v.string(), v.description('キャラクターの UUID 。')),
    style_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('スタイル ID 。')),
    speedScale: v.pipe(
      v.number(),
      v.description(
        '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
      ),
    ),
    intonationScale: v.pipe(
      v.number(),
      v.description(
        '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
      ),
    ),
    tempoDynamicsScale: v.pipe(
      v.optional(v.number(), 1),
      v.description(
        '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
      ),
    ),
    pitchScale: v.pipe(
      v.number(),
      v.description(
        '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
      ),
    ),
    volumeScale: v.pipe(
      v.number(),
      v.description(
        '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
      ),
    ),
    prePhonemeLength: v.pipe(v.number(), v.description('音声の前の無音時間 (秒)。')),
    postPhonemeLength: v.pipe(v.number(), v.description('音声の後の無音時間 (秒)。')),
    pauseLength: v.optional(
      v.pipe(
        v.number(),
        v.description('句読点などの無音時間。null のときは無視される。デフォルト値は null 。'),
      ),
    ),
    pauseLengthScale: v.pipe(
      v.optional(v.number(), 1),
      v.description('句読点などの無音時間（倍率）。デフォルト値は 1 。'),
    ),
  }),
  v.description('プリセット情報。'),
)

export type Preset = v.InferOutput<typeof PresetSchema>

export const SupportedDevicesInfoSchema = v.pipe(
  v.object({
    cpu: v.pipe(v.boolean(), v.description('CPU に対応しているか')),
    cuda: v.pipe(v.boolean(), v.description('CUDA (NVIDIA GPU) に対応しているか')),
    dml: v.pipe(v.boolean(), v.description('DirectML (NVIDIA GPU/Radeon GPU 等) に対応しているか')),
  }),
  v.description('対応しているデバイスの情報。'),
)

export type SupportedDevicesInfo = v.InferOutput<typeof SupportedDevicesInfoSchema>

export const WordTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('品詞を表す列挙型。'),
)

export type WordTypes = v.InferOutput<typeof WordTypesSchema>

export const UserDictWordSchema = v.pipe(
  v.object({
    surface: v.pipe(v.string(), v.description('表層形')),
    priority: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
      v.description('優先度'),
    ),
    context_id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1348), v.description('文脈 ID')),
    part_of_speech: v.pipe(v.string(), v.description('品詞')),
    part_of_speech_detail_1: v.pipe(v.string(), v.description('品詞細分類1')),
    part_of_speech_detail_2: v.pipe(v.string(), v.description('品詞細分類2')),
    part_of_speech_detail_3: v.pipe(v.string(), v.description('品詞細分類3')),
    word_type: v.pipe(v.optional(WordTypesSchema, 'PROPER_NOUN'), v.description('品詞種別')),
    inflectional_type: v.pipe(v.string(), v.description('活用型')),
    inflectional_form: v.pipe(v.string(), v.description('活用形')),
    stem: v.pipe(v.array(v.string()), v.description('原形')),
    yomi: v.pipe(v.array(v.string()), v.description('読み')),
    pronunciation: v.pipe(v.array(v.string()), v.description('発音')),
    accent_type: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('アクセント型')),
    mora_count: v.pipe(
      v.optional(v.array(v.pipe(v.number(), v.integer())), []),
      v.description('モーラ数'),
    ),
    accent_associative_rule: v.pipe(v.string(), v.description('アクセント結合規則')),
  }),
  v.description(
    'ユーザー辞書のビルドに必要な単語情報。\n\n単語登録・変更リクエストで受け取った単語情報のバリデーションと JSON への保存に用いる。',
  ),
)

export type UserDictWord = v.InferOutput<typeof UserDictWordSchema>

export const UserDictWordForCompatSchema = v.pipe(
  v.object({
    surface: v.pipe(v.string(), v.description('表層形')),
    priority: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
      v.description('優先度'),
    ),
    context_id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1348), v.description('文脈 ID')),
    part_of_speech: v.pipe(v.string(), v.description('品詞')),
    part_of_speech_detail_1: v.pipe(v.string(), v.description('品詞細分類1')),
    part_of_speech_detail_2: v.pipe(v.string(), v.description('品詞細分類2')),
    part_of_speech_detail_3: v.pipe(v.string(), v.description('品詞細分類3')),
    inflectional_type: v.pipe(v.string(), v.description('活用型')),
    inflectional_form: v.pipe(v.string(), v.description('活用形')),
    stem: v.pipe(v.string(), v.description('原形')),
    yomi: v.pipe(v.string(), v.description('読み')),
    pronunciation: v.pipe(v.string(), v.description('発音')),
    accent_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('アクセント型')),
    mora_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('モーラ数'))),
    accent_associative_rule: v.pipe(v.string(), v.description('アクセント結合規則')),
  }),
  v.description(
    'UserDictWord とほとんど同じだが、ユーザー辞書関連 API の後方互換性を保つための互換レイヤー。\n\nstem, yomi, pronunciation, accent_type, mora_count はリストではなく文字列/数値で表す。\n既に UserDictWord にバリデーションが実装されていることから、重複するバリデーション定義は削られている。',
  ),
)

export type UserDictWordForCompat = v.InferOutput<typeof UserDictWordForCompatSchema>

export const postAudioQueryHandler = defineHandler({
  query: v.object({
    text: v.string(),
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    enable_katakana_english: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  response: AudioQuerySchema,
})

export const postAudioQueryFromPresetHandler = defineHandler({
  query: v.object({
    text: v.string(),
    preset_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    enable_katakana_english: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  response: AudioQuerySchema,
})

export const postAccentPhrasesHandler = defineHandler({
  query: v.object({
    text: v.string(),
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    is_kana: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    enable_katakana_english: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  response: v.array(AccentPhraseSchema),
})

export const postMoraDataHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: v.array(AccentPhraseSchema),
  response: v.array(AccentPhraseSchema),
})

export const postMoraLengthHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: v.array(AccentPhraseSchema),
  response: v.array(AccentPhraseSchema),
})

export const postMoraPitchHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: v.array(AccentPhraseSchema),
  response: v.array(AccentPhraseSchema),
})

export const postSynthesisHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    enable_interrogative_upspeak: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: AudioQuerySchema,
})

export const postCancellableSynthesisHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    enable_interrogative_upspeak: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: AudioQuerySchema,
})

export const postMultiSynthesisHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    enable_interrogative_upspeak: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: v.array(AudioQuerySchema),
})

export const postSingFrameAudioQueryHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: ScoreSchema,
  response: FrameAudioQuerySchema,
})

export const postSingFrameF0Handler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: BodySingFrameF0SingFrameF0PostSchema,
  response: v.array(v.number()),
})

export const postSingFrameVolumeHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: BodySingFrameVolumeSingFrameVolumePostSchema,
  response: v.array(v.number()),
})

export const postFrameSynthesisHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: FrameAudioQuerySchema,
})

export const postConnectWavesHandler = defineHandler({ json: v.array(v.string()) })

export const postValidateKanaHandler = defineHandler({
  query: v.object({ text: v.pipe(v.string(), v.description('判定する対象の文字列')) }),
  response: v.boolean(),
})

export const postInitializeSpeakerHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    skip_reinit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('既にロード済みの音声合成モデルの再ロードをスキップするかどうか'),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
})

export const getIsInitializedSpeakerHandler = defineHandler({
  query: v.object({
    speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  response: v.boolean(),
})

export const getSupportedDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      core_version: v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    }),
  ),
  response: SupportedDevicesInfoSchema,
})

export const postMorphableTargetsHandler = defineHandler({
  query: v.partial(
    v.object({
      core_version: v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    }),
  ),
  json: v.array(v.pipe(v.number(), v.integer())),
  response: v.array(v.record(v.string(), MorphableTargetInfoSchema)),
})

export const postSynthesisMorphingHandler = defineHandler({
  query: v.object({
    base_speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    target_speaker: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    morph_rate: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(0),
      v.maxValue(1),
    ),
    enable_interrogative_upspeak: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    ),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  json: AudioQuerySchema,
})

export const getSpeakersHandler = defineHandler({
  query: v.partial(
    v.object({
      core_version: v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    }),
  ),
  response: v.array(SpeakerSchema),
})

export const getSpeakerInfoHandler = defineHandler({
  query: v.object({
    speaker_uuid: v.string(),
    resource_format: v.optional(v.picklist(['base64', 'url']), 'base64'),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  response: SpeakerInfoSchema,
})

export const getSingersHandler = defineHandler({
  query: v.partial(
    v.object({
      core_version: v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    }),
  ),
  response: v.array(SpeakerSchema),
})

export const getSingerInfoHandler = defineHandler({
  query: v.object({
    speaker_uuid: v.string(),
    resource_format: v.optional(v.picklist(['base64', 'url']), 'base64'),
    core_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
    ),
  }),
  response: SpeakerInfoSchema,
})

export const getAivmModelsHandler = defineHandler({
  response: v.record(v.string(), AivmInfoSchema),
})

export const postAivmModelsInstallHandler = defineHandler({
  form: v.partial(
    v.object({
      file: v.pipe(
        v.union([
          v.file(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        v.description('AIVMX ファイル (`.aivmx`)'),
      ),
      url: v.pipe(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        v.description('AIVMX ファイルの URL'),
      ),
    }),
  ),
})

export const getAivmModelsAivmModelUuidHandler = defineHandler({
  param: v.object({
    aivm_model_uuid: v.pipe(
      v.string(),
      v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
    ),
  }),
  response: AivmInfoSchema,
})

export const postAivmModelsAivmModelUuidLoadHandler = defineHandler({
  param: v.object({
    aivm_model_uuid: v.pipe(
      v.string(),
      v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
    ),
  }),
})

export const postAivmModelsAivmModelUuidUnloadHandler = defineHandler({
  param: v.object({
    aivm_model_uuid: v.pipe(
      v.string(),
      v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
    ),
  }),
})

export const postAivmModelsAivmModelUuidUpdateHandler = defineHandler({
  param: v.object({
    aivm_model_uuid: v.pipe(
      v.string(),
      v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
    ),
  }),
})

export const deleteAivmModelsAivmModelUuidUninstallHandler = defineHandler({
  param: v.object({
    aivm_model_uuid: v.pipe(
      v.string(),
      v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
    ),
  }),
})

export const getPresetsHandler = defineHandler({ response: v.array(PresetSchema) })

export const postAddPresetHandler = defineHandler({
  json: v.pipe(
    PresetSchema,
    v.description(
      '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
    ),
  ),
  response: v.pipe(v.number(), v.integer()),
})

export const postUpdatePresetHandler = defineHandler({
  json: v.pipe(
    PresetSchema,
    v.description('更新するプリセット。プリセットIDが更新対象と一致している必要があります。'),
  ),
  response: v.pipe(v.number(), v.integer()),
})

export const postDeletePresetHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('削除するプリセットのプリセットID'),
    ),
  }),
})

export const getUserDictHandler = defineHandler({
  query: v.object({
    enable_compound_accent: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
      ),
    ),
  }),
  response: v.record(v.string(), v.union([UserDictWordSchema, UserDictWordForCompatSchema])),
})

export const postUserDictWordHandler = defineHandler({
  query: v.object({
    surface: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description('単語の表層形'),
    ),
    pronunciation: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description('単語の発音（カタカナ）'),
    ),
    accent_type: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      v.description(
        '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
      ),
    ),
    word_type: v.pipe(
      v.optional(WordTypesSchema, 'PROPER_NOUN'),
      v.description(
        '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
      ),
    ),
    priority: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10),
        ),
        '5',
      ),
      v.description(
        '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
      ),
      v.metadata({ default: 5 }),
    ),
  }),
  response: v.string(),
})

export const putUserDictWordWordUuidHandler = defineHandler({
  param: v.object({ word_uuid: v.pipe(v.string(), v.description('更新する単語の UUID')) }),
  query: v.object({
    surface: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description('単語の表層形'),
    ),
    pronunciation: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description('単語の発音（カタカナ）'),
    ),
    accent_type: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      v.description(
        '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
      ),
    ),
    word_type: v.pipe(
      v.optional(WordTypesSchema, 'PROPER_NOUN'),
      v.description(
        '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
      ),
    ),
    priority: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10),
        ),
        '5',
      ),
      v.description(
        '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
      ),
      v.metadata({ default: 5 }),
    ),
  }),
})

export const deleteUserDictWordWordUuidHandler = defineHandler({
  param: v.object({ word_uuid: v.pipe(v.string(), v.description('削除する単語の UUID')) }),
})

export const postImportUserDictHandler = defineHandler({
  query: v.object({
    override: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description('重複したエントリがあった場合、上書きするかどうか'),
    ),
  }),
  json: v.pipe(
    v.record(v.string(), v.union([UserDictWordSchema, UserDictWordForCompatSchema])),
    v.description('インポートするユーザー辞書のデータ'),
  ),
})

export const getSettingHandler = defineHandler({})

export const postSettingHandler = defineHandler({ form: BodySettingPostSettingPostSchema })

export const getVersionHandler = defineHandler({ response: v.string() })

export const getCoreVersionsHandler = defineHandler({ response: v.array(v.string()) })

export const getEngineManifestHandler = defineHandler({ response: EngineManifestSchema })

export const getHandler = defineHandler({})
