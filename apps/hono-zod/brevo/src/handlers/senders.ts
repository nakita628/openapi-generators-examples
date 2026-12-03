import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sendersHandler = new Hono()
  .get(
    '/senders',
    sValidator(
      'query',
      z.object({ ip: z.string().exactOptional(), domain: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders',
    sValidator(
      'json',
      z.object({
        email: z
          .email()
          .meta({
            description:
              'From email to use for the sender. A verification email will be\nsent to this address.',
            examples: ['support@example.com'],
          }),
        ips: z
          .array(
            z.object({
              domain: z
                .string()
                .meta({ description: 'Domain of the IP', examples: ['example.com'] }),
              ip: z
                .string()
                .meta({
                  description: 'Dedicated IP available in your account',
                  examples: ['203.0.113.100'],
                }),
              weight: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(1n).max(100n))
                .meta({
                  description:
                    "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                  examples: [50],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'From Name to use for the sender', examples: ['Support Team'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/senders/domains',
    sValidator(
      'json',
      z.object({
        name: z
          .hostname()
          .meta({ description: 'Domain name to be added', examples: ['mycompany.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/domains/:domainName',
    sValidator('param', z.object({ domainName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/domains/:domainName',
    sValidator('param', z.object({ domainName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/domains/:domainName/authenticate',
    sValidator('param', z.object({ domainName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/ips', (c) => { throw new Error('Not implemented') })
  .put(
    '/senders/:senderId',
    sValidator('param', z.object({ senderId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        email: z
          .email()
          .meta({
            description: 'From Email to update the sender',
            examples: ['newsupport@mycompany.com'],
          })
          .exactOptional(),
        ips: z
          .array(
            z.object({
              domain: z
                .string()
                .meta({ description: 'Domain of the IP', examples: ['mycompany.com'] }),
              ip: z
                .string()
                .meta({
                  description: 'Dedicated IP available in your account',
                  examples: ['192.168.1.100'],
                }),
              weight: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(1n).max(100n))
                .meta({
                  description:
                    "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                  examples: [50],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'From Name to update the sender', examples: ['Support Team'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/:senderId',
    sValidator('param', z.object({ senderId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:senderId/ips',
    sValidator('param', z.object({ senderId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/:senderId/validate',
    sValidator('param', z.object({ senderId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        otp: z
          .int()
          .min(100000)
          .max(999999)
          .meta({ description: '6 digit OTP received on email', examples: [123456] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
