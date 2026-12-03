import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema } from '../components'

export const contactFlowModulesHandler = new Hono()
  .put(
    '/contact-flow-modules/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        Name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(127)
          .meta({ description: 'The name of the flow module.' }),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the flow module. ' })
          .exactOptional(),
        Content: z
          .string()
          .min(1)
          .max(256000)
          .meta({ description: 'The content of the flow module.' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId',
    sValidator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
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
  .delete(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId',
    sValidator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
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
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId/content',
    sValidator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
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
        Content: z
          .string()
          .min(1)
          .max(256000)
          .meta({ description: 'The content of the flow module.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId/metadata',
    sValidator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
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
        Name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(127)
          .meta({ description: 'The name of the flow module.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the flow module.' })
          .exactOptional(),
        State: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({ description: 'The state of flow module.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
