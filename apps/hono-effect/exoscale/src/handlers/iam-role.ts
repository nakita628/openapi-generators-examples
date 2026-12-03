import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { LabelsSchema, IamPolicySchema, IamAssumeRolePolicySchema } from '../components'

export const iamRoleHandler = new Hono()
  .post(
    '/iam-role/:id/assume',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ttl: Schema.Union([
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
              Schema.isGreaterThanBigInt(0n),
            )
            .annotate({
              description:
                'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iam-role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'IAM Role description' }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['bypass-governance-retention', 'reset-iam-organization-policy']),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'IAM Role permissions' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'IAM Role labels' })),
          'max-session-ttl': Schema.optionalKey(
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
                Schema.isGreaterThanBigInt(0n),
              )
              .annotate({
                description: 'Maximum TTL requester is allowed to ask for when assuming a role',
              }),
          ),
          'assume-role-policy': Schema.optionalKey(
            IamAssumeRolePolicySchema.annotate({ description: 'IAM Assume role policy' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/iam-role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-role/:id:policy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IamPolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/iam-role', (c) => { throw new Error('Not implemented') })
  .post(
    '/iam-role',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 191, {
              expected: 'a string of at most 191 characters',
            }),
          ).annotate({ description: 'IAM Role name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'IAM Role description' }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['bypass-governance-retention', 'reset-iam-organization-policy']),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'IAM Role permissions' }),
          ),
          editable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
            }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'IAM Role labels' })),
          policy: Schema.optionalKey(IamPolicySchema.annotate({ description: 'IAM Role policy' })),
          'assume-role-policy': Schema.optionalKey(
            IamAssumeRolePolicySchema.annotate({ description: 'IAM Assume role policy' }),
          ),
          'max-session-ttl': Schema.optionalKey(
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
                Schema.isGreaterThanBigInt(0n),
              )
              .annotate({
                description: 'Maximum TTL requester is allowed to ask for when assuming a role',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
