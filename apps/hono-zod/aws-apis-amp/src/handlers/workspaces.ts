import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema } from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspaceId/alertmanager/definition',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
    '/workspaces/:workspaceId/alertmanager/definition',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The alert manager definition data.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/alertmanager/definition',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The alert manager definition data.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/alertmanager/definition',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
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
  .get(
    '/workspaces/:workspaceId/logging',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
    '/workspaces/:workspaceId/logging',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        logGroupArn: z
          .string()
          .regex(
            /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
          )
          .meta({
            description:
              'The ARN of the CW log group to which the vended log data will be published.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/logging',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        logGroupArn: z
          .string()
          .regex(
            /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
          )
          .meta({
            description:
              'The ARN of the CW log group to which the vended log data will be published.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/logging',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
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
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'A token used to access the next page in a paginated result set.' })
          .exactOptional(),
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
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The rule groups namespace data.' }),
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The list of tags assigned to the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces',
    sValidator(
      'query',
      z.object({
        alias: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'A user-assigned workspace alias.' })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'A token used to access the next page in a paginated result set.' })
          .exactOptional(),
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
    '/workspaces',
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
        alias: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'A user-assigned workspace alias.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The list of tags assigned to the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' }),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' }),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The rule groups namespace data.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' }),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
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
  .get(
    '/workspaces/:workspaceId',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
    '/workspaces/:workspaceId',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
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
    '/workspaces/:workspaceId/alias',
    sValidator(
      'param',
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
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
        alias: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'A user-assigned workspace alias.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
