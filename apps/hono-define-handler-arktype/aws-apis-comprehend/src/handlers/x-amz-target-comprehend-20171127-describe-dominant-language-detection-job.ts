import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobHandler =
  new Hono().post(
    '/#X-Amz-Target=Comprehend_20171127.DescribeDominantLanguageDetectionJob',
    postXAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
