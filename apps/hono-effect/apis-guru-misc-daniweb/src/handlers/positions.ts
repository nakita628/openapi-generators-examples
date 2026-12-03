import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const positionsHandler = new Hono()
  .post(
    '/positions',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Literals([
            'Experience',
            'Education',
            'Awards',
            'Affiliations',
            'Portfolio',
          ]),
          end_date: Schema.optionalKey(Schema.String),
          organization: Schema.String,
          organization_size: Schema.optionalKey(
            Schema.Literals([
              'Self-employed',
              '2 - 9 Employees',
              '10 - 49 Employees',
              '50 - 99 Employees',
              '100 - 499 Employees',
              '500 - 999 Employees',
              '1000 - 4999 Employees',
              '5000+ Employees',
              "Don't Know",
            ]),
          ),
          position: Schema.optionalKey(
            Schema.Literals([
              'Executive Management (C-level)',
              'VP-level Executive',
              'Manager / Director / Supervisor',
              'Systems Development',
              'Software Development',
              'Web Developer',
              'IT Consultant',
              'Technical Support',
              'Sales',
              'Other technology related',
              'Other non-technology related',
              'Student',
              'Retired',
            ]),
          ),
          role: Schema.String,
          start_date: Schema.String,
          summary: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/positions/:ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/positions/:ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Literals([
            'Experience',
            'Education',
            'Awards',
            'Affiliations',
            'Portfolio',
          ]),
          end_date: Schema.optionalKey(Schema.String),
          organization: Schema.String,
          organization_size: Schema.optionalKey(
            Schema.Literals([
              'Self-employed',
              '2 - 9 Employees',
              '10 - 49 Employees',
              '50 - 99 Employees',
              '100 - 499 Employees',
              '500 - 999 Employees',
              '1000 - 4999 Employees',
              '5000+ Employees',
              "Don't Know",
            ]),
          ),
          position: Schema.optionalKey(
            Schema.Literals([
              'Executive Management (C-level)',
              'VP-level Executive',
              'Manager / Director / Supervisor',
              'Systems Development',
              'Software Development',
              'Web Developer',
              'IT Consultant',
              'Technical Support',
              'Sales',
              'Other technology related',
              'Other non-technology related',
              'Student',
              'Retired',
            ]),
          ),
          role: Schema.String,
          start_date: Schema.String,
          summary: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
