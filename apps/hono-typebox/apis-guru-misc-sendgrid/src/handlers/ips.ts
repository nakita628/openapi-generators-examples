import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    tbValidator(
      'query',
      Type.Object({
        ip: Type.Optional(Type.String()),
        exclude_whitelabels: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        subuser: Type.Optional(Type.String()),
        sort_by_direction: Type.Optional(Type.Union([Type.Literal('desc'), Type.Literal('asc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips',
    tbValidator(
      'json',
      Type.Object(
        {
          count: Type.Integer({ description: 'The amount of IPs to add to the account.' }),
          subusers: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Array of usernames to be assigned a send IP.',
            }),
          ),
          warmup: Type.Optional(
            Type.Boolean({
              description: 'Whether or not to warmup the IPs being added.',
              default: false,
            }),
          ),
        },
        {
          examples: [
            {
              count: 90323478,
              subusers: ['subuser1', 'subuser2'],
              user_can_send: true,
              warmup: true,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/assigned', (c) => { throw new Error('Not implemented') })
  .get('/ips/pools', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/pools',
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ maxLength: 64, description: 'The name of your new IP pool.' }) },
        { examples: [{ name: 'marketing' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/pools/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ips/pools/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ maxLength: 64, description: 'The new name for your IP pool.' }),
          ),
        },
        { examples: [{ name: 'new_pool_name' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/pools/:pool_name/ips',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ip: Type.Optional(
            Type.String({ description: 'The IP address that you want to add to the named pool.' }),
          ),
        },
        { examples: [{ ip: '0.0.0.0' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name/ips/:ip',
    tbValidator('param', Type.Object({ pool_name: Type.String(), ip: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/remaining', (c) => { throw new Error('Not implemented') })
  .get('/ips/warmup', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/warmup',
    tbValidator(
      'json',
      Type.Object(
        {
          ip: Type.Optional(
            Type.String({ description: 'The IP address that you want to begin warming up.' }),
          ),
        },
        { examples: [{ ip: '0.0.0.0' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/warmup/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/warmup/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:ip_address',
    tbValidator('param', Type.Object({ ip_address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
