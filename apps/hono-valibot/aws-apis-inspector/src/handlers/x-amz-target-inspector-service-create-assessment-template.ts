import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateAssessmentTemplateRequestSchema } from '../components'

export const xAmzTargetInspectorServiceCreateAssessmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.CreateAssessmentTemplate',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('InspectorService.CreateAssessmentTemplate'),
    }),
  ),
  sValidator('json', CreateAssessmentTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
