import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ChangelogSchema } from '../components'

export const changelogsHandler = new Hono()
  .get(
    '/changelogs',
    describeRoute({
      operationId: 'getChangelogs',
      summary: 'Get changelogs',
      description: 'Returns a list of changelogs.',
      tags: ['Changelog'],
      responses: {
        '200': {
          description: 'The list of changelogs.',
          headers: {
            Link: { $ref: '#/components/headers/link' },
            'x-total-count': { $ref: '#/components/headers/x-total-count' },
          },
        },
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changelogs',
    describeRoute({
      operationId: 'createChangelog',
      summary: 'Create changelog',
      description: 'Create a new changelog entry.',
      tags: ['Changelog'],
      responses: {
        '201': { description: 'The changelog was successfully created.' },
        '400': { description: 'There was a validation error during creation.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(ChangelogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'getChangelog',
      summary: 'Get changelog',
      description: 'Returns the changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '200': { description: 'The changelog exists and has been returned.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'updateChangelog',
      summary: 'Update changelog',
      description: 'Update a changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '200': { description: 'The changelog was successfully updated.' },
        '400': { description: 'There was a validation error during update.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ChangelogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'deleteChangelog',
      summary: 'Delete changelog',
      description: 'Delete the changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '204': { description: 'The changelog was successfully updated.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
