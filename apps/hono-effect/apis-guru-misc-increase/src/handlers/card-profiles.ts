import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CreateACardProfileParametersSchema } from '../components'

export const cardProfilesHandler = new Hono()
  .get(
    '/card_profiles',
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
          'status.in': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['pending', 'rejected', 'active', 'archived'])),
              ),
            ).annotate({
              description:
                'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card_profiles',
    sValidator('json', Schema.toStandardSchemaV1(CreateACardProfileParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/card_profiles/:card_profile_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_profile_id: Schema.String.annotate({
            description: 'The identifier of the Card Profile.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
