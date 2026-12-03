import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BusinessItemResourceSchema,
  BusinessItemResourceCollectionSchema,
  HouseSchema,
  LaidPaperTypeSchema,
  LayingBodyResourceCollectionSchema,
  ParliamentaryProcessSchema,
  ProblemDetailsSchema,
  ProcedureDetailsResourceSchema,
  ProcedureResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentResourceSchema,
  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
  StatutoryInstrumentResourceSchema,
  StatutoryInstrumentResourceCollectionSchema,
  StatutoryInstrumentTypeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/BusinessItem/:id',
    describeRoute({
      operationId: 'GetBusinessItemById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceSchema)),
            },
          },
          description: 'The requested business item',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: "If the item doesn't exist",
        },
      },
      summary: 'Returns business item by ID.',
      tags: ['BusinessItem'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ LaidPaper: Schema.optionalKey(LaidPaperTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/LayingBody',
    describeRoute({
      operationId: 'GetLayingBodies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LayingBodyResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(LayingBodyResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(LayingBodyResourceCollectionSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all laying bodies.',
      tags: ['LayingBody'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Procedure',
    describeRoute({
      operationId: 'GetProceduresV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcedureResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcedureResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ProcedureResourceCollectionSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all procedures.',
      tags: ['Procedure'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Procedure/:id',
    describeRoute({
      operationId: 'GetProceduresByIdV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcedureDetailsResourceSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcedureDetailsResourceSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ProcedureDetailsResourceSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns procedure by ID.',
      tags: ['Procedure'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument',
    describeRoute({
      operationId: 'GetProposedNegativeStatutoryInstruments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
                ),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
                ),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of proposed negative statutory instruments.',
      tags: ['ProposedNegativeStatutoryInstrument'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String),
          RecommendedForProcedureChange: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          DepartmentId: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          LayingBodyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)),
          ),
          Skip: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          Take: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument/:id',
    describeRoute({
      operationId: 'GetProposedNegativeStatutoryInstrumentById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ProposedNegativeStatutoryInstrumentResourceSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ProposedNegativeStatutoryInstrumentResourceSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(ProposedNegativeStatutoryInstrumentResourceSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns proposed negative statutory instrument by ID.',
      tags: ['ProposedNegativeStatutoryInstrument'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument/:id/BusinessItems',
    describeRoute({
      operationId: 'GetBusinessItemsByProposedNegativeStatutoryInstrumentId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns business items belonging to a proposed negative statutory instrument.',
      tags: ['ProposedNegativeStatutoryInstrument'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument',
    describeRoute({
      operationId: 'GetStatutoryInstruments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(StatutoryInstrumentResourceCollectionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(StatutoryInstrumentResourceCollectionSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(StatutoryInstrumentResourceCollectionSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of statutory instruments.',
      tags: ['StatutoryInstrument'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String),
          StatutoryInstrumentType: Schema.optionalKey(StatutoryInstrumentTypeSchema),
          ScheduledDebate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          MotionToStop: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          ConcernsRaisedByCommittee: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          ParliamentaryProcessConcluded: Schema.optionalKey(ParliamentaryProcessSchema),
          DepartmentId: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          LayingBodyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)),
          ),
          House: Schema.optionalKey(HouseSchema),
          Skip: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          Take: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument/:id',
    describeRoute({
      operationId: 'GetStatutoryInstrumentById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatutoryInstrumentResourceSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatutoryInstrumentResourceSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(StatutoryInstrumentResourceSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a statutory instrument by ID.',
      tags: ['StatutoryInstrument'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument/:id/BusinessItems',
    describeRoute({
      operationId: 'GetBusinessItemsByStatutoryInstrumentId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns business items belonging to statutory instrument with ID.',
      tags: ['StatutoryInstrument'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
