import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TLSSecurityPolicySchema } from '../components'

export const actionUpdateDomainEndpointOptionsHandler = new Hono()
  .get(
    '/#Action=UpdateDomainEndpointOptions',
    sValidator(
      'query',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        DomainEndpointOptions: z
          .object({
            EnforceHTTPS: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Whether the domain is HTTPS only enabled.' }),
              )
              .exactOptional(),
            TLSSecurityPolicy: z
              .intersection(
                TLSSecurityPolicySchema,
                z.any().meta({ description: 'The minimum required TLS version' }),
              )
              .exactOptional(),
          })
          .meta({ description: "The domain's endpoint options." }),
        Action: z.literal('UpdateDomainEndpointOptions'),
        Version: z.literal('2013-01-01'),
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
    '/#Action=UpdateDomainEndpointOptions',
    sValidator(
      'query',
      z.object({
        Action: z.literal('UpdateDomainEndpointOptions'),
        Version: z.literal('2013-01-01'),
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
