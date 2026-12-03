import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListCuratedEnvironmentImages',
  postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
