import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sendersHandler = new Hono()
  .get(
    '/senders',
    tbValidator(
      'query',
      Type.Object({ ip: Type.Optional(Type.String()), domain: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          format: 'email',
          description:
            'From email to use for the sender. A verification email will be\nsent to this address.',
          examples: ['support@example.com'],
        }),
        ips: Type.Optional(
          Type.Array(
            Type.Object({
              domain: Type.String({ description: 'Domain of the IP', examples: ['example.com'] }),
              ip: Type.String({
                description: 'Dedicated IP available in your account',
                examples: ['203.0.113.100'],
              }),
              weight: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 100,
                  description:
                    "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                  examples: [50],
                }),
              ),
            }),
            {
              description:
                '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
            },
          ),
        ),
        name: Type.String({
          description: 'From Name to use for the sender',
          examples: ['Support Team'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/senders/domains',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Domain name to be added', examples: ['mycompany.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/domains/:domainName',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/domains/:domainName',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/domains/:domainName/authenticate',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/ips', (c) => { throw new Error('Not implemented') })
  .put(
    '/senders/:senderId',
    tbValidator(
      'param',
      Type.Object({
        senderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'From Email to update the sender',
            examples: ['newsupport@mycompany.com'],
          }),
        ),
        ips: Type.Optional(
          Type.Array(
            Type.Object({
              domain: Type.String({ description: 'Domain of the IP', examples: ['mycompany.com'] }),
              ip: Type.String({
                description: 'Dedicated IP available in your account',
                examples: ['192.168.1.100'],
              }),
              weight: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 100,
                  description:
                    "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                  examples: [50],
                }),
              ),
            }),
            {
              description:
                '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
            },
          ),
        ),
        name: Type.Optional(
          Type.String({
            description: 'From Name to update the sender',
            examples: ['Support Team'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/:senderId',
    tbValidator(
      'param',
      Type.Object({
        senderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:senderId/ips',
    tbValidator(
      'param',
      Type.Object({
        senderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/:senderId/validate',
    tbValidator(
      'param',
      Type.Object({
        senderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        otp: Type.Integer({
          minimum: 100000,
          maximum: 999999,
          description: '6 digit OTP received on email',
          examples: [123456],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
