import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt()),
          ),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'Name of the group' }),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description to describe the group' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'description'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String, group_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String, group_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/usage_export_job',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            start: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
            }),
            end: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
            }),
            shared_org_ids: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({
                  description:
                    'Additional shared org IDs to to include data for in the generated usage export.',
                }),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['start', 'end', 'shared_org_ids'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/usage_export_job/:usage_export_job_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String,
          usage_export_job_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
