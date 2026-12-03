import { Elysia } from 'elysia'
import {
  EnvironmentImageSchema,
  EnvironmentImagesSchema,
  EnvironmentLanguageSchema,
  EnvironmentLanguagesSchema,
  EnvironmentPlatformSchema,
  EnvironmentPlatformsSchema,
  ImageVersionsSchema,
  LanguageTypeSchema,
  ListCuratedEnvironmentImagesInputSchema,
  ListCuratedEnvironmentImagesOutputSchema,
  PlatformTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListcuratedenvironmentimagesModel } from './model'

export const xAmzTargetCodebuild20161006Listcuratedenvironmentimages = new Elysia()
  .model({
    EnvironmentImage: EnvironmentImageSchema,
    EnvironmentImages: EnvironmentImagesSchema,
    EnvironmentLanguage: EnvironmentLanguageSchema,
    EnvironmentLanguages: EnvironmentLanguagesSchema,
    EnvironmentPlatform: EnvironmentPlatformSchema,
    EnvironmentPlatforms: EnvironmentPlatformsSchema,
    ImageVersions: ImageVersionsSchema,
    LanguageType: LanguageTypeSchema,
    ListCuratedEnvironmentImagesInput: ListCuratedEnvironmentImagesInputSchema,
    ListCuratedEnvironmentImagesOutput: ListCuratedEnvironmentImagesOutputSchema,
    PlatformType: PlatformTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=CodeBuild_20161006.ListCuratedEnvironmentImages',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodebuild20161006ListcuratedenvironmentimagesModel.ListCuratedEnvironmentImagesHeaders,
      body: 'ListCuratedEnvironmentImagesInput',
      response: { 200: 'ListCuratedEnvironmentImagesOutput' },
      detail: {
        tags: [],
        description: 'Gets information about Docker images that are managed by CodeBuild.',
        operationId: 'ListCuratedEnvironmentImages',
      },
    },
  )
