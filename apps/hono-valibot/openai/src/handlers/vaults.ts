import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ListOrderParamSchema,
  VaultStatusParamSchema,
  CreateVaultParamsSchema,
  UpdateVaultParamsSchema,
  CreateVaultCredentialParamsSchema,
  RotateVaultCredentialParamsSchema,
} from '../components'

export const vaultsHandler = new Hono()
  .get(
    '/vaults',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', minimum: 1, maximum: 100 }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(100n),
            ),
          ),
          '20',
        ),
        order: v.optional(ListOrderParamSchema, 'desc'),
        after: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576))),
        metadata: v.optional(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) => Object.keys(input).length >= 0),
            v.check((input) => Object.keys(input).length <= 16),
            v.check(
              (input) =>
                Object.keys(input).every((key) => Array.from(key).length >= 1) &&
                Object.keys(input).every((key) => Array.from(key).length <= 64),
            ),
            v.check((input) =>
              Object.values(input).every(
                (value) =>
                  v.safeParse(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)), value)
                    .success,
              ),
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              VaultStatusParamSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(VaultStatusParamSchema),
                v.minLength(0),
                v.maxLength(16384),
              ),
            ]),
            v.description(
              'One or more lifecycle statuses to include when listing vaults or credentials.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/vaults', sValidator('json', CreateVaultParamsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/vaults/:vault_id',
    sValidator(
      'param',
      v.object({ vault_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vault_id',
    sValidator(
      'param',
      v.object({ vault_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)) }),
    ),
    sValidator('json', UpdateVaultParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vaults/:vault_id',
    sValidator(
      'param',
      v.object({ vault_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vault_id/credentials',
    sValidator(
      'param',
      v.object({ vault_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)) }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', minimum: 1, maximum: 100 }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(100n),
            ),
          ),
          '20',
        ),
        order: v.optional(ListOrderParamSchema, 'desc'),
        after: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576))),
        metadata: v.optional(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) => Object.keys(input).length >= 0),
            v.check((input) => Object.keys(input).length <= 16),
            v.check(
              (input) =>
                Object.keys(input).every((key) => Array.from(key).length >= 1) &&
                Object.keys(input).every((key) => Array.from(key).length <= 64),
            ),
            v.check((input) =>
              Object.values(input).every(
                (value) =>
                  v.safeParse(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)), value)
                    .success,
              ),
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              VaultStatusParamSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(VaultStatusParamSchema),
                v.minLength(0),
                v.maxLength(16384),
              ),
            ]),
            v.description(
              'One or more lifecycle statuses to include when listing vaults or credentials.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vault_id/credentials',
    sValidator(
      'param',
      v.object({ vault_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)) }),
    ),
    sValidator('json', CreateVaultCredentialParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vault_id/credentials/:credential_id',
    sValidator(
      'param',
      v.object({
        vault_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)),
        credential_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vault_id/credentials/:credential_id',
    sValidator(
      'param',
      v.object({
        vault_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)),
        credential_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)),
      }),
    ),
    sValidator('json', RotateVaultCredentialParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vaults/:vault_id/credentials/:credential_id',
    sValidator(
      'param',
      v.object({
        vault_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)),
        credential_id: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1048576)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
