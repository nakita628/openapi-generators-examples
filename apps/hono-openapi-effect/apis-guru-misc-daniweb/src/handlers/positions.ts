import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
} from '../components'

export const positionsHandler = new Hono()
  .post(
    '/positions',
    describeRoute({
      description: "Update the OAuth'ed end user's Curriculum Vitae by adding a position.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointPostPositionsSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
      tags: ['positions'],
    }),
    validator(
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
    describeRoute({
      description: "Remove an item from the OAuth'ed end user's Curriculum Vitae.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointDeletePositionsIDSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
      tags: ['positions'],
    }),
    validator(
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
    describeRoute({
      description:
        "Update the OAuth'ed end user's Curriculum Vitae by modifying an existing position.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointPatchPositionsIDSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
      tags: ['positions'],
    }),
    validator(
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
    validator(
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
