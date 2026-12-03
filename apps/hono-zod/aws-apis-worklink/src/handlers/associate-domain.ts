import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const associateDomainHandler = new Hono().post(
  '/associateDomain',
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
      FleetArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .min(1)
        .max(253)
        .meta({ description: 'The fully qualified domain name (FQDN).' }),
      DisplayName: z
        .string()
        .max(100)
        .meta({ description: 'The name to display.' })
        .exactOptional(),
      AcmCertificateArn: z
        .string()
        .regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/)
        .meta({
          description:
            'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
