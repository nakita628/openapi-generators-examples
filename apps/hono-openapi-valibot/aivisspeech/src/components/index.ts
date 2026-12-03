import * as v from 'valibot'

export const MoraSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Mora' }),
)

export type Mora = v.InferOutput<typeof MoraSchema>

export const AccentPhraseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AccentPhrase' }),
)

export type AccentPhrase = v.InferOutput<typeof AccentPhraseSchema>

export const ModelArchitectureSchema = v.pipe(
  v.picklist(['Style-Bert-VITS2', 'Style-Bert-VITS2 (JP-Extra)']),
  v.metadata({ ref: 'ModelArchitecture' }),
)

export type ModelArchitecture = v.InferOutput<typeof ModelArchitectureSchema>

export const ModelFormatSchema = v.pipe(
  v.picklist(['Safetensors', 'ONNX']),
  v.metadata({ ref: 'ModelFormat' }),
)

export type ModelFormat = v.InferOutput<typeof ModelFormatSchema>

export const AivmManifestVoiceSampleSchema = v.pipe(
  v.pipe(
    v.object({
      audio: v.pipe(v.string(), v.regex(/^data:audio\/(wav|mp4);base64,[A-Za-z0-9+\/=]+$/)),
      transcript: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description('AIVM マニフェストのボイスサンプル情報'),
  ),
  v.metadata({ ref: 'AivmManifestVoiceSample' }),
)

export type AivmManifestVoiceSample = v.InferOutput<typeof AivmManifestVoiceSampleSchema>

export const AivmManifestSpeakerStyleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AivmManifestSpeakerStyle' }),
)

export type AivmManifestSpeakerStyle = v.InferOutput<typeof AivmManifestSpeakerStyleSchema>

export const AivmManifestSpeakerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AivmManifestSpeaker' }),
)

export type AivmManifestSpeaker = v.InferOutput<typeof AivmManifestSpeakerSchema>

export const AivmManifestSchema = v.pipe(
  v.pipe(
    v.object({
      manifest_version: v.literal('1.0'),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(140)), ''),
      creators: v.optional(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        [],
      ),
      license: v.optional(v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()])),
      model_architecture: ModelArchitectureSchema,
      model_format: ModelFormatSchema,
      training_epochs: v.optional(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      ),
      training_steps: v.optional(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      ),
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
  ),
  v.metadata({ ref: 'AivmManifest' }),
)

export type AivmManifest = v.InferOutput<typeof AivmManifestSchema>

export const SpeakerStyleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SpeakerStyle' }),
)

export type SpeakerStyle = v.InferOutput<typeof SpeakerStyleSchema>

export const SpeakerSupportedFeaturesSchema = v.pipe(
  v.pipe(
    v.object({
      permitted_synthesis_morphing: v.pipe(
        v.optional(v.picklist(['ALL', 'SELF_ONLY', 'NOTHING']), 'ALL'),
        v.description(
          "モーフィング機能への対応。'ALL' は「全て許可」、'SELF_ONLY' は「同じキャラクター内でのみ許可」、'NOTHING' は「全て禁止」",
        ),
      ),
    }),
    v.description('キャラクターの対応機能の情報'),
  ),
  v.metadata({ ref: 'SpeakerSupportedFeatures' }),
)

export type SpeakerSupportedFeatures = v.InferOutput<typeof SpeakerSupportedFeaturesSchema>

export const SpeakerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Speaker' }),
)

export type Speaker = v.InferOutput<typeof SpeakerSchema>

export const StyleInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StyleInfo' }),
)

export type StyleInfo = v.InferOutput<typeof StyleInfoSchema>

export const SpeakerInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SpeakerInfo' }),
)

export type SpeakerInfo = v.InferOutput<typeof SpeakerInfoSchema>

export const LibrarySpeakerSchema = v.pipe(
  v.pipe(
    v.object({ speaker: SpeakerSchema, speaker_info: SpeakerInfoSchema }),
    v.description('音声ライブラリに含まれるキャラクターの情報。'),
  ),
  v.metadata({ ref: 'LibrarySpeaker' }),
)

export type LibrarySpeaker = v.InferOutput<typeof LibrarySpeakerSchema>

export const AivmInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AivmInfo' }),
)

export type AivmInfo = v.InferOutput<typeof AivmInfoSchema>

export const AudioQuerySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AudioQuery' }),
)

export type AudioQuery = v.InferOutput<typeof AudioQuerySchema>

export const BodyInstallModelAivmModelsInstallPostSchema = v.pipe(
  v.partial(
    v.object({
      file: v.pipe(v.union([v.file(), v.null()]), v.description('AIVMX ファイル (`.aivmx`)')),
      url: v.pipe(v.union([v.string(), v.null()]), v.description('AIVMX ファイルの URL')),
    }),
  ),
  v.metadata({ ref: 'Body_install_model_aivm_models_install_post' }),
)

export type BodyInstallModelAivmModelsInstallPost = v.InferOutput<
  typeof BodyInstallModelAivmModelsInstallPostSchema
>

export const CorsPolicyModeSchema = v.pipe(
  v.pipe(v.picklist(['all', 'localapps']), v.description('CORS の許可モード。')),
  v.metadata({ ref: 'CorsPolicyMode' }),
)

export type CorsPolicyMode = v.InferOutput<typeof CorsPolicyModeSchema>

export const BodySettingPostSettingPostSchema = v.pipe(
  v.object({ cors_policy_mode: CorsPolicyModeSchema, allow_origin: v.optional(v.string()) }),
  v.metadata({ ref: 'Body_setting_post_setting_post' }),
)

export type BodySettingPostSettingPost = v.InferOutput<typeof BodySettingPostSettingPostSchema>

export const NoteSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(v.pipe(v.union([v.string(), v.null()]), v.description('ID'))),
      key: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('音階'))),
      frame_length: v.pipe(v.pipe(v.number(), v.integer()), v.description('音符のフレーム長')),
      lyric: v.pipe(v.string(), v.description('音符の歌詞')),
    }),
    v.description('音符ごとの情報。'),
  ),
  v.metadata({ ref: 'Note' }),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const ScoreSchema = v.pipe(
  v.pipe(
    v.object({ notes: v.pipe(v.array(NoteSchema), v.description('音符のリスト')) }),
    v.description('楽譜情報。'),
  ),
  v.metadata({ ref: 'Score' }),
)

export type Score = v.InferOutput<typeof ScoreSchema>

export const FramePhonemeSchema = v.pipe(
  v.pipe(
    v.object({
      phoneme: v.pipe(v.string(), v.description('音素')),
      frame_length: v.pipe(v.pipe(v.number(), v.integer()), v.description('音素のフレーム長')),
      note_id: v.optional(v.pipe(v.union([v.string(), v.null()]), v.description('音符のID'))),
    }),
    v.description('音素の情報。'),
  ),
  v.metadata({ ref: 'FramePhoneme' }),
)

export type FramePhoneme = v.InferOutput<typeof FramePhonemeSchema>

export const FrameAudioQuerySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FrameAudioQuery' }),
)

export type FrameAudioQuery = v.InferOutput<typeof FrameAudioQuerySchema>

export const BodySingFrameF0SingFrameF0PostSchema = v.pipe(
  v.object({ score: ScoreSchema, frame_audio_query: FrameAudioQuerySchema }),
  v.metadata({ ref: 'Body_sing_frame_f0_sing_frame_f0_post' }),
)

export type BodySingFrameF0SingFrameF0Post = v.InferOutput<
  typeof BodySingFrameF0SingFrameF0PostSchema
>

export const BodySingFrameVolumeSingFrameVolumePostSchema = v.pipe(
  v.object({ score: ScoreSchema, frame_audio_query: FrameAudioQuerySchema }),
  v.metadata({ ref: 'Body_sing_frame_volume_sing_frame_volume_post' }),
)

export type BodySingFrameVolumeSingFrameVolumePost = v.InferOutput<
  typeof BodySingFrameVolumeSingFrameVolumePostSchema
>

export const UpdateInfoSchema = v.pipe(
  v.pipe(
    v.object({
      version: v.pipe(v.string(), v.description('エンジンのバージョン名')),
      descriptions: v.pipe(v.array(v.string()), v.description('アップデートの詳細についての説明')),
      contributors: v.optional(v.pipe(v.array(v.string()), v.description('貢献者名'))),
    }),
    v.description('エンジンのアップデート情報。'),
  ),
  v.metadata({ ref: 'UpdateInfo' }),
)

export type UpdateInfo = v.InferOutput<typeof UpdateInfoSchema>

export const LicenseInfoSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('依存ライブラリ名')),
      version: v.optional(v.pipe(v.string(), v.description('依存ライブラリのバージョン'))),
      license: v.optional(v.pipe(v.string(), v.description('依存ライブラリのライセンス名'))),
      text: v.pipe(v.string(), v.description('依存ライブラリのライセンス本文')),
    }),
    v.description('依存ライブラリのライセンス情報。'),
  ),
  v.metadata({ ref: 'LicenseInfo' }),
)

export type LicenseInfo = v.InferOutput<typeof LicenseInfoSchema>

export const SupportedFeaturesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SupportedFeatures' }),
)

export type SupportedFeatures = v.InferOutput<typeof SupportedFeaturesSchema>

export const EngineManifestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EngineManifest' }),
)

export type EngineManifest = v.InferOutput<typeof EngineManifestSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    msg: v.string(),
    type: v.string(),
    input: v.optional(v.any()),
    ctx: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const MorphableTargetInfoSchema = v.pipe(
  v.pipe(
    v.object({
      is_morphable: v.pipe(
        v.boolean(),
        v.description('指定したキャラクターに対してモーフィングの可否'),
      ),
    }),
    v.description('モーフィング相手としての情報。'),
  ),
  v.metadata({ ref: 'MorphableTargetInfo' }),
)

export type MorphableTargetInfo = v.InferOutput<typeof MorphableTargetInfoSchema>

export const ParseKanaBadRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ParseKanaBadRequest' }),
)

export type ParseKanaBadRequest = v.InferOutput<typeof ParseKanaBadRequestSchema>

export const PresetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Preset' }),
)

export type Preset = v.InferOutput<typeof PresetSchema>

export const SupportedDevicesInfoSchema = v.pipe(
  v.pipe(
    v.object({
      cpu: v.pipe(v.boolean(), v.description('CPU に対応しているか')),
      cuda: v.pipe(v.boolean(), v.description('CUDA (NVIDIA GPU) に対応しているか')),
      dml: v.pipe(
        v.boolean(),
        v.description('DirectML (NVIDIA GPU/Radeon GPU 等) に対応しているか'),
      ),
    }),
    v.description('対応しているデバイスの情報。'),
  ),
  v.metadata({ ref: 'SupportedDevicesInfo' }),
)

export type SupportedDevicesInfo = v.InferOutput<typeof SupportedDevicesInfoSchema>

export const WordTypesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WordTypes' }),
)

export type WordTypes = v.InferOutput<typeof WordTypesSchema>

export const UserDictWordSchema = v.pipe(
  v.pipe(
    v.object({
      surface: v.pipe(v.string(), v.description('表層形')),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
        v.description('優先度'),
      ),
      context_id: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1348),
        v.description('文脈 ID'),
      ),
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
  ),
  v.metadata({ ref: 'UserDictWord' }),
)

export type UserDictWord = v.InferOutput<typeof UserDictWordSchema>

export const UserDictWordForCompatSchema = v.pipe(
  v.pipe(
    v.object({
      surface: v.pipe(v.string(), v.description('表層形')),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
        v.description('優先度'),
      ),
      context_id: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1348),
        v.description('文脈 ID'),
      ),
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
  ),
  v.metadata({ ref: 'UserDictWordForCompat' }),
)

export type UserDictWordForCompat = v.InferOutput<typeof UserDictWordForCompatSchema>
