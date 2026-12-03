import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CommitteesSchema,
  CommitteeDetailSchema,
  CommitteeBillsSchema,
  CommitteeReports2Schema,
  CommitteeNominations2Schema,
  CommitteeHouseCommunicationSchema,
  CommitteeSenateCommunicationSchema,
} from '../components'

export const committeeHandler = new Hono()
  .get(
    '/committee',
    describeRoute({
      operationId: 'getCommittees',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees.',
      description: 'Returns a list of congressional committees.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitteesSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(CommitteesSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber',
    describeRoute({
      operationId: 'getCommitteesByChamber',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees filtered by the specified chamber.',
      description: 'Returns a list of congressional committees filtered by the specified chamber.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitteesSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(CommitteesSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ chamber: Schema.Literals(['house', 'senate', 'joint']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:congress',
    describeRoute({
      operationId: 'getCommitteesByCongress',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees filtered by the specified congress.',
      description: 'Returns a list of congressional committees filtered by the specified congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitteesSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(CommitteesSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(119),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:congress/:chamber',
    describeRoute({
      operationId: 'getCommitteesByCongressAndChamber',
      tags: ['committee'],
      summary:
        'Returns a list of congressional committees filtered by the specified congress and chamber.',
      description:
        'Returns a list of congressional committees filtered by the specified congress and chamber.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitteesSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(CommitteesSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(119),
            ),
          chamber: Schema.Literals(['house', 'senate', 'joint']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode',
    describeRoute({
      operationId: 'getCommitteeByChamberAndCode',
      tags: ['committee'],
      summary: 'Returns detailed information for a specified congressional committee.',
      description: 'Returns detailed information for a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeDetailSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeDetailSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:congress/:chamber/:committeeCode',
    describeRoute({
      operationId: 'getCommitteeByCongressChamberAndCode',
      tags: ['committee'],
      summary:
        'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
      description:
        'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeDetailSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeDetailSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(119),
            ),
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/bills',
    describeRoute({
      operationId: 'getCommitteeBills',
      tags: ['committee'],
      summary:
        'Returns the list of legislation associated with the specified congressional committee.',
      description:
        'Returns the list of legislation associated with the specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeBillsSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeBillsSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/reports',
    describeRoute({
      operationId: 'getCommitteeReportsByCommittee',
      tags: ['committee'],
      summary:
        'Returns the list of committee reports associated with a specified congressional committee.',
      description:
        'Returns the list of committee reports associated with a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeReports2Schema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeReports2Schema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/nominations',
    describeRoute({
      operationId: 'getCommitteeNominations',
      tags: ['committee'],
      summary:
        'Returns the list of nominations associated with a specified congressional committee.',
      description:
        'Returns the list of nominations associated with a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeNominations2Schema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeNominations2Schema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/house-communication',
    describeRoute({
      operationId: 'getCommitteeHouseCommunications',
      tags: ['committee'],
      summary:
        'Returns the list of House communications associated with a specified congressional committee.',
      description:
        'Returns the list of House communications associated with a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeHouseCommunicationSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeHouseCommunicationSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('house'))),
          committeeCode: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/senate-communication',
    describeRoute({
      operationId: 'getCommitteeSenateCommunications',
      tags: ['committee'],
      summary:
        'Returns the list of Senate communications associated with a specified congressional committee.',
      description:
        'Returns the list of Senate communications associated with a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeSenateCommunicationSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CommitteeSenateCommunicationSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('senate'))),
          committeeCode: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
