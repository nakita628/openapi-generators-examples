import { t } from 'elysia'

export const DescriptionExcludeParamsSchema = t.Array(
  t.UnionEnum(['Celebrities', 'Landmarks'], { default: undefined }),
)

export const DetectOrientationParamsSchema = t.Boolean({ default: true })

export const EndpointParamsSchema = t.String()

export const OcrLanguageParamsSchema = t.UnionEnum(
  [
    'unk',
    'zh-Hans',
    'zh-Hant',
    'cs',
    'da',
    'nl',
    'en',
    'fi',
    'fr',
    'de',
    'el',
    'hu',
    'it',
    'ja',
    'ko',
    'nb',
    'pl',
    'pt',
    'ru',
    'es',
    'sv',
    'tr',
    'ar',
    'ro',
    'sr-Cyrl',
    'sr-Latn',
    'sk',
  ],
  { default: 'unk' },
)

export const ServiceLanguageParamsSchema = t.UnionEnum(['en', 'es', 'ja', 'pt', 'zh'], {
  default: 'en',
})

export const VisualFeaturesParamsSchema = t.Array(
  t.UnionEnum(
    [
      'ImageType',
      'Faces',
      'Adult',
      'Categories',
      'Color',
      'Tags',
      'Description',
      'Objects',
      'Brands',
    ],
    { default: undefined },
  ),
)
