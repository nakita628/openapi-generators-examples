import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const sendersHandler = new Hono()
  .get(
    '/senders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description:
              'From email to use for the sender. A verification email will be\nsent to this address.',
            jsonSchemaExamples: ['support@example.com'],
          }),
          ips: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                domain: Schema.String.annotate({
                  description: 'Domain of the IP',
                  jsonSchemaExamples: ['example.com'],
                }),
                ip: Schema.String.annotate({
                  description: 'Dedicated IP available in your account',
                  jsonSchemaExamples: ['203.0.113.100'],
                }),
                weight: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(100n),
                    )
                    .annotate({
                      description:
                        "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                      jsonSchemaExamples: [50],
                    }),
                ),
              }),
            ).annotate({
              description:
                '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
            }),
          ),
          name: Schema.String.annotate({
            description: 'From Name to use for the sender',
            jsonSchemaExamples: ['Support Team'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/senders/domains',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).annotate({
            description: 'Domain name to be added',
            jsonSchemaExamples: ['mycompany.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/domains/:domainName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/domains/:domainName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/domains/:domainName/authenticate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/ips', (c) => { throw new Error('Not implemented') })
  .put(
    '/senders/:senderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senderId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'From Email to update the sender',
              jsonSchemaExamples: ['newsupport@mycompany.com'],
            }),
          ),
          ips: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                domain: Schema.String.annotate({
                  description: 'Domain of the IP',
                  jsonSchemaExamples: ['mycompany.com'],
                }),
                ip: Schema.String.annotate({
                  description: 'Dedicated IP available in your account',
                  jsonSchemaExamples: ['192.168.1.100'],
                }),
                weight: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(100n),
                    )
                    .annotate({
                      description:
                        "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                      jsonSchemaExamples: [50],
                    }),
                ),
              }),
            ).annotate({
              description:
                '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'From Name to update the sender',
              jsonSchemaExamples: ['Support Team'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senderId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:senderId/ips',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senderId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/:senderId/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senderId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          otp: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(100000),
            Schema.isLessThanOrEqualTo(999999),
          ).annotate({
            description: '6 digit OTP received on email',
            jsonSchemaExamples: [123456],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
