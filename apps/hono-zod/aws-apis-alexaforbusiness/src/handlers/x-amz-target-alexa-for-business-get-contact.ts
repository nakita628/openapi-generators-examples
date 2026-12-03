import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetContactRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessGetContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetContact',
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
      'x-amz-target': z.literal('AlexaForBusiness.GetContact'),
    }),
  ),
  sValidator('json', GetContactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
