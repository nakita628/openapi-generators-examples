import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const whitelabelHandler = new Hono()
  .post(
    '/whitelabel/dns/email',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
            { description: 'The ID of your SendGrid domain record.' },
          ),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address to send the DNS information to.' }),
          link_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          message: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('Please set these DNS records in our hosting solution.'),
            ),
          ).annotate({
            description: 'A custom text block to include in the email body sent with the records.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              domain_id: 46873408,
              email: 'my_colleague@example.com',
              link_id: 29719392,
              message: 'DNS Record for verification',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          exclude_subusers: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automatic_security: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
            }),
          ),
          custom_dkim_selector: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Add a custom DKIM selector. Accepts three letters or numbers.',
            }),
          ),
          custom_spf: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
            }),
          ),
          default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
            }),
          ),
          domain: Schema.String.annotate({ description: 'Domain being authenticated.' }),
          ips: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
            }),
          ),
          subdomain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subdomain to use for this authenticated domain.',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username associated with this domain.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              automatic_security: false,
              custom_spf: true,
              default: true,
              domain: 'example.com',
              ips: ['192.168.1.1', '192.168.1.2'],
              subdomain: 'news',
              username: 'john@example.com',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/default',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/subuser',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/subuser',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whitelabel/domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_spf: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Indicates whether to generate a custom SPF record for manual security.',
          }),
          default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Indicates whether this is the default authenticated domain.',
          }),
        }).annotate({ jsonSchemaExamples: [{ custom_spf: true, default: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:domain_id/subuser',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'Username to associate with the authenticated domain.',
          }),
        }).annotate({ jsonSchemaExamples: [{ username: 'jdoe' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:id/ips',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.String.annotate({
            description:
              'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
          }),
        }).annotate({ jsonSchemaExamples: [{ ip: '192.168.0.1' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/:id/ips/:ip',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          ip: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:id/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/ips',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/ips',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description:
              'The root, or sending, domain that will be used to send message from the IP address.',
          }),
          ip: Schema.String.annotate({
            description: 'The IP address for which you want to set up reverse DNS.',
          }),
          subdomain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/ips/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/ips/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/ips/:id/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.optionalKey(
            Schema.Literals([true, false]).annotate({
              description:
                'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
            }),
          ),
          domain: Schema.String.annotate({
            description:
              'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
          }),
          subdomain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ default: true, domain: 'example.com', subdomain: 'mail' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/default',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/subuser',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/links/subuser',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.optionalKey(
            Schema.Literals([true, false]).annotate({
              description:
                'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ default: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links/:id/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links/:link_id/subuser',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          link_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The username of the subuser account that you want to associate the branded link with.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ username: 'jane@example.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
