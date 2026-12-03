import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SpecialEventFieldsSchema,
  SpecialEventSchema,
  SpecialEventCollectionSchema,
  BadRequestResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const specialEventsHandler = new Hono()
  .get(
    '/special-events',
    describeRoute({
      summary: 'List special events',
      description: 'Return a list of upcoming special events at the museum.',
      operationId: 'listSpecialEvents',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecialEventCollectionSchema)),
              examples: {
                default_example: { $ref: '#/components/examples/ListSpecialEventsResponseExample' },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-02-23'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-04-18'] }),
          ),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [2] }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(30))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [15] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/special-events',
    describeRoute({
      summary: 'Create special events',
      description: 'Creates a new special event for the museum.',
      operationId: 'createSpecialEvent',
      tags: ['Events'],
      responses: {
        '201': {
          description: 'Created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecialEventSchema)),
              examples: {
                default_example: {
                  $ref: '#/components/examples/CreateSpecialEventResponseExample',
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SpecialEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Get special event',
      description: 'Get details about a special event.',
      operationId: 'getSpecialEvent',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecialEventSchema)),
              examples: {
                default_example: { $ref: '#/components/examples/GetSpecialEventResponseExample' },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Delete special event',
      description:
        'Delete a special event from the collection. Allows museum to cancel planned events.',
      operationId: 'deleteSpecialEvent',
      tags: ['Events'],
      responses: {
        '204': { description: 'Success - no content.' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/special-events/:eventId',
    describeRoute({
      summary: 'Update special event',
      description: 'Update the details of a special event.',
      operationId: 'updateSpecialEvent',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecialEventSchema)),
              examples: {
                default_example: {
                  $ref: '#/components/examples/UpdateSpecialEventResponseExample',
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SpecialEventFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
