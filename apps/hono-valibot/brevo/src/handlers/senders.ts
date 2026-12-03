import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sendersHandler = new Hono()
  .get(
    '/senders',
    sValidator('query', v.partial(v.object({ ip: v.string(), domain: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders',
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'From email to use for the sender. A verification email will be\nsent to this address.',
          ),
          v.metadata({ examples: ['support@example.com'] }),
        ),
        ips: v.optional(
          v.pipe(
            v.array(
              v.object({
                domain: v.pipe(
                  v.string(),
                  v.description('Domain of the IP'),
                  v.metadata({ examples: ['example.com'] }),
                ),
                ip: v.pipe(
                  v.string(),
                  v.description('Dedicated IP available in your account'),
                  v.metadata({ examples: ['203.0.113.100'] }),
                ),
                weight: v.optional(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(1n),
                      v.maxValue(100n),
                    ),
                    v.description(
                      "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                    ),
                    v.metadata({ examples: [50] }),
                  ),
                ),
              }),
            ),
            v.description(
              '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('From Name to use for the sender'),
          v.metadata({ examples: ['Support Team'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/senders/domains',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('Domain name to be added'),
          v.metadata({ examples: ['mycompany.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/domains/:domainName',
    sValidator('param', v.object({ domainName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/domains/:domainName',
    sValidator('param', v.object({ domainName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/domains/:domainName/authenticate',
    sValidator('param', v.object({ domainName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/ips', (c) => { throw new Error('Not implemented') })
  .put(
    '/senders/:senderId',
    sValidator(
      'param',
      v.object({
        senderId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('From Email to update the sender'),
            v.metadata({ examples: ['newsupport@mycompany.com'] }),
          ),
          ips: v.pipe(
            v.array(
              v.object({
                domain: v.pipe(
                  v.string(),
                  v.description('Domain of the IP'),
                  v.metadata({ examples: ['mycompany.com'] }),
                ),
                ip: v.pipe(
                  v.string(),
                  v.description('Dedicated IP available in your account'),
                  v.metadata({ examples: ['192.168.1.100'] }),
                ),
                weight: v.optional(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(1n),
                      v.maxValue(100n),
                    ),
                    v.description(
                      "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                    ),
                    v.metadata({ examples: [50] }),
                  ),
                ),
              }),
            ),
            v.description(
              '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('From Name to update the sender'),
            v.metadata({ examples: ['Support Team'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/:senderId',
    sValidator(
      'param',
      v.object({
        senderId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:senderId/ips',
    sValidator(
      'param',
      v.object({
        senderId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/:senderId/validate',
    sValidator(
      'param',
      v.object({
        senderId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        otp: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(100000), v.maxValue(999999)),
          v.description('6 digit OTP received on email'),
          v.metadata({ examples: [123456] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
