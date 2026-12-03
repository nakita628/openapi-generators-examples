import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TagValueSchema,
  CreateControlMappingSourceSchema,
  ControlMappingSourceSchema,
} from '../components'

export const controlsHandler = new Hono()
  .post(
    '/controls',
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
          .meta({ description: ' The name of the control. ' }),
        description: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({ description: ' The description of the control. ' })
          .exactOptional(),
        testingInformation: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({ description: ' The steps to follow to determine if the control is satisfied. ' })
          .exactOptional(),
        actionPlanTitle: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(300)
          .meta({ description: ' The title of the action plan for remediating the control. ' })
          .exactOptional(),
        actionPlanInstructions: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({
            description: " The recommended actions to carry out if the control isn't fulfilled. ",
          })
          .exactOptional(),
        controlMappingSources: z
          .array(CreateControlMappingSourceSchema)
          .min(1)
          .meta({ description: ' The data mapping sources for the control. ' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tags that are associated with the control. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/controls/:controlId',
    sValidator(
      'param',
      z.object({
        controlId: z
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
    '/controls/:controlId',
    sValidator(
      'param',
      z.object({
        controlId: z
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
          .meta({ description: ' The name of the updated control. ' }),
        description: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({ description: ' The optional description of the control. ' })
          .exactOptional(),
        testingInformation: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({
            description: ' The steps that you should follow to determine if the control is met. ',
          })
          .exactOptional(),
        actionPlanTitle: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(300)
          .meta({ description: ' The title of the action plan for remediating the control. ' })
          .exactOptional(),
        actionPlanInstructions: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({
            description: " The recommended actions to carry out if the control isn't fulfilled. ",
          })
          .exactOptional(),
        controlMappingSources: z
          .array(ControlMappingSourceSchema)
          .min(1)
          .meta({ description: ' The data mapping sources for the control. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/controls/:controlId',
    sValidator(
      'param',
      z.object({
        controlId: z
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
