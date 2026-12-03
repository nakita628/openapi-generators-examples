import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MoraSchema = type({
  text: type('string').describe(
    '子音＋母音に対応する文字。\nVOICEVOX ENGINE と異なり、感嘆符・句読点などの記号もモーラに含まれる。\n記号モーラの場合、`text` には記号がそのまま、`vowel` には "pau" が設定される。',
  ),
  'consonant?': type('string').describe('子音の音素。'),
  'consonant_length?': type('number').describe(
    '子音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
  ),
  vowel: type('string').describe('母音の音素。'),
  vowel_length: type('number').describe(
    '母音の音長。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
  ),
  pitch: type('number').describe(
    '音高。\nAivisSpeech Engine の実装上算出できないため、ダミー値として常に 0.0 が返される。',
  ),
}).describe('モーラ（子音＋母音）ごとの情報。')

export type Mora = typeof MoraSchema.infer

export const AccentPhraseSchema = type({
  moras: type(MoraSchema).array().describe('モーラのリスト'),
  accent: type('number.integer').describe('アクセント箇所'),
  'pause_mora?': MoraSchema.describe(
    'アクセント句の末尾につく無音モーラ。null の場合は無音モーラを付けない。',
  ),
  'is_interrogative?': type('boolean').describe('疑問系かどうか'),
}).describe('アクセント句ごとの情報。')

export type AccentPhrase = typeof AccentPhraseSchema.infer

export const ModelArchitectureSchema = type("'Style-Bert-VITS2' | 'Style-Bert-VITS2 (JP-Extra)'")

export type ModelArchitecture = typeof ModelArchitectureSchema.infer

export const ModelFormatSchema = type("'Safetensors' | 'ONNX'")

export type ModelFormat = typeof ModelFormatSchema.infer

export const AivmManifestVoiceSampleSchema = type({
  audio: type('string').and(/^data:audio\/(wav|mp4);base64,[A-Za-z0-9+\/=]+$/),
  transcript: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('AIVM マニフェストのボイスサンプル情報')

export type AivmManifestVoiceSample = typeof AivmManifestVoiceSampleSchema.infer

export const AivmManifestSpeakerStyleSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'icon?': type(type('string').and(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/)).or('null'),
  local_id: 'number.integer >= 0 & number.integer <= 31',
  'voice_samples?': type(AivmManifestVoiceSampleSchema).array(),
}).describe('AIVM マニフェストの話者スタイル情報')

export type AivmManifestSpeakerStyle = typeof AivmManifestSpeakerStyleSchema.infer

export const AivmManifestSpeakerSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
  icon: type('string').and(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/),
  supported_languages: type(
    type('string').and(
      /^[a-z]{2,3}(?:-[A-Z]{4})?(?:-(?:[A-Z]{2}|\d{3}))?(?:-(?:[A-Za-z0-9]{5,8}|\d[A-Za-z0-9]{3}))*(?:-[A-Za-z](?:-[A-Za-z0-9]{2,8})+)*(?:-x(?:-[A-Za-z0-9]{1,8})+)?$/,
    ),
  ).array(),
  uuid: 'string.uuid',
  local_id: 'number.integer >= 0',
  styles: type(AivmManifestSpeakerStyleSchema).array(),
}).describe('AIVM マニフェストの話者情報')

export type AivmManifestSpeaker = typeof AivmManifestSpeakerSchema.infer

export const AivmManifestSchema = type({
  manifest_version: "'1.0'",
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
  ),
  'creators?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).array(),
  'license?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  model_architecture: ModelArchitectureSchema,
  model_format: ModelFormatSchema,
  'training_epochs?': 'number.integer >= 0 | null',
  'training_steps?': 'number.integer >= 0 | null',
  uuid: 'string.uuid',
  version: type('string').and(
    /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/,
  ),
  speakers: type(AivmManifestSpeakerSchema).array(),
}).describe('AIVM マニフェストのスキーマ')

export type AivmManifest = typeof AivmManifestSchema.infer

export const SpeakerStyleSchema = type({
  name: type('string').describe('スタイル名'),
  id: type('number.integer').describe('スタイル ID'),
  'type?': type("'talk' | 'singing_teacher' | 'frame_decode' | 'sing'").describe(
    'スタイルの種類。talk: 音声合成クエリの作成と音声合成が可能。singing_teacher: 歌唱音声合成用のクエリの作成が可能。frame_decode: 歌唱音声合成が可能。sing: 歌唱音声合成用のクエリの作成と歌唱音声合成が可能。',
  ),
}).describe('キャラクターのスタイル情報')

export type SpeakerStyle = typeof SpeakerStyleSchema.infer

export const SpeakerSupportedFeaturesSchema = type({
  'permitted_synthesis_morphing?': type("'ALL' | 'SELF_ONLY' | 'NOTHING'").describe(
    "モーフィング機能への対応。'ALL' は「全て許可」、'SELF_ONLY' は「同じキャラクター内でのみ許可」、'NOTHING' は「全て禁止」",
  ),
}).describe('キャラクターの対応機能の情報')

export type SpeakerSupportedFeatures = typeof SpeakerSupportedFeaturesSchema.infer

export const SpeakerSchema = type({
  name: type('string').describe('名前'),
  speaker_uuid: type('string').describe('キャラクターの UUID'),
  styles: type(SpeakerStyleSchema).array().describe('スタイルの一覧'),
  version: type('string').describe('キャラクターのバージョン'),
  'supported_features?': SpeakerSupportedFeaturesSchema.describe('キャラクターの対応機能'),
}).describe('キャラクター情報')

export type Speaker = typeof SpeakerSchema.infer

export const StyleInfoSchema = type({
  id: type('number.integer').describe('スタイル ID'),
  icon: type('string').describe('このスタイルのアイコンを base64 エンコードしたもの、あるいは URL'),
  'portrait?': type('string').describe(
    'AivisSpeech Engine では常に None を返す (「このスタイルの立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
  ),
  voice_samples: type('string[]').describe(
    'ボイスサンプルの音声データを base64 エンコードしたもの、あるいは URL',
  ),
  'voice_sample_transcripts?': type('string[]').describe(
    'ボイスサンプルの書き起こしテキスト (voice_samples の配列インデックスと対応し、存在しない場合は空文字列)',
  ),
}).describe('スタイルの追加情報')

export type StyleInfo = typeof StyleInfoSchema.infer

export const SpeakerInfoSchema = type({
  policy: type('string').describe('policy.md'),
  portrait: type('string').describe(
    'アイコンを base64 エンコードしたもの、あるいは URL (「立ち絵画像を base64 エンコードしたもの」ではない点で VOICEVOX ENGINE と異なる)',
  ),
  style_infos: type(StyleInfoSchema).array().describe('スタイルの追加情報'),
}).describe('キャラクターの追加情報')

export type SpeakerInfo = typeof SpeakerInfoSchema.infer

export const LibrarySpeakerSchema = type({
  speaker: SpeakerSchema,
  speaker_info: SpeakerInfoSchema,
}).describe('音声ライブラリに含まれるキャラクターの情報。')

export type LibrarySpeaker = typeof LibrarySpeakerSchema.infer

export const AivmInfoSchema = type({
  is_loaded: type('boolean').describe('この音声合成モデルがロードされているかどうか'),
  is_update_available: type('boolean').describe(
    'この音声合成モデルの新しいバージョンが AivisHub で公開されているかどうか',
  ),
  is_private_model: type('boolean').describe(
    'AivisHub で公開されておらず、ユーザーがローカルからインストールしたモデルの場合は True (ネットワークエラーなどで AivisHub から情報を取得できなかった場合も True を返す)',
  ),
  'is_default_model?': type('boolean').describe(
    'AivisHub がデフォルトインストール対象として指定した音声合成モデルかどうか',
  ),
  latest_version: type('string').describe(
    'この音声合成モデルの AivisHub で公開されている最新バージョン (AivisHub で公開されていない場合は AIVM マニフェスト記載のバージョン)',
  ),
  file_path: type('string').describe('AIVMX ファイルのインストール先パス'),
  file_size: type('number.integer').describe('AIVMX ファイルのインストールサイズ (バイト単位)'),
  manifest: AivmManifestSchema.describe('AIVM マニフェスト'),
  speakers: type(LibrarySpeakerSchema).array().describe('話者情報のリスト (VOICEVOX ENGINE 互換)'),
}).describe(
  'AIVM (Aivis Voice Model) 仕様に準拠した音声合成モデルのメタデータ情報。\n\nAIVM マニフェストには、音声合成モデルに関連する全てのメタデータが含まれる。\nspeakers フィールド内の話者情報は、VOICEVOX ENGINE との API 互換性のために、\nAIVM マニフェストを基に Speaker / SpeakerStyle / SpeakerInfo / StyleInfo モデルに変換したもの。',
)

export type AivmInfo = typeof AivmInfoSchema.infer

export const AudioQuerySchema = type({
  accent_phrases: type(AccentPhraseSchema).array().describe('アクセント句のリスト。'),
  speedScale: type('number').describe(
    '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
  ),
  intonationScale: type('number').describe(
    '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
  ),
  'tempoDynamicsScale?': type('number').describe(
    '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
  ),
  pitchScale: type('number').describe(
    '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
  ),
  volumeScale: type('number').describe(
    '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
  ),
  prePhonemeLength: type('number').describe('音声の前の無音時間 (秒)。'),
  postPhonemeLength: type('number').describe('音声の後の無音時間 (秒)。'),
  'pauseLength?': type('number | null').describe(
    '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
  ),
  'pauseLengthScale?': type('number').describe('句読点などの無音時間（倍率）。デフォルト値は 1 。'),
  outputSamplingRate: type('number.integer').describe('音声データの出力サンプリングレート。'),
  outputStereo: type('boolean').describe('音声データをステレオ出力するか否か。'),
  'kana?': type('string').describe(
    '読み上げるテキストを指定する。「読みの AquesTalk 風記法テキスト」ではない点で VOICEVOX ENGINE と仕様が異なる。\nVOICEVOX ENGINE では AquesTalk 風記法テキストが入る読み取り専用フィールドだが (音声合成時には無視される) 、AivisSpeech Engine では音声合成時に漢字や記号が含まれた通常の読み上げテキストも必要なため、苦肉の策で読み上げテキスト指定用のフィールドとして転用した。\nVOICEVOX ENGINE との互換性のため None や空文字列が指定された場合も動作するが、その場合はアクセント句から自動生成されたひらがな文字列が読み上げテキストになるため、不自然なイントネーションになってしまう。\n可能な限り kana に通常の読み上げテキストを指定した上で音声合成 API に渡すことを推奨する。',
  ),
}).describe('音声合成用のクエリ。')

export type AudioQuery = typeof AudioQuerySchema.infer

export const BodyInstallModelAivmModelsInstallPostSchema = type({
  'file?': type('File | null').describe('AIVMX ファイル (`.aivmx`)'),
  'url?': type('string | null').describe('AIVMX ファイルの URL'),
})

export type BodyInstallModelAivmModelsInstallPost =
  typeof BodyInstallModelAivmModelsInstallPostSchema.infer

export const CorsPolicyModeSchema = type("'all' | 'localapps'").describe('CORS の許可モード。')

export type CorsPolicyMode = typeof CorsPolicyModeSchema.infer

export const BodySettingPostSettingPostSchema = type({
  cors_policy_mode: CorsPolicyModeSchema,
  'allow_origin?': 'string',
})

export type BodySettingPostSettingPost = typeof BodySettingPostSettingPostSchema.infer

export const NoteSchema = type({
  'id?': type('string | null').describe('ID'),
  'key?': type('number.integer').describe('音階'),
  frame_length: type('number.integer').describe('音符のフレーム長'),
  lyric: type('string').describe('音符の歌詞'),
}).describe('音符ごとの情報。')

export type Note = typeof NoteSchema.infer

export const ScoreSchema = type({
  notes: type(NoteSchema).array().describe('音符のリスト'),
}).describe('楽譜情報。')

export type Score = typeof ScoreSchema.infer

export const FramePhonemeSchema = type({
  phoneme: type('string').describe('音素'),
  frame_length: type('number.integer').describe('音素のフレーム長'),
  'note_id?': type('string | null').describe('音符のID'),
}).describe('音素の情報。')

export type FramePhoneme = typeof FramePhonemeSchema.infer

export const FrameAudioQuerySchema = type({
  f0: type('number[]').describe('フレームごとの基本周波数'),
  volume: type('number[]').describe('フレームごとの音量'),
  phonemes: type(FramePhonemeSchema).array().describe('音素のリスト'),
  volumeScale: type('number').describe('全体の音量'),
  outputSamplingRate: type('number.integer').describe('音声データの出力サンプリングレート'),
  outputStereo: type('boolean').describe('音声データをステレオ出力するか否か'),
}).describe('フレームごとの音声合成用のクエリ。')

export type FrameAudioQuery = typeof FrameAudioQuerySchema.infer

export const BodySingFrameF0SingFrameF0PostSchema = type({
  score: ScoreSchema,
  frame_audio_query: FrameAudioQuerySchema,
})

export type BodySingFrameF0SingFrameF0Post = typeof BodySingFrameF0SingFrameF0PostSchema.infer

export const BodySingFrameVolumeSingFrameVolumePostSchema = type({
  score: ScoreSchema,
  frame_audio_query: FrameAudioQuerySchema,
})

export type BodySingFrameVolumeSingFrameVolumePost =
  typeof BodySingFrameVolumeSingFrameVolumePostSchema.infer

export const UpdateInfoSchema = type({
  version: type('string').describe('エンジンのバージョン名'),
  descriptions: type('string[]').describe('アップデートの詳細についての説明'),
  'contributors?': type('string[]').describe('貢献者名'),
}).describe('エンジンのアップデート情報。')

export type UpdateInfo = typeof UpdateInfoSchema.infer

export const LicenseInfoSchema = type({
  name: type('string').describe('依存ライブラリ名'),
  'version?': type('string').describe('依存ライブラリのバージョン'),
  'license?': type('string').describe('依存ライブラリのライセンス名'),
  text: type('string').describe('依存ライブラリのライセンス本文'),
}).describe('依存ライブラリのライセンス情報。')

export type LicenseInfo = typeof LicenseInfoSchema.infer

export const SupportedFeaturesSchema = type({
  adjust_mora_pitch: type('boolean').describe('モーラごとの音高の調整'),
  adjust_phoneme_length: type('boolean').describe('音素ごとの長さの調整'),
  adjust_speed_scale: type('boolean').describe('全体の話速の調整'),
  adjust_pitch_scale: type('boolean').describe('全体の音高の調整'),
  adjust_intonation_scale: type('boolean').describe('全体の抑揚の調整'),
  adjust_volume_scale: type('boolean').describe('全体の音量の調整'),
  'adjust_pause_length?': type('boolean').describe('句読点などの無音時間の調整'),
  interrogative_upspeak: type('boolean').describe('疑問文の自動調整'),
  synthesis_morphing: type('boolean').describe('2種類のスタイルでモーフィングした音声を合成'),
  'sing?': type('boolean').describe('歌唱音声合成'),
  'manage_library?': type('boolean').describe('音声ライブラリのインストール・アンインストール'),
  'return_resource_url?': type('boolean').describe('キャラクター情報のリソースを URL で返送'),
  'apply_katakana_english?': type('boolean').describe('未知の英単語をカタカナ読みに変換'),
}).describe('エンジンが持つ機能の一覧。')

export type SupportedFeatures = typeof SupportedFeaturesSchema.infer

export const EngineManifestSchema = type({
  manifest_version: type('string').describe('マニフェストのバージョン'),
  name: type('string').describe('エンジン名'),
  brand_name: type('string').describe('ブランド名'),
  uuid: type('string').describe('エンジンのUUID'),
  url: type('string').describe('エンジンのURL'),
  icon: type('string').describe('エンジンのアイコンをBASE64エンコードしたもの'),
  default_sampling_rate: type('number.integer').describe('デフォルトのサンプリング周波数'),
  frame_rate: type('number').describe('エンジンのフレームレート'),
  terms_of_service: type('string').describe('エンジンの利用規約'),
  update_infos: type(UpdateInfoSchema).array().describe('エンジンのアップデート情報'),
  dependency_licenses: type(LicenseInfoSchema).array().describe('依存関係のライセンス情報'),
  'supported_vvlib_manifest_version?': type('string').describe(
    'エンジンが対応するvvlibのバージョン',
  ),
  supported_features: SupportedFeaturesSchema.describe('エンジンが持つ機能'),
}).describe('エンジン自体に関する情報。')

export type EngineManifest = typeof EngineManifestSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
  'input?': 'unknown',
  'ctx?': type({}),
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const MorphableTargetInfoSchema = type({
  is_morphable: type('boolean').describe('指定したキャラクターに対してモーフィングの可否'),
}).describe('モーフィング相手としての情報。')

export type MorphableTargetInfo = typeof MorphableTargetInfoSchema.infer

export const ParseKanaBadRequestSchema = type({
  text: type('string').describe('エラーメッセージ'),
  error_name: type('string').describe(
    'エラー名\n\n|name|description|\n|---|---|\n| UNKNOWN_TEXT | 判別できない読み仮名があります: {text} |\n| ACCENT_TOP | 句頭にアクセントは置けません: {text} |\n| ACCENT_TWICE | 1つのアクセント句に二つ以上のアクセントは置けません: {text} |\n| ACCENT_NOTFOUND | アクセントを指定していないアクセント句があります: {text} |\n| EMPTY_PHRASE | {position}番目のアクセント句が空白です |\n| INTERROGATION_MARK_NOT_AT_END | アクセント句末以外に「？」は置けません: {text} |\n| INFINITE_LOOP | 処理時に無限ループになってしまいました...バグ報告をお願いします。 |',
  ),
  error_args: type({ '[string]': 'string' }).describe('エラーを起こした箇所'),
}).describe('読み仮名のパースに失敗した。')

export type ParseKanaBadRequest = typeof ParseKanaBadRequestSchema.infer

export const PresetSchema = type({
  id: type('number.integer').describe('プリセット ID 。'),
  name: type('string').describe('プリセット名。'),
  speaker_uuid: type('string').describe('キャラクターの UUID 。'),
  style_id: type('number.integer').describe('スタイル ID 。'),
  speedScale: type('number').describe(
    '全体の話速を 0.5 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n2.0 で 2 倍速、0.5 で 0.5 倍速になる。',
  ),
  intonationScale: type('number').describe(
    '選択した話者スタイルの感情表現の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n「全体の抑揚」ではない点で VOICEVOX ENGINE と仕様が異なる。\n数値が大きいほど、選択した話者スタイルに近い感情表現が込められた声になる。\n例えば話者スタイルが「上機嫌」なら、数値が大きいほどより嬉しそうな明るい話し方になる。\n一方で、話者やスタイルによっては、数値を上げすぎると発声がおかしくなったり、棒読みで不自然な声になる場合もある。\n正しく発声できる上限値は話者やスタイルごとに異なる。必要に応じて最適な値を見つけて調整すること。\n全スタイルの平均であるノーマルスタイルでは自動で適切な感情表現が選択されるため、この値を指定しても無視される。',
  ),
  'tempoDynamicsScale?': type('number').describe(
    '話す速さ（テンポ）の緩急の強弱を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\nAivisSpeech Engine 固有のフィールドで、VOICEVOX ENGINE には存在しない。\n数値が大きいほどより早口で生っぽい抑揚がついた声になる。\nVOICEVOX ENGINE との互換性のため、未指定時はデフォルト値が適用される。',
  ),
  pitchScale: type('number').describe(
    '全体の音高を -0.15 ~ 0.15 の範囲で指定する (デフォルト: 0.0) 。\n数値が大きいほど高い声になる。\nVOICEVOX ENGINE と異なり、この値を 0.0 から変更すると音質が劣化するため注意が必要。',
  ),
  volumeScale: type('number').describe(
    '全体の音量を 0.0 ~ 2.0 の範囲で指定する (デフォルト: 1.0) 。\n数値が大きいほど大きな声になる。',
  ),
  prePhonemeLength: type('number').describe('音声の前の無音時間 (秒)。'),
  postPhonemeLength: type('number').describe('音声の後の無音時間 (秒)。'),
  'pauseLength?': type('number').describe(
    '句読点などの無音時間。null のときは無視される。デフォルト値は null 。',
  ),
  'pauseLengthScale?': type('number').describe('句読点などの無音時間（倍率）。デフォルト値は 1 。'),
}).describe('プリセット情報。')

export type Preset = typeof PresetSchema.infer

export const SupportedDevicesInfoSchema = type({
  cpu: type('boolean').describe('CPU に対応しているか'),
  cuda: type('boolean').describe('CUDA (NVIDIA GPU) に対応しているか'),
  dml: type('boolean').describe('DirectML (NVIDIA GPU/Radeon GPU 等) に対応しているか'),
}).describe('対応しているデバイスの情報。')

export type SupportedDevicesInfo = typeof SupportedDevicesInfoSchema.infer

export const WordTypesSchema = type(
  "'PROPER_NOUN' | 'LOCATION_NAME' | 'ORGANIZATION_NAME' | 'PERSON_NAME' | 'PERSON_FAMILY_NAME' | 'PERSON_GIVEN_NAME' | 'COMMON_NOUN' | 'VERB' | 'ADJECTIVE' | 'SUFFIX'",
).describe('品詞を表す列挙型。')

export type WordTypes = typeof WordTypesSchema.infer

export const UserDictWordSchema = type({
  surface: type('string').describe('表層形'),
  priority: type('number.integer >= 0 & number.integer <= 10').describe('優先度'),
  'context_id?': type('number.integer').describe('文脈 ID'),
  part_of_speech: type('string').describe('品詞'),
  part_of_speech_detail_1: type('string').describe('品詞細分類1'),
  part_of_speech_detail_2: type('string').describe('品詞細分類2'),
  part_of_speech_detail_3: type('string').describe('品詞細分類3'),
  'word_type?': WordTypesSchema.describe('品詞種別'),
  inflectional_type: type('string').describe('活用型'),
  inflectional_form: type('string').describe('活用形'),
  stem: type('string[]').describe('原形'),
  yomi: type('string[]').describe('読み'),
  pronunciation: type('string[]').describe('発音'),
  accent_type: type('number.integer[]').describe('アクセント型'),
  'mora_count?': type('number.integer[]').describe('モーラ数'),
  accent_associative_rule: type('string').describe('アクセント結合規則'),
}).describe(
  'ユーザー辞書のビルドに必要な単語情報。\n\n単語登録・変更リクエストで受け取った単語情報のバリデーションと JSON への保存に用いる。',
)

export type UserDictWord = typeof UserDictWordSchema.infer

export const UserDictWordForCompatSchema = type({
  surface: type('string').describe('表層形'),
  priority: type('number.integer >= 0 & number.integer <= 10').describe('優先度'),
  'context_id?': type('number.integer').describe('文脈 ID'),
  part_of_speech: type('string').describe('品詞'),
  part_of_speech_detail_1: type('string').describe('品詞細分類1'),
  part_of_speech_detail_2: type('string').describe('品詞細分類2'),
  part_of_speech_detail_3: type('string').describe('品詞細分類3'),
  inflectional_type: type('string').describe('活用型'),
  inflectional_form: type('string').describe('活用形'),
  stem: type('string').describe('原形'),
  yomi: type('string').describe('読み'),
  pronunciation: type('string').describe('発音'),
  accent_type: type('number.integer').describe('アクセント型'),
  'mora_count?': type('number.integer').describe('モーラ数'),
  accent_associative_rule: type('string').describe('アクセント結合規則'),
}).describe(
  'UserDictWord とほとんど同じだが、ユーザー辞書関連 API の後方互換性を保つための互換レイヤー。\n\nstem, yomi, pronunciation, accent_type, mora_count はリストではなく文字列/数値で表す。\n既に UserDictWord にバリデーションが実装されていることから、重複するバリデーション定義は削られている。',
)

export type UserDictWordForCompat = typeof UserDictWordForCompatSchema.infer

export const postAudioQueryHandler = defineHandler({
  query: {
    '~standard': type({
      text: 'string',
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'enable_katakana_english?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': AudioQuerySchema['~standard'] },
})

export const postAudioQueryFromPresetHandler = defineHandler({
  query: {
    '~standard': type({
      text: 'string',
      preset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'enable_katakana_english?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': AudioQuerySchema['~standard'] },
})

export const postAccentPhrasesHandler = defineHandler({
  query: {
    '~standard': type({
      text: 'string',
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_kana?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enable_katakana_english?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': type(AccentPhraseSchema).array()['~standard'] },
})

export const postMoraDataHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': type(AccentPhraseSchema).array()['~standard'] },
  response: { '~standard': type(AccentPhraseSchema).array()['~standard'] },
})

export const postMoraLengthHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': type(AccentPhraseSchema).array()['~standard'] },
  response: { '~standard': type(AccentPhraseSchema).array()['~standard'] },
})

export const postMoraPitchHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': type(AccentPhraseSchema).array()['~standard'] },
  response: { '~standard': type(AccentPhraseSchema).array()['~standard'] },
})

export const postSynthesisHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'enable_interrogative_upspeak?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': AudioQuerySchema['~standard'] },
})

export const postCancellableSynthesisHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'enable_interrogative_upspeak?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': AudioQuerySchema['~standard'] },
})

export const postMultiSynthesisHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'enable_interrogative_upspeak?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': type(AudioQuerySchema).array()['~standard'] },
})

export const postSingFrameAudioQueryHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': ScoreSchema['~standard'] },
  response: { '~standard': FrameAudioQuerySchema['~standard'] },
})

export const postSingFrameF0Handler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': BodySingFrameF0SingFrameF0PostSchema['~standard'] },
  response: { '~standard': type('number[]')['~standard'] },
})

export const postSingFrameVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': BodySingFrameVolumeSingFrameVolumePostSchema['~standard'] },
  response: { '~standard': type('number[]')['~standard'] },
})

export const postFrameSynthesisHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': FrameAudioQuerySchema['~standard'] },
})

export const postConnectWavesHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
})

export const postValidateKanaHandler = defineHandler({
  query: {
    '~standard': type({ text: type('string').describe('判定する対象の文字列') })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postInitializeSpeakerHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'skip_reinit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('既にロード済みの音声合成モデルの再ロードをスキップするかどうか'),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
})

export const getIsInitializedSpeakerHandler = defineHandler({
  query: {
    '~standard': type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getSupportedDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': SupportedDevicesInfoSchema['~standard'] },
})

export const postMorphableTargetsHandler = defineHandler({
  query: {
    '~standard': type({
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': type('number.integer[]')['~standard'] },
  response: {
    '~standard': type(type({ '[string]': MorphableTargetInfoSchema })).array()['~standard'],
  },
})

export const postSynthesisMorphingHandler = defineHandler({
  query: {
    '~standard': type({
      base_speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      target_speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      morph_rate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1'),
      'enable_interrogative_upspeak?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  json: { '~standard': AudioQuerySchema['~standard'] },
})

export const getSpeakersHandler = defineHandler({
  query: {
    '~standard': type({
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': type(SpeakerSchema).array()['~standard'] },
})

export const getSpeakerInfoHandler = defineHandler({
  query: {
    '~standard': type({
      speaker_uuid: 'string',
      'resource_format?': "'base64' | 'url'",
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': SpeakerInfoSchema['~standard'] },
})

export const getSingersHandler = defineHandler({
  query: {
    '~standard': type({
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': type(SpeakerSchema).array()['~standard'] },
})

export const getSingerInfoHandler = defineHandler({
  query: {
    '~standard': type({
      speaker_uuid: 'string',
      'resource_format?': "'base64' | 'url'",
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    })['~standard'],
  },
  response: { '~standard': SpeakerInfoSchema['~standard'] },
})

export const getAivmModelsHandler = defineHandler({
  response: { '~standard': type({ '[string]': AivmInfoSchema })['~standard'] },
})

export const postAivmModelsInstallHandler = defineHandler({
  form: {
    '~standard': type({
      'file?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('File'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('AIVMX ファイル (`.aivmx`)'),
      'url?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('AIVMX ファイルの URL'),
    })['~standard'],
  },
})

export const getAivmModelsAivmModelUuidHandler = defineHandler({
  param: {
    '~standard': type({
      aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
    })['~standard'],
  },
  response: { '~standard': AivmInfoSchema['~standard'] },
})

export const postAivmModelsAivmModelUuidLoadHandler = defineHandler({
  param: {
    '~standard': type({
      aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
    })['~standard'],
  },
})

export const postAivmModelsAivmModelUuidUnloadHandler = defineHandler({
  param: {
    '~standard': type({
      aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
    })['~standard'],
  },
})

export const postAivmModelsAivmModelUuidUpdateHandler = defineHandler({
  param: {
    '~standard': type({
      aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
    })['~standard'],
  },
})

export const deleteAivmModelsAivmModelUuidUninstallHandler = defineHandler({
  param: {
    '~standard': type({
      aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
    })['~standard'],
  },
})

export const getPresetsHandler = defineHandler({
  response: { '~standard': type(PresetSchema).array()['~standard'] },
})

export const postAddPresetHandler = defineHandler({
  json: {
    '~standard': PresetSchema.describe(
      '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
    )['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postUpdatePresetHandler = defineHandler({
  json: {
    '~standard': PresetSchema.describe(
      '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
    )['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postDeletePresetHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('削除するプリセットのプリセットID'),
    })['~standard'],
  },
})

export const getUserDictHandler = defineHandler({
  query: {
    '~standard': type({
      'enable_compound_accent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ '[string]': type(UserDictWordSchema).or(UserDictWordForCompatSchema) })[
      '~standard'
    ],
  },
})

export const postUserDictWordHandler = defineHandler({
  query: {
    '~standard': type({
      surface: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('単語の表層形'),
      pronunciation: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('単語の発音（カタカナ）'),
      accent_type: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        )
        .describe(
          '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
        ),
      'word_type?': WordTypesSchema.describe(
        '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
      ),
      'priority?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10')
        .describe(
          '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
        ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putUserDictWordWordUuidHandler = defineHandler({
  param: {
    '~standard': type({ word_uuid: type('string').describe('更新する単語の UUID') })['~standard'],
  },
  query: {
    '~standard': type({
      surface: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('単語の表層形'),
      pronunciation: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('単語の発音（カタカナ）'),
      accent_type: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        )
        .describe(
          '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
        ),
      'word_type?': WordTypesSchema.describe(
        '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
      ),
      'priority?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10')
        .describe(
          '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
        ),
    })['~standard'],
  },
})

export const deleteUserDictWordWordUuidHandler = defineHandler({
  param: {
    '~standard': type({ word_uuid: type('string').describe('削除する単語の UUID') })['~standard'],
  },
})

export const postImportUserDictHandler = defineHandler({
  query: {
    '~standard': type({
      override: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('重複したエントリがあった場合、上書きするかどうか'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      '[string]': type(UserDictWordSchema).or(UserDictWordForCompatSchema),
    }).describe('インポートするユーザー辞書のデータ')['~standard'],
  },
})

export const getSettingHandler = defineHandler({})

export const postSettingHandler = defineHandler({
  form: { '~standard': BodySettingPostSettingPostSchema['~standard'] },
})

export const getVersionHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getCoreVersionsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getEngineManifestHandler = defineHandler({
  response: { '~standard': EngineManifestSchema['~standard'] },
})

export const getHandler = defineHandler({})
