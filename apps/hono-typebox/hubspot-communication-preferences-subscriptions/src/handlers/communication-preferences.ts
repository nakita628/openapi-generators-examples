import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchInputPublicStatusRequestSchema,
  BatchInputStringSchema,
  PartialPublicStatusRequestSchema,
} from '../components'

export const communicationPreferencesHandler = new Hono()
  .get(
    '/communication-preferences/2026-09/definitions',
    tbValidator(
      'query',
      Type.Object({
        businessUnitId: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        includeTranslations: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/read',
    tbValidator(
      'query',
      Type.Object({
        channel: Type.Literal('EMAIL', { examples: [null] }),
        businessUnitId: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    tbValidator(
      'query',
      Type.Object({
        channel: Type.Literal('EMAIL', { examples: [null] }),
        businessUnitId: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        verbose: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    tbValidator(
      'query',
      Type.Object({
        channel: Type.Literal('EMAIL', { examples: [null] }),
        businessUnitId: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/write',
    tbValidator('json', BatchInputPublicStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    tbValidator('param', Type.Object({ subscriberIdString: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        channel: Type.Literal('EMAIL', { examples: [null] }),
        businessUnitId: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    tbValidator('param', Type.Object({ subscriberIdString: Type.String({ examples: [null] }) })),
    tbValidator('json', PartialPublicStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    tbValidator('param', Type.Object({ subscriberIdString: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        channel: Type.Literal('EMAIL', { examples: [null] }),
        businessUnitId: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        verbose: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    tbValidator('param', Type.Object({ subscriberIdString: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        channel: Type.Literal('EMAIL', { examples: [null] }),
        businessUnitId: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        verbose: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
