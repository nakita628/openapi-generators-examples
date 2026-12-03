import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const blocklistIdentifiersHandler = new Hono()
  .get('/blocklist_identifiers', (c) => { throw new Error('Not implemented') })
  .post(
    '/blocklist_identifiers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            identifier: Schema.String.annotate({
              description:
                'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['identifier'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blocklist_identifiers/:identifier_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
