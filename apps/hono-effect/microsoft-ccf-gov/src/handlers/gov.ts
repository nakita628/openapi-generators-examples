import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IdentityTypeSchema, JavascriptAppCaseSchema, TransactionIdSchema } from '../components'

export const govHandler = new Hono()
  .get(
    '/gov/api',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/commit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
          view_history: Schema.optionalKey(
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
          view_history_since: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(18446744073709552000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/actions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/ballots/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId/ballots/:memberId:submit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId:withdraw',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals:create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/state-digests/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:ack',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:update',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
          transaction_id: TransactionIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt/cose',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
          transaction_id: TransactionIdSchema,
          identity_type: Schema.optionalKey(IdentityTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/recovery/encrypted-shares/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/recovery/members/:memberId:recover',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/constitution',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-app',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
          case: Schema.optionalKey(JavascriptAppCaseSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules/:moduleName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ moduleName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/join-policy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/jwk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes/:nodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/commit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/:transactionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transactionId: Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/tx',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
          transaction_id: TransactionIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
