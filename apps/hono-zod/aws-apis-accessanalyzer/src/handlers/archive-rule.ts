import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const archiveRuleHandler = new Hono().put(
  '/archive-rule',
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
      analyzerArn: z
        .string()
        .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .meta({ description: 'The Amazon resource name (ARN) of the analyzer.' }),
      ruleName: z
        .string()
        .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the rule to apply.' }),
      clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
