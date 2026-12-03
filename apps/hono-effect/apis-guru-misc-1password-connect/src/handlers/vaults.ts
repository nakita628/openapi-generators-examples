import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { FullItemSchema, PatchSchema } from '../components'

export const vaultsHandler = new Hono()
  .get(
    '/vaults',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['name eq "Some Vault Name"'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['title eq "Some Item Name"'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vaultUuid/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FullItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FullItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
          fileUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
          fileUuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
