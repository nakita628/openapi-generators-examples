import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CreateAnAccountParametersSchema, UpdateAnAccountParametersSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
          ),
          entity_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter Accounts for those belonging to the specified Entity.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['open', 'closed']).annotate({
              description: 'Filter Accounts for those with the specified status.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    sValidator('json', Schema.toStandardSchemaV1(CreateAnAccountParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'The identifier of the Account to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'The identifier of the Account to update.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAnAccountParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/close',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'The identifier of the Account to close.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
