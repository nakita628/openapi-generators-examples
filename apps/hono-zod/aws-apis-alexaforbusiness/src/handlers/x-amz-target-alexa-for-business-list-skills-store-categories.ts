import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListSkillsStoreCategoriesRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessListSkillsStoreCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.ListSkillsStoreCategories'),
    }),
  ),
  sValidator('json', ListSkillsStoreCategoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
