import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(
      type({
        'type?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        subject: type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'include_invalid?': "'true' | 'false'",
        'limit?': 'number >= 1 & number <= 100',
        'offset?': 'number >= 0 | null',
        'query?': 'string',
      }),
    )
    .output(
      type({
        data: type(
          type({
            object: "'api_key'",
            id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
            type: type('string').narrow(
              (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
            ),
            subject: type('string').and(/^(user|org|mch)_\w{27}$/),
            name: 'string',
            'description?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
            claims: 'unknown | null',
            scopes: 'string[]',
            revoked: 'boolean',
            revocation_reason: 'string | null',
            expired: 'boolean',
            expiration: type('number | null').describe(
              'The timestamp for when the API key will expire, in milliseconds',
            ),
            created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
            last_used_at: type('number | null').describe(
              'The timestamp for when the API key was last used, in milliseconds',
            ),
            created_at: type('number').describe(
              'The timestamp for when the API key was created, in milliseconds',
            ),
            updated_at: type('number').describe(
              'The timestamp for when the API key was last updated, in milliseconds',
            ),
            '+': 'reject',
          }),
        ).array(),
        total_count: 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(
      type({
        'type?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
        name: type('string')
          .and(/^(\S(.*\S)?)?$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters')),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        subject: type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'claims?': 'unknown | null',
        'scopes?': 'string[]',
        'created_by?': type(type('string').and(/^user_\w{27}$/)).or('null'),
        'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
        '+': 'reject',
      }),
    )
    .output(
      type({
        object: "'api_key'",
        id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        subject: type('string').and(/^(user|org|mch)_\w{27}$/),
        name: 'string',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        claims: 'unknown | null',
        scopes: 'string[]',
        secret: 'string',
        revoked: 'boolean',
        revocation_reason: 'string | null',
        expired: 'boolean',
        expiration: type('number | null').describe(
          'The timestamp for when the API key will expire, in milliseconds',
        ),
        created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
        last_used_at: type('number | null').describe(
          'The timestamp for when the API key was last used, in milliseconds',
        ),
        created_at: type('number').describe(
          'The timestamp for when the API key was created, in milliseconds',
        ),
        updated_at: type('number').describe(
          'The timestamp for when the API key was last updated, in milliseconds',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyID: t.procedure
    .input(type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
    .output(
      type({
        object: "'api_key'",
        id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        subject: type('string').and(/^(user|org|mch)_\w{27}$/),
        name: 'string',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        claims: 'unknown | null',
        scopes: 'string[]',
        revoked: 'boolean',
        revocation_reason: 'string | null',
        expired: 'boolean',
        expiration: type('number | null').describe(
          'The timestamp for when the API key will expire, in milliseconds',
        ),
        created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
        last_used_at: type('number | null').describe(
          'The timestamp for when the API key was last used, in milliseconds',
        ),
        created_at: type('number').describe(
          'The timestamp for when the API key was created, in milliseconds',
        ),
        updated_at: type('number').describe(
          'The timestamp for when the API key was last updated, in milliseconds',
        ),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyID: t.procedure
    .input(type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
    .output(type({ id: 'string', object: "'api_key'", deleted: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeysApiKeyID: t.procedure
    .input(
      type({
        apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/),
        'claims?': 'unknown | null',
        'scopes?': 'string[]',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'subject?': type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
      }),
    )
    .output(
      type({
        object: "'api_key'",
        id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        subject: type('string').and(/^(user|org|mch)_\w{27}$/),
        name: 'string',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        claims: 'unknown | null',
        scopes: 'string[]',
        revoked: 'boolean',
        revocation_reason: 'string | null',
        expired: 'boolean',
        expiration: type('number | null').describe(
          'The timestamp for when the API key will expire, in milliseconds',
        ),
        created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
        last_used_at: type('number | null').describe(
          'The timestamp for when the API key was last used, in milliseconds',
        ),
        created_at: type('number').describe(
          'The timestamp for when the API key was created, in milliseconds',
        ),
        updated_at: type('number').describe(
          'The timestamp for when the API key was last updated, in milliseconds',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyIDSecret: t.procedure
    .input(type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
    .output(type({ secret: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeysApiKeyIDRevoke: t.procedure
    .input(
      type({
        apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/),
        'revocation_reason?': 'string | null',
      }),
    )
    .output(
      type({
        object: "'api_key'",
        id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        subject: type('string').and(/^(user|org|mch)_\w{27}$/),
        name: 'string',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        claims: 'unknown | null',
        scopes: 'string[]',
        revoked: 'boolean',
        revocation_reason: 'string | null',
        expired: 'boolean',
        expiration: type('number | null').describe(
          'The timestamp for when the API key will expire, in milliseconds',
        ),
        created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
        last_used_at: type('number | null').describe(
          'The timestamp for when the API key was last used, in milliseconds',
        ),
        created_at: type('number').describe(
          'The timestamp for when the API key was created, in milliseconds',
        ),
        updated_at: type('number').describe(
          'The timestamp for when the API key was last updated, in milliseconds',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeysVerify: t.procedure
    .input(type({ secret: 'string', '+': 'reject' }))
    .output(
      type({
        object: "'api_key'",
        id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        subject: type('string').and(/^(user|org|mch)_\w{27}$/),
        name: 'string',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        claims: 'unknown | null',
        scopes: 'string[]',
        revoked: 'boolean',
        revocation_reason: 'string | null',
        expired: 'boolean',
        expiration: type('number | null').describe(
          'The timestamp for when the API key will expire, in milliseconds',
        ),
        created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
        last_used_at: type('number | null').describe(
          'The timestamp for when the API key was last used, in milliseconds',
        ),
        created_at: type('number').describe(
          'The timestamp for when the API key was created, in milliseconds',
        ),
        updated_at: type('number').describe(
          'The timestamp for when the API key was last updated, in milliseconds',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
