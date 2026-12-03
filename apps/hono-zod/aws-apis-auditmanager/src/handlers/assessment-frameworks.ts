import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TagValueSchema,
  CreateAssessmentFrameworkControlSetSchema,
  UpdateAssessmentFrameworkControlSetSchema,
} from '../components'

export const assessmentFrameworksHandler = new Hono()
  .post(
    '/assessmentFrameworks',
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[^\\]*$/)
          .min(1)
          .max(300)
          .meta({ description: ' The name of the new custom framework. ' }),
        description: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(1000)
          .meta({ description: ' An optional description for the new custom framework. ' })
          .exactOptional(),
        complianceType: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(100)
          .meta({
            description:
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          })
          .exactOptional(),
        controlSets: z
          .array(CreateAssessmentFrameworkControlSetSchema)
          .min(1)
          .meta({ description: ' The control sets that are associated with the framework. ' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tags that are associated with the framework. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assessmentFrameworks/:frameworkId',
    sValidator(
      'param',
      z.object({
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assessmentFrameworks/:frameworkId',
    sValidator(
      'param',
      z.object({
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[^\\]*$/)
          .min(1)
          .max(300)
          .meta({ description: ' The name of the framework to be updated. ' }),
        description: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(1000)
          .meta({ description: ' The description of the updated framework. ' })
          .exactOptional(),
        complianceType: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(100)
          .meta({
            description:
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          })
          .exactOptional(),
        controlSets: z
          .array(UpdateAssessmentFrameworkControlSetSchema)
          .min(1)
          .meta({ description: ' The control sets that are associated with the framework. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assessmentFrameworks/:frameworkId',
    sValidator(
      'param',
      z.object({
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assessmentFrameworks/:frameworkId/shareRequests',
    sValidator(
      'param',
      z.object({
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        destinationAccount: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: ' The Amazon Web Services account of the recipient. ' }),
        destinationRegion: z
          .string()
          .regex(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)
          .meta({ description: ' The Amazon Web Services Region of the recipient. ' }),
        comment: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(500)
          .meta({ description: ' An optional comment from the sender about the share request. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
