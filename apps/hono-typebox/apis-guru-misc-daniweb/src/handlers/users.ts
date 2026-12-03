import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('connections'),
              Type.Literal('matches'),
              Type.Literal('skipped'),
              Type.Literal('muted'),
            ],
            { default: 'connections' },
          ),
        ),
        order_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('id'),
              Type.Literal('last_activity'),
              Type.Literal('first_name'),
              Type.Literal('last_name'),
              Type.Literal('industry'),
            ],
            { default: 'id' },
          ),
        ),
        bubbled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invites',
    tbValidator(
      'form',
      Type.Object({
        csv: Type.Optional(Type.String()),
        'emails[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/metadata/filters',
    tbValidator(
      'form',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata_0_key: Type.Optional(Type.String()),
        'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_1_key: Type.Optional(Type.String()),
        'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_2_key: Type.Optional(Type.String()),
        'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/nearby',
    tbValidator(
      'query',
      Type.Object({
        latitude: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        longitude: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/searches',
    tbValidator(
      'form',
      Type.Object({
        active_within_x_days: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'audience_ids[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        bubbled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_connections: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_matches: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_muted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_skipped: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        geo_latitude: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        geo_longitude: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        geo_miles_away: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        group_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        location_city_query: Type.Optional(Type.String()),
        location_city_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        location_country_query: Type.Optional(Type.String()),
        location_country_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        location_region_query: Type.Optional(Type.String()),
        location_region_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata_0_key: Type.Optional(Type.String()),
        metadata_0_query: Type.Optional(Type.String()),
        metadata_0_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata_1_key: Type.Optional(Type.String()),
        metadata_1_query: Type.Optional(Type.String()),
        metadata_1_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata_2_key: Type.Optional(Type.String()),
        metadata_2_query: Type.Optional(Type.String()),
        metadata_2_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        position_organization_query: Type.Optional(Type.String()),
        position_organization_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        position_role_query: Type.Optional(Type.String()),
        position_role_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        position_summary_query: Type.Optional(Type.String()),
        position_summary_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        profile_first_name_query: Type.Optional(Type.String()),
        profile_first_name_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        profile_goals_query: Type.Optional(Type.String()),
        profile_goals_weight: Type.Optional(Type.String()),
        profile_headline_query: Type.Optional(Type.String()),
        profile_headline_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        profile_industry_query: Type.Optional(Type.String()),
        profile_industry_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        profile_last_name_query: Type.Optional(Type.String()),
        profile_last_name_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        profile_pitch_query: Type.Optional(Type.String()),
        profile_pitch_weight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID',
    tbValidator(
      'param',
      Type.Object({
        ID: Type.Array(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { maxItems: 100 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/groups',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/groups/messages',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:ID/messages',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        bubbled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        metadata_0_key: Type.Optional(Type.String()),
        metadata_0_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_1_key: Type.Optional(Type.String()),
        metadata_1_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_2_key: Type.Optional(Type.String()),
        metadata_2_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
        text_emoticons: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        text_raw: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/metadata',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:ID/metadata',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        metadata_0_key: Type.Optional(Type.String()),
        metadata_0_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_1_key: Type.Optional(Type.String()),
        metadata_1_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
        metadata_2_key: Type.Optional(Type.String()),
        metadata_2_privacy: Type.Optional(
          Type.Union([
            Type.Literal('Public'),
            Type.Literal('Private'),
            Type.Literal('Bubbled'),
            Type.Literal('User'),
          ]),
        ),
        'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/metadata/collections',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:ID/positions',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bubbled: Type.Optional(
          Codec(
            Type.String({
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
  .get(
    '/users/:ID/synergies',
    tbValidator(
      'param',
      Type.Object({
        ID: Type.Array(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { maxItems: 100 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:ID/synergies',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        relationship_muted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        relationship_skipped: Type.Optional(
          Codec(
            Type.String({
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
  .get('/users/~', (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/~',
    tbValidator(
      'form',
      Type.Object({
        company: Type.Optional(Type.String()),
        company_size: Type.Optional(
          Type.Union([
            Type.Literal('Self-employed'),
            Type.Literal('2 - 9 Employees'),
            Type.Literal('10 - 49 Employees'),
            Type.Literal('50 - 99 Employees'),
            Type.Literal('100 - 499 Employees'),
            Type.Literal('500 - 999 Employees'),
            Type.Literal('1000 - 4999 Employees'),
            Type.Literal('5000+ Employees'),
            Type.Literal("Don't Know"),
          ]),
        ),
        first_name: Type.Optional(Type.String()),
        'goals[]': Type.Optional(
          Type.Union([
            Type.Literal('Find business partnerships'),
            Type.Literal('Find prospective clients'),
            Type.Literal('Hire employees'),
            Type.Literal('Find a job'),
            Type.Literal('Find a co-founder'),
            Type.Literal('Receive mentorship from others'),
            Type.Literal('Mentor others'),
          ]),
        ),
        headline: Type.Optional(Type.String()),
        industry: Type.Optional(
          Type.Union([
            Type.Literal('Accounting'),
            Type.Literal('Airlines/Aviation'),
            Type.Literal('Alternative Dispute Resolution'),
            Type.Literal('Alternative Medicine'),
            Type.Literal('Animation'),
            Type.Literal('Apparel & Fashion'),
            Type.Literal('Architecture & Planning'),
            Type.Literal('Arts and Crafts'),
            Type.Literal('Automotive'),
            Type.Literal('Aviation & Aerospace'),
            Type.Literal('Banking'),
            Type.Literal('Biotechnology'),
            Type.Literal('Broadcast Media'),
            Type.Literal('Building Materials'),
            Type.Literal('Business Supplies and Equipment'),
            Type.Literal('Capital Markets'),
            Type.Literal('Chemicals'),
            Type.Literal('Civic & Social Organization'),
            Type.Literal('Civil Engineering'),
            Type.Literal('Commercial Real Estate'),
            Type.Literal('Computer & Network Security'),
            Type.Literal('Computer Games'),
            Type.Literal('Computer Hardware'),
            Type.Literal('Computer Networking'),
            Type.Literal('Computer Software'),
            Type.Literal('Construction'),
            Type.Literal('Consumer Electronics'),
            Type.Literal('Consumer Goods'),
            Type.Literal('Consumer Services'),
            Type.Literal('Cosmetics'),
            Type.Literal('Dairy'),
            Type.Literal('Defense & Space'),
            Type.Literal('Design'),
            Type.Literal('E-Learning'),
            Type.Literal('Education Management'),
            Type.Literal('Electrical/Electronic Manufacturing'),
            Type.Literal('Entertainment'),
            Type.Literal('Environmental Services'),
            Type.Literal('Events Services'),
            Type.Literal('Executive Office'),
            Type.Literal('Facilities Services'),
            Type.Literal('Farming'),
            Type.Literal('Financial Services'),
            Type.Literal('Fine Art'),
            Type.Literal('Fishery'),
            Type.Literal('Food & Beverages'),
            Type.Literal('Food Production'),
            Type.Literal('Fund-Raising'),
            Type.Literal('Furniture'),
            Type.Literal('Gambling & Casinos'),
            Type.Literal('Glass, Ceramics & Concrete'),
            Type.Literal('Government Administration'),
            Type.Literal('Government Relations'),
            Type.Literal('Graphic Design'),
            Type.Literal('Health, Wellness and Fitness'),
            Type.Literal('Higher Education'),
            Type.Literal('Hospital & Health Care'),
            Type.Literal('Hospitality'),
            Type.Literal('Human Resources'),
            Type.Literal('Import and Export'),
            Type.Literal('Individual & Family Services'),
            Type.Literal('Industrial Automation'),
            Type.Literal('Information Services'),
            Type.Literal('Information Technology and Services'),
            Type.Literal('Insurance'),
            Type.Literal('International Affairs'),
            Type.Literal('International Trade and Development'),
            Type.Literal('Internet'),
            Type.Literal('Investment Banking'),
            Type.Literal('Investment Management'),
            Type.Literal('Judiciary'),
            Type.Literal('Law Enforcement'),
            Type.Literal('Law Practice'),
            Type.Literal('Legal Services'),
            Type.Literal('Legislative Office'),
            Type.Literal('Leisure, Travel & Tourism'),
            Type.Literal('Libraries'),
            Type.Literal('Logistics and Supply Chain'),
            Type.Literal('Luxury Goods & Jewelry'),
            Type.Literal('Machinery'),
            Type.Literal('Management Consulting'),
            Type.Literal('Maritime'),
            Type.Literal('Market Research'),
            Type.Literal('Marketing and Advertising'),
            Type.Literal('Mechanical or Industrial Engineering'),
            Type.Literal('Media Production'),
            Type.Literal('Medical Devices'),
            Type.Literal('Medical Practice'),
            Type.Literal('Mental Health Care'),
            Type.Literal('Military'),
            Type.Literal('Mining & Metals'),
            Type.Literal('Motion Pictures and Film'),
            Type.Literal('Museums and Institutions'),
            Type.Literal('Music'),
            Type.Literal('Nanotechnology'),
            Type.Literal('Newspapers'),
            Type.Literal('Non-Profit Organization Management'),
            Type.Literal('Oil & Energy'),
            Type.Literal('Online Media'),
            Type.Literal('Outsourcing/Offshoring'),
            Type.Literal('Package/Freight Delivery'),
            Type.Literal('Packaging and Containers'),
            Type.Literal('Paper & Forest Products'),
            Type.Literal('Performing Arts'),
            Type.Literal('Pharmaceuticals'),
            Type.Literal('Philanthropy'),
            Type.Literal('Photography'),
            Type.Literal('Plastics'),
            Type.Literal('Political Organization'),
            Type.Literal('Primary/Secondary Education'),
            Type.Literal('Printing'),
            Type.Literal('Professional Training & Coaching'),
            Type.Literal('Program Development'),
            Type.Literal('Public Policy'),
            Type.Literal('Public Relations and Communications'),
            Type.Literal('Public Safety'),
            Type.Literal('Publishing'),
            Type.Literal('Railroad Manufacture'),
            Type.Literal('Ranching'),
            Type.Literal('Real Estate'),
            Type.Literal('Recreational Facilities and Services'),
            Type.Literal('Religious Institutions'),
            Type.Literal('Renewables & Environment'),
            Type.Literal('Research'),
            Type.Literal('Restaurants'),
            Type.Literal('Retail'),
            Type.Literal('Security and Investigations'),
            Type.Literal('Semiconductors'),
            Type.Literal('Shipbuilding'),
            Type.Literal('Sporting Goods'),
            Type.Literal('Sports'),
            Type.Literal('Staffing and Recruiting'),
            Type.Literal('Supermarkets'),
            Type.Literal('Telecommunications'),
            Type.Literal('Textiles'),
            Type.Literal('Think Tanks'),
            Type.Literal('Tobacco'),
            Type.Literal('Translation and Localization'),
            Type.Literal('Transportation/Trucking/Railroad'),
            Type.Literal('Utilities'),
            Type.Literal('Venture Capital & Private Equity'),
            Type.Literal('Veterinary'),
            Type.Literal('Warehousing'),
            Type.Literal('Wholesale'),
            Type.Literal('Wine and Spirits'),
            Type.Literal('Wireless'),
            Type.Literal('Writing and Editing'),
          ]),
        ),
        introduction: Type.Optional(Type.String()),
        job_position: Type.Optional(
          Type.Union([
            Type.Literal('Executive Management (C-level)'),
            Type.Literal('VP-level Executive'),
            Type.Literal('Manager / Director / Supervisor'),
            Type.Literal('Systems Development'),
            Type.Literal('Software Development'),
            Type.Literal('Web Developer'),
            Type.Literal('IT Consultant'),
            Type.Literal('Technical Support'),
            Type.Literal('Sales'),
            Type.Literal('Other technology related'),
            Type.Literal('Other non-technology related'),
            Type.Literal('Student'),
            Type.Literal('Retired'),
          ]),
        ),
        last_name: Type.Optional(Type.String()),
        location_importance: Type.Optional(
          Type.Union([Type.Literal('Yes'), Type.Literal('Somewhat'), Type.Literal('No')]),
        ),
        'match_tags[]': Type.Optional(Type.Array(Type.String())),
        pitch: Type.Optional(Type.String()),
        'tags[]': Type.Optional(Type.Array(Type.String())),
        targeted_industry: Type.Optional(
          Type.Union([
            Type.Literal('Accounting'),
            Type.Literal('Airlines/Aviation'),
            Type.Literal('Alternative Dispute Resolution'),
            Type.Literal('Alternative Medicine'),
            Type.Literal('Animation'),
            Type.Literal('Apparel & Fashion'),
            Type.Literal('Architecture & Planning'),
            Type.Literal('Arts and Crafts'),
            Type.Literal('Automotive'),
            Type.Literal('Aviation & Aerospace'),
            Type.Literal('Banking'),
            Type.Literal('Biotechnology'),
            Type.Literal('Broadcast Media'),
            Type.Literal('Building Materials'),
            Type.Literal('Business Supplies and Equipment'),
            Type.Literal('Capital Markets'),
            Type.Literal('Chemicals'),
            Type.Literal('Civic & Social Organization'),
            Type.Literal('Civil Engineering'),
            Type.Literal('Commercial Real Estate'),
            Type.Literal('Computer & Network Security'),
            Type.Literal('Computer Games'),
            Type.Literal('Computer Hardware'),
            Type.Literal('Computer Networking'),
            Type.Literal('Computer Software'),
            Type.Literal('Construction'),
            Type.Literal('Consumer Electronics'),
            Type.Literal('Consumer Goods'),
            Type.Literal('Consumer Services'),
            Type.Literal('Cosmetics'),
            Type.Literal('Dairy'),
            Type.Literal('Defense & Space'),
            Type.Literal('Design'),
            Type.Literal('E-Learning'),
            Type.Literal('Education Management'),
            Type.Literal('Electrical/Electronic Manufacturing'),
            Type.Literal('Entertainment'),
            Type.Literal('Environmental Services'),
            Type.Literal('Events Services'),
            Type.Literal('Executive Office'),
            Type.Literal('Facilities Services'),
            Type.Literal('Farming'),
            Type.Literal('Financial Services'),
            Type.Literal('Fine Art'),
            Type.Literal('Fishery'),
            Type.Literal('Food & Beverages'),
            Type.Literal('Food Production'),
            Type.Literal('Fund-Raising'),
            Type.Literal('Furniture'),
            Type.Literal('Gambling & Casinos'),
            Type.Literal('Glass, Ceramics & Concrete'),
            Type.Literal('Government Administration'),
            Type.Literal('Government Relations'),
            Type.Literal('Graphic Design'),
            Type.Literal('Health, Wellness and Fitness'),
            Type.Literal('Higher Education'),
            Type.Literal('Hospital & Health Care'),
            Type.Literal('Hospitality'),
            Type.Literal('Human Resources'),
            Type.Literal('Import and Export'),
            Type.Literal('Individual & Family Services'),
            Type.Literal('Industrial Automation'),
            Type.Literal('Information Services'),
            Type.Literal('Information Technology and Services'),
            Type.Literal('Insurance'),
            Type.Literal('International Affairs'),
            Type.Literal('International Trade and Development'),
            Type.Literal('Internet'),
            Type.Literal('Investment Banking'),
            Type.Literal('Investment Management'),
            Type.Literal('Judiciary'),
            Type.Literal('Law Enforcement'),
            Type.Literal('Law Practice'),
            Type.Literal('Legal Services'),
            Type.Literal('Legislative Office'),
            Type.Literal('Leisure, Travel & Tourism'),
            Type.Literal('Libraries'),
            Type.Literal('Logistics and Supply Chain'),
            Type.Literal('Luxury Goods & Jewelry'),
            Type.Literal('Machinery'),
            Type.Literal('Management Consulting'),
            Type.Literal('Maritime'),
            Type.Literal('Market Research'),
            Type.Literal('Marketing and Advertising'),
            Type.Literal('Mechanical or Industrial Engineering'),
            Type.Literal('Media Production'),
            Type.Literal('Medical Devices'),
            Type.Literal('Medical Practice'),
            Type.Literal('Mental Health Care'),
            Type.Literal('Military'),
            Type.Literal('Mining & Metals'),
            Type.Literal('Motion Pictures and Film'),
            Type.Literal('Museums and Institutions'),
            Type.Literal('Music'),
            Type.Literal('Nanotechnology'),
            Type.Literal('Newspapers'),
            Type.Literal('Non-Profit Organization Management'),
            Type.Literal('Oil & Energy'),
            Type.Literal('Online Media'),
            Type.Literal('Outsourcing/Offshoring'),
            Type.Literal('Package/Freight Delivery'),
            Type.Literal('Packaging and Containers'),
            Type.Literal('Paper & Forest Products'),
            Type.Literal('Performing Arts'),
            Type.Literal('Pharmaceuticals'),
            Type.Literal('Philanthropy'),
            Type.Literal('Photography'),
            Type.Literal('Plastics'),
            Type.Literal('Political Organization'),
            Type.Literal('Primary/Secondary Education'),
            Type.Literal('Printing'),
            Type.Literal('Professional Training & Coaching'),
            Type.Literal('Program Development'),
            Type.Literal('Public Policy'),
            Type.Literal('Public Relations and Communications'),
            Type.Literal('Public Safety'),
            Type.Literal('Publishing'),
            Type.Literal('Railroad Manufacture'),
            Type.Literal('Ranching'),
            Type.Literal('Real Estate'),
            Type.Literal('Recreational Facilities and Services'),
            Type.Literal('Religious Institutions'),
            Type.Literal('Renewables & Environment'),
            Type.Literal('Research'),
            Type.Literal('Restaurants'),
            Type.Literal('Retail'),
            Type.Literal('Security and Investigations'),
            Type.Literal('Semiconductors'),
            Type.Literal('Shipbuilding'),
            Type.Literal('Sporting Goods'),
            Type.Literal('Sports'),
            Type.Literal('Staffing and Recruiting'),
            Type.Literal('Supermarkets'),
            Type.Literal('Telecommunications'),
            Type.Literal('Textiles'),
            Type.Literal('Think Tanks'),
            Type.Literal('Tobacco'),
            Type.Literal('Translation and Localization'),
            Type.Literal('Transportation/Trucking/Railroad'),
            Type.Literal('Utilities'),
            Type.Literal('Venture Capital & Private Equity'),
            Type.Literal('Veterinary'),
            Type.Literal('Warehousing'),
            Type.Literal('Wholesale'),
            Type.Literal('Wine and Spirits'),
            Type.Literal('Wireless'),
            Type.Literal('Writing and Editing'),
          ]),
        ),
        url: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
